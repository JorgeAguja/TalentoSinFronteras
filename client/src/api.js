const baseUrl = import.meta.env.VITE_API_URL || '/api';

/**
 * Executes an HTTP request against the backend API and normalizes error handling.
 * @param {string} path API path starting with slash.
 * @param {RequestInit} options Fetch options.
 * @returns {Promise<unknown>} Parsed JSON response.
 */
async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) {
    const error = await response.clone().json().catch(async () => ({ message: await response.text().catch(() => 'Error de red') }));
    throw new Error(error.message);
  }
  return response.json();
}

/**
 * Frontend API client used by pages and components.
 * It keeps the UI independent from raw fetch calls and centralizes endpoint paths.
 */
export const api = {
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  publications: (query = '') => request(`/publications${query}`),
  publication: (id, query = '') => request(`/publications/${id}${query}`),
  publicationSummary: (query = '') => request(`/publications/summary${query}`),
  createPublication: (payload) => request('/publications', { method: 'POST', body: JSON.stringify(payload) }),
  addView: (id) => request(`/publications/${id}/view`, { method: 'POST' }),
  changePublicationStatus: (id, status) => request(`/publications/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  users: () => request('/users'),
  userProfile: (id) => request(`/users/${id}/profile`),
  updateUserProfile: (id, payload) => request(`/users/${id}/profile`, { method: 'PATCH', body: JSON.stringify(payload) }),
  changeUserStatus: (id, status) => request(`/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  blocked: () => request('/blocked'),
  stats: () => request('/stats'),
  contact: (payload) => request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  contactMessages: (query = '') => request(`/contact/messages${query}`),
  changeContactStatus: (id, status) => request(`/contact/messages/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  resolveContactCase: (id, payload) => request(`/contact/messages/${id}/resolution`, { method: 'PATCH', body: JSON.stringify(payload) }),
  newsletter: (email) => request('/newsletter', { method: 'POST', body: JSON.stringify({ email }) }),
  report: (month, ownerId = 'u-1') => request(`/reports?month=${encodeURIComponent(month)}&ownerId=${encodeURIComponent(ownerId)}`),
  availableReports: (ownerId) => request(`/reports/available?ownerId=${encodeURIComponent(ownerId)}`)
};
