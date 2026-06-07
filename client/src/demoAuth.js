const demoUsers = [
  {
    id: 'u-1',
    name: 'Olga Mercedes',
    email: 'olga@comunidad.test',
    password: '123456',
    role: 'user',
    status: 'active',
    accountType: 'Tienda',
    businessName: 'Papeleria Olga',
    displayName: 'Papeleria Olga'
  },
  {
    id: 'u-3',
    name: 'Mariana Gomez',
    email: 'mariana@comunidad.test',
    password: '123456',
    role: 'user',
    status: 'active',
    accountType: 'Tienda',
    businessName: 'Tienda Mariana',
    displayName: 'Tienda Mariana'
  },
  {
    id: 'u-4',
    name: 'Sofia Diaz',
    email: 'sofia@comunidad.test',
    password: '123456',
    role: 'user',
    status: 'active',
    accountType: 'Independiente',
    businessName: 'Tutorias Sofia',
    displayName: 'Tutorias Sofia'
  },
  {
    id: 'u-5',
    name: 'Carlos Rojas',
    email: 'carlos@comunidad.test',
    password: '123456',
    role: 'user',
    status: 'active',
    accountType: 'Emprendimiento',
    businessName: 'Tecnologia Movil',
    displayName: 'Tecnologia Movil'
  },
  {
    id: 'admin-1',
    name: 'Admin Comunidad',
    email: 'admin@comunidad.test',
    password: 'admin123',
    role: 'admin',
    status: 'active',
    accountType: 'Administrador',
    businessName: 'Comunidad Local',
    displayName: 'Admin Comunidad'
  }
];

const REGISTERED_USERS_KEY = 'comunidadLocal.registeredUsers';

/**
 * Reads users created through the local fallback registration flow.
 * @returns {object[]} Locally registered demo users.
 */
function registeredUsers() {
  try {
    return JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

/**
 * Stores users created without backend connectivity.
 * @param {object[]} users Users to persist in localStorage.
 */
function saveRegisteredUsers(users) {
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
}

/**
 * Removes the password before exposing a user to the UI session.
 * @param {object} user Internal demo user.
 * @returns {object} Public user object.
 */
function publicUser(user) {
  const safeUser = { ...user };
  delete safeUser.password;
  return safeUser;
}

/**
 * Merges built-in demo accounts and users created locally during the demo.
 * @returns {object[]} Login candidates for local authentication.
 */
function allDemoUsers() {
  return [...demoUsers, ...registeredUsers()];
}

/**
 * Detects browser/network failures so the UI can switch to local demo mode.
 * @param {Error} error Error thrown by fetch.
 * @returns {boolean} True when the error looks like a transport failure.
 */
export function isNetworkError(error) {
  return /failed to fetch|load failed|networkerror|network request failed/i.test(error?.message || '');
}

/**
 * Authenticates against demo users when the API is unavailable.
 * @param {{ email: string, password: string, role: 'user'|'admin' }} credentials Login data.
 * @returns {{ token: string, user: object }} Local demo session.
 */
export function demoLogin({ email, password, role }) {
  const user = allDemoUsers().find((item) => item.email === email && item.password === password && item.role === role);
  if (!user || user.status !== 'active') {
    throw new Error('Credenciales invalidas o usuario inactivo.');
  }
  return {
    token: `demo-local-token-${user.id}`,
    user: publicUser(user)
  };
}

/**
 * Creates a local demo account with the same minimum rules used by the register page.
 * @param {object} payload Register form payload.
 * @returns {object} Public user object ready to be saved in session.
 */
export function demoRegister(payload) {
  const data = {
    name: String(payload.name || '').trim(),
    email: String(payload.email || '').trim().toLowerCase(),
    password: String(payload.password || ''),
    accountType: String(payload.accountType || 'Independiente').trim(),
    responsibleName: String(payload.responsibleName || payload.name || '').trim(),
    businessName: String(payload.businessName || payload.name || '').trim(),
    nit: String(payload.nit || '').trim(),
    phone: String(payload.phone || '').trim(),
    address: String(payload.address || '').trim(),
    city: String(payload.city || 'Usme').trim()
  };
  if (data.name.length < 2 || !data.email.includes('@') || data.password.length < 6) {
    throw new Error('Completa nombre, correo valido y contrasena de minimo 6 caracteres.');
  }
  if (allDemoUsers().some((user) => user.email.toLowerCase() === data.email)) {
    throw new Error('El correo ya se encuentra registrado.');
  }
  const user = {
    id: `local-${Date.now()}`,
    ...data,
    role: 'user',
    status: 'active',
    displayName: data.businessName,
    createdAt: new Date().toISOString()
  };
  saveRegisteredUsers([user, ...registeredUsers()]);
  return publicUser(user);
}
