import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createSlate } from '../server/app.js';
import { openDatabase } from '../server/database.js';
import { verifyPassword } from '../server/security.js';
import { emptyDiscovery, validateDiscovery, ranking, issues } from '../shared/discovery.js';
import { discoveryFixture } from './discovery-fixture.js';

const ADMIN = 'admin@example.test', PASS = 'Admin passphrase 123!';
test('LLM API authenticates, enforces CSRF/password gates and processes member input without retaining content', async () => {
  const calls = [];
  const { app, client } = await start({ llmService: {
    processText: async (input, options) => { calls.push({ input, system: options.system }); return { output: 'Processed text', provider: 'mock' }; },
    health: () => [{ provider: 'mock', available: true }], close() {},
  } });
  try {
    const admin = client(), member = client(), guest = client();
    await guest.call('/api/session');
    assert.equal((await guest.call('/api/llm/process', 'POST', { input: 'Hello' })).status, 401);
    await login(admin);
    assert.equal((await admin.call('/api/llm/process', 'POST', { input: 'Hi' }, { 'X-CSRF-Token': '' })).status, 403);
    assert.equal((await admin.call('/api/llm/process', 'POST', { input: '' })).status, 400);
    assert.equal((await admin.call('/api/llm/process', 'POST', { input: 'Hi', url: 'https://example.com' })).status, 400);
    assert.equal((await admin.call('/api/llm/health')).status, 200);
    await admin.call('/api/admin/accounts', 'POST', { name: 'LLM member', email: 'llm@example.test', password: PASS });
    await login(member, 'llm@example.test', PASS);
    assert.equal((await member.call('/api/llm/process', 'POST', { input: 'Hi' })).status, 428);
    await member.call('/api/auth/password', 'POST', { currentPassword: PASS, newPassword: 'New member password!', confirm: 'New member password!' });
    assert.equal((await member.call('/api/llm/health')).status, 403);
    const result = await member.call('/api/llm/process', 'POST', { input: 'Private input', system: 'Summarize' });
    assert.equal(result.status, 200); assert.equal(result.data.output, 'Processed text');
    assert.deepEqual(calls, [{ input: 'Private input', system: 'Summarize' }]);
    const audit = JSON.stringify(app.db.prepare("SELECT * FROM audit WHERE event='LLM processed'").all());
    assert.ok(audit.includes('mock')); assert.ok(!audit.includes('Private input'));
  } finally { await app.close(); }
});
async function start(options = {}) {
  const app = await createSlate({ database: ':memory:', adminEmail: ADMIN, adminPassword: PASS, ...options });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  function client() {
    let cookie = '', csrf = '';
    return {
      async call(path, method = 'GET', body, extras = {}) {
        const res = await fetch(base + path, { method, headers: { Cookie: cookie, ...(body ? { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf } : {}), ...extras }, body: body ? JSON.stringify(body) : undefined });
        const set = res.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
        const data = await res.json(); if (data.csrf) csrf = data.csrf;
        return { status: res.status, data, headers: res.headers };
      },
      get cookie() { return cookie; }, get csrf() { return csrf; },
    };
  }
  return { app, base, client };
}
async function login(c, email = ADMIN, password = PASS) {
  await c.call('/api/session'); return c.call('/api/auth/login', 'POST', { email, password });
}

test('removed browser API is unavailable', async () => {
  const { app, client } = await start();
  try {
    const c = client(); await login(c);
    assert.equal((await c.call('/api/browser', 'POST', {})).status, 404);
    assert.equal((await c.call('/api/browser/old-session/stream')).status, 404);
  } finally { await app.close(); }
});

