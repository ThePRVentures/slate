import { api } from './api';

// Call only in response to an explicit user action. Input is sent to configured
// external providers, including fallback providers. Review output before saving.
export async function processText(input, { system = '', signal } = {}) {
  return api('/llm/process', { method: 'POST', body: { input, system }, signal });
}