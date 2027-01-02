# Reusable LLM text processing

For the persistent Step 1 field-interview UI and reusable agent runtime, see `E:\businesscopilit\slate\AGENTS.md`. That feature explicitly stores private interview messages and memory; the stateless text endpoint described here continues not to retain input/output content.

Slate uses native Node.js `fetch` and the supplied provider protocols. No Python process or additional packages are required. The old `E:\businesscopilit\llmprovider.py` router and the three unused Python provider files have been removed. Their replacements are `E:\businesscopilit\slate\server\llm.js` and `E:\businesscopilit\slate\server\llm-providers.js`. Provider credentials are configured only through server-side environment variables.

## Configure

Edit `E:\businesscopilit\slate\.env`, then restart Slate:

```dotenv
GROQ_API_KEY=""
SLATE_GROQ_MODEL="qwen/qwen3.8-27b"
SLATE_NOTRACK_ENABLED=0
SLATE_BOOKWITCH_ENABLED=0
```

Set a new valid Groq key. The key in the supplied source was exposed and should be revoked/rotated, not reused. The model name is preserved from that source; its availability is not verified. Set `SLATE_GROQ_MODEL` to an actual model enabled for your Groq account if necessary.

Enable NoTrack and/or BookWitch with `1` only if you have permission to use their endpoints and approve sending prompts to them. These adapters use the internal website endpoints supplied in the Python files, not guaranteed public APIs. They do not bypass signup gates, authentication, or quotas. Each call is independent; no cross-user conversation or cookie history is shared.

Enabled providers are attempted in this order: **Groq → NoTrack → BookWitch**. A failure can cause the same text to be sent to another enabled provider. Do not send sensitive information without authorization. There are no automatic calls on startup or background billable health probes.

## From any React action

Import `processText` from `E:\businesscopilit\slate\src\llm.js` using your module's relative import path:

```javascript
import { processText } from './llm';

const controller = new AbortController();
const { output, provider } = await processText(
  'Our team implements invoice matching for finance departments.',
  {
    system: 'Rewrite the supplied text as a concise offering statement. Do not invent facts.',
    signal: controller.signal,
  },
);
```

Call it from an explicit user action, handle rejected promises in that action's error UI, and show `output` as text. `controller.abort()` cancels a pending request. No buttons are wired to generation automatically in this change. Output is not applied to project fields or marked as verified research. Users should review it before choosing to save.

## API

Administrators can open **Accounts & access → LLM providers** to inspect all three providers, refresh configuration and queue status, test a single provider, or **Test all configured** sequentially. Tests send only the fixed prompt “Reply with one word: OK”; they do not send project content. Each test uses the named provider without fallback and obeys queue, concurrency and timeout limits without local cooldowns or request-count quotas. Results show pass/fail, response text or a sanitized error, elapsed milliseconds and the local test time. They are displayed for the current page visit only. Tests may consume quota or incur charges. A passed test means a non-empty completed response was received, not that its contents are accurate.

The test endpoint is `POST /api/admin/llm/test` with `{ "provider": "groq" }` (also accepts `notrack` or `bookwitch`). It requires administrator access and CSRF protection. Credentials are never returned to the browser; configuration remains in `E:\businesscopilit\slate\.env` and takes effect after server restart.

`POST /api/llm/process`

```json
{"input":"Text to process","system":"Optional instructions"}
```

Returns `{ "output": "Generated text", "provider": "groq" }` on success. Uses the existing session cookie, CSRF token, active-account checks and temporary-password gate. The client helper handles those headers through Slate's existing API helper. Both admins and members may call it. Provider URLs, keys and models cannot be overridden by browser requests.

`GET /api/llm/health` is admin-only and reports configuration-based availability, active/queued counts, failures and last errors (the compatibility cooldownSeconds value is always zero). It does **not** claim remote reachability until real requests are made.

For server code, create one `createLLMService()` instance and call its `processText(input, { system, signal })`. Reuse the instance to preserve queue and concurrency controls, and call `close()` during shutdown. Slate already manages one instance per server.

## Limits and failure behavior

- Input: 1–20,000 characters; instructions: at most 4,000 characters. Existing JSON body byte limits still apply.
- Provider concurrency: Groq 5, NoTrack 3, BookWitch 2; at most 20 queued requests per provider.
- API: one active call per user. There is no Slate-imposed AI request-count quota. Login/password limits remain unchanged. Upstream provider quotas still apply; an HTTP 429 triggers fallback to the next configured provider, not repeated requests to that provider within the same call.
- 30-second provider attempt timeout; 90-second total deadline including queue time.
- No local provider cooldown: each new user request tries configured providers again in order. Each provider is attempted at most once per text-processing call; this is not an infinite retry loop. No automatic background polling or retries occur.
- Maximum upstream response: 1 MiB; returned output: at most 100,000 characters.
- Malformed, empty, truncated and incomplete SSE responses fail rather than being saved as successful output. No streaming response is exposed to the browser; provider streams are collected into one output string.
- Upstream error bodies, keys, input and generated text are not logged or persisted by Slate. Audit records retain only the successful provider name. External services may retain data under their own policies.

## Validation

Run `npm test` from `E:\businesscopilit\slate`. Tests cover adapter payloads, SSE parsing, fallback, immediate retry after failure, queue cancellation, timeouts, response bounds and API authorization/CSRF gates using mocked providers. No paid or live external generation is required by tests. External service availability, account access and the supplied model name have not been live-verified.