test('chat continues beyond the former request-count limit without a waiting period', async () => {
  let clock = Math.floor(Date.now() / 1000), calls = 0;
  const { app, client } = await start({ now: () => clock, llmService: {
    processText: async () => { calls++; return { provider: 'mock', output: JSON.stringify({ question: '', draft: 'Goal: two meetings.', memory: '', missing: [] }) }; },
    health: () => [], close() {},
  } });
  try {
    const c = client(); await login(c);
    const project = (await c.call('/api/projects', 'POST', { name: 'Chat limits' })).data.project;
    const root = `/api/projects/${project.id}/agents`;
    let s = (await c.call(root, 'POST', { purpose: 'brief-field', field: 'goal', context: {} })).data.interview;
    for (let i = 0; i < 60; i++) {
      const res = await c.call(`${root}/${s.id}/turn`, 'POST', { version: s.version, requestId: `chat-limit-turn-${i}`, action: 'answer', input: '2' });
      assert.equal(res.status, 200); s = res.data.interview;
    }
    assert.equal(calls, 60);
    clock += 120;
    const turn = { version: s.version, requestId: 'chat-limit-turn-60', action: 'answer', input: '2' };
    const continued = await c.call(`${root}/${s.id}/turn`, 'POST', turn);
    assert.equal(continued.status, 200);
    assert.equal(continued.headers.get('retry-after'), null);
    assert.equal(calls, 61);
    assert.equal((await c.call(`${root}/${s.id}/turn`, 'POST', turn)).status, 200);
    assert.equal(calls, 61);
  } finally { await app.close(); }
});

test('agent endpoints isolate interviews, enforce CSRF and password gates, and do not save canvas on apply', async () => {
  let calls = 0;
  const { app, client } = await start({ llmService: {
    processText: async () => { calls++; return { provider: 'mock', output: JSON.stringify({ question: '', draft: 'Reviewed capability', memory: 'User-provided notes', missing: [] }) }; },
    health: () => [], close() {},
  } });
  try {
    const admin = client(), member = client(), guest = client(); await login(admin); await guest.call('/api/session');
    const p = (await admin.call('/api/projects', 'POST', { name: 'Agent project' })).data.project;
    const root = `/api/projects/${p.id}/agents`;
    const body = { purpose: 'brief-field', field: 'offering', context: { buyer: 'Finance teams' } };
    assert.equal((await guest.call(root, 'POST', body)).status, 401);
    assert.equal((await admin.call(root, 'POST', body, { 'X-CSRF-Token': '' })).status, 403);
    assert.equal((await admin.call('/api/projects/999/agents', 'POST', body)).status, 404);
    const s = (await admin.call(root, 'POST', body)).data.interview;
    assert.equal(calls, 0);
    await admin.call('/api/admin/accounts', 'POST', { name: 'Agent member', email: 'agent@example.test', password: PASS });
    await login(member, 'agent@example.test', PASS);
    assert.equal((await member.call(root + '?purpose=brief-field&field=offering')).status, 428);
    await member.call('/api/auth/password', 'POST', { currentPassword: PASS, newPassword: 'Member password updated!', confirm: 'Member password updated!' });
    assert.equal((await member.call(root + '/' + s.id)).status, 404);
    assert.equal((await member.call(root + '/' + s.id, 'DELETE', { version: 1 })).status, 404);
    assert.equal((await member.call(root + '?purpose=brief-field&field=offering')).data.interview, null);
    const turn = await admin.call(root + '/' + s.id + '/turn', 'POST', { version: 1, requestId: 'api-turn-request-123', action: 'answer', input: 'Only current capability' });
    assert.equal(turn.status, 200, turn.data.error);
    const next = turn.data.interview;
    const applied = await admin.call(root + '/' + s.id + '/apply', 'POST', { version: next.version, turnId: next.turns[0].id, value: next.suggestion });
    assert.equal(applied.status, 200);
    assert.equal(app.db.prepare('SELECT COUNT(*) AS n FROM discovery').get().n, 0);
    const reset = await admin.call(root + '/' + s.id + '/context', 'PATCH', { version: next.version, context: {} });
    assert.equal(reset.data.interview.memory, '');
    assert.equal((await admin.call(root + '/' + s.id, 'DELETE', { version: reset.data.interview.version })).status, 200);
    assert.equal(app.db.prepare('SELECT COUNT(*) AS n FROM agent_turns').get().n, 0);
  } finally { await app.close(); }
});

