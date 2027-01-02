import React, { useState } from 'react';
import { HUMAN_TOOLS, TOOL_OUTCOMES } from '../shared/agent-tools';

export function HumanTask({ task, questionText, disabled, onSubmit, onDirty }) {
  const [outcome, setOutcome] = useState('completed'), [text, setText] = useState('');
  const [sourceUrl, setUrl] = useState(''), [sourceTitle, setTitle] = useState(''), [observedDate, setDate] = useState('');
  const [copied, setCopied] = useState('');
  const question = task.name === 'ask_user';
  const web = ['search_web', 'inspect_page'].includes(task.name);
  const update = (setter, value) => { setter(value); onDirty(true); };
  return <section className="human-task" aria-label={question ? 'Answer this question' : 'Your next step'}>
    <div className="human-task-heading"><strong>{question ? 'Your answer' : HUMAN_TOOLS[task.name].title}</strong></div>
    <p>{question && questionText?.trim() ? questionText : task.instructions}</p>
    {!question && <p className="hint">{HUMAN_TOOLS[task.name].hint}</p>}
    <div className="interview-actions">{task.query && <><code>{task.query}</code><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(task.query); setCopied('Search words copied.'); } catch { setCopied('Select and copy the search words above.'); } }}>Copy search words</button><a className="button" href={'https://www.google.com/search?q=' + encodeURIComponent(task.query)} target="_blank" rel="noreferrer">Search in a new tab</a></>}{task.url && <a className="button" href={task.url} target="_blank" rel="noreferrer">Open website</a>}</div>
    {copied && <small role="status">{copied}</small>}
    {!question && <p className="task-expected"><strong>What to paste below:</strong> {task.expected}</p>}
    <form className="stack" onSubmit={async e => {
      e.preventDefault();
      if (disabled || !text.trim()) return;
      if (await onSubmit({ taskId: task.id, outcome, text, sourceUrl: outcome === 'completed' ? sourceUrl : '', sourceTitle: outcome === 'completed' ? sourceTitle : '', observedDate: outcome === 'completed' ? observedDate : '' })) onDirty(false);
    }}>{!question && <label>Were you able to check?<select value={outcome} disabled={disabled} onChange={e => update(setOutcome, e.target.value)}>{Object.entries(TOOL_OUTCOMES).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>}
      <label>{question ? 'Your answer' : outcome === 'completed' ? 'What did you find?' : 'Tell me what happened'}<textarea placeholder={question ? 'Write a short answer. It’s OK if you’re not sure.' : outcome === 'completed' ? 'Paste the useful text, or describe what you checked.' : 'For example: the page needs a login I don’t have.'} rows="3" required maxLength={3000} disabled={disabled} value={text} onChange={e => update(setText, e.target.value)} /></label>
      {!question && outcome === 'completed' && <div className="task-evidence-fields"><label>Website link {web ? '(required)' : '(optional)'}<input type="url" maxLength={2048} required={web} disabled={disabled} value={sourceUrl} onChange={e => update(setUrl, e.target.value)} /></label><label>Page or document name {task.name === 'read_document' ? '(required)' : '(optional)'}<input maxLength={200} required={task.name === 'read_document'} disabled={disabled} value={sourceTitle} onChange={e => update(setTitle, e.target.value)} /></label><label>Date you checked it {web ? '(required)' : '(optional)'}<input type="date" required={web} disabled={disabled} value={observedDate} onChange={e => update(setDate, e.target.value)} /></label></div>}
      {!question && <p className="hint">I’ll use what you send; I haven’t checked the source myself. Only share information you’re allowed to share.</p>}
      <div className="interview-actions"><button className="primary" disabled={disabled}>{question ? 'Send answer' : outcome === 'completed' ? 'Send what I found' : 'Send explanation'}</button><button type="button" disabled={disabled} onClick={async () => {
        if (disabled) return;
        const note = question ? 'I need help answering this question. Please ask it more simply and give a short example.' : 'I need help with this step. Please explain what to do or suggest an easier way.';
        const details = [text, sourceTitle, sourceUrl, observedDate].filter(Boolean).join('\n');
        if (await onSubmit({ taskId: task.id, outcome: 'skipped', text: note + (details ? '\nWhat I have so far:\n' + details.slice(0, 2600) : ''), sourceUrl: '', sourceTitle: '', observedDate: '' })) onDirty(false);
      }}>{question ? 'Help me answer' : 'Help me with this'}</button></div>
    </form>
  </section>;
}