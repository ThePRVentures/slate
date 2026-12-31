import assert from 'node:assert/strict';
import { createSlate } from '../server/app.js';

const app = await createSlate({ database: ':memory:', adminEmail: 'admin@example.test', adminPassword: 'Development test password!', dev: true });
try {
  await new Promise(resolve => app.server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  const page = await fetch(base);
  assert.equal(page.status, 200); assert.match(await page.text(), /@vite\/client/);
  const component = await fetch(base + '/src/main.jsx');
  assert.equal(component.status, 200); assert.match(await component.text(), /createRoot/);
  const session = await fetch(base + '/api/session');
  assert.equal(session.status, 200); assert.equal((await session.json()).registrationEnabled, false);
  console.log('PASS same-origin development server: React transforms, Vite client and auth API.');
} finally { await app.close(); }