test('admin provider tests enforce authorization, CSRF and fixed input', async () => {
  const calls = [];
  const { app, client } = await start({ llmService: {
    processText: async (input, options) => { calls.push({ input, provider: options.provider }); if (options.provider === 'notrack') throw new Error('private upstream detail'); return { output: 'OK', provider: options.provider }; },
    health: () => [{ provider: 'groq', available: true }, { provider: 'notrack', available: true, lastError: 'http_403' }], close() {},
  } });
  try {
    const admin = client(), member = client(), guest = client(); await guest.call('/api/session');
    assert.equal((await guest.call('/api/admin/llm/test', 'POST', { provider: 'groq' })).status, 401);
    await login(admin);
    assert.equal((await admin.call('/api/admin/llm/test', 'POST', { provider: 'groq' }, { 'X-CSRF-Token': '' })).status, 403);
    assert.equal((await admin.call('/api/admin/llm/test', 'POST', { provider: 'unknown' })).status, 400);
    assert.equal((await admin.call('/api/admin/llm/test', 'POST', { provider: 'groq', input: 'Override' })).status, 400);
    await admin.call('/api/admin/settings', 'PATCH', { registrationEnabled: true }); await member.call('/api/session');
    await member.call('/api/auth/register', 'POST', { name: 'Member', email: 'test-llm@example.test', password: PASS, confirm: PASS });
    assert.equal((await member.call('/api/admin/llm/test', 'POST', { provider: 'groq' })).status, 403);
    const good = await admin.call('/api/admin/llm/test', 'POST', { provider: 'groq' });
    assert.equal(good.status, 200); assert.equal(good.data.ok, true); assert.equal(good.data.output, 'OK');
    assert.deepEqual(calls, [{ input: 'Reply with one word: OK', provider: 'groq' }]);
    const bad = await admin.call('/api/admin/llm/test', 'POST', { provider: 'notrack' });
    assert.equal(bad.data.ok, false); assert.match(bad.data.error, /http_403/); assert.ok(!bad.data.error.includes('private'));
  } finally { await app.close(); }
});

test('bootstrap requires credentials, stores a hash and is idempotent across restarts', async () => {
  await assert.rejects(openDatabase(':memory:', '', ''), /requires SLATE_ADMIN_EMAIL/);
  const folder = mkdtempSync(join(tmpdir(), 'slate-db-test-')), path = join(folder, 'test.db');
  let db;
  try {
    db = await openDatabase(path, ADMIN, PASS);
    const hash = db.prepare('SELECT password_hash FROM users').get().password_hash;
    assert.ok(hash.startsWith('scrypt:')); assert.notEqual(hash, PASS); db.close();
    db = await openDatabase(path, ADMIN, 'Do not overwrite this');
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM users').get().n, 1);
    assert.equal(db.prepare('SELECT password_hash FROM users').get().password_hash, hash);
    assert.equal(await verifyPassword(PASS, hash), true);
    assert.throws(() => db.prepare("INSERT INTO users(name,email,password_hash,role) VALUES('Extra','extra@example.test','hash','admin')").run(), /UNIQUE/);
  } finally { if (db?.open) db.close(); rmSync(folder, { recursive: true }); }
});

test('login, security headers, opaque cookie, session rotation and server-side logout', async () => {
  const { app, client } = await start();
  try {
    const c = client(), initial = await c.call('/api/session'), oldCookie = c.cookie;
    assert.equal(initial.data.registrationEnabled, false); assert.equal(initial.data.user, null);
    assert.match(initial.headers.get('set-cookie'), /HttpOnly/); assert.match(initial.headers.get('set-cookie'), /SameSite=Lax/);
    assert.equal(initial.headers.get('x-frame-options'), 'DENY');
    assert.equal((await c.call('/api/projects')).status, 401);
    const bad = await c.call('/api/auth/login', 'POST', { email: ADMIN, password: 'wrong' }); assert.equal(bad.status, 401);
    const good = await c.call('/api/auth/login', 'POST', { email: ADMIN.toUpperCase(), password: PASS });
    assert.equal(good.status, 200); assert.equal(good.data.user.role, 'admin'); assert.notEqual(c.cookie, oldCookie);
    assert.equal(good.data.user.password_hash, undefined);
    const authCookie = c.cookie;
    await c.call('/api/auth/logout', 'POST', {});
    assert.equal((await c.call('/api/projects')).status, 401);
    assert.equal((await c.call('/api/session', 'GET', undefined, { Cookie: authCookie })).data.user, null);
  } finally { await app.close(); }
});

