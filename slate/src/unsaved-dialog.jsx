import React, { useEffect, useRef, useState } from 'react';
import { registerNavigationGuard } from './navigation';

export function useSavePrompt({ dirty, busy, save, discard }) {
  const [pending, setPending] = useState(false);
  const latest = useRef();
  const waiting = useRef(null);
  latest.current = { dirty, busy, save, discard };
  function request() {
    if (latest.current.busy) return Promise.resolve(false);
    if (!latest.current.dirty) return Promise.resolve(true);
    if (waiting.current) return Promise.resolve(false);
    setPending(true);
    return new Promise(resolve => { waiting.current = resolve; });
  }
  useEffect(() => {
    const unregister = registerNavigationGuard(request);
    const click = async e => {
      const link = e.target.closest?.('a');
      if (!link || link.hasAttribute('download') || link.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || link.href === location.href) return;
      if (!latest.current.dirty && !latest.current.busy) return;
      e.preventDefault(); e.stopPropagation();
      if (await request()) window.location.assign(link.href);
    };
    document.addEventListener('click', click, true);
    return () => {
      unregister(); document.removeEventListener('click', click, true);
      waiting.current?.(false); waiting.current = null;
    };
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const unload = e => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', unload);
    return () => window.removeEventListener('beforeunload', unload);
  }, [dirty]);
  async function resolve(choice) {
    if (latest.current.busy) return;
    if (choice === 'save' && !await latest.current.save()) return;
    if (choice === 'discard') latest.current.discard();
    // Resolve the guard immediately so the ensuing route event does not prompt twice.
    if (choice !== 'stay') latest.current = { ...latest.current, dirty: false };
    const done = waiting.current; waiting.current = null;
    setPending(false); done?.(choice !== 'stay');
  }
  return { request, pending, resolve };
}

export function SavePrompt({ open, busy, error, resolve }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    ref.current.showModal();
    return () => { ref.current?.close(); previous?.focus(); };
  }, [open]);
  return <dialog ref={ref} className="save-dialog" aria-labelledby="save-prompt-title" aria-describedby="save-prompt-description" onCancel={e => { e.preventDefault(); resolve('stay'); }}>
    <h2 id="save-prompt-title">Save your changes?</h2>
    <p id="save-prompt-description">You have unsaved edits. Save them before continuing, discard them, or stay here.</p>
    {error && <p className="notice error" role="alert">{error}</p>}
    <div className="form-actions"><button autoFocus disabled={busy} onClick={() => resolve('stay')}>Stay</button><button disabled={busy} onClick={() => resolve('discard')}>Discard changes</button><button className="primary" disabled={busy} onClick={() => resolve('save')}>{busy ? 'Saving...' : 'Save & continue'}</button></div>
  </dialog>;
}

export function CompletionBlocked({ reasons, step, close, edit }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!reasons) return;
    const previous = document.activeElement;
    const dialog = ref.current;
    dialog.showModal();
    return () => { dialog.close(); previous?.focus(); };
  }, [reasons]);
  return <dialog ref={ref} className="save-dialog completion-dialog" aria-labelledby="completion-title" aria-describedby="completion-description" onCancel={e => { e.preventDefault(); close(); }}>
    <h2 id="completion-title">Step {step} cannot be completed</h2>
    <p id="completion-description">Resolve these checks, then try Complete step again. Your draft has been kept.</p>
    <ul>{reasons?.map((reason, i) => <li key={i}>{reason}</li>)}</ul>
    <div className="form-actions"><button autoFocus onClick={close}>Close</button><button className="primary" onClick={edit}>Edit step</button></div>
  </dialog>;
}