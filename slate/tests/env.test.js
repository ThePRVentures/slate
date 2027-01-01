import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';

const root = fileURLToPath(new URL('../', import.meta.url));

test('dev and start load .env with the native Node flag', () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.scripts.dev, 'node --env-file=.env server/index.js --dev');
  assert.equal(pkg.scripts.start, 'node --env-file=.env server/index.js');
  const example = readFileSync(join(root, '.env.example'), 'utf8');
  assert.ok(example.includes('SLATE_ADMIN_PASSWORD=""'));
  assert.ok(!/^\s*VITE_\w*\s*=/m.test(example));
});

test('startup reads file credentials, hashes them, supports restart and does not expose secrets', { timeout: 20000 }, async () => {
  const folder = mkdtempSync(join(tmpdir(), 'slate-env-'));
  const envPath = join(folder, '.env');
  const password = 'File-only password # 123!';
  const childEnv = { ...process.env };
  for (const key of Object.keys(childEnv)) if (key.startsWith('SLATE_')) delete childEnv[key];
  let child;
  async function stop() {
    if (child && child.exitCode === null) {
      const exited = once(child, 'exit'); child.kill(); await exited;
    }
    child = null;
  }
  async function boot() {
    child = spawn(process.execPath, ['--env-file=.env', join(root, 'server/index.js')], { cwd: folder, env: childEnv, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '', errors = '';
    return await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Environment startup timed out')), 10000);
      child.stderr.on('data', b => { errors += b.toString(); });
      child.stdout.on('data', b => {
        output += b.toString();
        const match = output.match(/http:\/\/localhost:(\d+)/);
        if (match) { clearTimeout(timer); resolve({ base: `http://127.0.0.1:${match[1]}`, output: () => output + errors }); }
      });
      child.on('error', error => { clearTimeout(timer); reject(error); });
      child.on('exit', code => { clearTimeout(timer); reject(new Error('Server stopped: ' + code + ' ' + errors)); });
    });
  }
  async function login(base) {
    const session = await fetch(base + '/api/session');
    const cookie = session.headers.get('set-cookie').split(';')[0];
    const { csrf } = await session.json();
    return fetch(base + '/api/auth/login', { method: 'POST', headers: {
      Cookie: cookie, 'X-CSRF-Token': csrf, 'Content-Type': 'application/json',
    }, body: JSON.stringify({ email: 'file-admin@example.test', password }) });
  }
  try {
    const config = `SLATE_ADMIN_EMAIL=file-admin@example.test\nSLATE_ADMIN_PASSWORD="${password}"\nSLATE_PORT=0\nSLATE_COOKIE_SECURE=0\nSLATE_DATABASE="${join(folder, 'test.sqlite').replaceAll('\\', '/')}"\n`;
    writeFileSync(envPath, config);
    const first = await boot();
    const response = await login(first.base);
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.user.email, 'file-admin@example.test');
    assert.equal(result.user.role, 'admin');
    assert.equal(result.registrationEnabled, false);
    assert.ok(!first.output().includes(password));
    const leak = await fetch(first.base + '/.env');
    assert.ok(!(await leak.text()).includes(password));
    await stop();
    // File changes do not reset an existing admin password.
    writeFileSync(envPath, config.replace(password, 'Different file password 123!'));
    const second = await boot();
    assert.equal((await login(second.base)).status, 200);
    await stop();
    // Operating-system overrides retain Node's documented precedence.
    const check = spawnSync(process.execPath, ['--env-file=.env', '-e', 'process.stdout.write(process.env.SLATE_PORT)'], {
      env: { ...childEnv, SLATE_PORT: '3456' }, encoding: 'utf8', cwd: folder,
    });
    assert.equal(check.status, 0); assert.equal(check.stdout, '3456');
  } finally {
    await stop();
    rmSync(folder, { recursive: true });
  }
});