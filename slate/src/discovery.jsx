import { ExpandableText, ScrollCollection } from './content-overflow';
import React, { useEffect, useState } from 'react';
import { api } from './api';
import { Link, Loading, LoadError, ErrorNotice, useResource } from './components';
import { SavePrompt, CompletionBlocked, useSavePrompt } from './unsaved-dialog';
import { allowNavigation } from './navigation';
import { SavedDiscovery, RemovedChanges } from './discovery-changes';
import { STEPS, CRITERIA, issues, ranking, changedCompletedStep } from '../shared/discovery';
import { Info, BriefTool, IdeasTool, SegmentsTool, EvidenceTool, ScoreTool, ReviewTool, DecisionTool, RankTable, ToolReadOnly } from './discovery-tools';

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function targetBrief(d, project, dirty) {
  const lines = [`# ${project.name} — Market Discovery`, '', `Record: ${!dirty && d.completed.includes(7) ? 'COMPLETED' : 'DRAFT / NOT COMMITTED'}`, `Decision maker: ${d.commitment.lead || 'Not recorded'}`, `Recipient: ${d.commitment.recipient || 'Not recorded'}`, `Decision date: ${d.commitment.date || 'Not recorded'}`, '', '## Brief', ...Object.entries(d.brief).map(([k, v]) => `${k}: ${v || 'Not recorded'}`), '', '## Ranking', ...ranking(d).map(r => `- ${r.segment.name}: ${r.score?.toFixed(2) ?? 'Incomplete'} / 5`), '', '## Criteria weights', ...CRITERIA.map(([k, label]) => `- ${label}: ${d.weights[k]}%`)];
  for (const s of d.segments) {
    const decision = d.decisions.find(r => r.segmentId === s.id);
    lines.push('', `## ${s.name} [${s.id}] — Tier ${decision?.tier || 'unassigned'}`, `Definition: ${s.includes}`, `Excluded: ${s.excludes}`, `Buyer: ${s.buyer}; problem: ${s.problem}`, `Industry: ${s.industry}; geography: ${s.geography}; size: ${s.size}`, `Find method: ${s.findMethod}`, `Originating ideas: ${s.ideaIds.join(', ')}`, `Decision: ${decision?.reason || ''}`, `Reconsider when: ${decision?.condition || ''}`, `Hard filters: ${decision?.filters || ''}`, `Target exclusions: ${decision?.exclusions || ''}`, `Queries: ${decision?.queries || ''}`, '', '### Evidence');
    d.evidence.filter(e => e.segmentId === s.id).forEach(e => lines.push(`- [${e.id}] ${e.lens}: ${e.claim} (${e.kind}, ${e.confidence}, ${e.direction})`, `  Source: ${e.url} · observed ${e.date}`, `  Quote: ${e.quote}`, `  Scope: ${e.scope}; method: ${e.method}`, `  Interpretation: ${e.interpretation}; gaps: ${e.gaps}`));
    lines.push('### Ratings');
    d.scores.filter(r => r.segmentId === s.id).forEach(r => lines.push(`- ${r.criterion}: ${r.value ?? 'Unrated'} · ${r.reason} · evidence ${r.evidenceIds.join(', ')}`));
    d.reviews.filter(r => r.segmentId === s.id).forEach(r => lines.push(`Review: ${r.reviewer} · ${r.date} · ${r.notes}`));
    d.challenges.filter(r => r.segmentId === s.id).forEach(r => lines.push(`Challenge (${r.severity}, ${r.state}): ${r.claim} — ${r.problem}; required: ${r.required}; owner: ${r.owner}; resolution: ${r.resolution}; evidence: ${r.evidenceIds.join(', ')}`));
  }
  lines.push('', '## Remaining caveats', d.commitment.caveats || 'Not recorded', '', 'Company Discovery is the next handoff, not an implemented module. Source claims and decisions require human verification.');
  return lines.join('\n');
}
function Hierarchy({ d, project, go }) {
  return <section className="discovery-tree" aria-label="Discovery hierarchy"><h2>{project.name}</h2><ScrollCollection label="Discovery hierarchy records"><details open><summary>01 · Market Discovery · {d.completed.length}/7 steps completed</summary><ol>{STEPS.map((s, i) => <li key={s.title}><button className="quiet" onClick={() => go(i + 1)}>{d.completed.includes(i + 1) ? '✓' : '○'} {i + 1}. {s.title}</button><small>{s.output}</small></li>)}</ol></details><details open><summary>Segment lineage & evidence · {d.segments.length} segments</summary>{d.segments.map(s => <details key={s.id}><summary>{s.name || 'Unnamed segment'} · Tier {d.decisions.find(r => r.segmentId === s.id)?.tier || '—'}</summary><ExpandableText title="Segment definition">{s.includes || 'Definition not yet recorded'}</ExpandableText><h3>Originating ideas</h3><ul>{s.ideaIds.map(id => <li key={id}>{d.ideas.find(r => r.id === id)?.name}</li>)}</ul><h3>Evidence</h3><ul>{d.evidence.filter(r => r.segmentId === s.id).map(r => <li key={r.id}>{r.lens} · {r.claim || 'Untitled finding'} <small>{r.kind} / {r.confidence}</small></li>)}</ul><h3>Challenges</h3><ul>{d.challenges.filter(r => r.segmentId === s.id).map(r => <li key={r.id}>{r.severity} · {r.claim} · {r.state}</li>)}</ul></details>)}{!d.segments.length && <p>Segments will appear here with their source ideas, evidence and decisions.</p>}</details><details><summary>Unclustered ideas</summary><ul>{d.ideas.filter(r => !d.segments.some(s => s.ideaIds.includes(r.id))).map(r => <li key={r.id}>{r.name || 'Unnamed idea'}</li>)}</ul></details><p className="hint">Next handoff: Company Discovery · not implemented in this release</p></ScrollCollection></section>;
}
function InputContext({ step, d }) {
  if (step === 1) return null;
  const brief = <dl>{Object.entries(d.brief).filter(([, value]) => value).map(([key, value]) => <React.Fragment key={key}><dt>{key}</dt><dd><ExpandableText title={key}>{value}</ExpandableText></dd></React.Fragment>)}</dl>;
  return <details className="upstream-context"><summary>Required input context <small>{STEPS[step - 1].input}</small></summary>
    <ScrollCollection label="Required input context">{step === 2 && brief}
    {step === 3 && <><ExpandableText title="Input context"><strong>Constraints:</strong> {d.brief.constraints || 'Not recorded'} ? <strong>Exclusions:</strong> {d.brief.exclusions || 'Not recorded'}</ExpandableText>{d.ideas.length ? d.ideas.map(r => <article key={r.id}><strong>{r.name || 'Unnamed idea'}</strong><ExpandableText title="Input context">{r.angle} ? {r.reason}</ExpandableText><ExpandableText title="Input context">{r.source}</ExpandableText></article>) : <ExpandableText title="Input context">No candidate ideas yet. Add them in substep 2.</ExpandableText>}</>}
    {step === 4 && (d.segments.length ? d.segments.map(s => <article key={s.id}><strong>{s.name}</strong><ExpandableText title="Input context">{s.buyer} ? {s.problem} ? {s.industry} ? {s.geography} ? {s.size}</ExpandableText><ExpandableText title="Input context">Include: {s.includes} ? Exclude: {s.excludes}</ExpandableText><ExpandableText title="Input context">Find via: {s.findMethod}</ExpandableText></article>) : <ExpandableText title="Input context">No defined segments yet. Add them in substep 3.</ExpandableText>)}
    {step === 5 && (d.evidence.length ? d.evidence.map(e => <article key={e.id}><strong>{d.segments.find(s => s.id === e.segmentId)?.name} ? {e.lens}</strong><ExpandableText title="Input context">{e.claim} ? {e.kind} ? {e.confidence}</ExpandableText><ExpandableText title="Input context">{e.quote}</ExpandableText><ExpandableText title="Input context">{e.url} ? {e.date}</ExpandableText><ExpandableText title="Input context">Scope: {e.scope} ? Method: {e.method}</ExpandableText><ExpandableText title="Input context">{e.interpretation} ? Gaps: {e.gaps}</ExpandableText></article>) : <ExpandableText title="Input context">No research evidence yet. Add it in substep 4.</ExpandableText>)}
    {step === 6 && <><RankTable d={d} />{d.scores.map(r => <article key={r.id}><strong>{d.segments.find(s => s.id === r.segmentId)?.name} ? {r.criterion}: {r.value ?? 'Unrated'}</strong><ExpandableText title="Input context">{r.reason} ? Weight: {d.weights[r.criterion]}%</ExpandableText>{d.evidence.filter(e => r.evidenceIds.includes(e.id)).map(e => <p key={e.id}>{e.claim} ? {e.url} ? {e.date} ? {e.gaps}</p>)}</article>)}</>}
    {step === 7 && <><RankTable d={d} />{d.reviews.map(r => <article key={r.id}><strong>{d.segments.find(s => s.id === r.segmentId)?.name} ? {r.reviewer} ? {r.date}</strong><ExpandableText title="Input context">{r.notes}</ExpandableText></article>)}{d.challenges.map(r => <article key={r.id}><strong>{r.severity} ? {r.state}: {r.claim}</strong><ExpandableText title="Input context">{r.problem} ? Required: {r.required} ? Owner: {r.owner}</ExpandableText><ExpandableText title="Input context">Resolution: {r.resolution || 'Unresolved'}</ExpandableText></article>)}{!d.reviews.length && <ExpandableText title="Input context">No reviews recorded yet. Complete substep 6 before committing.</ExpandableText>}</>}
  </ScrollCollection></details>;
}
export function DiscoveryPage({ id, initialStep, notify }) {
  const [revision, setRevision] = useState(0);
  const resource = useResource(`/projects/${id}/discovery`, revision);
  if (resource.loading) return <Loading />;
  if (resource.error) return <LoadError error={resource.error} retry={() => setRevision(n => n + 1)} />;
  return <Workspace key={id + ':' + revision} initial={resource.data} initialStep={initialStep} notify={notify} />;
}
export function Workspace({ initial, initialStep, notify }) {
  const [completionReasons, setCompletionReasons] = useState(null);
  const [editing, setEditing] = useState(false);
  const [record, setRecord] = useState(initial), [d, setD] = useState(initial.data), [step, setStep] = useState(initialStep || Math.min(initial.data.completed.length + 1, 7)), [view, setView] = useState(initialStep ? 'work' : 'summary'), [dirty, setDirty] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const prompt = useSavePrompt({ dirty, busy, save: () => save(), discard: () => { setD(record.data); setDirty(false); setError(''); } });
  async function go(nextStep, summary = false) {
    if (!summary && view === 'work' && nextStep === step) return;
    if (summary && view === 'summary') return;
    if (!await allowNavigation()) return;
    if (nextStep) setStep(nextStep);
    setView(summary ? 'summary' : 'work'); setEditing(false);
  }
  useEffect(() => {
    if (initialStep) { setStep(initialStep); setView('work'); } else setView('summary');
    setEditing(false);
  }, [initialStep]);
  useEffect(() => {
    const select = e => {
      if (String(e.detail.id) === String(initial.project.id) && e.detail.view === 'summary') { go(null, true); return; }
      if (String(e.detail.id) === String(initial.project.id) && Number.isInteger(e.detail.step) && e.detail.step >= 1 && e.detail.step <= 7) {
        go(e.detail.step);
      }
    };
    window.addEventListener('slate-discovery-select', select);
    return () => window.removeEventListener('slate-discovery-select', select);
  }, [initial.project.id, step, view, dirty, busy]);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('slate-discovery-position', { detail: { id: initial.project.id, step, view, project: record.project, completed: record.data.completed } }));
  }, [initial.project.id, step, view, record]);
  const project = record.project, spec = STEPS[step - 1];
  const completed = record.data.completed.includes(step);
  const editable = editing && !completed;
  const patch = changes => {
    if (completed || changedCompletedStep(record.data, { ...d, ...changes })) return;
    setD(prev => ({ ...prev, ...changes })); setDirty(true);
  };
  const upsert = (collection, row, predicate) => patch({ [collection]: d[collection].some(predicate) ? d[collection].map(r => predicate(r) ? row : r) : [...d[collection], row] });
  const rows = {
    add: (collection, fields) => patch({ [collection]: [...d[collection], { id: crypto.randomUUID(), ...fields }] }),
    edit: (collection, id, key, value) => {
      const changes = { [collection]: d[collection].map(r => r.id === id ? { ...r, [key]: value, ...(key === 'segmentId' && r.evidenceIds ? { evidenceIds: [] } : {}) } : r) };
      if (collection === 'evidence' && key === 'segmentId') for (const c of ['scores', 'challenges']) changes[c] = d[c].map(r => ({ ...r, evidenceIds: r.evidenceIds.filter(x => x !== id || r.segmentId === value) }));
      patch(changes);
    },
    remove: (collection, id) => {
      if (!confirm('Remove this record? Related links and dependent records will also be removed. Save to apply.')) return;
      const changes = { [collection]: d[collection].filter(r => r.id !== id) };
      if (collection === 'ideas') changes.segments = d.segments.map(r => ({ ...r, ideaIds: r.ideaIds.filter(x => x !== id) }));
      if (collection === 'segments') for (const c of ['evidence', 'scores', 'reviews', 'challenges', 'decisions']) changes[c] = d[c].filter(r => r.segmentId !== id);
      if (collection === 'evidence') for (const c of ['scores', 'challenges']) changes[c] = d[c].map(r => ({ ...r, evidenceIds: r.evidenceIds.filter(x => x !== id) }));
      patch(changes);
    },
  };
  async function save(complete = false) {
    if (view === 'work' && completed) return false;
    setBusy(true); setError('');
    try {
      const next = await api(`/projects/${project.id}/discovery`, { method: 'PUT', body: { version: record.version, data: d, ...(complete ? { completeStep: step } : {}) } });
      const invalidated = record.data.completed.length > next.data.completed.length;
      setRecord(next); setD(next.data); setDirty(false); if (complete) setEditing(false);
      notify(invalidated ? 'Saved. Earlier edits require downstream steps to be reviewed again.' : complete ? `Step ${step} completed.` : 'Discovery draft saved.');
      return true;
    } catch (e) { if (complete) setCompletionReasons([e.message]); else setError(e.message); return false; } finally { setBusy(false); }
  }
  async function completeStep() {
    if (busy || completed) return;
    const reasons = [];
    if (record.data.completed.length < step - 1) reasons.push('Complete the earlier steps first.');
    for (let n = 1; n <= step; n++) {
      reasons.push(...issues(d, n).map(message => n === step ? message : `Step ${n}: ${message}`));
    }
    if (reasons.length) { setCompletionReasons(reasons); return; }
    await save(true);
  }
  async function reopenStep() {
    if (busy || !completed) return;
    if (dirty) { setError('Save or discard your unsaved changes before reopening this step.'); return; }
    const later = record.data.completed.filter(n => n > step);
    if (!window.confirm(`Reopen step ${step} for editing? Your answers will be kept.${later.length ? ` Steps ${later.join(', ')} will also need to be completed again.` : ''}`)) return;
    setBusy(true); setError('');
    try {
      const next = await api(`/projects/${project.id}/discovery`, { method: 'PATCH', body: { version: record.version, reopenStep: step } });
      setRecord(next); setD(next.data); setDirty(false); setEditing(true); setCompletionReasons(null);
      notify(`Step ${step} reopened. Edit your answers, then complete it again.`);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  const tools = [BriefTool, IdeasTool, SegmentsTool, EvidenceTool, ScoreTool, ReviewTool, DecisionTool], Tool = tools[step - 1];
  return <SavedDiscovery.Provider value={record.data}><div className="discovery-workspace">
    <SavePrompt open={prompt.pending} busy={busy} error={error} resolve={prompt.resolve} />
    <CompletionBlocked reasons={completionReasons} step={step} close={() => setCompletionReasons(null)} edit={() => { setCompletionReasons(null); setEditing(true); }} />
    <header className="discovery-titlebar">
      <Link className="discovery-back" to={`#/projects/${project.id}`} aria-label="Back to project" title="Back to project"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m10 5-7 7 7 7M3 12h18" /></svg></Link>
      {view !== 'summary' && <span className="step-meta header-step-meta">{`Step ${step} / 7`}</span>}
      <h1>{view === 'summary' ? 'Market Discovery summary' : 'Market Discovery'}</h1>
      {view !== 'summary' && <><span className="title-separator" aria-hidden="true">/</span><div className="header-substep"><Info key={step} heading={spec.title} level="h2" actions={<div className="edit-view-switch" role="group" aria-label="Tool mode"><button type="button" aria-pressed={!editable} onClick={async () => { if (editing && await prompt.request()) setEditing(false); }}>View</button><button type="button" aria-pressed={editable} disabled={completed || busy} onClick={() => setEditing(true)}>Edit</button></div>} title={'How to do Step ' + step}><ol>{spec.guide.map(line => <li key={line}>{line}</li>)}</ol><p><strong>Quality check:</strong> {spec.check}</p></Info></div></>}
      <div className="discovery-meta"><span role="status">{dirty || !record.version ? 'Unsaved changes' : 'Saved'}</span></div>
      <button className="primary" disabled={busy || (view === 'work' && completed)} onClick={() => save()}>{busy ? 'Saving...' : 'Save draft'}</button>
    </header>

    {view === 'summary' && <div className="summary-actions"><button onClick={() => download(`discovery-${project.id}-draft.json`, JSON.stringify({ project: project.name, version: record.version, unsaved: dirty, data: d }, null, 2), 'application/json')}>Export workspace</button><button onClick={() => download(`market-discovery-${project.id}.md`, targetBrief(d, project, dirty), 'text/markdown')}>Export target brief</button></div>}
    <ErrorNotice message={error} />
    <div className="discovery-layout">
      <RemovedChanges saved={record.data} current={d} step={view === 'summary' ? null : step} />
      <div className="discovery-main">{view === 'summary' ? <section className="stage-summary"><Hierarchy d={d} project={project} go={s => go(s)} /><section className="output-document"><div className="tool-heading"><h2>Complete stage summary & target brief</h2><span className="badge">{!dirty && d.completed.includes(7) ? 'Completed' : 'Draft'}</span></div><p className="hint">Generated from your entries, including unsaved drafts. No claims are independently verified.</p><ExpandableText title="Complete stage summary & target brief"><pre>{targetBrief(d, project, dirty)}</pre></ExpandableText></section></section> : <>

        <div className="step-controls"><InputContext key={step} step={step} d={d} /></div>
        {completed && <p className="hint">Step {step} completed · read-only</p>}
        <div className="step-work-area"><div className={'step-tool' + (editable ? '' : ' read-only-tool')}><ToolReadOnly.Provider value={!editable}><fieldset className="tool-fields" disabled={busy}><Tool key={`${step}:${completed}`} completed={completed} d={d} patch={patch} rows={rows} upsert={upsert} projectId={project.id} discoveryVersion={record.version} /></fieldset></ToolReadOnly.Provider></div></div>
        <div className="step-actions"><button disabled={busy || step === 1} onClick={() => go(step - 1)}>Previous</button><button className="primary" disabled={busy || completed} onClick={completeStep}>{completed ? `Step ${step} completed` : `Complete step ${step}`}</button>{completed && <button disabled={busy || dirty} onClick={reopenStep}>Reopen step {step}</button>}<button disabled={busy || step === 7} onClick={() => go(step + 1)}>Next step</button></div>
      </>}</div>
    </div></div></SavedDiscovery.Provider>;
}