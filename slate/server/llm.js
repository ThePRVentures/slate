import { createProviders, ProviderError } from './llm-providers.js';

export class LLMError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export function validateLLMInput(input, system = '') {
  if (typeof input !== 'string' || !input.trim() || input.length > 20000) throw new LLMError(400, 'Enter input text of 1–20,000 characters.');
  if (typeof system !== 'string' || system.length > 4000) throw new LLMError(400, 'Instructions must be text of at most 4,000 characters.');
}

function acquire(slot, signal) {
  if (signal.aborted) return Promise.reject(new LLMError(499, 'LLM request cancelled.'));
  if (slot.active < slot.provider.concurrency) { slot.active++; return Promise.resolve(); }
  if (slot.waiters.length >= 20) return Promise.reject(new ProviderError('queue_full'));
  return new Promise((resolve, reject) => {
    const waiter = { resolve: () => { signal.removeEventListener('abort', abort); slot.active++; resolve(); } };
    const abort = () => { slot.waiters = slot.waiters.filter(w => w !== waiter); reject(new LLMError(499, 'LLM request cancelled.')); };
    signal.addEventListener('abort', abort, { once: true });
    slot.waiters.push(waiter);
  });
}
function release(slot) { slot.active--; slot.waiters.shift()?.resolve(); }

export function createLLMService({ providers = createProviders(), attemptMs = 30000, totalMs = 90000, now = Date.now } = {}) {
  const shutdown = new AbortController();
  const slots = providers.map(provider => ({ provider, active: 0, waiters: [], failures: 0, cooldownUntil: 0, requests: 0, lastError: null }));
  return {
    // This is the reusable backend text-in/text-out entry point.
    async processText(input, { system = '', signal, provider } = {}) {
      validateLLMInput(input, system);
      if (provider && !slots.some(s => s.provider.name === provider)) throw new LLMError(503, 'This provider is not configured or enabled. Update server configuration and restart.');
      if (!slots.length) throw new LLMError(503, 'No LLM providers configured. Ask your administrator.');
      const deadline = new AbortController();
      const timer = setTimeout(() => deadline.abort(), totalMs);
      const combined = AbortSignal.any([shutdown.signal, deadline.signal, ...(signal ? [signal] : [])]);
      try {
        for (const slot of slots) {
          if (provider && slot.provider.name !== provider) continue;
          if (combined.aborted) break;
          if (slot.cooldownUntil > now()) continue;
          let acquired = false, attemptTimer;
          try {
            await acquire(slot, combined); acquired = true;
            if (combined.aborted) break;
            if (slot.cooldownUntil > now()) continue;
            const attempt = new AbortController();
            attemptTimer = setTimeout(() => attempt.abort(), attemptMs);
            slot.requests++;
            const output = await slot.provider.execute(input, system, AbortSignal.any([combined, attempt.signal]));
            if (combined.aborted || attempt.signal.aborted) throw new ProviderError('timeout');
            if (typeof output !== 'string' || !output.trim()) throw new ProviderError('empty_response');
            if (output.length > 100000) throw new ProviderError('output_too_large');
            slot.failures = 0; slot.cooldownUntil = 0; slot.lastError = null;
            return { output, provider: slot.provider.name };
          } catch (error) {
            if (combined.aborted) break;
            slot.failures++;
            slot.lastError = error instanceof ProviderError ? error.code : 'request_failed';
            const cooldown = slot.lastError === 'http_429' ? 300000 : slot.failures >= 5 ? 300000 : slot.failures >= 3 ? 60000 : 0;
            slot.cooldownUntil = now() + cooldown;
          } finally { clearTimeout(attemptTimer); if (acquired) release(slot); }
        }
        if (signal?.aborted || shutdown.signal.aborted) throw new LLMError(499, 'LLM request cancelled.');
        if (deadline.signal.aborted) throw new LLMError(504, 'LLM processing timed out. Please try again.');
        throw new LLMError(503, 'LLM providers are unavailable or cooling down. Please try again later.');
      } finally { clearTimeout(timer); }
    },
    health() {
      return slots.map(s => ({ provider: s.provider.name, active: s.active, queued: s.waiters.length,
        available: s.cooldownUntil <= now(), requests: s.requests, failures: s.failures,
        cooldownSeconds: Math.max(0, Math.ceil((s.cooldownUntil - now()) / 1000)), lastError: s.lastError }));
    },
    close() { shutdown.abort(); },
  };
}