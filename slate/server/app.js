import { createServer } from 'node:http';
import { statSync, readFileSync, existsSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDatabase, publicUser, audit } from './database.js';
import { token, digest, equal, cookies, identity, passwordError, hashPassword, verifyPassword } from './security.js';
import { emptyDiscovery, validateDiscovery, issues, changedCompletedStep } from '../shared/discovery.js';
import { createLLMService, validateLLMInput } from './llm.js';
import { createAgentService } from './agent.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const COOKIE = 'slate_session';
export const STATUSES = ['Planning', 'Active', 'On hold', 'Completed', 'Archived'];
class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
const fail = (status, message) => { throw new HttpError(status, message); };

async function body(req, limit = 65536) {
  if (!(req.headers['content-type'] || '').startsWith('application/json')) fail(415, 'Send JSON data.');
  let text = '', length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > limit) fail(413, 'Request is too large.');
    text += chunk.toString('utf8');
  }
  let parsed;
  try { parsed = JSON.parse(text); } catch { fail(400, 'Invalid JSON.'); }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) fail(400, 'Expected an object.');
  return parsed;
}

function projectFields(data) {
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const description = typeof data.description === 'string' ? data.description.trim() : '';
  const dueDate = data.dueDate || '';
  if (!name || name.length > 120) fail(400, 'Enter a project name of 1–120 characters.');
  if (description.length > 5000) fail(400, 'Description is limited to 5,000 characters.');
  const status = data.status ?? 'Planning';
  if (!STATUSES.includes(status)) fail(400, 'Choose a valid project status.');
  if (typeof dueDate !== 'string' || (dueDate && (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate) ||
      !Number.isFinite(Date.parse(dueDate)) || new Date(dueDate).toISOString().slice(0, 10) !== dueDate))) {
    fail(400, 'Enter a valid due date.');
  }
  return { name, description, status, dueDate: dueDate || null };
}

