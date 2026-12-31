import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createSlate } from '../server/app.js';
import { openDatabase } from '../server/database.js';
import { verifyPassword } from '../server/security.js';

const ADMIN = 'admin@example.test', PASS = 'Admin passphrase 123!';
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