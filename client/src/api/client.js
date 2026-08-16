const TOKEN_KEY = 'roadhelp_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong. Try again.');
  }
  return data;
}

export const api = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload, auth: false }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload, auth: false }),
  me: () => request('/auth/me'),

  getServices: () => request('/services', { auth: false }),

  createRequest: (payload) => request('/requests', { method: 'POST', body: payload }),
  getRequest: (id) => request(`/requests/${id}`),
  listRequests: () => request('/requests'),
  cancelRequest: (id) => request(`/requests/${id}/cancel`, { method: 'PATCH' }),
  rateRequest: (id, rating) => request(`/requests/${id}/rate`, { method: 'PATCH', body: { rating } })
};
