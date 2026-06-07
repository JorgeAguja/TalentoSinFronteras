import { z } from 'zod';
import { User } from '../models/User.js';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  accountType: z.string().min(2).default('Independiente'),
  responsibleName: z.string().optional(),
  businessName: z.string().optional(),
  nit: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional()
});

export class AuthService {
  /**
   * @param {import('../repositories/InMemoryDatabase.js').InMemoryDatabase} database Data repository.
   */
  constructor(database) {
    this.database = database;
  }

  /**
   * Authenticates a user by role and returns a demo token.
   * @param {object} credentials Login credentials.
   * @param {string} credentials.email User email.
   * @param {string} credentials.password Plain password for prototype usage.
   * @param {'user'|'admin'} credentials.role Expected role.
   * @returns {{ token: string, user: object }} Public user and token.
   */
  login({ email, password, role }) {
    const user = this.database.users.find((item) => item.email === email && item.password === password && item.role === role);
    if (!user || user.status !== 'active') {
      throw new Error('Credenciales invalidas o usuario inactivo.');
    }
    return {
      token: `demo-token-${user.id}`,
      user: user.toPublic()
    };
  }

  /**
   * Registers a standard user after validating required fields.
   * @param {object} payload Registration payload.
   * @returns {object} Public user data without password.
   */
  register(payload) {
    const data = registerSchema.parse(payload);
    const exists = this.database.users.some((user) => user.email === data.email);
    if (exists) {
      throw new Error('El correo ya se encuentra registrado.');
    }
    const user = new User({
      id: this.database.nextId('u'),
      name: data.name,
      email: data.email,
      password: data.password,
      role: 'user',
      accountType: data.accountType,
      responsibleName: data.responsibleName || data.name,
      businessName: data.businessName || data.name,
      nit: data.nit || '',
      phone: data.phone || '',
      address: data.address || '',
      city: data.city || 'Usme'
    });
    this.database.users.push(user);
    return user.toPublic();
  }
}
