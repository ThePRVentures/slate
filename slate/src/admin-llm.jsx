import React, { useEffect, useRef, useState } from 'react';
import { api } from './api';
import { ErrorNotice, Loading, LoadError, useResource } from './components';
import { ExpandableText } from './content-overflow';

const PROVIDERS = [
  ['groq', 'Groq', 'Set GROQ_API_KEY and SLATE_GROQ_MODEL in the server .env.'],
  ['notrack', 'NoTrack', 'Set SLATE_NOTRACK_ENABLED=1 only if approved for use.'],
  ['bookwitch', 'BookWitch', 'Set SLATE_BOOKWITCH_ENABLED=1 only if approved for use.'],
];

export function AdminLLM() {
  const [revision, refresh] = useState(0), [results, setResults] = useState({}), [running, setRunning] = useState('');
  const [error, setError] = useState('');
  const controller = useRef(null);
  const resource = useResource('/llm/health', revision);
  useEffect(() => () => controller.current?.abort(), []);
  async function test(names) {
    if (controller.current) return;
    const request = new AbortController(); controller.current = request; setError('');
    try {
      for (const name of names) {
        setRunning(name);
        const result = await api('/admin/llm/test', { method: 'POST', body: { provider: name }, signal: request.signal });
        setResults(previous => ({ ...previous, [name]: { ...result, at: new Date().toLocaleTimeString() } }));
      }
    } catch (e) { if (!request.signal.aborted) setError(e.message); }
    finally { if (!request.signal.aborted) { setRunning(''); refresh(n => n + 1); } controller.current = null; }
  }
  const configured = resource.data?.providers || [];
  return <section className="card admin-llm" aria-label="LLM providers">
    <div className="tool-heading"><h2>LLM providers</h2><div className="llm-actions"><button disabled={!!running || resource.loading} onClick={() => refresh(n => n + 1)}>Refresh status</button><button className="primary" disabled={!!running || resource.loading || !!resource.error || !configured.length} onClick={() => test(PROVIDERS.map(([id]) => id).filter(id => configured.some(p => p.provider === id)))}>Test all configured</button></div></div>
    <p className="hint">Tests send “Reply with one word: OK” to external services and may consume quota or incur charges. Each provider is tested directly, without fallback. No project data is sent.</p>
    <p className="hint">Configuration is read at server startup. Restart after changing .env. Available means eligible to try—not verified healthy. A successful test confirms a non-empty response, not answer accuracy.</p>
    <ErrorNotice message={error} />
    {resource.loading ? <Loading /> : resource.error ? <LoadError error={resource.error} retry={() => refresh(n => n + 1)} /> : <div className="llm-provider-grid">{PROVIDERS.map(([id, name, setup], i) => {
      const state = configured.find(p => p.provider === id), result = results[id];
      return <article className="llm-provider" key={id} aria-label={name + ' provider'}>
        <div className="tool-heading"><h3>{i + 1}. {name}</h3><span className="badge">{!state ? 'Not configured' : !state.available ? 'Cooling down' : 'Configured'}</span></div>
        <p className="hint">{setup}</p>
        {state && <p className="hint">Active: {state.active ?? 0} · Queued: {state.queued ?? 0} · Cooldown: {state.cooldownSeconds ?? 0}s</p>}
        <button disabled={!!running || !state || !state.available} onClick={() => test([id])}>{running === id ? 'Testing...' : `Test ${name}`}</button>
        <div className="llm-result" role="status">{running === id ? 'Waiting for provider response...' : result ? <><strong>{result.ok ? 'Test passed' : 'Test failed'}</strong><small>{result.at} · {result.ms} ms</small><ExpandableText title={name + ' test result'}>{result.ok ? result.output : result.error}</ExpandableText></> : <small>Not tested in this visit.</small>}</div>
      </article>;
    })}</div>}
  </section>;
}