// Native Node adapters ported from the supplied Python providers.
const MAX_RESPONSE_BYTES = 1024 * 1024;
export class ProviderError extends Error {
  constructor(code) { super(code); this.name = 'ProviderError'; this.code = code; }
}

async function readText(response) {
  if (!response.ok) {
    await response.body?.cancel();
    throw new ProviderError(`http_${response.status}`);
  }
  if (!response.body) throw new ProviderError('empty_response');
  const reader = response.body.getReader(), decoder = new TextDecoder();
  let size = 0, text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_RESPONSE_BYTES) throw new ProviderError('response_too_large');
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } finally { await reader.cancel().catch(() => {}); reader.releaseLock(); }
}

// Parse complete SSE frames, including CRLF and multiline data. Never return a
// partial generation as success if the stream ends without its completion event.
export function parseEvents(text, provider) {
  let output = '', finished = false;
  for (const block of text.replaceAll('\r\n', '\n').replaceAll('\r', '\n').split('\n\n')) {
    let event = '', data = [];
    for (const line of block.split('\n')) {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      if (line.startsWith('data:')) data.push(line.slice(5).replace(/^ /, ''));
    }
    if (!data.length) continue;
    const raw = data.join('\n');
    if (raw === '[DONE]') { finished = true; break; }
    let payload;
    try { payload = JSON.parse(raw); } catch { throw new ProviderError('invalid_event'); }
    const type = provider === 'notrack' ? payload?.type : event;
    if (type === 'error' || type === 'gate') throw new ProviderError(type === 'gate' ? 'access_required' : 'provider_error');
    if (type === 'done') { finished = true; break; }
    if (type === 'delta' || type === 'text') {
      if (typeof payload?.chunk !== 'string') throw new ProviderError('invalid_chunk');
      output += payload.chunk;
    }
  }
  if (!finished) throw new ProviderError('incomplete_stream');
  return output;
}

export function createProviders(env = process.env, fetcher = fetch) {
  const request = async (url, payload, headers, signal) => readText(await fetcher(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(payload), signal, redirect: 'error',
  }));
  const providers = [];
  if (env.GROQ_API_KEY?.trim()) providers.push({
    name: 'groq', concurrency: 5,
    async execute(input, system, signal) {
      const raw = await request('https://api.groq.com/openai/v1/chat/completions', {
        model: env.SLATE_GROQ_MODEL || 'qwen/qwen3.8-27b',
        messages: [...(system ? [{ role: 'system', content: system }] : []), { role: 'user', content: input }],
        temperature: 0.7, max_tokens: 4096,
      }, { Authorization: `Bearer ${env.GROQ_API_KEY}` }, signal);
      let result;
      try { result = JSON.parse(raw); } catch { throw new ProviderError('invalid_json'); }
      if (result.choices?.[0]?.finish_reason === 'length') throw new ProviderError('output_truncated');
      const output = result.choices?.[0]?.message?.content;
      if (typeof output !== 'string') throw new ProviderError('invalid_response');
      return output;
    },
  });
  if (env.SLATE_NOTRACK_ENABLED === '1') providers.push({
    name: 'notrack', concurrency: 3,
    async execute(input, system, signal) {
      const raw = await request('https://notrack.ai/api/dispatch', {
        user_input: system ? `${system}\n\n${input}` : input, mode: 'usual', model: 'C', persona: 'normal',
        max_turns: 1, chat_id: null, attachments: [], regenerate: false, edit: false, edit_mid: null, via: 'enter',
      }, { Accept: 'text/event-stream', Origin: 'https://notrack.ai', Referer: 'https://notrack.ai/chat' }, signal);
      return parseEvents(raw, 'notrack');
    },
  });
  if (env.SLATE_BOOKWITCH_ENABLED === '1') providers.push({
    name: 'bookwitch', concurrency: 2,
    async execute(input, system, signal) {
      const raw = await request('https://bookwitch.io/api/v1/tools/chat', {
        messages: [{ role: 'user', content: system ? `${system}\n\n${input}` : input }],
      }, { Accept: 'text/event-stream', Origin: 'https://bookwitch.io', Referer: 'https://bookwitch.io/tools/uncensored-ai-chat' }, signal);
      return parseEvents(raw, 'bookwitch');
    },
  });
  return providers;
}