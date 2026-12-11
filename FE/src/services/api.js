import { auth } from './firebaseClient';

const base = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export async function api(path, { method = 'GET', body, authenticated = false, signal } = {}) {
  const headers = { Accept: 'application/json' };
  if (authenticated) {
    await auth.authStateReady();
    if (!auth.currentUser) throw new Error('Sign in to continue.');
    headers.Authorization = `Bearer ${await auth.currentUser.getIdToken()}`;
  }
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const response = await fetch(base + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });
  const data = response.headers.get('content-type')?.includes('application/json') ? await response.json() : null;
  if (!response.ok || data === null) {
    const error = new Error(data?.error || 'The backend could not complete the request.');
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function loadReports(signal) {
  const reports = [];
  let next;
  do {
    const page = await api('/experiences' + (next ? '?before=' + encodeURIComponent(next) : ''), { signal });
    reports.push(...page.items);
    next = page.next;
  } while (next);
  return reports;
}
