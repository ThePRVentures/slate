import React, { useEffect, useState } from 'react';
import { api } from './api';
import { ExpandableText } from './content-overflow';

export function Link({ to, children, ...props }) {
  return <a href={to} {...props}>{children}</a>;
}
export function ErrorNotice({ message }) { return message ? <div className="notice error" role="alert"><ExpandableText title="Error details">{message}</ExpandableText></div> : null; }
export function Heading({ icon = '▧', title, subtitle, children }) {
  return <div className="page-heading"><div className="page-symbol" aria-hidden="true">{icon}</div><div className="heading-row"><div><h1>{title}</h1>{subtitle && <p className="subtitle">{subtitle}</p>}</div>{children}</div></div>;
}
export function Status({ value }) { return <span className={'status ' + value.toLowerCase().replaceAll(' ', '-')}>{value}</span>; }
export function PasswordField({ label, name, value, onChange, autoComplete = 'new-password', minLength = 12 }) {
  const [visible, setVisible] = useState(false);
  return <label>{label}<span className="password-wrap"><input name={name} type={visible ? 'text' : 'password'} required minLength={minLength} maxLength={128} autoComplete={autoComplete} value={value} onChange={e => onChange(e.target.value)} /><button type="button" className="password-toggle" aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? 'Hide' : 'Show'}</button></span></label>;
}
export function useResource(path, revision = 0) {
  const [state, setState] = useState({ data: null, error: '', loading: true });
  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: '', loading: true });
    api(path, { signal: controller.signal }).then(data => setState({ data, error: '', loading: false }))
      .catch(e => { if (e.name !== 'AbortError') setState({ data: null, error: e.message, loading: false }); });
    return () => controller.abort();
  }, [path, revision]);
  return state;
}
export function Loading() { return <p className="loading" role="status">Loading workspace…</p>; }
export function LoadError({ error, retry }) { return <div><ErrorNotice message={error} /><button onClick={retry}>Try again</button></div>; }
export function useUnsaved(dirty) {
  useEffect(() => {
    if (!dirty) return;
    const unload = e => { e.preventDefault(); e.returnValue = ''; };
    const click = e => {
      const link = e.target.closest('a');
      if (link && link.origin === location.origin && link.href !== location.href && !window.confirm('Leave without saving these changes?')) e.preventDefault();
    };
    window.addEventListener('beforeunload', unload); document.addEventListener('click', click);
    return () => { window.removeEventListener('beforeunload', unload); document.removeEventListener('click', click); };
  }, [dirty]);
}