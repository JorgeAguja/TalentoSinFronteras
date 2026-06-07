const SESSION_KEY = 'comunidadLocal.session';

/**
 * Reads the active session from localStorage.
 * @returns {{ token: string, user: object } | null} Stored session or null when it is missing/corrupted.
 */
export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

/**
 * Persists the authenticated user session for the prototype.
 * @param {{ token: string, user: object }} session Session returned by the API or local demo fallback.
 */
export function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Removes the active session and forces protected pages to ask for login again.
 */
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/**
 * Returns the id used by dashboards, reports and publication creation.
 * @returns {string} Current user id or an empty string when no session exists.
 */
export function currentUserId() {
  return getSession()?.user?.id || '';
}

/**
 * Returns the public display name shown as owner/creator of new publications.
 * @returns {string} Business/display/user name.
 */
export function currentUserName() {
  const user = getSession()?.user;
  return user?.displayName || user?.businessName || user?.name || 'Usuario Comunidad';
}