test('CSRF, cross-site requests and durable registration setting enforcement', async () => {
  const { app, client } = await start();
  try {
    const admin = client(), stranger = client(); await login(admin); await stranger.call('/api/session');
    assert.equal((await stranger.call('/api/auth/register', 'POST', { name: 'Test', email: 't@example.test', password: PASS, confirm: PASS })).status, 403);
    assert.equal((await admin.call('/api/admin/settings', 'PATCH', { registrationEnabled: true }, { 'X-CSRF-Token': '' })).status, 403);
    assert.equal((await admin.call('/api/admin/settings', 'PATCH', { registrationEnabled: true }, { 'Sec-Fetch-Site': 'cross-site' })).status, 403);
    assert.equal((await admin.call('/api/admin/settings', 'PATCH', { registrationEnabled: true })).status, 200);
    assert.equal(app.db.prepare('SELECT registration_enabled FROM settings').get().registration_enabled, 1);
    const registered = await stranger.call('/api/auth/register', 'POST', { name: 'Test', email: 't@example.test', password: PASS, confirm: PASS, role: 'admin' });
    assert.equal(registered.status, 201); assert.equal(registered.data.user.role, 'member');
    assert.equal((await stranger.call('/api/admin/accounts')).status, 403);
    assert.equal((await stranger.call('/api/admin/settings', 'PATCH', { registrationEnabled: false })).status, 403);
    await admin.call('/api/admin/settings', 'PATCH', { registrationEnabled: false });
    const publicClient = client(); await publicClient.call('/api/session');
    assert.equal((await publicClient.call('/api/auth/register', 'POST', { name: 'Other', email: 'o@example.test', password: PASS, confirm: PASS })).status, 403);
  } finally { await app.close(); }
});

test('admin creates accounts; temporary password gate, reset and disabling revoke sessions', async () => {
  const { app, client } = await start();
  try {
    const admin = client(), member = client(), secondSession = client(); await login(admin);
    const created = await admin.call('/api/admin/accounts', 'POST', { name: 'Member', email: 'member@example.test', password: 'Temporary passphrase!', role: 'admin' });
    const id = created.data.user.id; assert.equal(created.status, 201); assert.equal(created.data.user.role, 'member');
    assert.equal((await admin.call('/api/admin/accounts', 'POST', { name: 'Dupe', email: 'MEMBER@example.test', password: PASS })).status, 409);
    const signed = await login(member, 'member@example.test', 'Temporary passphrase!');
    assert.equal(signed.data.user.mustChangePassword, true);
    assert.equal((await member.call('/api/projects')).status, 428);
    assert.equal((await member.call('/api/auth/password', 'POST', { currentPassword: 'wrong', newPassword: PASS, confirm: PASS })).status, 400);
    const changed = await member.call('/api/auth/password', 'POST', { currentPassword: 'Temporary passphrase!', newPassword: 'Member new passphrase!', confirm: 'Member new passphrase!' });
    assert.equal(changed.status, 200); assert.equal(changed.data.user.mustChangePassword, false);
    await login(secondSession, 'member@example.test', 'Member new passphrase!');
    assert.equal((await admin.call(`/api/admin/accounts/${id}/status`, 'PATCH', { active: false })).status, 200);
    assert.equal((await member.call('/api/projects')).status, 401);
    assert.equal((await secondSession.call('/api/projects')).status, 401);
    assert.equal((await login(member, 'member@example.test', 'Member new passphrase!')).status, 401);
    await admin.call(`/api/admin/accounts/${id}/status`, 'PATCH', { active: true });
    await login(member, 'member@example.test', 'Member new passphrase!');
    await admin.call(`/api/admin/accounts/${id}/password`, 'PATCH', { password: 'Reset passphrase now!' });
    assert.equal((await member.call('/api/projects')).status, 401);
    assert.equal((await login(member, 'member@example.test', 'Reset passphrase now!')).data.user.mustChangePassword, true);
    assert.equal((await admin.call('/api/admin/accounts/1/status', 'PATCH', { active: false })).status, 403);
    assert.equal((await admin.call('/api/admin/accounts/1/password', 'PATCH', { password: PASS })).status, 403);
  } finally { await app.close(); }
});

