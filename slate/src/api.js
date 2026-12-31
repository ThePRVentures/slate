let csrf = '';
export async function api(path, options = {}) {
  const response = await fetch('/api' + path, {
    method: options.method || 'GET', credentials: 'same-origin', signal: options.signal,
    headers: options.body ? { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf } : {},
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await response.json();
  if (data.csrf) csrf = data.csrf;
  if (!response.ok) {
    const error = new Error(data.error || 'Request failed.'); error.status = response.status;
    if (response.status === 401 || response.status === 428) window.dispatchEvent(new CustomEvent('slate-session-expired'));
    throw error;
  }
  return data;
}