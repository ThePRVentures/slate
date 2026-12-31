import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { api } from './api';
import { ContentDialog } from './content-overflow';
import { ErrorNotice } from './components';

export function ProjectActions({ project, reload, notify }) {
  const [open, setOpen] = useState(false), [action, setAction] = useState(null);
  const [name, setName] = useState(project.name), [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const trigger = useRef(null), menu = useRef(null);
  const archived = project.status === 'Archived';
  useEffect(() => {
    if (!open) return;
    const position = () => {
      const r = trigger.current.getBoundingClientRect(), el = menu.current;
      el.style.left = `${Math.max(8, Math.min(r.right - 190, innerWidth - 198))}px`;
      el.style.top = `${Math.max(8, Math.min(r.bottom + 4, innerHeight - el.offsetHeight - 8))}px`;
    };
    position(); menu.current.querySelector('button').focus();
    const outside = e => { if (!menu.current?.contains(e.target) && !trigger.current?.contains(e.target)) setOpen(false); };
    const dismiss = () => setOpen(false);
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', dismiss);
    window.addEventListener('scroll', dismiss, true);
    return () => { document.removeEventListener('pointerdown', outside); window.removeEventListener('resize', dismiss); window.removeEventListener('scroll', dismiss, true); };
  }, [open]);
  function choose(value) {
    setOpen(false); trigger.current?.focus(); setError('');
    if (value === 'open' || value === 'edit') { location.hash = `#/projects/${project.id}${value === 'edit' ? '/edit' : ''}`; return; }
    setName(project.name); setConfirmation(''); setAction(value);
  }
  function close() { if (!busy) { setAction(null); trigger.current?.focus(); } }
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      await api(`/projects/${project.id}`, {
        method: action === 'delete' ? 'DELETE' : 'PATCH',
        body: action === 'delete' ? { confirmName: confirmation, version: project.version } : {
          name: action === 'rename' ? name : project.name, description: project.description,
          version: project.version, ...(action === 'archive' ? { status: archived ? 'Planning' : 'Archived' } : {}),
        },
      });
      notify(action === 'delete' ? 'Project and discovery deleted.' : action === 'rename' ? 'Project renamed.' : archived ? 'Project restored.' : 'Project archived.');
      setAction(null); reload();
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  const title = action === 'rename' ? 'Rename project' : action === 'delete' ? 'Delete project' : archived ? 'Restore project' : 'Archive project';
  return <>
    <button ref={trigger} className="quiet project-menu-trigger" type="button" aria-label={`Actions for ${project.name}`} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></svg></button>
    {open && createPortal(<div ref={menu} role="menu" aria-label="Project actions" className="project-row-menu" onKeyDown={e => {
      const items = [...menu.current.querySelectorAll('button')], index = items.indexOf(document.activeElement);
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) { e.preventDefault(); items[e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (index + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus(); }
      if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); setOpen(false); trigger.current?.focus(); }
    }}>
      <button role="menuitem" onClick={() => choose('open')}>Open project</button>
      <button role="menuitem" onClick={() => choose('edit')}>Edit details</button>
      <button role="menuitem" onClick={() => choose('rename')}>Rename</button>
      <button role="menuitem" onClick={() => choose('archive')}>{archived ? 'Restore' : 'Archive'}</button>
      <button role="menuitem" className="delete-action" onClick={() => choose('delete')}>Delete</button>
    </div>, document.body)}
    {action && <ContentDialog title={title} close={close}><form className="stack project-action-form" onSubmit={submit}>
      <ErrorNotice message={error} />
      {action === 'rename' ? <label>New project name<input required maxLength={120} value={name} disabled={busy} onChange={e => setName(e.target.value)} /></label> : action === 'delete' ? <><p>This permanently deletes this project and its discovery work. Type <strong>{project.name}</strong> to confirm.</p><label>Project name confirmation<input required value={confirmation} disabled={busy} autoComplete="off" onChange={e => setConfirmation(e.target.value)} /></label></> : <p>{archived ? 'Restore' : 'Archive'} <strong>{project.name}</strong>? All project and discovery data will be retained.</p>}
      <div className="form-actions"><button type="button" disabled={busy} onClick={close}>Cancel</button><button className={action === 'delete' ? 'danger' : 'primary'} disabled={busy || (action === 'delete' && confirmation !== project.name)}>{busy ? 'Saving...' : title}</button></div>
    </form></ContentDialog>}
  </>;
}