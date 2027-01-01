// A mounted editor can defer navigation until its draft has been resolved.
const guards = new Set();
export function registerNavigationGuard(next) {
  guards.add(next);
  return () => guards.delete(next);
}
export async function allowNavigation() {
  for (const guard of [...guards].reverse()) if (!await guard()) return false;
  return true;
}