import { ExpandableText, ScrollCollection } from './content-overflow';
import React, { useState } from 'react';
import { api } from './api';
import { ErrorNotice, Heading, Link, PasswordField } from './components';

export function AuthPage({ register, session, onSession, refresh }) {
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [password, setPassword] = useState(''), [confirm, setConfirm] = useState('');
  const [error, setError] = useState(''), [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const next = await api('/auth/' + (register ? 'register' : 'login'), { method: 'POST', body: { name, email, password, confirm } });
      onSession(next); location.hash = next.user.mustChangePassword ? '#/account' : '#/projects';
    } catch (err) { setError(err.message); if (err.status === 403) await refresh(); }
    finally { setBusy(false); }
  }
  if (register && !session.registrationEnabled) return <section className="auth-card"><Heading title="Account creation is closed" subtitle="Ask your workspace administrator to create an account." /><Link className="button" to="#/login">Back to login</Link></section>;
  return <section className="auth-card" aria-label={register ? 'Create account' : 'Sign in'}>{register && <Heading title="Join your workspace" subtitle="Create an account to work on projects with your team." />}<ErrorNotice message={error} />
    <form className="stack" onSubmit={submit}>
      {register && <label>Your name<input name="name" required maxLength={100} autoComplete="name" value={name} onChange={e => setName(e.target.value)} /></label>}
      <label>Work email<input name="email" type="email" required maxLength={254} autoComplete="username" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} /></label>
      <PasswordField label="Password" name="password" value={password} onChange={setPassword} minLength={register ? 12 : undefined} autoComplete={register ? 'new-password' : 'current-password'} />
      {register && <PasswordField label="Confirm password" name="confirm" value={confirm} onChange={setConfirm} />}
      {register && <p className="hint">Use 12–128 characters. A unique passphrase works well.</p>}
      <button className="primary full" disabled={busy}>{busy ? 'Please wait…' : register ? 'Create account' : 'Continue with email'}</button>
    </form>
    {register ? <p className="auth-switch">Already have an account? <Link to="#/login">Log in</Link></p> : session.registrationEnabled ? <p className="auth-switch">New to Slate? <Link id="create-account-link" to="#/register">Create an account</Link></p> : <p className="auth-switch">Need access? Ask your workspace administrator.</p>}
    </section>;
}

export function AccountPage({ session, onSession, notify }) {
  const [currentPassword, setCurrent] = useState(''), [newPassword, setNew] = useState(''), [confirm, setConfirm] = useState('');
  const [error, setError] = useState(''), [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      onSession(await api('/auth/password', { method: 'POST', body: { currentPassword, newPassword, confirm } }));
      setCurrent(''); setNew(''); setConfirm(''); notify('Password updated. Your other sessions have been signed out.'); location.hash = '#/projects';
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  return <><Heading icon="⚙" title="My account" subtitle="Keep your account secure." /><section className="card narrow"><ExpandableText title="Account name"><h2>{session.user.name}</h2></ExpandableText><ExpandableText title="Account email">{session.user.email}</ExpandableText><span className="badge">{session.user.role === 'admin' ? 'Admin' : 'Member'}</span>
    {session.user.mustChangePassword && <div className="notice warning">You are using a temporary password. Set your own password to continue.</div>}
    <ErrorNotice message={error} /><form className="stack" onSubmit={submit}><PasswordField label="Current password" name="currentPassword" value={currentPassword} onChange={setCurrent} autoComplete="current-password" minLength={undefined} /><PasswordField label="New password" name="newPassword" value={newPassword} onChange={setNew} /><PasswordField label="Confirm new password" name="confirm" value={confirm} onChange={setConfirm} /><p className="hint">12–128 characters. All earlier sessions are revoked when you change your password.</p><button className="primary" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</button></form></section></>;
}