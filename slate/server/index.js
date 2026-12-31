import { createSlate } from './app.js';

try {
  const app = await createSlate({ dev: process.argv.includes('--dev'), database: process.env.SLATE_DATABASE });
  const port = Number(process.env.SLATE_PORT || 3000);
  app.server.listen(port, '127.0.0.1', () => console.log(`Slate is running at http://localhost:${app.server.address().port}`));
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => { await app.close(); process.exit(0); });
} catch (error) {
  console.error('Slate could not start:', error.message);
  process.exitCode = 1;
}