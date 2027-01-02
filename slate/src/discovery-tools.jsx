import { ExpandableText, ScrollCollection } from './content-overflow';
import React, { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CRITERIA, LENSES, ranking, safeURL } from '../shared/discovery';
import { BRIEF_HELP } from './brief-help';
import { fieldHelp } from './discovery-field-help';
import { BriefAssist } from './brief-assist';
import { ChangeRow, UnsavedMark, useFieldChanged } from './discovery-changes';

export const ToolReadOnly = createContext(false);

export function Field({ label, value = '', onChange, options, type = 'text', hint, multiline = false, help, assist, path, field }) {
  const readOnly = useContext(ToolReadOnly);
  const changed = useFieldChanged(path, field, value);
  const fieldId = useId();
  help = help || fieldHelp(label);
  const labelRow = <div className="field-label-row">{readOnly ? <span>{label}</span> : <label htmlFor={fieldId}>{label}</label>}{changed && <UnsavedMark />}{help && <HelpTip title={label}>{help.map(text => <p key={text}>{text}</p>)}</HelpTip>}{assist && <button type="button" className="quiet field-assist" aria-label={'Assist: ' + label} onClick={assist}>Assist</button>}</div>;
  if (readOnly) {
    const choice = options?.find(x => String(x.value ?? x) === String(value));
    const display = choice ? choice.label ?? choice : value;
    return <div className={'read-field' + (changed ? ' unsaved-field' : '')}>{labelRow}<ExpandableText title={label}>{display === '' || display === null ? <span className="unfilled">Not recorded</span> : String(display)}</ExpandableText></div>;
  }
  return <div className={'edit-field' + (changed ? ' unsaved-field' : '')}>{labelRow}{options ? <select id={fieldId} aria-label={label} value={value} onChange={e => onChange(e.target.value)}><option value="">Choose…</option>{options.map(x => <option key={x.value ?? x} value={x.value ?? x}>{x.label ?? x}</option>)}</select> : multiline ? <textarea id={fieldId} aria-label={label} rows="3" maxLength={4000} value={value} onChange={e => onChange(e.target.value)} /> : <input id={fieldId} aria-label={label} type={type} maxLength={4000} min={type === 'number' ? 0 : undefined} max={type === 'number' ? 100 : undefined} value={value} onChange={e => onChange(e.target.value)} />}{hint && <small>{hint}</small>}</div>;
}
function HelpTip({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const anchor = useRef(null), panel = useRef(null), timer = useRef(null);
  const show = () => { clearTimeout(timer.current); setOpen(true); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 100); };
  useEffect(() => () => clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    if (!open) return;
    const position = () => {
      if (!anchor.current || !panel.current) return;
      const rect = anchor.current.getBoundingClientRect();
      const box = panel.current;
      const width = Math.min(360, window.innerWidth - 24);
      box.style.width = `${width}px`;
      const below = window.innerHeight - rect.bottom - 12;
      const above = rect.top - 12;
      const placeBelow = below >= Math.min(box.scrollHeight, 280) || below >= above;
      box.style.maxHeight = `${Math.max(60, Math.min(320, placeBelow ? below : above))}px`;
      box.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - width - 12))}px`;
      box.style.top = `${placeBelow ? rect.bottom + 4 : Math.max(12, rect.top - box.offsetHeight - 4)}px`;
    };
    const escape = e => { if (e.key === 'Escape') setOpen(false); };
    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    document.addEventListener('keydown', escape);
    return () => { window.removeEventListener('resize', position); window.removeEventListener('scroll', position, true); document.removeEventListener('keydown', escape); };
  }, [open]);
  return <span ref={anchor} className="field-help" onMouseEnter={show} onMouseLeave={leave} onFocus={show} onBlur={leave}>
    <button type="button" className="info-trigger" aria-label={'Information: ' + title} aria-expanded={open} aria-describedby={open ? id : undefined} onClick={() => setOpen(true)}><span className="info-icon" aria-hidden="true">i</span></button>
    {open && createPortal(<div ref={panel} id={id} role="tooltip" className="help-tooltip field-tooltip" onMouseEnter={show} onMouseLeave={leave}><strong>{title}</strong>{children}</div>, document.body)}
  </span>;
}
export function Info({ title, heading, level = 'h3', meta, actions, children }) {
  const Heading = level;
  const [open, setOpen] = useState(false);
  const id = useId();
  return <div className={'help-heading' + (meta ? ' with-meta' : '') + (actions ? ' with-actions' : '')}><Heading>{heading || title}</Heading><span className="hover-info" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); e.stopPropagation(); } }}><button className="info-trigger" type="button" aria-label={'Information: ' + title} aria-describedby={open ? id : undefined} aria-expanded={open} onClick={() => setOpen(true)}><span className="info-icon" aria-hidden="true">i</span></button>{open && <div id={id} role="tooltip" className="help-tooltip"><strong>{title}</strong>{children}</div>}</span>{meta && <span className="step-meta">{meta}</span>}{actions && <div className="heading-actions">{actions}</div>}</div>;
}
function Picks({ label, items, value, onChange, field }) {
  const readOnly = useContext(ToolReadOnly);
  const changed = useFieldChanged(null, field, value);
  const help = fieldHelp(label);
  const tip = help && <HelpTip title={label}>{help.map(text => <p key={text}>{text}</p>)}</HelpTip>;
  if (readOnly) return <div className={'read-field' + (changed ? ' unsaved-field' : '')}><div className="field-label-row"><span>{label}</span>{changed && <UnsavedMark />}{tip}</div><ExpandableText title={label}>{items.filter(x => value.includes(x.id)).map(x => x.name || x.claim || 'Untitled record').join('; ') || <span className="unfilled">None linked</span>}</ExpandableText></div>;
  return <fieldset className={'link-picker' + (changed ? ' unsaved-field' : '')} aria-label={label}><legend><span className="field-label-row"><span>{label}</span>{changed && <UnsavedMark />}{tip}</span></legend><ScrollCollection label={label}>{items.length ? items.map(x => <label key={x.id}><input type="checkbox" checked={value.includes(x.id)} onChange={e => onChange(e.target.checked ? [...value, x.id] : value.filter(id => id !== x.id))} /><ExpandableText title={label + ' record'}>{x.name || x.claim || 'Untitled record'}</ExpandableText></label>) : <small>No records available yet.</small>}</ScrollCollection></fieldset>;
}
function Collection({ title, collection, rows, add, remove, children }) {
  return <section className="tool-collection"><div className="tool-heading"><h3>{title} <span className="count">{rows.length}</span></h3><button type="button" onClick={add}>+ Add {title === 'Ideas' ? 'idea' : title === 'Segments' ? 'segment' : title === 'Evidence' ? 'evidence' : 'challenge'}</button></div>{!rows.length && <div className="discovery-empty">Nothing recorded yet. Add your first entry; no sample findings are prefilled.</div>}<ScrollCollection label={title}>{rows.map((r, i) => <ChangeRow key={r.id} collection={collection} row={r}><article className="tool-record"><div className="tool-heading"><ExpandableText title={title + " entry"}><strong>{String(i + 1).padStart(2, '0')} · {r.name || r.claim || 'New entry'}</strong></ExpandableText><button type="button" className="quiet" onClick={() => remove(r.id)}>Remove<span className="sr-only"> entry {i + 1}</span></button></div>{children(r, i)}</article></ChangeRow>)}</ScrollCollection></section>;
}
export function BriefTool({ d, patch, projectId, discoveryVersion, completed = false }) {
  const [assisting, setAssisting] = useState(null);
  const assistantGuard = useRef(null);
  const labels = { offering: 'What we actually deliver', buyer: 'Buyer / customer examples', goal: 'Commercial outcome', geography: 'Delivery geography', dealSize: 'Worthwhile deal size', exclusions: 'Hard exclusions', constraints: 'Delivery constraints', sources: 'Source references / customer cases', lead: 'Brief agreed with', reviewDate: 'Review date', caveats: 'Unresolved caveats' };
  return <><Info heading="Brief canvas" title="Build a useful brief"><p>Use concrete capabilities and constraints. Distinguish a firm limit from a preference. “None known” is acceptable when genuinely checked.</p></Info><div className="tool-grid">{Object.entries(labels).map(([key, label]) => <Field key={key} label={label} path={["brief", key]} value={d.brief[key]} help={BRIEF_HELP[key]} assist={completed ? undefined : async () => { if (key === assisting) return; if (assistantGuard.current && !await assistantGuard.current()) return; setAssisting(key); }} multiline={!['lead', 'reviewDate', 'geography', 'dealSize'].includes(key)} type={key === 'reviewDate' ? 'date' : 'text'} onChange={value => patch({ brief: { ...d.brief, [key]: value } })} />)}</div>{!completed && assisting && <BriefAssist key={assisting} guardRef={assistantGuard} projectId={projectId} discoveryVersion={discoveryVersion} field={assisting} brief={d.brief} onClose={() => setAssisting(null)} onApply={(key, value) => patch({ brief: { ...d.brief, [key]: value } })} />}</>;
}
export function IdeasTool({ d, rows }) {
  return <><Info heading="Opportunity board" title="Generate hypotheses, not conclusions"><p>Try “[buyer task] manual process industries” or “[offering] customer case study”. Open original sources and record why the idea fits. Research is manual; record the original source URL on each idea.</p></Info><Collection collection="ideas" title="Ideas" rows={d.ideas} add={() => rows.add('ideas', { name: '', angle: '', reason: '', source: '' })} remove={id => rows.remove('ideas', id)}>{r => <div className="tool-grid"><Field label="Candidate market" field="name" value={r.name} onChange={v => rows.edit('ideas', r.id, 'name', v)} /><Field label="Angle" options={['Industry', 'Function', 'Problem / use case', 'Look-alike']} field="angle" value={r.angle} onChange={v => rows.edit('ideas', r.id, 'angle', v)} /><Field label="Why relevant" multiline field="reason" value={r.reason} onChange={v => rows.edit('ideas', r.id, 'reason', v)} /><Field label="Source URL" type="url" field="source" value={r.source} onChange={v => rows.edit('ideas', r.id, 'source', v)} /></div>}</Collection></>;
}
export function SegmentsTool({ d, rows }) {
  const labels = { name: 'Segment name', buyer: 'Buying role / team', problem: 'Shared problem / workflow', industry: 'Industry', geography: 'Geography', size: 'Company size range', includes: 'Inclusion rule', excludes: 'Exclusion rule', findMethod: 'Directory / filters / find method' };
  return <><Info heading="Segment builder" title="Keep lineage while clustering"><p>Select the source ideas below each segment. A segment is a defined buying population, not just a sector. Ideas may inform multiple segments.</p></Info><Collection collection="segments" title="Segments" rows={d.segments} add={() => rows.add('segments', { ...Object.fromEntries(Object.keys(labels).map(k => [k, ''])), ideaIds: [] })} remove={id => rows.remove('segments', id)}>{r => <><div className="tool-grid">{Object.entries(labels).map(([key, label]) => <Field key={key} label={label} field={key} value={r[key]} multiline={['includes', 'excludes', 'findMethod'].includes(key)} onChange={v => rows.edit('segments', r.id, key, v)} />)}</div><Picks label="Merged from ideas" items={d.ideas} field="ideaIds" value={r.ideaIds} onChange={v => rows.edit('segments', r.id, 'ideaIds', v)} /></>}</Collection></>;
}
export function EvidenceTool({ d, rows }) {
  const segments = d.segments.map(s => ({ value: s.id, label: s.name || 'Unnamed segment' }));
  return <><Info heading="Evidence notebook" title="Source discipline"><p>Capture original URLs and short quotes, not copied reports. Scope must state population, geography and period. For size claims, include units and calculation. Mark proxy/estimate explicitly; unknowns belong in gaps.</p><a href="https://ec.europa.eu/eurostat/" target="_blank" rel="noreferrer">Open Eurostat ↗</a></Info>{!d.segments.length ? <p className="discovery-empty">Define segments in Step 3 before collecting evidence.</p> : <Collection collection="evidence" title="Evidence" rows={d.evidence} add={() => rows.add('evidence', { segmentId: d.segments[0].id, lens: 'Size', claim: '', quote: '', url: '', date: '', scope: '', kind: '', direction: '', confidence: '', interpretation: '', method: '', gaps: '' })} remove={id => rows.remove('evidence', id)}>{r => <><div className="tool-grid"><Field label="Segment" options={segments} field="segmentId" value={r.segmentId} onChange={v => { if (v) rows.edit('evidence', r.id, 'segmentId', v); }} /><Field label="Research lens" options={LENSES} field="lens" value={r.lens} onChange={v => rows.edit('evidence', r.id, 'lens', v)} />{[['claim', 'Claim / finding'], ['quote', 'Short source quote'], ['url', 'Source URL'], ['date', 'Observed date'], ['scope', 'Population, geography and period'], ['interpretation', 'Interpretation'], ['method', 'Units / calculation / proxy method'], ['gaps', 'Gaps / limitations']].map(([k, label]) => <Field key={k} label={label} field={k} value={r[k]} type={k === 'date' ? 'date' : k === 'url' ? 'url' : 'text'} multiline={!['url', 'date'].includes(k)} onChange={v => rows.edit('evidence', r.id, k, v)} />)}<Field label="Evidence kind" options={['Direct', 'Proxy', 'Estimate']} field="kind" value={r.kind} onChange={v => rows.edit('evidence', r.id, 'kind', v)} /><Field label="Signal direction" options={['Supporting', 'Opposing', 'Neutral']} field="direction" value={r.direction} onChange={v => rows.edit('evidence', r.id, 'direction', v)} /><Field label="Confidence" options={['Low', 'Medium', 'High']} field="confidence" value={r.confidence} onChange={v => rows.edit('evidence', r.id, 'confidence', v)} /></div>{safeURL(r.url) && <a href={r.url} target="_blank" rel="noreferrer">Inspect source ↗</a>}</>}</Collection>}</>;
}
export function RankTable({ d, weights }) {
  const ranks = ranking(d, weights);
  return <ScrollCollection label="Segment ranking"><div className="table-wrap"><table className="rank-table"><thead><tr><th>Rank</th><th>Segment</th><th>Weighted score / 5</th></tr></thead><tbody>{ranks.map((r, i) => <tr key={r.segment.id}><td>{r.score === null ? '—' : ranks.findIndex(x => x.score === r.score) + 1}</td><td><ExpandableText title="Segment name">{r.segment.name || 'Unnamed segment'}</ExpandableText></td><td>{r.score === null ? 'Incomplete evidence / ratings / weights' : r.score.toFixed(2)}</td></tr>)}</tbody></table>{!ranks.length && <p>No segments yet.</p>}</div></ScrollCollection>;
}
export function ScoreTool({ d, patch, upsert }) {
  const [scenario, setScenario] = useState(null);
  return <><Info heading="Weighted scorecard" title="Rating rubric & formula"><p>1 = very weak, 2 = weak, 3 = workable, 4 = strong, 5 = exceptional. Anchor ratings in segment evidence and agree the scale with your lead. Higher means better: rate LOW competition and LOW risk.</p><p>Weighted score = Σ(rating × weight) / 100. Missing support produces “Incomplete”, never an invented score. Weights must total 100.</p></Info><div className="weights-grid">{CRITERIA.map(([k, label]) => <Field key={k} label={label + ' weight %'} type="number" path={["weights", k]} value={d.weights[k]} onChange={v => patch({ weights: { ...d.weights, [k]: Number(v) } })} />)}</div><p className="hint">Total: {Object.values(d.weights).reduce((n, w) => n + w, 0)} / 100</p><RankTable d={d} /><ScrollCollection label="Segment records">{d.segments.map(s => <details className="score-segment" key={s.id}><summary>{s.name || 'Unnamed segment'} · rate seven criteria</summary>{CRITERIA.map(([key, label]) => {
    const r = d.scores.find(x => x.segmentId === s.id && x.criterion === key) || { id: crypto.randomUUID(), segmentId: s.id, criterion: key, value: null, reason: '', evidenceIds: [] };
    const change = (k, v) => upsert('scores', { ...r, [k]: v }, x => x.segmentId === s.id && x.criterion === key);
    return <ChangeRow key={key} collection="scores" row={r} present={d.scores.some(x => x.segmentId === s.id && x.criterion === key)} match={x => x.segmentId === s.id && x.criterion === key}><div className="score-row"><Field label={label + ' rating'} options={[1, 2, 3, 4, 5].map(n => ({ value: n, label: `${n} / 5` }))} field="value" value={r.value ?? ''} onChange={v => change('value', v ? Number(v) : null)} /><Field label={label + ' reason'} multiline field="reason" value={r.reason} onChange={v => change('reason', v)} /><Picks label={label + ' evidence'} items={d.evidence.filter(e => e.segmentId === s.id)} field="evidenceIds" value={r.evidenceIds} onChange={v => change('evidenceIds', v)} /></div></ChangeRow>;
  })}</details>)}</ScrollCollection><details className="sensitivity"><summary>Weight sensitivity sandbox</summary><p className="hint">Local experiment only. Does not change saved weights or rankings.</p><button onClick={() => setScenario({ ...d.weights })}>Copy current weights</button>{scenario && <><div className="weights-grid">{CRITERIA.map(([k, label]) => <Field key={k} label={'Trial ' + label} type="number" value={scenario[k]} onChange={v => setScenario({ ...scenario, [k]: Number(v) })} />)}</div><RankTable d={d} weights={scenario} /></>}</details></>;
}
export function ReviewTool({ d, rows, upsert }) {
  return <><Info heading="Challenge desk" title="Be a genuine skeptic"><p>Reopen the source behind the largest number, test buyer reachability and look for overlooked substitutes. Record what you checked even when no objections remain. High-severity open findings block completion.</p></Info><RankTable d={d} /><ScrollCollection label="Segment records">{d.segments.map(s => {
    const r = d.reviews.find(x => x.segmentId === s.id) || { id: crypto.randomUUID(), segmentId: s.id, reviewer: '', date: '', notes: '' };
    return <ChangeRow key={s.id} collection="reviews" row={r} present={d.reviews.some(x => x.segmentId === s.id)} match={x => x.segmentId === s.id}><section className="tool-record"><h3>{s.name} · review</h3><div className="tool-grid">{[['reviewer', 'Reviewer'], ['date', 'Reviewed on'], ['notes', 'Verification notes / sources reopened']].map(([key, label]) => <Field key={key} label={label} field={key} value={r[key]} type={key === 'date' ? 'date' : 'text'} multiline={key === 'notes'} onChange={v => upsert('reviews', { ...r, [key]: v }, x => x.segmentId === s.id)} />)}</div></section></ChangeRow>;
  })}</ScrollCollection>{d.segments.length > 0 && <Collection collection="challenges" title="Challenges" rows={d.challenges} add={() => rows.add('challenges', { segmentId: d.segments[0].id, claim: '', problem: '', severity: 'High', required: '', owner: '', state: 'Open', resolution: '', evidenceIds: [] })} remove={id => rows.remove('challenges', id)}>{r => <><div className="tool-grid"><Field label="Challenged segment" options={d.segments.map(s => ({ value: s.id, label: s.name }))} field="segmentId" value={r.segmentId} onChange={v => { if (v) rows.edit('challenges', r.id, 'segmentId', v); }} />{[['claim', 'Claim under review'], ['problem', 'Problem / objection'], ['required', 'Required evidence / action'], ['owner', 'Resolution owner'], ['resolution', 'Resolution explanation']].map(([k, label]) => <Field key={k} label={label} multiline field={k} value={r[k]} onChange={v => rows.edit('challenges', r.id, k, v)} />)}<Field label="Severity" options={['Low', 'Medium', 'High']} field="severity" value={r.severity} onChange={v => rows.edit('challenges', r.id, 'severity', v)} /><Field label="Resolution state" options={['Open', 'Resolved']} field="state" value={r.state} onChange={v => rows.edit('challenges', r.id, 'state', v)} /></div><Picks label="Resolution evidence" items={d.evidence.filter(e => e.segmentId === r.segmentId)} field="evidenceIds" value={r.evidenceIds} onChange={v => rows.edit('challenges', r.id, 'evidenceIds', v)} /></>}</Collection>}</>;
}
export function DecisionTool({ d, patch, upsert }) {
  return <><Info heading="Decision & target brief" title="Turn a ranking into an actionable decision"><p>A = pursue now · B = watch / research later · C = drop. For Tier A, describe the exact company filters, exclusions and discovery queries. A human lead owns the decision; completing the form is not independent verification.</p></Info><RankTable d={d} /><ScrollCollection label="Segment records">{d.segments.map(s => {
    const r = d.decisions.find(x => x.segmentId === s.id) || { id: crypto.randomUUID(), segmentId: s.id, tier: '', reason: '', condition: '', filters: '', exclusions: '', queries: '' };
    const change = (k, v) => upsert('decisions', { ...r, [k]: v }, x => x.segmentId === s.id);
    return <ChangeRow key={s.id} collection="decisions" row={r} present={d.decisions.some(x => x.segmentId === s.id)} match={x => x.segmentId === s.id}><section className="tool-record"><ExpandableText title="Segment name"><h3>{s.name}</h3></ExpandableText><ExpandableText className="hint" title="Segment definition">Definition: {s.includes} · Find via: {s.findMethod}</ExpandableText><Field label="Decision tier" options={[{ value: 'A', label: 'A · Pursue now' }, { value: 'B', label: 'B · Watch / research later' }, { value: 'C', label: 'C · Drop' }]} field="tier" value={r.tier} onChange={v => change('tier', v)} /><div className="tool-grid">{[['reason', 'Decision reason'], ['condition', 'Condition for reconsideration'], ['filters', 'Hard company filters'], ['exclusions', 'Target exclusions'], ['queries', 'Directory links / example queries']].map(([key, label]) => <Field key={key} label={label} multiline field={key} value={r[key]} onChange={v => change(key, v)} />)}</div></section></ChangeRow>;
  })}</ScrollCollection><h3>Decision record & handoff</h3><div className="tool-grid">{[['lead', 'Decision maker'], ['recipient', 'Handoff recipient'], ['date', 'Decision date'], ['caveats', 'Remaining caveats / assumptions']].map(([key, label]) => <Field key={key} label={label} path={["commitment", key]} value={d.commitment[key]} type={key === 'date' ? 'date' : 'text'} multiline={key === 'caveats'} onChange={v => patch({ commitment: { ...d.commitment, [key]: v } })} />)}</div></>;
}