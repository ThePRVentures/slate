import React, { useEffect, useRef, useState } from 'react';
import { AssistantPanel } from './assistant-panel';
import { registerNavigationGuard } from './navigation';
import { api } from './api';
import { BRIEF_LABELS } from '../shared/brief-agent';
import { ExpandableText } from './content-overflow';
import { HumanTask } from './human-task';
import { TOOL_OUTCOMES } from '../shared/agent-tools';
import { briefContext } from '../shared/agent-context';
import { BRIEF_PROFILES } from '../shared/brief-profiles';

function ChatTurn({ turn: t, activeTask }) {
  const failure = t.activity?.findLast(event => event.kind === 'error')?.text;
  return <article className="interview-turn">
    {t.input && <div className="chat-user"><strong>You</strong><p>{t.input}</p></div>}
    {t.observation && <div className="tool-observation"><strong>You{t.observation.outcome !== 'completed' && ` · ${TOOL_OUTCOMES[t.observation.outcome]}`}</strong><ExpandableText title="Your reply">{t.observation.text}</ExpandableText>{(t.observation.sourceTitle || t.observation.sourceUrl) && <small>{t.observation.sourceTitle} {t.observation.sourceUrl} {t.observation.observedDate} · Shared by you; not checked by Slate</small>}</div>}
    {!!t.activity?.length && <details className="chat-activity" open={t.status === 'pending' || undefined}><summary>{t.status === 'pending' ? 'Working…' : 'What Slate checked'}</summary><p className="hint">Project information used and short explanations of the next step.</p><ol>{t.activity.map((event, i) => <li key={i}><span>{event.kind === 'tool' ? 'Project information' : event.kind === 'explanation' ? 'Why this step' : event.kind === 'observation' ? 'Your reply' : 'Update'}</span> {event.text}
      {event.items && <ul>{event.items.map((item, n) => <li key={n}>{item}</li>)}</ul>}
      {event.input && <details><summary>Request details</summary><pre>{JSON.stringify(event.input, null, 2)}</pre></details>}
      {event.result && <details><summary>Information found</summary><pre>{JSON.stringify(event.result, null, 2)}</pre></details>}
    </li>)}</ol></details>}
    {t.response && <div className="chat-assistant"><strong>Slate</strong>{t.response.message && t.response.message !== t.response.question && <p>{t.response.message}</p>}{t.response.question && t.response.tool?.id !== activeTask && <p>{t.response.question}</p>}
      {t.response.tool && t.response.tool.name !== 'ask_user' && t.response.tool.id !== activeTask && <details className="chat-tool"><summary>Earlier step</summary><p>{t.response.tool.instructions}</p></details>}
      {!!t.response.assumptions?.length && <details className="chat-assumptions"><summary>Things to check</summary><ul>{t.response.assumptions.map((item, i) => <li key={i}>{item}</li>)}</ul></details>}
      {t.response.draft && <ExpandableText title="Suggested answer">{t.response.draft}</ExpandableText>}{t.response.missing.length > 0 && <details><summary>Still unclear</summary><ul>{t.response.missing.map((m, i) => <li key={i}>{m}</li>)}</ul></details>}
    </div>}
    {t.status === 'historical' && <small>Earlier conversation · no longer used for new replies</small>}
    {t.status === 'failed' && <div className="notice error" role="alert"><p>{failure || 'Slate couldn’t finish this reply.'}</p><p>Your answer is saved. Choose Try again below.</p></div>}
  </article>;
}

