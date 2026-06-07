import { beforeEach, describe, expect, it } from 'vitest';
import { demoLogin, demoRegister, isNetworkError } from '../demoAuth.js';

describe('demo auth fallback', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('authenticates the demo admin locally', () => {
    const session = demoLogin({ email: 'admin@comunidad.test', password: 'admin123', role: 'admin' });
    expect(session.user.role).toBe('admin');
    expect(session.user.password).toBeUndefined();
    expect(session.token).toContain('demo-local-token');
  });

  it('authenticates the demo user locally', () => {
    const session = demoLogin({ email: 'olga@comunidad.test', password: '123456', role: 'user' });
    expect(session.user.role).toBe('user');
    expect(session.user.displayName).toBe('Papeleria Olga');
  });

  it('rejects invalid demo credentials', () => {
    expect(() => demoLogin({ email: 'admin@comunidad.test', password: 'bad', role: 'admin' })).toThrow('Credenciales invalidas');
  });

  it('registers a local user and lets that user log in', () => {
    const user = demoRegister({
      name: 'Laura Bernal',
      email: 'laura@test.com',
      password: '123456',
      accountType: 'Tienda',
      businessName: 'Papeleria Laura',
      phone: '3001234567',
      city: 'Bogota'
    });
    expect(user.password).toBeUndefined();
    expect(user.businessName).toBe('Papeleria Laura');

    const session = demoLogin({ email: 'laura@test.com', password: '123456', role: 'user' });
    expect(session.user.email).toBe('laura@test.com');
  });

  it('rejects duplicated local registrations', () => {
    demoRegister({ name: 'Laura Bernal', email: 'laura@test.com', password: '123456' });
    expect(() => demoRegister({ name: 'Laura Bernal', email: 'laura@test.com', password: '123456' })).toThrow('El correo ya se encuentra registrado');
  });

  it('detects fetch network failures', () => {
    expect(isNetworkError(new TypeError('Failed to fetch'))).toBe(true);
    expect(isNetworkError(new Error('Credenciales invalidas'))).toBe(false);
  });
});
