// A mounted editor can defer navigation until its draft has been resolved.
let guard = null;
export function registerNavigationGuard(next) {
  guard = next;
  return () => { if (guard === next) guard = null; };
}
export async function allowNavigation() {
  return guard ? guard() : true;
}