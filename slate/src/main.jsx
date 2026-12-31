import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { api } from './api';
import { AuthPage, AccountPage } from './auth';
import { ProjectsPage, ProjectEditor, ProjectPage } from './projects';
import { AdminPage } from './admin';
import { DiscoveryPage } from './discovery';
import { ProjectNavigation } from './project-navigation';
import { ErrorNotice, Link, Loading } from './components';
import './styles.css';
import './contrast.css';
import './overflow.css';
import { allowNavigation } from './navigation';

function App() {
  const [session, setSession] = useState(null), [error, setError] = useState(''), [notice, setNotice] = useState('');
  const notify = useCallback(message => setNotice({ message }), []);
  const [route, setRoute] = useState(location.hash.slice(1) || '/projects');
  const acceptedHash = useRef(location.hash || '#/projects');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try { return localStorage.getItem('slate-sidebar-collapsed') === 'true'; } catch { return false; }
  });
  function toggleSidebar() {
    setSidebarCollapsed(value => {
      try { localStorage.setItem('slate-sidebar-collapsed', String(!value)); } catch { /* Storage may be unavailable. */ }
      return !value;
    });
  }
  const refresh = useCallback(async () => { try { const data = await api('/session'); setSession(data); setError(''); return data; } catch (e) { setError(e.message); } }, []);
  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => {
    const nav = async () => {
      const target = location.hash || '#/projects';
      if (target === acceptedHash.current) return;
      // Keep the current editor mounted while resolving browser back/forward or typed hashes.
      history.replaceState(null, '', acceptedHash.current);
      if (!await allowNavigation()) return;
      history.replaceState(null, '', target); acceptedHash.current = target;
      setRoute(target.slice(1)); window.scrollTo(0, 0);
    };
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
    if (!await allowNavigation()) return;
    try { setSession(await api('/auth/logout', { method: 'POST', body: {} })); setNotice(''); location.hash = '#/login'; }
    catch (e) { setError(e.message); }
  }
  const brand = <Link className="brand" to={session?.user ? '#/projects' : '#/login'}><span className="brand-icon">S</span>Slate</Link>;
  if (!session) return <><header className="public-header">{brand}</header><main className="public-main"><Loading /><ErrorNotice message={error} />{error && <button onClick={refresh}>Retry connection</button>}</main></>;
  if (!session.user) return <><header className="public-header">{brand}</header><main className="public-main"><AuthPage key={route} register={route === '/register'} session={session} onSession={setSession} refresh={refresh} /></main></>;
  let page;
  if (route === '/account' || session.user.mustChangePassword) { page = <AccountPage session={session} onSession={setSession} notify={notify} />; }
  else if (route === '/admin') {
    page = session.user.role === 'admin' ? <AdminPage notify={notify} refreshSession={refresh} /> : <ErrorNotice message="Administrator access required." />;
  } else if (route === '/projects/new') page = <ProjectEditor notify={notify} />;
   else if (/^\/projects\/\d+\/discovery(?:\/[1-7])?$/.test(route)) {
     const id = route.split('/')[2];
     page = <DiscoveryPage key={id} id={id} initialStep={Number(route.split('/')[4]) || undefined} notify={notify} />;
   }
   else if (/^\/projects\/\d+(\/edit)?$/.test(route)) {
    const [, id, edit] = route.match(/^\/projects\/(\d+)(\/edit)?$/);
    page = <ProjectPage key={route} id={id} edit={!!edit} notify={notify} />;
  } else if (route === '/projects' || route === '/') page = <ProjectsPage notify={notify} />;
  else page = <><h1>Page not found</h1><Link to="#/projects">Back to projects</Link></>;
  const sidebarToggle = <button className={'sidebar-toggle ' + (sidebarCollapsed ? 'sidebar-reopen' : 'quiet')} type="button" aria-controls="workspace-sidebar" aria-expanded={!sidebarCollapsed} aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={toggleSidebar}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" /><path d={sidebarCollapsed ? 'm13 9 3 3-3 3' : 'm16 9-3 3 3 3'} /></svg></button>;
  const openedProject = !session.user.mustChangePassword && route.match(/^\/projects\/(\d+)(?:\/|$)/)?.[1];
  return <div className={"shell" + (sidebarCollapsed ? " sidebar-collapsed" : "")}><aside id="workspace-sidebar" className="sidebar" hidden={sidebarCollapsed}><div className="sidebar-heading">{brand}{sidebarToggle}</div><div className="user-block"><span className="avatar">{session.user.name[0]?.toUpperCase()}</span><div><strong>{session.user.name}</strong><small>{session.user.email}</small></div></div><div className="sidebar-scroll"><nav aria-label="Workspace"><span className="nav-caption">Workspace</span><Link className={'nav-item ' + (route.startsWith('/projects') ? 'selected' : '')} to="#/projects"><span aria-hidden="true">▧</span>Projects</Link><Link className={'nav-item ' + (route === '/account' ? 'selected' : '')} to="#/account"><span aria-hidden="true">⚙</span>My account</Link>{session.user.role === 'admin' && <><span className="nav-caption">Administration</span><Link className={'nav-item ' + (route === '/admin' ? 'selected' : '')} to="#/admin"><span aria-hidden="true">♙</span>Accounts & access</Link></>}</nav>{openedProject && <ProjectNavigation key={openedProject} id={openedProject} route={route} />}</div><div className="side-footer"><p>One shared workspace.<br />Same project access for everyone.</p><button className="quiet" onClick={logout}>Log out ↗</button></div></aside><div className="main-column">{sidebarCollapsed && sidebarToggle}<main className="content"><ErrorNotice message={error} />{page}</main></div><div className="toast-region" aria-label="Notifications">{notice && <div className="toast"><span role="status" aria-live="polite" aria-atomic="true">{notice.message}</span><button type="button" className="quiet" aria-label="Dismiss notification" onClick={() => setNotice('')}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 6 12 12M6 18 18 6" /></svg></button></div>}</div></div>;
}

createRoot(document.getElementById('root')).render(<App />);