import React, { createContext, useContext } from 'react';

export const SavedDiscovery = createContext(null);
export const SavedRow = createContext(undefined);

export function sameValue(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    // Linked IDs represent a set, not an ordered list.
    if (a.every(x => typeof x === 'string') && b.every(x => typeof x === 'string')) {
      const left = [...a].sort(), right = [...b].sort();
      return left.length === right.length && left.every((v, i) => v === right[i]);
    }
    return a.length === b.length && a.every((v, i) => sameValue(v, b[i]));
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every(k => sameValue(a[k], b[k]));
  }
  return false;
}

export function useFieldChanged(path, field, value) {
  const saved = useContext(SavedDiscovery), row = useContext(SavedRow);
  if (!saved) return false;
  if (path) return !sameValue(path.reduce((v, key) => v?.[key], saved), value);
  if (field && row !== undefined) return row === null || !sameValue(row[field] ?? '', value ?? '');
  return false;
}

export const UnsavedMark = () => <small className="unsaved-mark">Unsaved</small>;

export function ChangeRow({ collection, row, match, present = true, children }) {
  const saved = useContext(SavedDiscovery);
  const original = saved?.[collection]?.find(match || (r => r.id === row.id));
  const changed = !!saved && present && (!original || !sameValue(original, row));
  return <SavedRow.Provider value={saved && present ? original || null : undefined}>
    <div className={changed ? 'changed-record' : undefined}>
      {changed && <span className="record-change-note">{original ? 'Unsaved changes' : 'New · unsaved'}</span>}
      {children}
    </div>
  </SavedRow.Provider>;
}

const COLLECTIONS = { 2: ['ideas'], 3: ['segments'], 4: ['evidence'], 5: ['scores'], 6: ['reviews', 'challenges'], 7: ['decisions'] };
export function RemovedChanges({ saved, current, step }) {
  const collections = step ? COLLECTIONS[step] || [] : Object.values(COLLECTIONS).flat();
  const removed = collections.flatMap(key => (saved[key] || []).filter(r => !current[key].some(x => x.id === r.id))
    .map(r => `${key}: ${r.name || r.claim || r.criterion || 'entry'}`));
  if (!removed.length) return null;
  return <details className="removed-changes"><summary>{removed.length} removal{removed.length === 1 ? '' : 's'} not saved</summary>
    <ul>{removed.map((text, i) => <li key={i}>{text}</li>)}</ul>
  </details>;
}