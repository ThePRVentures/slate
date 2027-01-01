import { ExpandableText, ScrollCollection } from './content-overflow';
import React, { useState } from 'react';
import { api } from './api';
import { AdminLLM } from './admin-llm';
import { ErrorNotice, Heading, PasswordField, useResource, Loading, LoadError, Status } from './components';

function AccountRow({ user, reload, notify }) {
  const [password, setPassword] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  async function change(action, body) {
    setBusy(true); setError('');
    try { await api(`/admin/accounts/${user.id}/${action}`, { method: 'PATCH', body }); setPassword(''); reload(); notify(action === 'password' ? 'Temporary password set. Earlier sessions revoked.' : 'Account updated. Earlier sessions revoked.'); }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  return <article className="account-item"><div className="account-heading"><div><ExpandableText title="Account name"><strong>{user.name}</strong></ExpandableText><ExpandableText title="Account email">{user.email}</ExpandableText></div><div className="account-badges"><span className="badge">{user.role === 'admin' ? 'Admin' : 'Member'}</span><Status value={user.active ? 'Active' : 'Disabled'} />{user.mustChangePassword && <span className="badge">Password change required</span>}</div></div><ErrorNotice message={error} />
    {user.role === 'admin' ? <p className="hint">Workspace administrator · This role cannot be disabled or assigned through registration.</p> : <div className="account-actions"><button disabled={busy} onClick={() => change('status', { active: !user.active })}>{user.active ? 'Disable account' : 'Enable account'}</button><details><summary>Reset password</summary><form className="stack compact" onSubmit={e => { e.preventDefault(); change('password', { password }); }}><PasswordField label="New temporary password" name="resetPassword" value={password} onChange={setPassword} /><p className="hint">Revokes all sessions and requires a password change.</p><button disabled={busy}>Set temporary password</button></form></details></div>}
  </article>;
}

export function AdminPage({ notify, refreshSession }) {
  const [revision, setRevision] = useState(0), [q, setQ] = useState(''), [query, setQuery] = useState('');
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [password, setPassword] = useState('');
  const [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const resource = useResource('/admin/accounts?q=' + encodeURIComponent(query), revision);
  async function toggle() {
    setBusy(true); setError('');
    try { await api('/admin/settings', { method: 'PATCH', body: { registrationEnabled: !resource.data.registrationEnabled } }); setRevision(revision + 1); await refreshSession(); notify('Registration setting updated.'); }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function create(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      await api('/admin/accounts', { method: 'POST', body: { name, email, password } });
      setName(''); setEmail(''); setPassword(''); setRevision(revision + 1);
      notify('Member created. Share the temporary password securely; a change is required at first sign-in.');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  return <><Heading icon="♙" title="Accounts & access" subtitle="Manage who can join. Everyone gets the same project features." /><ErrorNotice message={error} />
    {resource.loading ? <Loading /> : resource.error ? <LoadError error={resource.error} retry={() => setRevision(revision + 1)} /> : <section className="setting-row"><div><h2>Public account creation</h2><p>{resource.data.registrationEnabled ? 'Anyone who can reach Slate can create a member account.' : 'Only you can create accounts. The create-account link is hidden.'}</p><Status value={resource.data.registrationEnabled ? 'Enabled' : 'Disabled'} /></div><button disabled={busy} onClick={toggle}>{resource.data.registrationEnabled ? 'Disable' : 'Enable'} public registration</button></section>}
    <section className="card"><h2>Create a member account</h2><p className="hint">New members can manage all projects. They must change their temporary password on first login.</p><form className="stack" onSubmit={create}><div className="form-grid"><label>Name<input name="name" required maxLength={100} autoComplete="off" value={name} onChange={e => setName(e.target.value)} /></label><label>Email<input name="email" type="email" required maxLength={254} autoComplete="off" value={email} onChange={e => setEmail(e.target.value)} /></label></div><PasswordField label="Temporary password" name="password" value={password} onChange={setPassword} /><button className="primary" disabled={busy}>{busy ? 'Saving…' : 'Create member'}</button></form></section>
    <section className="document-section"><h2>Workspace accounts</h2><form className="filters" onSubmit={e => { e.preventDefault(); setQuery(q); }}><input type="search" aria-label="Search accounts" placeholder="Search name or email…" value={q} onChange={e => setQ(e.target.value)} /><button>Search</button>{query && <button type="button" className="quiet" onClick={() => { setQ(''); setQuery(''); }}>Clear</button>}</form><ScrollCollection label="Workspace accounts" className="account-list">{resource.data?.users.map(user => <AccountRow key={user.id} user={user} notify={notify} reload={() => setRevision(x => x + 1)} />)}{resource.data?.users.length === 0 && <p>No matching accounts.</p>}</ScrollCollection></section>
    <AdminLLM />
  </>;
}