export async function createSlate(options = {}) {
  const llm = options.llmService || createLLMService();
  const llmActive = new Set();
  const db = await openDatabase(options.database || join(ROOT, 'data', 'slate.sqlite3'),
    options.adminEmail ?? process.env.SLATE_ADMIN_EMAIL, options.adminPassword ?? process.env.SLATE_ADMIN_PASSWORD);
  const agents = createAgentService({ db, llm });
  const secure = options.secure ?? process.env.SLATE_COOKIE_SECURE === '1';
  const origin = options.origin ?? process.env.SLATE_ORIGIN;
  const now = options.now || (() => Math.floor(Date.now() / 1000));
  const dummyHash = await hashPassword(token());
  let vite = null;
  if (options.dev) {
    const { createServer: createVite } = await import('vite');
    vite = await createVite({ root: ROOT, server: { middlewareMode: true }, appType: 'custom' });
  }

  const setting = () => !!db.prepare('SELECT registration_enabled FROM settings WHERE id=1').get().registration_enabled;
  function sessionFor(req, res, rotateUser) {
    const old = cookies(req.headers.cookie)[COOKIE];
    let s = old && old.length <= 100 ? db.prepare('SELECT * FROM sessions WHERE token_hash=? AND expires_at>?').get(digest(old), now()) : null;
    let user = s?.user_id ? db.prepare('SELECT * FROM users WHERE id=? AND active=1').get(s.user_id) : null;
    if (rotateUser !== undefined || !s || (s.user_id && !user)) {
      if (s) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(s.token_hash);
      const raw = token(); const ttl = rotateUser ? 43200 : 3600;
      s = { token_hash: digest(raw), user_id: rotateUser || null, csrf: token(), expires_at: now() + ttl };
      db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(now());
      db.prepare('INSERT INTO sessions VALUES(?,?,?,?)').run(s.token_hash, s.user_id, s.csrf, s.expires_at);
      res.setHeader('Set-Cookie', `${COOKIE}=${raw}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${ttl}${secure ? '; Secure' : ''}`);
      user = s.user_id ? db.prepare('SELECT * FROM users WHERE id=?').get(s.user_id) : null;
    }
    return { session: s, user };
  }
  function rateLimit(req, action, email) {
    // AI calls have no local request-count quota. Authentication limits remain.
    if (action === 'llm') return;
    const buckets = [[digest(action + ':ip:' + req.socket.remoteAddress), 40], [digest(action + ':email:' + email), 10]];
    db.prepare('DELETE FROM attempts WHERE at<?').run(now() - 900);
    let wait = 0;
    for (const [bucket, limit] of buckets) {
      const row = db.prepare('SELECT COUNT(*) AS n, MIN(at) AS oldest FROM attempts WHERE bucket=? AND at>?').get(bucket, now() - 900);
      if (row.n >= limit) {
        wait = Math.max(wait, row.oldest + 900 - now());
      }
    }
    if (wait) {
      const error = new HttpError(429, 'Too many attempts. Try again in 15 minutes.');
      error.retryAfter = wait;
      throw error;
    }
    for (const [bucket] of buckets) db.prepare('INSERT INTO attempts VALUES(?,?)').run(bucket, now());
  }
  function requireUser(ctx) { if (!ctx.user) fail(401, 'Please sign in to continue.'); }
  function requireAdmin(ctx) { requireUser(ctx); if (ctx.user.role !== 'admin') fail(403, 'Administrator access required.'); }
  function currentUser(ctx) {
    const current = ctx.user && db.prepare('SELECT * FROM users WHERE id=? AND active=1').get(ctx.user.id);
    const s = db.prepare('SELECT token_hash FROM sessions WHERE token_hash=? AND expires_at>?').get(ctx.session.token_hash, now());
    if (!current || !s) fail(401, 'Your session is no longer valid. Sign in again.');
    return current;
  }
  function getProject(id) {
    const p = db.prepare('SELECT p.*,u.name AS creator FROM projects p JOIN users u ON p.created_by=u.id WHERE p.id=?').get(id);
    if (!p) fail(404, 'Project not found.');
    return p;
  }
  function validateIdentity(data) {
    try { return identity(data.name, data.email); } catch (e) { fail(400, e.message); }
  }
  function validPassword(value) { if (passwordError(value)) fail(400, passwordError(value)); }
  function version(data) {
    if (!Number.isInteger(data.version) || data.version < 1) fail(400, 'Missing project version. Reload before saving.');
    return data.version;
  }
  async function api(req, res, url) {
    let ctx = sessionFor(req, res);
    const send = (status, data) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(data)); };
    const route = url.pathname, method = req.method;
    let data = {};
    if (!['GET', 'HEAD'].includes(method)) {
      if (req.headers['sec-fetch-site'] === 'cross-site') fail(403, 'Cross-site requests are not allowed.');
      if (origin && req.headers.origin && req.headers.origin !== origin) fail(403, 'Invalid request origin.');
      if (!equal(req.headers['x-csrf-token'], ctx.session.csrf)) fail(403, 'This session or form expired. Reload and try again.');
      data = await body(req, /^\/api\/projects\/\d+\/discovery$/.test(route) ? 1048576 : 65536);
    }
    if (ctx.user?.must_change && !['/api/session', '/api/auth/password', '/api/auth/logout'].includes(route)) {
      fail(428, 'Set your own password before continuing.');
    }
    const agentRoute = route.match(/^\/api\/projects\/(\d+)\/agents(?:\/([\w-]+)(?:\/(turn|context|apply))?)?$/);
    if (agentRoute) {
      requireUser(ctx);
      const projectId = Number(agentRoute[1]), id = agentRoute[2], action = agentRoute[3];
      getProject(projectId);
      const authorize = () => {
        const user = currentUser(ctx);
        if (user.must_change) fail(428, 'Set your own password before continuing.');
        getProject(projectId);
      };
      if (!id && method === 'GET') return send(200, { interview: agents.find(projectId, ctx.user.id, url.searchParams.get('purpose'), url.searchParams.get('field')) });
      if (!id && method === 'POST') return send(200, { interview: agents.start(projectId, ctx.user.id, data) });
      if (id && !action && method === 'GET') return send(200, { interview: agents.get(id, projectId, ctx.user.id) });
      if (id && !action && method === 'DELETE') { agents.remove(id, projectId, ctx.user.id, data.version); return send(200, { ok: true }); }
      if (id && action === 'context' && method === 'PATCH') return send(200, { interview: agents.context(id, projectId, ctx.user.id, data) });
      if (id && action === 'apply' && method === 'POST') return send(200, agents.apply(id, projectId, ctx.user.id, data));
      if (id && action === 'turn' && method === 'POST') {
        agents.get(id, projectId, ctx.user.id); // Ownership before any provider call.
        if (llmActive.has(ctx.user.id)) fail(429, 'An LLM request is already running for your account.');
        rateLimit(req, 'llm', ctx.user.email);
        const controller = new AbortController();
        const disconnected = () => { if (!res.writableEnded) controller.abort(); };
        llmActive.add(ctx.user.id); res.once('close', disconnected);
        try { return send(200, { interview: await agents.turn(id, projectId, ctx.user.id, data, { signal: controller.signal, authorize }) }); }
        finally { llmActive.delete(ctx.user.id); res.removeListener('close', disconnected); }
      }
      fail(405, 'Method not allowed.');
    }
    if (route === '/api/llm/health' && method === 'GET') {
      requireAdmin(ctx); return send(200, { providers: llm.health() });
    }
    if (route === '/api/admin/llm/test' && method === 'POST') {
      requireAdmin(ctx);
      if (!['groq', 'notrack', 'bookwitch'].includes(data.provider) || Object.keys(data).some(k => k !== 'provider')) fail(400, 'Choose a supported provider.');
      rateLimit(req, 'llm', ctx.user.email);
      if (llmActive.has(ctx.user.id)) fail(429, 'An LLM request is already running for your account.');
      const controller = new AbortController(), started = Date.now();
      const disconnected = () => { if (!res.writableEnded) controller.abort(); };
      res.once('close', disconnected); llmActive.add(ctx.user.id);
      let result;
      try {
        try {
          const reply = await llm.processText('Reply with one word: OK', { provider: data.provider, signal: controller.signal });
          result = { provider: data.provider, ok: true, output: reply.output.slice(0, 2000) };
        } catch {
          const state = llm.health().find(p => p.provider === data.provider);
          result = { provider: data.provider, ok: false, error: !state ? 'Not configured or enabled. Update .env and restart.' : state.lastError ? `Test failed (${state.lastError}). Check provider access, model and configuration.` : 'Provider unavailable or timed out. Try again for a fresh test.' };
        }
        const user = currentUser(ctx);
        if (user.role !== 'admin') fail(403, 'Administrator access required.');
        if (user.must_change) fail(428, 'Set your own password before continuing.');
        result.ms = Date.now() - started;
        audit(db, user.id, 'LLM provider tested', `${data.provider}: ${result.ok ? 'passed' : 'failed'}; test content not retained.`);
        return send(200, result);
      } finally { res.removeListener('close', disconnected); llmActive.delete(ctx.user.id); }
    }
    if (route === '/api/llm/process' && method === 'POST') {
      requireUser(ctx);
      validateLLMInput(data.input, data.system ?? '');
      if (Object.keys(data).some(k => !['input', 'system'].includes(k))) fail(400, 'Only input and system are accepted.');
      rateLimit(req, 'llm', ctx.user.email);
      if (llmActive.has(ctx.user.id)) fail(429, 'An LLM request is already running for your account.');
      const controller = new AbortController();
      const disconnected = () => { if (!res.writableEnded) controller.abort(); };
      res.once('close', disconnected); llmActive.add(ctx.user.id);
      try {
        const result = await llm.processText(data.input, { system: data.system || '', signal: controller.signal });
        const user = currentUser(ctx);
        if (user.must_change) fail(428, 'Set your own password before continuing.');
        audit(db, user.id, 'LLM processed', `Text processed by ${result.provider}; content not retained.`);
        return send(200, result);
      } finally { res.removeListener('close', disconnected); llmActive.delete(ctx.user.id); }
    }
    if (method === 'GET' && route === '/api/session') {
      return send(200, { user: ctx.user ? publicUser(ctx.user) : null, csrf: ctx.session.csrf, registrationEnabled: setting() });
    }
    if (method === 'POST' && route === '/api/auth/login') {
      const email = typeof data.email === 'string' ? data.email.trim().toLowerCase().slice(0, 254) : '';
      rateLimit(req, 'login', email);
      const user = db.prepare('SELECT * FROM users WHERE email=?').get(email);
      const valid = await verifyPassword(data.password, user?.password_hash || dummyHash);
      const latest = user && db.prepare('SELECT * FROM users WHERE id=?').get(user.id);
      if (!valid || !latest?.active || latest.password_hash !== user.password_hash) fail(401, 'Email or password is incorrect, or this account is unavailable.');
      ctx = sessionFor(req, res, latest.id);
      ctx = sessionFor(req, res, latest.id);
      return send(200, { user: publicUser(latest), csrf: ctx.session.csrf, registrationEnabled: setting() });
    }
    if (method === 'POST' && route === '/api/auth/register') {
      if (!setting()) fail(403, 'Public account creation is disabled. Ask your administrator.');
      rateLimit(req, 'register', typeof data.email === 'string' ? data.email.trim().toLowerCase().slice(0, 254) : '');
      const { name, email } = validateIdentity(data); validPassword(data.password);
      if (data.password !== data.confirm) fail(400, 'Passwords do not match.');
      const hash = await hashPassword(data.password);
      const id = db.transaction(() => {
        if (!setting()) fail(403, 'Public account creation is disabled.');
        if (db.prepare('SELECT id FROM users WHERE email=?').get(email)) fail(400, 'Unable to create this account. Try signing in or ask your administrator.');
        const id = db.prepare("INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,'member')").run(name, email, hash).lastInsertRowid;
        audit(db, id, 'Account registered', 'Member joined the shared workspace.');
        return id;
      })();
      ctx = sessionFor(req, res, id);
      return send(201, { user: publicUser(ctx.user), csrf: ctx.session.csrf, registrationEnabled: setting() });
    }
    if (method === 'POST' && route === '/api/auth/logout') {
      requireUser(ctx); audit(db, ctx.user.id, 'Signed out', 'Session invalidated.');
      ctx = sessionFor(req, res, null);
      return send(200, { user: null, csrf: ctx.session.csrf, registrationEnabled: setting() });
    }
    if (method === 'POST' && route === '/api/auth/password') {
      requireUser(ctx); rateLimit(req, 'password', ctx.user.email);
      if (!await verifyPassword(data.currentPassword, ctx.user.password_hash)) fail(400, 'Current password is incorrect.');
      validPassword(data.newPassword);
      if (data.newPassword !== data.confirm) fail(400, 'New passwords do not match.');
      if (data.newPassword === data.currentPassword) fail(400, 'Choose a different password.');
      const hash = await hashPassword(data.newPassword);
      const latest = currentUser(ctx);
      if (latest.password_hash !== ctx.user.password_hash) fail(409, 'Password changed in another session. Sign in again.');
      db.transaction(() => {
        db.prepare('UPDATE users SET password_hash=?,must_change=0 WHERE id=?').run(hash, latest.id);
        db.prepare('DELETE FROM sessions WHERE user_id=?').run(latest.id);
        audit(db, latest.id, 'Password changed', 'All earlier sessions revoked.');
      })();
      ctx = sessionFor(req, res, latest.id);
      return send(200, { user: publicUser(ctx.user), csrf: ctx.session.csrf, registrationEnabled: setting() });
    }
    if (route.startsWith('/api/admin')) {
      requireAdmin(ctx);
      if (route === '/api/admin/settings' && method === 'PATCH') {
        if (typeof data.registrationEnabled !== 'boolean') fail(400, 'Choose enabled or disabled.');
        db.transaction(() => {
          db.prepare('UPDATE settings SET registration_enabled=? WHERE id=1').run(+data.registrationEnabled);
          audit(db, ctx.user.id, 'Registration changed', data.registrationEnabled ? 'Public registration enabled.' : 'Public registration disabled.');
        })();
        return send(200, { registrationEnabled: setting() });
      }
      if (route === '/api/admin/accounts' && method === 'GET') {
        const q = (url.searchParams.get('q') || '').slice(0, 100);
        const users = db.prepare('SELECT * FROM users WHERE name LIKE ? OR email LIKE ? ORDER BY role,name').all('%' + q + '%', '%' + q + '%').map(publicUser);
        return send(200, { users, registrationEnabled: setting() });
      }
      if (route === '/api/admin/accounts' && method === 'POST') {
        const { name, email } = validateIdentity(data); validPassword(data.password);
        const hash = await hashPassword(data.password); currentUser(ctx);
        const id = db.transaction(() => {
          if (db.prepare('SELECT id FROM users WHERE email=?').get(email)) fail(409, 'An account with this email already exists.');
          const id = db.prepare("INSERT INTO users(name,email,password_hash,role,must_change) VALUES(?,?,?,'member',1)").run(name, email, hash).lastInsertRowid;
          audit(db, ctx.user.id, 'Account created', `Member account created for ${email}.`);
          return id;
        })();
        return send(201, { user: publicUser(db.prepare('SELECT * FROM users WHERE id=?').get(id)) });
      }
      const match = route.match(/^\/api\/admin\/accounts\/(\d+)\/(status|password)$/);
      if (match && method === 'PATCH') {
        const target = db.prepare('SELECT * FROM users WHERE id=?').get(Number(match[1]));
        if (!target) fail(404, 'Account not found.');
        if (target.role === 'admin') fail(403, 'The administrator cannot be disabled or reset here. Use My account to change your password.');
        if (match[2] === 'status') {
          if (typeof data.active !== 'boolean') fail(400, 'Choose an account status.');
          db.transaction(() => {
            db.prepare('UPDATE users SET active=? WHERE id=?').run(+data.active, target.id);
            db.prepare('DELETE FROM sessions WHERE user_id=?').run(target.id);
            audit(db, ctx.user.id, 'Account status changed', `${target.email}: ${data.active ? 'enabled' : 'disabled'}.`);
          })();
        } else {
          validPassword(data.password); const hash = await hashPassword(data.password); currentUser(ctx);
          db.transaction(() => {
            db.prepare('UPDATE users SET password_hash=?,must_change=1 WHERE id=?').run(hash, target.id);
            db.prepare('DELETE FROM sessions WHERE user_id=?').run(target.id);
            audit(db, ctx.user.id, 'Password reset', `Temporary password set for ${target.email}; sessions revoked.`);
          })();
        }
        return send(200, { ok: true });
      }
      fail(404, 'Unknown administration endpoint.');
    }
    if (route.startsWith('/api/projects')) {
      requireUser(ctx);
      const discoveryMatch = route.match(/^\/api\/projects\/(\d+)\/discovery$/);
      if (discoveryMatch) {
        const id = Number(discoveryMatch[1]), project = getProject(id);
        const read = () => {
          const row = db.prepare('SELECT d.*,u.name AS editor FROM discovery d LEFT JOIN users u ON u.id=d.updated_by WHERE project_id=?').get(id);
          const state = row ? JSON.parse(row.data) : emptyDiscovery();
          return { project, data: state, version: row?.version || 0, updatedAt: row?.updated_at || null, editor: row?.editor || null,
            checks: Array.from({ length: 7 }, (_, i) => issues(state, i + 1)) };
        };
        if (method === 'GET') return send(200, read());
        if (method === 'PATCH') {
          if (Object.keys(data).some(key => !['version', 'reopenStep'].includes(key)) ||
              !Number.isInteger(data.version) || data.version < 0 ||
              !Number.isInteger(data.reopenStep) || data.reopenStep < 1 || data.reopenStep > 7) fail(400, 'Choose a valid step to reopen.');
          db.transaction(() => {
            const current = db.prepare('SELECT * FROM discovery WHERE project_id=?').get(id);
            if ((current?.version || 0) !== data.version) fail(409, 'Discovery changed in another session. Reload before reopening a step.');
            const state = current ? JSON.parse(current.data) : emptyDiscovery();
            if (!state.completed.includes(data.reopenStep)) fail(409, 'This step is already open.');
            state.completed = state.completed.filter(step => step < data.reopenStep);
            db.prepare('UPDATE discovery SET data=?,version=version+1,updated_at=CURRENT_TIMESTAMP,updated_by=? WHERE project_id=?')
              .run(JSON.stringify(state), ctx.user.id, id);
            db.prepare('UPDATE projects SET updated_at=CURRENT_TIMESTAMP WHERE id=?').run(id);
            audit(db, ctx.user.id, 'Discovery step reopened', `Step ${data.reopenStep} and later completed steps reopened; answers retained.`, id);
          })();
          return send(200, read());
        }
        if (method === 'PUT') {
          if (!Number.isInteger(data.version) || data.version < 0) fail(400, 'Missing discovery version.');
          const state = validateDiscovery(data.data);
          db.transaction(() => {
            const current = db.prepare('SELECT * FROM discovery WHERE project_id=?').get(id);
            if ((current?.version || 0) !== data.version) fail(409, 'Discovery changed in another session. Your draft is preserved. Export it before loading the latest version.');
            const previous = current ? JSON.parse(current.data) : emptyDiscovery();
            const lockedStep = changedCompletedStep(previous, state);
            if (lockedStep) fail(409, `Step ${lockedStep} is completed and read-only. Its saved answers cannot be changed.`);
            let completed = [...previous.completed];
            if (data.completeStep !== undefined) {
              const step = data.completeStep;
              if (!Number.isInteger(step) || step < 1 || step > 7) fail(400, 'Invalid completion step.');
              if (completed.includes(step)) fail(409, `Step ${step} is already completed and read-only.`);
              if (completed.length < step - 1) fail(400, 'Complete the earlier steps first.');
              const gaps = Array.from({ length: step }, (_, i) => issues(state, i + 1)).flat();
              if (gaps.length) fail(400, gaps.slice(0, 6).join(' '));
              completed = Array.from({ length: Math.max(completed.length, step) }, (_, i) => i + 1);
            }
            state.completed = completed;
            db.prepare(`INSERT INTO discovery(project_id,data,version,updated_by) VALUES(?,?,1,?)
              ON CONFLICT(project_id) DO UPDATE SET data=excluded.data,version=discovery.version+1,updated_at=CURRENT_TIMESTAMP,updated_by=excluded.updated_by`)
              .run(id, JSON.stringify(state), ctx.user.id);
            db.prepare('UPDATE projects SET updated_at=CURRENT_TIMESTAMP WHERE id=?').run(id);
            audit(db, ctx.user.id, data.completeStep ? 'Discovery step completed' : 'Discovery draft saved', data.completeStep ? `Step ${data.completeStep} quality checks passed.` : 'Shared discovery workspace updated.', id);
          })();
          return send(200, read());
        }
        fail(405, 'Method not allowed.');
      }
      if (route === '/api/projects' && method === 'GET') {
        const q = (url.searchParams.get('q') || '').slice(0, 120), status = url.searchParams.get('status') || '';
        if (status && !STATUSES.includes(status)) fail(400, 'Invalid status filter.');
        const projects = db.prepare(`SELECT p.*,u.name AS creator,
          COALESCE(json_array_length(json_extract(d.data,'$.completed')),0) AS discoveryCompleted
          FROM projects p JOIN users u ON p.created_by=u.id LEFT JOIN discovery d ON d.project_id=p.id
          WHERE (p.name LIKE ? OR p.description LIKE ?) AND (?='' OR p.status=?) ORDER BY p.updated_at DESC,p.id DESC`)
          .all('%' + q + '%', '%' + q + '%', status, status);
        const total = db.prepare('SELECT COUNT(*) AS n FROM projects').get().n;
        return send(200, { projects, total });
      }
      if (route === '/api/projects' && method === 'POST') {
        const p = projectFields(data);
        const id = db.transaction(() => {
          const id = db.prepare('INSERT INTO projects(name,description,status,due_date,created_by) VALUES(?,?,?,?,?)')
            .run(p.name, p.description, p.status, p.dueDate, ctx.user.id).lastInsertRowid;
          audit(db, ctx.user.id, 'Project created', p.name, id); return id;
        })();
        return send(201, { project: getProject(id) });
      }
      const match = route.match(/^\/api\/projects\/(\d+)$/);
      if (match) {
        const id = Number(match[1]), existing = getProject(id);
        if (method === 'GET') {
          const activity = db.prepare('SELECT a.*,u.name AS actor FROM audit a LEFT JOIN users u ON u.id=a.actor_id WHERE project_id=? ORDER BY a.id DESC LIMIT 40').all(id);
          return send(200, { project: existing, activity });
        }
        if (method === 'PATCH') {
          const p = projectFields({ ...data, status: data.status ?? existing.status, dueDate: data.dueDate ?? existing.due_date }), v = version(data);
          db.transaction(() => {
            const changed = db.prepare(`UPDATE projects SET name=?,description=?,status=?,due_date=?,
              version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND version=?`)
              .run(p.name, p.description, p.status, p.dueDate, id, v).changes;
            if (!changed) fail(409, 'This project changed in another session. Your draft is preserved. Load the latest version and reconcile before saving.');
            audit(db, ctx.user.id, 'Project updated', `${p.name} · ${p.status}`, id);
          })();
          return send(200, { project: getProject(id) });
        }
        if (method === 'DELETE') {
          if (data.confirmName !== existing.name) fail(400, 'The project name confirmation did not match. Nothing was deleted.');
          const v = version(data);
          db.transaction(() => {
            if (!db.prepare('DELETE FROM projects WHERE id=? AND version=?').run(id, v).changes) fail(409, 'Project changed. Reload before deleting.');
            audit(db, ctx.user.id, 'Project deleted', existing.name, id);
          })();
          return send(200, { ok: true });
        }
      }
      fail(404, 'Project endpoint not found.');
    }
    fail(404, 'Endpoint not found.');
  }

  const server = createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Security-Policy', options.dev
      ? "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self' ws: wss:; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
      : "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
    if (secure) res.setHeader('Strict-Transport-Security', 'max-age=31536000');
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) return await api(req, res, url);
      if (!['GET', 'HEAD'].includes(req.method)) fail(405, 'Method not allowed.');
      if (vite) {
        return vite.middlewares(req, res, async () => {
          try {
            const html = await vite.transformIndexHtml(req.url, readFileSync(join(ROOT, 'index.html'), 'utf8'));
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html);
          } catch (e) { res.writeHead(500); res.end('Development server failed. Check server logs.'); console.error(e); }
        });
      }
      const dist = join(ROOT, 'dist');
      const requested = resolve(dist, '.' + decodeURIComponent(url.pathname));
      let file = requested.startsWith(dist + '/') || requested.startsWith(dist + '\\') ? requested : '';
      if (!file || !existsSync(file) || !statSync(file).isFile()) {
        if (extname(url.pathname) && !url.pathname.endsWith('.html')) fail(404, 'Asset not found.');
        file = join(dist, 'index.html');
      }
      if (!existsSync(file)) fail(503, 'Build the React app first: npm run build.');
      const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
      res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
      res.end(req.method === 'HEAD' ? undefined : readFileSync(file));
    } catch (error) {
      if (res.headersSent) return res.end();
      const status = error.status || 500;
      if (status === 429) res.setHeader('Retry-After', String(error.retryAfter || 900));
      if (status === 500) console.error('Request failed:', error.message);
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: status === 500 ? 'Something went wrong. Please try again.' : error.message }));
    }
  });
  server.requestTimeout = 15000;
  server.headersTimeout = 10000;
  return { server, db, close: async () => { llm.close(); await vite?.close(); if (server.listening) await new Promise(r => server.close(r)); db.close(); } };
}