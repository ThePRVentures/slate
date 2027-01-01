import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './assistant-panel.css';

const bounds = () => ({ min: Math.min(360, window.innerWidth), max: Math.min(820, Math.max(360, window.innerWidth - 400), window.innerWidth) });
const clamp = value => Math.min(bounds().max, Math.max(bounds().min, value));

export function AssistantPanel({ title, onClose, children }) {
  const panel = useRef(null), drag = useRef(null);
  const [width, setWidth] = useState(() => {
    try { return clamp(Number(localStorage.getItem('slate-assistant-width')) || 460); } catch { return clamp(460); }
  });
  useLayoutEffect(() => {
    const header = document.querySelector('.discovery-titlebar');
    const position = () => {
      const top = Math.max(0, Math.min(window.innerHeight, header?.getBoundingClientRect().bottom || 0));
      panel.current?.style.setProperty('--assistant-top', `${top}px`);
    };
    position();
    const observer = new ResizeObserver(position);
    if (header) observer.observe(header);
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
    };
  }, []);
  useEffect(() => {
    const previous = document.activeElement;
    panel.current?.focus();
    document.body.classList.add('assistant-open');
    const resize = () => setWidth(w => {
      if (window.innerWidth < 900) return w;
      return clamp(w);
    });
    window.addEventListener('resize', resize);
    return () => {
      document.body.classList.remove('assistant-open');
      document.body.style.removeProperty('--assistant-width');
      window.removeEventListener('resize', resize);
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  useEffect(() => {
    document.body.style.setProperty('--assistant-width', `${width}px`);
    // Mobile width is temporary; do not overwrite the desktop preference.
    if (window.innerWidth >= 900) try { localStorage.setItem('slate-assistant-width', String(width)); } catch { /* Storage can be disabled. */ }
  }, [width]);
  return createPortal(<aside ref={panel} tabIndex={-1} className="assistant-panel" aria-label={title} style={{ width }} onKeyDown={e => {
    if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); onClose(); }
  }}>
    <div className="assistant-resizer" role="separator" aria-label="Resize assistant panel" aria-orientation="vertical" aria-valuemin={bounds().min} aria-valuemax={bounds().max} aria-valuenow={Math.round(width)} tabIndex={0}
      onPointerDown={e => { if (e.button !== 0) return; drag.current = { x: e.clientX, width }; e.currentTarget.setPointerCapture(e.pointerId); e.preventDefault(); }}
      onPointerMove={e => { if (drag.current) setWidth(clamp(drag.current.width + drag.current.x - e.clientX)); }}
      onPointerUp={e => { drag.current = null; if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); }}
      onPointerCancel={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}
      onKeyDown={e => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
        e.preventDefault(); setWidth(w => clamp(e.key === 'Home' ? bounds().min : e.key === 'End' ? bounds().max : w + (e.key === 'ArrowLeft' ? 32 : -32)));
      }} />
    <header className="assistant-header"><h2>{title}</h2><button type="button" className="quiet" aria-label="Close assistant" title="Close assistant" onClick={onClose}>✕</button></header>
    {children}
  </aside>, document.body);
}