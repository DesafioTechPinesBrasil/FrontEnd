const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function api(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  if (!res.ok) throw new Error((await res.json().catch(()=>({message:res.statusText}))).message);
  return res.json();
}

export const getTop5 = () => api('/api/tracks/top5');
export const getRest = (page=1, perPage=10) => api(`/api/tracks?page=${page}&per_page=${perPage}`);
export const suggest = (data) => api('/api/suggestions', { method:'POST', body: data });
export const login = (data) => api('/api/login', { method:'POST', body: data });
export const logout = () => api('/api/logout', { method:'POST' });
export const listSuggestions = (page=1) => api(`/api/suggestions?page=${page}`);
export const approve = (id) => api(`/api/suggestions/${id}/approve`, { method:'POST' });
export const reject = (id) => api(`/api/suggestions/${id}/reject`, { method:'POST' });
