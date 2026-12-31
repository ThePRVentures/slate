import React from 'react';
import { Link, useResource } from './components';
import { STEPS } from '../shared/discovery';

const LABELS = ['Brief', 'Ideas', 'Segments', 'Evidence', 'Scores', 'Review', 'Decision'];

export function ProjectProgress({ id }) {
  const { data, loading, error } = useResource(`/projects/${id}/discovery`);
  const completed = data?.data.completed || [];
  const next = STEPS.findIndex((_, i) => !completed.includes(i + 1));
  const finished = !!data && next === -1;
  const current = next + 1;
  return <section className="project-progress" aria-label="Project workflow progress">
    <div className="progress-heading"><div><span className="eyebrow">STAGE 01 / 15</span><h2>Market Discovery</h2></div><div className="progress-actions"><Link className="button" to={`#/projects/${id}/discovery`}>Open Market Discovery ↗</Link>{data && !error && !finished && <Link className="button primary" to={`#/projects/${id}/discovery/${current}`}>Continue substep {current} →</Link>}</div></div>
    {loading ? <p role="status">Loading saved progress…</p> : error ? <p role="alert">Progress unavailable. Open Market Discovery to retry.</p> : <>
      <div className="progress-count">{completed.length} / 7 completed · {Math.round(completed.length / 7 * 100)}%</div>
      <div className="progress-track" role="progressbar" aria-label="Market Discovery completion" aria-valuemin={0} aria-valuemax={7} aria-valuenow={completed.length} aria-valuetext={`${completed.length} of 7 substeps completed${finished ? '' : `; next: ${STEPS[next].title}`}`}>
        {STEPS.map((s, i) => <span key={s.title} className={completed.includes(i + 1) ? 'done' : current === i + 1 ? 'current' : ''} />)}
      </div>
      <nav aria-label="Discovery progress substeps"><ol className="progress-substeps">{STEPS.map((s, i) => {
        const done = completed.includes(i + 1), active = !finished && current === i + 1;
        return <li key={s.title}><Link to={`#/projects/${id}/discovery/${i + 1}`} className={done ? 'done' : active ? 'current' : ''} aria-current={active ? 'step' : undefined} aria-label={`${i + 1}. ${s.title} — ${done ? 'Completed' : active ? 'Current' : 'Upcoming'}`} title={s.title}><span className="progress-marker" aria-hidden="true">{done ? '✓' : i + 1}</span><span>{LABELS[i]}<small>{done ? 'Done' : active ? 'Current' : 'Upcoming'}</small></span></Link></li>;
      })}</ol></nav>
      {finished && <p className="hint">Next handoff: Company Discovery · not available yet.</p>}
    </>}
  </section>;
}