export function BriefAssist({ projectId, field, brief, discoveryVersion, onApply, onClose, guardRef }) {
  const transcript = useRef(null), request = useRef(null), leaving = useRef(null);
  const base = `/projects/${projectId}/agents`;
  const [session, setSession] = useState(null), [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const [answer, setAnswer] = useState(''), [suggestion, setSuggestion] = useState('');
  const [baseline, setBaseline] = useState(() => ({ ...brief }));
  const [serverVersion, setServerVersion] = useState(discoveryVersion);
  const [discardPrompt, setDiscardPrompt] = useState(false);
  const [destructive, setDestructive] = useState('');
  const [taskDirty, setTaskDirty] = useState(false);
  const sessionRef = useRef(null);
  const label = BRIEF_LABELS[field];
  const context = briefContext(brief, field);
  const contextChanged = !!session && JSON.stringify(Object.entries(session.context).sort()) !== JSON.stringify(Object.entries(context).sort());
  const changedTarget = baseline[field] !== brief[field];
  const latest = session?.turns.filter(t => t.status === 'done').at(-1);
  const lastTurn = session?.turns.at(-1);
  const pending = lastTurn && ['failed', 'pending'].includes(lastTurn.status) ? lastTurn : null;
  const chatDisabled = loading || busy || !!pending || !!session?.pendingTool || taskDirty;
  const localDirty = taskDirty || !!answer || suggestion !== (session?.suggestion || '');

  function accept(next) {
    sessionRef.current = next;
    setSession(next); setSuggestion(next?.suggestion || '');
  }
  useEffect(() => {
    const abort = new AbortController();
    api(`${base}?purpose=brief-field&field=${field}`, { signal: abort.signal })
      .then(({ interview }) => accept(interview)).catch(e => { if (!abort.signal.aborted) setError(e.message); })
      .finally(() => { if (!abort.signal.aborted) setLoading(false); });
    return () => { abort.abort(); request.current?.abort(); leaving.current?.(false); };
  }, [base, field]);
  const guardState = useRef(null);
  guardState.current = { busy, localDirty };
  useEffect(() => {
    const guard = () => {
      if (guardState.current.busy) { setError('Stop the running request before leaving this conversation.'); return false; }
      if (!guardState.current.localDirty) return true;
      if (leaving.current) return false;
      setDiscardPrompt(true);
      return new Promise(resolve => { leaving.current = resolve; });
    };
    if (guardRef) guardRef.current = guard;
    const unregister = registerNavigationGuard(guard);
    return () => { unregister(); if (guardRef?.current === guard) guardRef.current = null; };
  }, [guardRef]);
  function resolveDiscard(discard) {
    const done = leaving.current; leaving.current = null;
    setDiscardPrompt(false);
    if (done) { if (discard) { guardState.current.localDirty = false; onClose(); } done(discard); }
    else if (discard) onClose();
  }
  useEffect(() => {
    if (!localDirty && !busy) return;
    const warn = e => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [localDirty, busy]);
  useEffect(() => {
    if (!busy) return;
    let stopped = false;
    const poll = async () => {
      const id = sessionRef.current?.id;
      const activeRequest = request.current;
      if (!id) return;
      try {
        const { interview } = await api(`${base}/${id}`);
        if (!stopped && activeRequest && request.current === activeRequest) setSession(interview);
      } catch { /* The main request reports errors; polling is display-only. */ }
    };
    const timer = setInterval(poll, 700);
    return () => { stopped = true; clearInterval(timer); };
  }, [busy, base]);
  useEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [session?.turns.length, busy]);
  async function task(fn) {
    if (request.current) return;
    const controller = new AbortController(); request.current = controller;
    setBusy(true); setError('');
    try { await fn(controller.signal); return true; }
    catch (e) {
      setError(controller.signal.aborted ? 'Stopped. Choose Reload chat to check whether the reply finished, then Try again if needed.' : e.message);
      if (sessionRef.current) {
        try { const r = await api(`${base}/${sessionRef.current.id}`); sessionRef.current = r.interview; setSession(r.interview); } catch { /* Keep the local answer for recovery. */ }
      }
      return false;
    } finally { request.current = null; setBusy(false); }
  }
  function close() {
    if (busy) { setError('Cancel the request or wait for it to finish before closing.'); return; }
    if (localDirty) { setDiscardPrompt(true); return; }
    onClose();
  }
  async function generate(action, retry = false) {
    if (!retry && chatDisabled) return;
    await task(async signal => {
      let current = session;
      if (!current) {
        const res = await api(base, { method: 'POST', body: { purpose: 'brief-field', field, context }, signal });
        current = res.interview; accept(current);
      }
      const res = await api(`${base}/${current.id}/turn`, { method: 'POST', signal,
        body: { version: current.version, requestId: retry ? pending.requestId : crypto.randomUUID(), action: retry ? pending.action : action, input: retry ? pending.input : answer, ...(!retry ? { context } : {}),
          ...(retry && pending.observation ? { observation: Object.fromEntries(Object.entries(pending.observation).filter(([k]) => k !== 'provenance')) } : {}) },
      });
      accept(res.interview); setAnswer(''); setTaskDirty(false); setBaseline({ ...brief }); setServerVersion(discoveryVersion);
    });
  }
  async function submitObservation(observation) {
    return task(async signal => {
      const res = await api(`${base}/${session.id}/turn`, { method: 'POST', signal, body: {
        version: session.version, requestId: crypto.randomUUID(), action: 'observe', observation, context,
      } });
      accept(res.interview); setAnswer(''); setTaskDirty(false); setBaseline({ ...brief }); setServerVersion(discoveryVersion);
    });
  }
  async function refreshContext() {
    if (!window.confirm('Start over using the current brief? Slate will stop using earlier messages and clear its suggestion. Unsent answers above will be lost; text in the message box will stay.')) return;
    await task(async signal => {
      const res = await api(`${base}/${session.id}/context`, { method: 'PATCH', body: { version: session.version, context }, signal });
      accept(res.interview); setTaskDirty(false); setBaseline({ ...brief }); setServerVersion(discoveryVersion);
    });
  }
  async function apply() {
    if (answer && !window.confirm('Apply the suggestion without sending your current answer? The unsent answer will be discarded.')) return;
    await task(async signal => {
      if (contextChanged || changedTarget) throw new Error('The brief has changed. Ask for an updated answer before using this one.');
      const current = await api(`/projects/${projectId}/discovery`, { signal });
      if (current.version !== serverVersion) throw new Error('Someone has saved changes to this project. Keep a copy of your edits, then reload the page before using this answer.');
      const res = await api(`${base}/${session.id}/apply`, { method: 'POST', body: { version: session.version, turnId: latest.id, value: suggestion }, signal });
      onApply(field, res.value); onClose();
    });
  }
  return <AssistantPanel title={'Assist: ' + label} onClose={close}>
    <div ref={transcript} className="interview-body assistant-transcript">
      {loading ? <p>Loading chat…</p> : <>
        {!session?.turns.length && <p className="chat-welcome">{BRIEF_PROFILES[field].opening}<br /><small>Type your answer below, or choose Help me get started.</small></p>}
        {contextChanged && session?.suggestion && <p className="hint">The brief has changed. Send a message to update the suggestion using the current context.</p>}
        {session && <>
          {!!session.turns.length && <div className="interview-history" role="region" aria-label="Interview conversation" tabIndex={0}>{session.turns.map(t => <ChatTurn key={t.id} turn={t} activeTask={session.pendingTool?.id} />)}</div>}
        </>}
        {session?.pendingTool && <HumanTask key={session.pendingTool.id} task={session.pendingTool} questionText={latest?.response?.question} disabled={busy || !!pending} onDirty={setTaskDirty} onSubmit={submitObservation} />}
        {session?.suggestion && <section className="interview-proposal"><h3>Suggested answer</h3><label>Review or edit this answer{field === 'reviewDate' ? <input type="date" value={suggestion} disabled={busy} onChange={e => setSuggestion(e.target.value)} /> : <textarea rows="4" maxLength={4000} value={suggestion} disabled={busy} onChange={e => setSuggestion(e.target.value)} />}</label><p className="hint">Edit the text here, or ask for changes below. Use this answer to fill this section, then choose Save draft on the page.</p><button className="primary" disabled={busy || !!pending || !!session.pendingTool || !suggestion.trim() || contextChanged || changedTarget || !latest?.response.draft} onClick={apply}>Use this answer</button></section>}
      </>}
    </div>
    <footer className="assistant-footer">
      {error && <p role="alert" className="notice error">{error}</p>}
      {discardPrompt && <div className="notice warning" role="alert"><p>Leave without sending your answer or keeping your edits? Messages already sent will stay saved.</p><button onClick={() => resolveDiscard(false)}>Keep editing</button><button onClick={() => resolveDiscard(true)}>Discard and close</button></div>}
      <form className="chat-composer" onSubmit={e => { e.preventDefault(); if (!chatDisabled && (!session?.turns.length || answer.trim())) generate(session?.turns.length ? 'answer' : 'ask'); }}>
        <textarea aria-label="Message" placeholder={busy ? 'Slate is writing a reply…' : pending ? 'Your answer is saved. Choose Try again.' : session?.pendingTool ? 'Use the answer box above.' : 'Message Slate…'} rows="2" maxLength={2000} value={answer} disabled={chatDisabled} onChange={e => setAnswer(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); e.currentTarget.form.requestSubmit(); } }} />
        <div className="composer-meta"><small>{pending ? 'Choose Try again to continue with your saved answer.' : session?.pendingTool || taskDirty ? 'Reply in the box above. You can also ask for help there.' : 'Enter to send · Shift+Enter for a new line'}</small><div className="interview-actions"><button className="primary" disabled={chatDisabled || (!!session?.turns.length && !answer.trim())}>{session?.turns.length || answer.trim() ? 'Send' : 'Help me get started'}</button>{pending && <button type="button" disabled={busy} onClick={() => generate(pending.action, true)}>Try again</button>}{busy && <button type="button" onClick={() => request.current?.abort()}>Stop</button>}</div></div>
      </form>
      {session && <details className="chat-details"><summary>Conversation actions</summary>
        <div className="interview-actions"><button disabled={busy || localDirty} onClick={() => task(async signal => { const r = await api(`${base}/${session.id}`, { signal }); accept(r.interview); })}>Reload chat</button><button disabled={busy} onClick={refreshContext}>Start over with current brief</button><button disabled={busy} onClick={() => setDestructive('restart')}>New chat</button><button className="danger" disabled={busy} onClick={() => setDestructive('delete')}>Delete this chat</button></div>
        {destructive && <div className="notice warning"><p>Delete this section’s chat and everything Slate remembers from it? Your brief will not change.</p><button disabled={busy} onClick={() => setDestructive('')}>Keep chat</button><button disabled={busy} onClick={() => task(async signal => { await api(`${base}/${session.id}`, { method: 'DELETE', body: { version: session.version }, signal }); accept(null); setAnswer(''); setDestructive(''); setBaseline({ ...brief }); if (destructive === 'delete') onClose(); })}>Yes, delete chat</button></div>}
      </details>}
    </footer>
  </AssistantPanel>;
}