test('shared project CRUD, member parity, filters, archive/restore, concurrency and audit', async () => {
  const { app, client } = await start();
  try {
    const admin = client(), member = client(); await login(admin);
    await admin.call('/api/admin/settings', 'PATCH', { registrationEnabled: true }); await member.call('/api/session');
    await member.call('/api/auth/register', 'POST', { name: 'Member', email: 'm@example.test', password: PASS, confirm: PASS });
    const fields = { name: 'Team launch', description: '<script>alert(1)</script>', objective: 'Reduce handoffs', status: 'Planning', dueDate: '2027-02-01' };
    assert.equal((await member.call('/api/projects', 'POST', { ...fields, name: '' })).status, 400);
    assert.equal((await member.call('/api/projects', 'POST', { ...fields, dueDate: '2027-02-30' })).status, 400);
    assert.equal((await member.call('/api/projects', 'POST', { ...fields, status: 'Fake' })).status, 400);
    const created = await member.call('/api/projects', 'POST', fields), id = created.data.project.id;
    assert.equal(created.status, 201); assert.equal(created.data.project.creator, 'Member');
    const visible = await admin.call('/api/projects?q=Team'); assert.equal(visible.data.projects.length, 1);
    assert.equal((await admin.call('/api/projects?status=Archived')).data.projects.length, 0);
    assert.equal((await admin.call(`/api/projects/${id}`, 'PATCH', { ...fields, status: 'Active', version: 1 })).status, 200);
    assert.equal((await member.call(`/api/projects/${id}`, 'PATCH', { ...fields, version: 1 })).status, 409);
    const archive = await member.call(`/api/projects/${id}`, 'PATCH', { ...fields, status: 'Archived', version: 2 }); assert.equal(archive.status, 200);
    const restored = await admin.call(`/api/projects/${id}`, 'PATCH', { ...fields, status: 'Active', version: 3 }); assert.equal(restored.status, 200);
    const detail = await member.call(`/api/projects/${id}`); assert.equal(detail.data.activity.length, 4);
    assert.equal(detail.data.project.description, fields.description);
    assert.equal((await member.call(`/api/projects/${id}`, 'DELETE', { confirmName: 'wrong', version: 4 })).status, 400);
    assert.equal((await member.call(`/api/projects/${id}`, 'DELETE', { confirmName: fields.name, version: 4 })).status, 200);
    assert.equal((await admin.call(`/api/projects/${id}`)).status, 404);
    assert.equal(app.db.prepare("SELECT COUNT(*) AS n FROM audit WHERE event='Project deleted'").get().n, 1);
  } finally { await app.close(); }
});

test('session expiry, throttling, malformed JSON and secure cookie mode', async () => {
  let clock = 100000;
  const { app, client, base } = await start({ now: () => clock, secure: true });
  try {
    const c = client(); const s = await c.call('/api/session'); assert.match(s.headers.get('set-cookie'), /Secure/);
    await login(c); clock += 43201;
    assert.equal((await c.call('/api/projects')).status, 401);
    const fresh = client(); await fresh.call('/api/session');
    for (let i = 0; i < 10; i++) assert.equal((await fresh.call('/api/auth/login', 'POST', { email: 'missing@example.test', password: 'wrong' })).status, 401);
    const limited = await fresh.call('/api/auth/login', 'POST', { email: 'missing@example.test', password: 'wrong' });
    assert.equal(limited.status, 429); assert.equal(limited.headers.get('retry-after'), '900');
    const invalid = await fetch(base + '/api/auth/login', { method: 'POST', headers: { Cookie: fresh.cookie, 'X-CSRF-Token': fresh.csrf, 'Content-Type': 'application/json' }, body: '{bad' });
    assert.equal(invalid.status, 400);
  } finally { await app.close(); }
});

test('database restart retains projects and registration state without bootstrap credentials', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'slate-restart-')), file = join(folder, 'db.sqlite');
  let first, second;
  try {
    first = await start({ database: file }); const c = first.client(); await login(c);
    await c.call('/api/admin/settings', 'PATCH', { registrationEnabled: true });
    await c.call('/api/projects', 'POST', { name: 'Persistent', description: '', objective: '', status: 'Active' });
    await first.app.close(); first = null;
    second = await start({ database: file, adminEmail: '', adminPassword: '' });
    const next = second.client(); await login(next);
    assert.equal((await next.call('/api/projects')).data.projects[0].name, 'Persistent');
    assert.equal((await next.call('/api/session')).data.registrationEnabled, true);
  } finally { if (first) await first.app.close(); if (second) await second.app.close(); rmSync(folder, { recursive: true }); }
});

