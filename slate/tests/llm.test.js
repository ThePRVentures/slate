import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLLMService } from '../server/llm.js';
import { createProviders, parseEvents, ProviderError } from '../server/llm-providers.js';

test('three adapters preserve provider payloads and normalize SSE text', async () => {
  const calls = [];
  const fetcher = async (url, options) => {
    calls.push({ url, ...options });
    if (url.includes('groq')) return new Response(JSON.stringify({ choices: [{ message: { content: 'Groq output' }, finish_reason: 'stop' }] }));
    if (url.includes('notrack')) return new Response('data: {"type":"delta","chunk":"No"}\r\n\r\ndata:{"type":"delta","chunk":"Track"}\r\n\r\ndata: {"type":"done"}\r\n\r\n');
    return new Response('event: text\ndata: {"chunk":"Book"}\n\nevent: text\ndata: {"chunk":"Witch"}\n\nevent: done\ndata: {}\n\n');
  };
  const providers = createProviders({ GROQ_API_KEY: 'test-key', SLATE_NOTRACK_ENABLED: '1', SLATE_BOOKWITCH_ENABLED: '1' }, fetcher);
  assert.deepEqual(providers.map(p => p.name), ['groq', 'notrack', 'bookwitch']);
  const outputs = [];
  for (const p of providers) outputs.push(await p.execute('Input', 'Instructions', new AbortController().signal));
  assert.deepEqual(outputs, ['Groq output', 'NoTrack', 'BookWitch']);
  assert.equal(calls[0].headers.Authorization, 'Bearer test-key');
  assert.deepEqual(JSON.parse(calls[0].body).messages, [{ role: 'system', content: 'Instructions' }, { role: 'user', content: 'Input' }]);
  assert.equal(JSON.parse(calls[1].body).user_input, 'Instructions\n\nInput');
  assert.equal(JSON.parse(calls[2].body).messages[0].content, 'Instructions\n\nInput');
  assert.equal(calls[0].redirect, 'error');
  assert.equal(createProviders({}).length, 0);
});

test('SSE rejects partial, malformed, gated and failed generations', () => {
  assert.throws(() => parseEvents('data: {"type":"delta","chunk":"partial"}\n\n', 'notrack'), /incomplete_stream/);
  assert.throws(() => parseEvents('data: {bad}\n\n', 'notrack'), /invalid_event/);
  assert.throws(() => parseEvents('event: gate\ndata: {}\n\n', 'bookwitch'), /access_required/);
  assert.throws(() => parseEvents('data: {"type":"error","code":"secret"}\n\n', 'notrack'), /provider_error/);
});

test('fallback retries failed providers on each new request and recovers immediately', async () => {
  let healthy = false;
  const service = createLLMService({ providers: [
    { name: 'first', concurrency: 1, execute: async () => { if (!healthy) throw new Error('sensitive upstream details'); return 'Recovered'; } },
    { name: 'empty', concurrency: 1, execute: async () => ' ' },
    { name: 'last', concurrency: 1, execute: async () => 'Result' },
  ] });
  for (let i = 0; i < 3; i++) assert.deepEqual(await service.processText('Text'), { output: 'Result', provider: 'last' });
  assert.equal(service.health()[0].available, true);
  await service.processText('Text'); assert.equal(service.health()[0].requests, 4);
  healthy = true;
  assert.equal((await service.processText('Text')).output, 'Recovered');
  assert.equal(service.health()[0].failures, 0);
  assert.ok(!JSON.stringify(service.health()).includes('sensitive'));
  service.close();
});

test('queues cap concurrency and cancellation releases waiting callers', async () => {
  let finish;
  const service = createLLMService({ providers: [{ name: 'slow', concurrency: 1, execute: () => new Promise(resolve => { finish = resolve; }) }] });
  const first = service.processText('First');
  await new Promise(resolve => setImmediate(resolve));
  const cancelled = new AbortController();
  const second = service.processText('Second', { signal: cancelled.signal });
  assert.equal(service.health()[0].active, 1); assert.equal(service.health()[0].queued, 1);
  cancelled.abort(); await assert.rejects(second, /cancelled/);
  assert.equal(service.health()[0].queued, 0);
  finish('Done'); await first; assert.equal(service.health()[0].active, 0);
  service.close();
});

test('timeout falls back; validation and safe configuration errors', async () => {
  const service = createLLMService({ attemptMs: 10, providers: [
    { name: 'slow', concurrency: 1, execute: (input, system, signal) => new Promise((resolve, reject) => signal.addEventListener('abort', () => reject(new ProviderError('timeout')), { once: true })) },
    { name: 'fast', concurrency: 1, execute: async () => 'Fallback' },
  ] });
  assert.equal((await service.processText('Text')).output, 'Fallback');
  await assert.rejects(service.processText(''), e => e.status === 400);
  await assert.rejects(service.processText('x'.repeat(20001)), e => e.status === 400);
  await assert.rejects(service.processText('x', { system: 42 }), e => e.status === 400);
  const unconfigured = createLLMService({ providers: [] });
  await assert.rejects(unconfigured.processText('Hello'), e => e.status === 503);
  service.close(); unconfigured.close();
});

test('provider HTTP failures, oversized bodies and Groq truncation are not accepted', async () => {
  for (const response of [new Response('private error', { status: 403 }), new Response('x'.repeat(1048577)), new Response(JSON.stringify({ choices: [{ finish_reason: 'length', message: { content: 'Partial' } }] }))]) {
    const [provider] = createProviders({ GROQ_API_KEY: 'test-key' }, async () => response);
    await assert.rejects(provider.execute('Hi', '', new AbortController().signal), ProviderError);
  }
});

test('direct provider tests always make fresh attempts without fallback', async () => {
  const calls = [];
  const service = createLLMService({ providers: [
    { name: 'groq', concurrency: 1, execute: async () => { calls.push('groq'); throw new ProviderError('http_429'); } },
    { name: 'notrack', concurrency: 1, execute: async () => { calls.push('notrack'); return 'OK'; } },
  ] });
  await assert.rejects(service.processText('Test', { provider: 'groq' }), e => e.status === 503);
  assert.deepEqual(calls, ['groq']);
  await assert.rejects(service.processText('Test', { provider: 'groq' }), e => e.status === 503);
  assert.deepEqual(calls, ['groq', 'groq']);
  assert.equal((await service.processText('Test', { provider: 'notrack' })).output, 'OK');
  await assert.rejects(service.processText('Test', { provider: 'bookwitch' }), /not configured/);
  service.close();
});

test('provider rate limits fall back in order without resubmitting the user turn', async () => {
  const calls = [];
  const service = createLLMService({ providers: [
    { name: 'groq', concurrency: 1, execute: async input => { calls.push(['groq', input]); throw new ProviderError('http_429'); } },
    { name: 'notrack', concurrency: 1, execute: async input => { calls.push(['notrack', input]); throw new ProviderError('http_429'); } },
    { name: 'bookwitch', concurrency: 1, execute: async input => { calls.push(['bookwitch', input]); return 'Follow-up'; } },
  ] });
  try {
    assert.deepEqual(await service.processText('2'), { output: 'Follow-up', provider: 'bookwitch' });
    assert.deepEqual(calls, [['groq', '2'], ['notrack', '2'], ['bookwitch', '2']]);
    assert.equal(service.health()[0].lastError, 'http_429');
    await service.processText('Next answer');
    assert.deepEqual(calls.at(-1), ['bookwitch', 'Next answer']);
    assert.equal(calls.length, 6);
    assert.equal(service.health()[0].cooldownSeconds, 0);
  } finally { service.close(); }
});