import React, { useState } from 'react';
import { api } from './api';
import { ErrorNotice, Heading, Link, Status, useResource, Loading, LoadError, useUnsaved } from './components';

export const STATUSES = ['Planning', 'Active', 'On hold', 'Completed', 'Archived'];
export function ProjectsPage() {
  const [q, setQ] = useState(''), [status, setStatus] = useState(''), [filter, setFilter] = useState(''), [revision, retry] = useState(0);
  const { data, error, loading } = useResource('/projects' + filter, revision);
  return <><Heading title="Projects" subtitle="A shared home for what your team is working on."><Link className="button primary" to="#/projects/new">+ New project</Link></Heading>
    <div className="view-tabs"><span className="active-tab">All projects <span className="count">{data?.total ?? '—'}</span></span><span className="view-note">Everyone in this workspace can view and manage projects.</span></div>
    <form className="filters" onSubmit={e => { e.preventDefault(); setFilter('?' + new URLSearchParams({ q, status })); }}><input name="q" type="search" aria-label="Search projects" placeholder="Search projects…" value={q} onChange={e => setQ(e.target.value)} /><select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{STATUSES.map(s => <option key={s}>{s}</option>)}</select><button>Filter</button>{filter && <button type="button" className="quiet" onClick={() => { setQ(''); setStatus(''); setFilter(''); }}>Clear</button>}</form>
    {loading ? <Loading /> : error ? <LoadError error={error} retry={() => retry(revision + 1)} /> : data.projects.length ? <><div className="table-wrap"><table className="project-table"><thead><tr><th>Project</th><th>Status</th><th>Created by</th><th>Due date</th><th>Last edited</th></tr></thead><tbody>{data.projects.map(p => <tr key={p.id}><td><Link className="project-name" to={'#/projects/' + p.id}><span className="doc-icon">▤</span>{p.name}</Link>{p.description && <p className="row-summary">{p.description.slice(0, 110)}{p.description.length > 110 ? '…' : ''}</p>}</td><td><Status value={p.status} /></td><td>{p.creator}</td><td>{p.due_date || '—'}</td><td>{p.updated_at.slice(0, 10)}</td></tr>)}</tbody></table></div><p className="hint result-count">{data.projects.length} projects shown</p></> : <section className="empty-state"><div className="empty-icon">▧</div><h2>{filter ? 'No matching projects' : 'Start with a project'}</h2><p>{filter ? 'Try another search or status.' : 'Give your next initiative a name, an objective and a place to grow.'}</p><Link className="button" to="#/projects/new">+ Create project</Link></section>}
  </>;
}

export function ProjectEditor({ project = null, notify }) {
  const [form, setForm] = useState({ name: project?.name || '', description: project?.description || '', objective: project?.objective || '', status: project?.status || 'Planning', dueDate: project?.due_date || '', version: project?.version });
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
  return <><Heading icon="▤" title={project ? 'Edit project' : 'Create a project'} subtitle={project ? 'Keep the team up to date with clear context.' : 'Start small. Capture the goal and shape the work as you go.'} /><ErrorNotice message={error} />
    <form className="stack project-form" onSubmit={submit}><label>Project name <span className="required">*</span><input required maxLength={120} placeholder="e.g. Customer onboarding refresh" {...field('name')} /></label><label>Description<textarea rows="4" maxLength={5000} placeholder="What is this project about?" {...field('description')} /></label><label>Objective<textarea rows="3" maxLength={2000} placeholder="What should success look like?" {...field('objective')} /></label><div className="form-grid"><label>Status<select {...field('status')}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></label><label>Due date <small>Optional</small><input type="date" {...field('dueDate')} /></label></div><p className="hint">Shared with everyone in this workspace. Admin and member project permissions are identical.</p><div className="form-actions"><button className="primary" disabled={busy}>{busy ? 'Saving…' : project ? 'Save changes' : 'Create project'}</button><Link className="button" to={project ? '#/projects/' + project.id : '#/projects'}>Cancel</Link>{project && <button type="button" className="quiet" onClick={() => { if (!dirty || confirm('Discard this draft and load the latest version?')) { setDirty(false); location.reload(); } }}>Load latest version</button>}</div></form></>;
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
    try { await api('/projects/' + id, { method: 'PATCH', body: { ...p, dueDate: p.due_date || '', status: 'Archived' } }); retry(revision + 1); notify('Project archived. Edit its status to restore it.'); }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function remove(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { await api('/projects/' + id, { method: 'DELETE', body: { confirmName, version: p.version } }); notify('Project deleted.'); location.hash = '#/projects'; }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  return <><Heading icon="▤" title={p.name}><Link className="button" to={'#/projects/' + id + '/edit'}>Edit project</Link></Heading><ErrorNotice message={error} /><dl className="properties"><dt>Status</dt><dd><Status value={p.status} /></dd><dt>Created by</dt><dd>{p.creator}</dd><dt>Due date</dt><dd>{p.due_date || 'Not set'}</dd><dt>Created</dt><dd>{p.created_at} UTC</dd><dt>Last edited</dt><dd>{p.updated_at} UTC · Version {p.version}</dd><dt>Access</dt><dd>All workspace members</dd></dl>
    <section className="document-section"><h2>Description</h2><div className={'prose ' + (!p.description ? 'muted' : '')}>{p.description || 'No description yet.'}</div></section><section className="document-section"><h2>Objective</h2><div className={'prose ' + (!p.objective ? 'muted' : '')}>{p.objective || 'No objective yet.'}</div></section>
    <section className="document-section"><h2>Activity</h2>{activity.map(a => <div className="activity" key={a.id}><span className="activity-dot" /><div><strong>{a.event}</strong><p>{a.detail}</p><small>{a.actor || 'System'} · {a.at} UTC</small></div></div>)}</section>
    <details className="project-settings"><summary>Project management</summary><p className="hint">Archiving retains the project and its history. Edit its status to restore it.</p>{p.status !== 'Archived' && <button disabled={busy} onClick={archive}>Archive project</button>}<details className="danger-zone"><summary>Delete permanently</summary><p>Deletion cannot be undone. Type <strong>{p.name}</strong> to confirm.</p><form className="stack" onSubmit={remove}><label>Project name confirmation<input name="confirmName" required autoComplete="off" value={confirmName} onChange={e => setConfirmName(e.target.value)} /></label><button className="danger" disabled={busy}>Delete project</button></form></details></details>
  </>;
}