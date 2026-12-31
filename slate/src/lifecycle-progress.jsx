import React from 'react';
import { STAGES } from './project-navigation';

export function LifecycleProgress({ project }) {
  const completed = project.discoveryCompleted === 7 ? 1 : 0;
  const total = STAGES.length;
  const percent = Number((completed / total * 100).toFixed(1));
  return <div className="lifecycle-progress">
    <div className="lifecycle-track" role="progressbar" aria-label={`${project.name}: lifecycle progress`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed} aria-valuetext={`${completed} of ${total} stages completed (${percent}%)`}>
      {STAGES.map(([title], i) => <span key={title} className={i < completed ? 'done' : ''} />)}
    </div>
    <small className="lifecycle-percent">{percent}%</small>
  </div>;
}