test('discovery schema, evidence requirements, ranking math and ties', () => {
  const d = discoveryFixture();
  validateDiscovery(d);
  for (let step = 1; step <= 7; step++) assert.deepEqual(issues(d, step), []);
  assert.equal(ranking(d)[0].score, 4.05);
  d.weights.fit = 24; assert.equal(ranking(d)[0].score, null);
  d.weights.fit = 25; d.scores[0].evidenceIds = []; assert.equal(ranking(d)[0].score, null);
  d.scores[0].evidenceIds = ['missing']; assert.throws(() => validateDiscovery(d), /Evidence/);
  d.scores[0].evidenceIds = ['ev0']; d.evidence[0].url = 'javascript:alert(1)'; assert.throws(() => validateDiscovery(d), /HTTP/);
  d.evidence[0].url = 'https://example.com'; d.evidence[0].date = '2026-02-30'; assert.throws(() => validateDiscovery(d), /date/);
  assert.throws(() => validateDiscovery({ ...emptyDiscovery(), ideas: [null] }), /fields/);
  assert.throws(() => validateDiscovery({ ...emptyDiscovery(), unexpected: true }), /fields/);
});

test('shared discovery completes steps once and rejects changes to completed steps', async () => {
  const { app, client } = await start();
  try {
    const admin = client(), member = client(), guest = client(); await login(admin);
    await admin.call('/api/admin/settings', 'PATCH', { registrationEnabled: true }); await member.call('/api/session');
    await member.call('/api/auth/register', 'POST', { name: 'Researcher', email: 'research@example.test', password: PASS, confirm: PASS });
    const created = await member.call('/api/projects', 'POST', { name: 'Discovery project', objective: 'Find a market' });
    assert.equal(created.status, 201); // No status or due date needed.
    const id = created.data.project.id, path = `/api/projects/${id}/discovery`;
    await guest.call('/api/session'); assert.equal((await guest.call(path)).status, 401);
    assert.equal((await member.call('/api/projects/999/discovery')).status, 404);
    const initial = await member.call(path); assert.equal(initial.data.version, 0);
    assert.equal((await member.call(path, 'PUT', { version: 0, data: emptyDiscovery(), completeStep: 1 })).status, 400);
    const d = discoveryFixture();
    d.challenges.push({ id: 'blocker', segmentId: 'seg1', claim: 'Count scope', problem: 'Does not match population', severity: 'High', required: 'Direct count', owner: 'Analyst', state: 'Open', resolution: '', evidenceIds: [] });
    assert.equal((await member.call(path, 'PUT', { version: 0, data: d }, { 'X-CSRF-Token': '' })).status, 403);
    assert.equal((await member.call(path, 'PUT', { version: 0, data: d, completeStep: 7 })).status, 400);
    let version = 0;
    for (let step = 1; step <= 7; step++) {
      if (step === 6) {
        assert.equal((await member.call(path, 'PUT', { version, data: d, completeStep: step })).status, 400);
        d.challenges[0].state = 'Resolved';
        assert.equal((await member.call(path, 'PUT', { version, data: d, completeStep: step })).status, 400);
        d.challenges[0].resolution = 'Verified units'; d.challenges[0].evidenceIds = ['ev0'];
      }
      const saved = await member.call(path, 'PUT', { version, data: d, completeStep: step });
      assert.equal(saved.status, 200, saved.data.error); version = saved.data.version;
      assert.equal(saved.data.data.completed.length, step);
      assert.equal((await member.call(path, 'PUT', { version, data: d, completeStep: step })).status, 409);
      const changed = structuredClone(d);
      const keys = ['brief', 'ideas', 'segments', 'evidence', 'scores', 'reviews', 'commitment'];
      if (step === 1) changed.brief.goal = 'Changed locked goal';
      else if (step === 7) changed.commitment.lead = 'Changed locked lead';
      else {
        const fields = { 2: 'reason', 3: 'problem', 4: 'claim', 5: 'reason', 6: 'notes' };
        changed[keys[step - 1]][0][fields[step]] = 'Changed locked text';
      }
      // Client cannot unlock by changing its completed array.
      changed.completed = [];
      assert.equal((await admin.call(path, 'PUT', { version, data: changed })).status, 409);
    }
    assert.equal((await admin.call(path)).data.data.completed.length, 7);
    assert.equal((await admin.call('/api/projects')).data.projects.find(p => p.id === id).discoveryCompleted, 7);
    assert.equal((await member.call(path, 'PUT', { version: version - 1, data: d })).status, 409);
    const unchanged = await admin.call(path, 'PUT', { version, data: d });
    assert.equal(unchanged.status, 200);
    assert.equal(unchanged.data.data.completed.length, 7);
    const deleted = await member.call(`/api/projects/${id}`, 'DELETE', { confirmName: 'Discovery project', version: 1 }); assert.equal(deleted.status, 200);
    assert.equal(app.db.prepare('SELECT COUNT(*) AS n FROM discovery').get().n, 0);
  } finally { await app.close(); }
});

