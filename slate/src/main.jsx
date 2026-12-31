import React, { useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { api } from './api';
import { AuthPage, AccountPage } from './auth';
import { ProjectsPage, ProjectEditor, ProjectPage } from './projects';
import { AdminPage } from './admin';
import { ErrorNotice, Link, Loading } from './components';
import './styles.css';

function App() {
  const [session, setSession] = useState(null), [error, setError] = useState(''), [notice, setNotice] = useState('');
  const [route, setRoute] = useState(location.hash.slice(1) || '/projects');
  const refresh = useCallback(async () => { try { const data = await api('/session'); setSession(data); setError(''); return data; } catch (e) { setError(e.message); } }, []);
  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => {
    const nav = () => { setRoute(location.hash.slice(1) || '/projects'); window.scrollTo(0, 0); };
    const expiry = () => refresh(); const focus = () => refresh();
    window.addEventListener('hashchange', nav); window.addEventListener('slate-session-expired', expiry); window.addEventListener('focus', focus);
    const interval = setInterval(refresh, 30000);
    return () => { window.removeEventListener('hashchange', nav); window.removeEventListener('slate-session-expired', expiry); window.removeEventListener('focus', focus); clearInterval(interval); };
  }, [refresh]);
  useEffect(() => { if (notice) { const t = setTimeout(() => setNotice(''), 7000); return () => clearTimeout(t); } }, [notice]);
  useEffect(() => {
    if (!session) return;
    if (!session.user && !['/login', '/register'].includes(route)) location.hash = '#/login';
    if (session.user?.mustChangePassword && route !== '/account') location.hash = '#/account';
    else if (session.user && ['/login', '/register'].includes(route)) location.hash = '#/projects';
  }, [session, route]);
  async function logout() {
    try { setSession(await api('/auth/logout', { method: 'POST', body: {} })); setNotice(''); location.hash = '#/login'; }
    catch (e) { setError(e.message); }
  }
  const brand = <Link className="brand" to={session?.user ? '#/projects' : '#/login'}><span className="brand-icon">S</span>Slate</Link>;
  if (!session) return <><header className="public-header">{brand}</header><main className="public-main"><Loading /><ErrorNotice message={error} />{error && <button onClick={refresh}>Retry connection</button>}</main></>;
  if (!session.user) return <><header className="public-header">{brand}</header><main className="public-main"><AuthPage key={route} register={route === '/register'} session={session} onSession={setSession} refresh={refresh} /></main></>;
  let page, breadcrumb = 'Projects';
  if (route === '/account' || session.user.mustChangePassword) { page = <AccountPage session={session} onSession={setSession} notify={setNotice} />; breadcrumb = 'My account'; }
  else if (route === '/admin') {
    breadcrumb = 'Accounts & access';
    page = session.user.role === 'admin' ? <AdminPage notify={setNotice} refreshSession={refresh} /> : <ErrorNotice message="Administrator access required." />;
  } else if (route === '/projects/new') page = <ProjectEditor notify={setNotice} />;
  else if (/^\/projects\/\d+(\/edit)?$/.test(route)) {
    const [, id, edit] = route.match(/^\/projects\/(\d+)(\/edit)?$/);
    page = <ProjectPage key={route} id={id} edit={!!edit} notify={setNotice} />;
  } else if (route === '/projects' || route === '/') page = <ProjectsPage />;
  else page = <><h1>Page not found</h1><Link to="#/projects">Back to projects</Link></>;
  return <div className="shell"><aside className="sidebar">{brand}<div className="user-block"><span className="avatar">{session.user.name[0]?.toUpperCase()}</span><div><strong>{session.user.name}</strong><small>{session.user.email}</small></div></div><nav aria-label="Workspace"><span className="nav-caption">Workspace</span><Link className={'nav-item ' + (route.startsWith('/projects') ? 'selected' : '')} to="#/projects"><span aria-hidden="true">▧</span>Projects</Link><Link className={'nav-item ' + (route === '/account' ? 'selected' : '')} to="#/account"><span aria-hidden="true">⚙</span>My account</Link>{session.user.role === 'admin' && <><span className="nav-caption">Administration</span><Link className={'nav-item ' + (route === '/admin' ? 'selected' : '')} to="#/admin"><span aria-hidden="true">♙</span>Accounts & access</Link></>}</nav><div className="side-footer"><p>One shared workspace.<br />Same project access for everyone.</p><button className="quiet" onClick={logout}>Log out ↗</button></div></aside><div className="main-column"><header className="topbar"><Link to="#/projects">Slate</Link><span>/</span><span>{breadcrumb}</span><span className="top-role">{session.user.role === 'admin' ? 'Admin' : 'Member'}</span></header><main className="content"><ErrorNotice message={error} />{notice && <div className="notice success" role="status">{notice}</div>}{page}</main></div></div>;
}

createRoot(document.getElementById('root')).render(<App />);