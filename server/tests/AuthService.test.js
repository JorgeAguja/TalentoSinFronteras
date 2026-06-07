import { describe, expect, it } from 'vitest';
import { InMemoryDatabase } from '../repositories/InMemoryDatabase.js';
import { AuthService } from '../services/AuthService.js';

describe('AuthService', () => {
  it('authenticates an active user', () => {
    const service = new AuthService(new InMemoryDatabase());
    const result = service.login({ email: 'olga@comunidad.test', password: '123456', role: 'user' });
    expect(result.user.email).toBe('olga@comunidad.test');
    expect(result.token).toContain('demo-token');
  });

  it('registers a new community user', () => {
    const database = new InMemoryDatabase();
    const service = new AuthService(database);
    const user = service.register({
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
    expect(user.displayName).toBe('Papeleria Laura');
    expect(user.accountType).toBe('Tienda');
    expect(database.users).toHaveLength(8);
  });

  it('rejects invalid credentials', () => {
    const service = new AuthService(new InMemoryDatabase());
    expect(() => service.login({ email: 'olga@comunidad.test', password: 'bad', role: 'user' })).toThrow();
  });

  it('rejects inactive users', () => {
    const database = new InMemoryDatabase();
    database.users.find((user) => user.id === 'u-1').status = 'inactive';
    const service = new AuthService(database);
    expect(() => service.login({ email: 'olga@comunidad.test', password: '123456', role: 'user' })).toThrow('Credenciales invalidas');
  });
});