test('reopening preserves answers, unlocks that step and later steps, and supports completing again', async () => {
  const { app, client } = await start();
  try {
    const c = client(), guest = client(); await login(c); await guest.call('/api/session');
    const project = (await c.call('/api/projects', 'POST', { name: 'Reopen workflow' })).data.project;
    const path = `/api/projects/${project.id}/discovery`;
    let record = { version: 0, data: discoveryFixture() };
    for (let step = 1; step <= 7; step++) record = (await c.call(path, 'PUT', { version: record.version, data: record.data, completeStep: step })).data;
    const before = structuredClone(record.data);
    const request = { version: record.version, reopenStep: 3 };
    assert.equal((await guest.call(path, 'PATCH', request)).status, 401);
    assert.equal((await c.call(path, 'PATCH', request, { 'X-CSRF-Token': '' })).status, 403);
    assert.equal((await c.call(path, 'PATCH', { ...request, reopenStep: 8 })).status, 400);
    assert.equal((await c.call(path, 'PATCH', { ...request, data: before })).status, 400);
    assert.equal((await c.call(path, 'PATCH', { ...request, version: 0 })).status, 409);
    const reopened = await c.call(path, 'PATCH', request);
    assert.equal(reopened.status, 200);
    record = reopened.data;
    assert.deepEqual(record.data, { ...before, completed: [1, 2] });
    assert.equal(record.version, request.version + 1);
    assert.equal((await c.call(path, 'PATCH', { version: record.version, reopenStep: 3 })).status, 409);
    const lockedEdit = structuredClone(record.data); lockedEdit.brief.goal = 'Still locked';
    assert.equal((await c.call(path, 'PUT', { version: record.version, data: lockedEdit })).status, 409);
    record.data.segments[0].problem = 'Revised workflow';
    assert.equal((await c.call(path, 'PUT', { version: record.version, data: record.data, completeStep: 4 })).status, 400);
    const saved = await c.call(path, 'PUT', { version: record.version, data: record.data });
    assert.equal(saved.status, 200); record = saved.data;
    for (let step = 3; step <= 7; step++) {
      const completed = await c.call(path, 'PUT', { version: record.version, data: record.data, completeStep: step });
      assert.equal(completed.status, 200); record = completed.data;
    }
    assert.equal(record.data.segments[0].problem, 'Revised workflow');
    assert.deepEqual(record.data.completed, [1, 2, 3, 4, 5, 6, 7]);
    assert.equal(app.db.prepare("SELECT COUNT(*) AS n FROM audit WHERE event='Discovery step reopened'").get().n, 1);
    record = (await c.call(path, 'PATCH', { version: record.version, reopenStep: 1 })).data;
    assert.deepEqual(record.data.completed, []);
    assert.equal((await c.call(`/api/projects/${project.id}/agents`, 'POST', { purpose: 'brief-field', field: 'offering', context: {} })).status, 200);
  } finally { await app.close(); }
});

test('discovery survives database restart and password gates apply', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'slate-discovery-')), file = join(folder, 'db.sqlite');
  let first, second;
  try {
    first = await start({ database: file }); const c = first.client(); await login(c);
    const p = (await c.call('/api/projects', 'POST', { name: 'Persist discovery' })).data.project;
    const path = `/api/projects/${p.id}/discovery`;
    assert.equal((await c.call(path, 'PUT', { version: 0, data: discoveryFixture(), completeStep: 1 })).status, 200);
    await c.call('/api/admin/accounts', 'POST', { name: 'New member', email: 'new@example.test', password: PASS });
    const invited = first.client(); await login(invited, 'new@example.test', PASS);
    assert.equal((await invited.call(path)).status, 428);
    await first.app.close(); first = null;
    second = await start({ database: file, adminEmail: '', adminPassword: '' });
    const after = second.client(); await login(after);
    const loaded = await after.call(path);
    assert.equal(loaded.data.version, 1); assert.equal(loaded.data.data.brief.offering, 'Invoice matching service');
    assert.deepEqual(loaded.data.data.completed, [1]);
  } finally { if (first) await first.app.close(); if (second) await second.app.close(); rmSync(folder, { recursive: true }); }
});