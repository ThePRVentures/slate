import { ExpandableText, ScrollCollection } from './content-overflow';
import React, { useState } from 'react';
import { api } from './api';
import { ProjectProgress } from './project-progress';
import { LifecycleProgress } from './lifecycle-progress';
import { ProjectActions } from './project-actions';
import { ErrorNotice, Heading, Link, useResource, Loading, LoadError, useUnsaved } from './components';

export function ProjectsPage({ notify }) {
  const [q, setQ] = useState(''), [filter, setFilter] = useState(''), [revision, retry] = useState(0);
  const { data, error, loading } = useResource('/projects' + filter, revision);
  return <><Heading title="Projects" subtitle="A focused space to discover your next market."><Link className="button primary" to="#/projects/new">+ New project</Link></Heading>
    <div className="view-tabs"><span className="active-tab">All projects <span className="count">{data?.total ?? '—'}</span></span><span className="view-note">Shared with your workspace</span></div>
    <form className="filters" onSubmit={e => { e.preventDefault(); setFilter('?' + new URLSearchParams({ q })); }}><input name="q" type="search" aria-label="Search projects" placeholder="Search projects…" value={q} onChange={e => setQ(e.target.value)} /><button>Search</button>{filter && <button type="button" className="quiet" onClick={() => { setQ(''); setFilter(''); }}>Clear</button>}</form>
    {loading ? <Loading /> : error ? <LoadError error={error} retry={() => retry(revision + 1)} /> : data.projects.length ? <><ScrollCollection label="Projects"><div className="table-wrap"><table className="project-table"><thead><tr><th>Project</th><th>Progress</th><th>Created by</th><th>Last edited</th><th className="project-action-column"><span className="sr-only">Actions</span></th></tr></thead><tbody>{data.projects.map(p => <tr key={p.id}><td><Link className="project-name" to={'#/projects/' + p.id}><span className="doc-icon">▤</span>{p.name}</Link>{p.status === 'Archived' && <small>Archived</small>}</td><td><LifecycleProgress project={p} /></td><td>{p.creator}</td><td>{p.updated_at.slice(0, 10)}</td><td><ProjectActions project={p} reload={() => retry(n => n + 1)} notify={notify} /></td></tr>)}</tbody></table></div></ScrollCollection><p className="hint result-count">{data.projects.length} projects shown</p></> : <section className="empty-state"><div className="empty-icon">▧</div><h2>{filter ? 'No matching projects' : 'Start with a project'}</h2><p>{filter ? 'Try another search.' : 'Name your initiative, then work through Market Discovery.'}</p><Link className="button" to="#/projects/new">+ Create project</Link></section>}
  </>;
}

export function ProjectEditor({ project = null, notify }) {
  const [form, setForm] = useState({ name: project?.name || '', description: project?.description || '', version: project?.version });
  const [error, setError] = useState(''), [busy, setBusy] = useState(false), [dirty, setDirty] = useState(false);
  useUnsaved(dirty);
  const field = name => ({ name, value: form[name], onChange: e => { setForm({ ...form, [name]: e.target.value }); setDirty(true); } });
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const data = await api('/projects' + (project ? '/' + project.id : ''), { method: project ? 'PATCH' : 'POST', body: form });
      setDirty(false); notify(project ? 'Project updated.' : 'Project created.'); location.hash = '#/projects/' + data.project.id;
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  return <><Heading icon="▤" title={project ? 'Edit project' : 'Create a project'} subtitle="A name and some context. Nothing extra." /><ErrorNotice message={error} />
    <form className="stack project-form" onSubmit={submit}><label>Project name<input required maxLength={120} placeholder="e.g. Find our next growth market" {...field('name')} /></label><label>Description<textarea rows="4" maxLength={5000} placeholder="What are you exploring?" {...field('description')} /></label><p className="hint">Everyone in this workspace can contribute to the project and its discovery.</p><div className="form-actions"><button className="primary" disabled={busy}>{busy ? 'Saving…' : project ? 'Save changes' : 'Create project'}</button><Link className="button" to={project ? '#/projects/' + project.id : '#/projects'}>Cancel</Link>{project && <button type="button" className="quiet" onClick={() => { if (!dirty || confirm('Discard this draft and load the latest version?')) location.reload(); }}>Load latest version</button>}</div></form></>;
}

export function ProjectPage({ id, edit, notify }) {
  const [revision, retry] = useState(0), [error, setError] = useState(''), [busy, setBusy] = useState(false), [confirmName, setConfirmName] = useState('');
  const resource = useResource('/projects/' + id, revision);
  if (resource.loading) return <Loading />;
  if (resource.error) return <LoadError error={resource.error} retry={() => retry(revision + 1)} />;
  const { project: p, activity } = resource.data;
  if (edit) return <ProjectEditor key={p.id + ':' + p.version} project={p} notify={notify} />;
  async function archive() {
    setBusy(true); setError('');
    try { await api('/projects/' + id, { method: 'PATCH', body: { name: p.name, description: p.description, version: p.version, status: p.status === 'Archived' ? 'Planning' : 'Archived' } }); retry(revision + 1); notify(p.status === 'Archived' ? 'Project restored.' : 'Project archived.'); }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function remove(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { await api('/projects/' + id, { method: 'DELETE', body: { confirmName, version: p.version } }); notify('Project and discovery deleted.'); location.hash = '#/projects'; }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  return <><Heading icon="▤" title={p.name}><Link className="button" to={'#/projects/' + id + '/edit'}>Edit project</Link></Heading><ErrorNotice message={error} />
    <ProjectProgress id={id} />
    <div className="project-overview-grid"><div className="project-overview-details">
    <dl className="properties"><dt>Created by</dt><dd>{p.creator}</dd><dt>Last edited</dt><dd>{p.updated_at} UTC</dd><dt>Access</dt><dd>All workspace members {p.status === 'Archived' && '· Archived project'}</dd></dl>
    <section className="document-section"><h2>Description</h2><ExpandableText className="prose" title="Project description">{p.description || 'No description yet.'}</ExpandableText></section>
    <details className="project-settings"><summary>Project management</summary><p className="hint">Archive or restore without removing your discovery work.</p><button disabled={busy} onClick={archive}>{p.status === 'Archived' ? 'Restore project' : 'Archive project'}</button><details className="danger-zone"><summary>Delete permanently</summary><p>This also deletes the discovery workspace. Type <strong>{p.name}</strong> to confirm.</p><form className="stack" onSubmit={remove}><label>Project name confirmation<input name="confirmName" required autoComplete="off" value={confirmName} onChange={e => setConfirmName(e.target.value)} /></label><button className="danger" disabled={busy}>Delete project</button></form></details></details>
    </div><section className="project-overview-activity" aria-label="Project activity"><h2>Activity</h2><ScrollCollection label="Activity">{activity.map(a => <div className="activity" key={a.id}><span className="activity-dot" /><div><strong>{a.event}</strong><ExpandableText title={a.event}>{a.detail}</ExpandableText><small>{a.actor || 'System'} · {a.at} UTC</small></div></div>)}{activity.length === 0 && <p className="hint">No activity yet.</p>}</ScrollCollection></section></div>
  </>;
}