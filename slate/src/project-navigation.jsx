import React, { useEffect, useState } from 'react';
import { Link, useResource } from './components';
import { STEPS } from '../shared/discovery';

// Stage/substep names follow the retained condensed workflow guides.
export const STAGES = [
  ['Market Discovery', STEPS.map(s => s.title)],
  ['Company Discovery', ['Turn the segment into a search plan', 'Hunt for candidate companies', 'Clean up & dedupe', 'Fill in the facts', 'Filter & prioritize', 'Sanity-check the list', 'Approve & package']],
  ['Company Research', ['Plan the research', 'Gather sources', 'Structure the facts', 'Make sense of it', 'Assess relevance to us', 'Fact-check', 'Finalize the dossier']],
  ['Pain-Point Identification', ['Load the context', 'Brainstorm likely pains', 'Find evidence for each pain', 'Estimate the mechanism & size', 'Prioritize', 'Challenge the list', 'Record & package']],
  ['Opportunity Assessment', ['Frame each pain as an opportunity', 'Pull together impact & evidence', 'Check feasibility', 'Model the money', 'Score & decide pursue/skip', 'Challenge the optimism', 'Commit & package']],
  ['Contact Discovery', ['Define who we need', 'Find the people', 'Dedupe & attach to the account', 'Get & verify contact details', 'Map the committee & prioritize', 'Check the targets', 'Approve & package']],
  ['Customer Outreach', ['Plan the outreach', 'Research each person for personalization', 'Write the messages', 'Review for quality & compliance', 'Schedule & send', 'Monitor & triage replies', 'Optimize & hand off']],
  ['Customer Engagement', ['Decide the meeting goal', 'Book the meeting', 'Build context & rapport angles', 'Prepare the briefing', 'Run the meeting', 'Capture the outcome', 'Follow up & hand off']],
  ['Problem Discovery', ['Plan discovery', 'Run sessions & collect inputs', 'Map the current state', 'Extract problems & requirements', 'Analyze gaps & prioritize', 'Challenge our understanding', 'Synthesize & hand off']],
  ['Pain-Point Validation', ['Pair hypotheses with evidence', 'Weigh supporting vs. contradicting evidence', 'Decide the status', 'Refine & quantify the real pains', 'Prioritize the confirmed pains', 'Anti-bias challenge', 'Report & hand off']],
  ['Opportunity Qualification', ['Frame against the method', 'Spot the gaps', 'Fill the gaps', 'Shape the deal', 'Score & decide pursue', 'Pressure-test', 'Plan next steps & hand off']],
  ['Solution Engineering', ['Assemble the brief', 'Generate options', 'Design the architecture', 'Estimate effort, cost & risk', 'Score & recommend', 'Technical review', 'Package the design & hand off']],
  ['Solution Demonstration', ['Plan the demo', 'Build the prototype & materials', 'Dry run & QA', 'Deliver the demo', 'Capture & analyze feedback', 'Judge real fit', 'Report & hand off']],
  ['Commercial Conversion', ['Assemble the deal file', 'Handle objections & build the business case', 'Write the proposal', 'Get internal approvals & legal review', 'Negotiate', 'Validate final terms', 'Close & hand off']],
  ['Solution Delivery & Relationship Management', ['Plan delivery & the account', 'Implement', 'Go live & drive adoption', 'Measure outcomes', 'Manage the relationship & health', 'Spot risk & find expansion', 'Renew, get advocacy & loop back']],
];

export function ProjectNavigation({ id, route }) {
  const resource = useResource(`/projects/${id}/discovery`);
  const [live, setLive] = useState(null);
  const inDiscovery = route.includes('/discovery');
  useEffect(() => {
    const update = e => { if (String(e.detail.id) === id) setLive(e.detail); };
    window.addEventListener('slate-discovery-position', update);
    return () => window.removeEventListener('slate-discovery-position', update);
  }, [id]);
  const completed = live?.completed ?? resource.data?.data.completed ?? [];
  const current = inDiscovery ? live?.view === 'summary' ? null : live?.step ?? (Number(route.split('/')[4]) || null) : Math.min(completed.length + 1, 7);
  const project = live?.project ?? resource.data?.project;
  return <section className="project-navigation" aria-label="Opened project"><span className="nav-caption">OPEN PROJECT</span>
    {resource.loading && !project ? <p className="hint">Loading project…</p> : resource.error && !project ? <p className="hint">Project navigation unavailable.</p> : <>
      <Link className="opened-project" to={`#/projects/${id}`} aria-current={route === `/projects/${id}` ? 'page' : undefined}>▤ <span>{project?.name}</span></Link>
      <nav aria-label="Project stages"><ol className="stage-list">{STAGES.map(([title, steps], i) => <li key={title}>
        <details className={'stage-branch ' + (i === 0 ? 'current-stage' : '')} open={i === 0 ? true : undefined}>
          <summary><span className="stage-index">{String(i + 1).padStart(2, '0')}</span><span>{i === 0 ? inDiscovery ? <button className="stage-summary-link" type="button" aria-current={live?.view === 'summary' ? 'page' : undefined} onClick={e => { e.preventDefault(); window.dispatchEvent(new CustomEvent('slate-discovery-select', { detail: { id, view: 'summary' } })); }}>Market Discovery</button> : <Link className="stage-summary-link" to={`#/projects/${id}/discovery`} onClick={e => e.stopPropagation()}>Market Discovery</Link> : title}<small>{i === 0 ? completed.length === 7 ? 'Completed · 7/7' : 'Current stage · Market Discovery' : 'Planned · not available yet'}</small></span></summary>
          <ol className="substep-list" aria-label={title + ' substeps'}>{steps.map((name, n) => <li key={name}>{i === 0 ? inDiscovery ?
            <button type="button" aria-current={current === n + 1 ? 'step' : undefined} onClick={() => window.dispatchEvent(new CustomEvent('slate-discovery-select', { detail: { id, step: n + 1 } }))}><span>{completed.includes(n + 1) ? '✓' : n + 1}</span>{name}</button> :
            <Link to={`#/projects/${id}/discovery/${n + 1}`} aria-current={current === n + 1 ? 'step' : undefined}><span>{completed.includes(n + 1) ? '✓' : n + 1}</span>{name}</Link> :
            <span className="planned-substep"><span>{n + 1}</span>{name}</span>}</li>)}</ol>
        </details>
      </li>)}</ol></nav>
    </>}
  </section>;
}