import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function useOverflow(ref) {
  const [overflow, setOverflow] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setOverflow(el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);
    const resize = new ResizeObserver(measure);
    const changes = new MutationObserver(measure);
    resize.observe(el);
    changes.observe(el, { childList: true, subtree: true, characterData: true });
    // Also observe descendants: opening a details element changes intrinsic height.
    const content = el.firstElementChild;
    if (content) resize.observe(content);
    document.fonts?.ready.then(measure);
    measure();
    el.addEventListener('toggle', measure, true);
    return () => { resize.disconnect(); changes.disconnect(); el.removeEventListener('toggle', measure, true); };
  }, [ref]);
  return overflow;
}

export function ContentDialog({ title, children, close }) {
  const ref = useRef(null), titleId = useId();
  useEffect(() => {
    const previous = document.activeElement, dialog = ref.current;
    dialog.showModal();
    return () => { dialog.close(); previous?.focus(); };
  }, []);
  return createPortal(<dialog ref={ref} className="content-dialog" aria-labelledby={titleId} onCancel={e => { e.preventDefault(); close(); }}>
    <header><h2 id={titleId}>{title}</h2><button type="button" autoFocus onClick={close} aria-label="Close full content">Close</button></header>
    <div className="content-dialog-body" tabIndex={0} role="region" aria-label="Full content">{children}</div>
  </dialog>, document.body);
}

// Keep the full text in the DOM for copy/search/accessibility; only its preview is clipped.
export function ExpandableText({ children, title = 'Full text', className = '' }) {
  const ref = useRef(null), id = useId();
  const overflow = useOverflow(ref), [open, setOpen] = useState(false);
  return <div className={'expandable-text ' + className}>
    <div ref={ref} id={id} className="text-preview"><div>{children}</div></div>
    {overflow && <button type="button" className="content-more quiet" aria-label={'More: ' + title} aria-haspopup="dialog" onClick={() => setOpen(true)}>More</button>}
    {open && <ContentDialog title={title} close={() => setOpen(false)}>{children}</ContentDialog>}
  </div>;
}

// Records stay mounted when collapsing so editing, checkbox selections and drafts survive.
export function ScrollCollection({ children, label = 'Records', className = '' }) {
  const ref = useRef(null), id = useId();
  const overflow = useOverflow(ref), [expanded, setExpanded] = useState(false);
  return <div className={'scroll-collection ' + className}>
    <div ref={ref} id={id} className={'collection-viewport' + (expanded ? ' expanded' : '')} role="region" aria-label={label} tabIndex={0}><div className="collection-content">{children}</div></div>
    {(overflow || expanded) && <button type="button" className="content-more quiet" aria-label={`${expanded ? 'View less' : 'View more'}: ${label}`} aria-controls={id} aria-expanded={expanded} onClick={() => { setExpanded(!expanded); if (expanded) ref.current.scrollTop = 0; }}>{expanded ? 'View less' : 'View more'}</button>}
  </div>;
}