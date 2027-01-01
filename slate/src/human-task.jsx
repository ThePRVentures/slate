import React, { useState } from 'react';
import { HUMAN_TOOLS, TOOL_OUTCOMES } from '../shared/agent-tools';

export function HumanTask({ task, disabled, onSubmit, onDirty }) {
  const [outcome, setOutcome] = useState('completed'), [text, setText] = useState('');
  const [sourceUrl, setUrl] = useState(''), [sourceTitle, setTitle] = useState(''), [observedDate, setDate] = useState('');
  const [copied, setCopied] = useState('');
  const [expanded, setExpanded] = useState(false);
  const web = ['search_web', 'inspect_page'].includes(task.name);
  const update = (setter, value) => { setter(value); onDirty(true); };
  return <section className="human-task" aria-label="Pending human task">
    <div className="human-task-heading"><span className="task-badge">YOUR ACTION</span><strong>{HUMAN_TOOLS[task.name].title}</strong></div>
    <h3>{task.title}</h3>{task.name !== 'ask_user' && <p>{task.instructions}</p>}<p className="hint">{HUMAN_TOOLS[task.name].hint}</p>
    <div className="interview-actions">{task.query && <><code>{task.query}</code><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(task.query); setCopied('Search phrase copied.'); } catch { setCopied('Copy the displayed phrase manually.'); } }}>Copy search phrase</button><a className="button" href={'https://www.google.com/search?q=' + encodeURIComponent(task.query)} target="_blank" rel="noreferrer">Open search</a></>}{task.url && <a className="button" href={task.url} target="_blank" rel="noreferrer">Open supplied reference</a>}</div>
    {copied && <small role="status">{copied}</small>}
    <p className="task-expected"><strong>Return to continue</strong><br />{task.expected}</p>
    <div className="task-actions"><button type="button" disabled={disabled} onClick={() => setExpanded(true)}>I have a result</button><button type="button" disabled={disabled} onClick={() => { update(setOutcome, 'inaccessible'); setExpanded(true); }}>I’m blocked</button><button type="button" disabled={disabled} onClick={() => { update(setOutcome, 'skipped'); setExpanded(true); }}>Skip task</button></div>
    <p className="hint">Chat is paused. Submit a result, blocker or skip reason here to resume the loop.</p>
    {expanded && <>
    <form className="stack" onSubmit={async e => {
      e.preventDefault();
      if (await onSubmit({ taskId: task.id, outcome, text, sourceUrl, sourceTitle, observedDate })) onDirty(false);
    }}><label>Task outcome<select aria-label="Task outcome" value={outcome} disabled={disabled} onChange={e => update(setOutcome, e.target.value)}>{Object.entries(TOOL_OUTCOMES).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
      <label>{outcome === 'completed' ? 'Result / relevant excerpt' : 'What happened / reason'}<textarea aria-label="Human tool result" rows="4" required maxLength={3000} disabled={disabled} value={text} onChange={e => update(setText, e.target.value)} /></label>
      {task.name !== 'ask_user' && <div className="task-evidence-fields"><label>Source URL<input aria-label="Tool source URL" type="url" maxLength={2048} required={outcome === 'completed' && web} disabled={disabled} value={sourceUrl} onChange={e => update(setUrl, e.target.value)} /></label><label>Source / document title<input aria-label="Tool source title" maxLength={200} required={outcome === 'completed' && task.name === 'read_document'} disabled={disabled} value={sourceTitle} onChange={e => update(setTitle, e.target.value)} /></label><label>Observed date<input aria-label="Tool observed date" type="date" required={outcome === 'completed' && web} disabled={disabled} value={observedDate} onChange={e => update(setDate, e.target.value)} /></label></div>}
      <p className="hint">User-supplied, not independently verified. Do not paste secrets or restricted material.</p><div className="interview-actions"><button className="primary" disabled={disabled}>Submit result & resume</button><button type="button" disabled={disabled} onClick={() => { if ((text || sourceUrl || sourceTitle || observedDate) && !window.confirm('Discard this unsent task result?')) return; setText(''); setUrl(''); setTitle(''); setDate(''); setOutcome('completed'); setExpanded(false); onDirty(false); }}>Cancel result</button></div>
    </form>
    </>}
  </section>;
}