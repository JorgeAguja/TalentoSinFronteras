import { z } from 'zod';

const profileSchema = z.object({
  name: z.string().min(2),
  responsibleName: z.string().min(2),
  businessName: z.string().min(2),
  nit: z.string().min(4),
  phone: z.string().min(7),
  address: z.string().min(4),
  city: z.string().min(2),
  accountType: z.string().min(2)
});

export class UserService {
  /**
   * @param {import('../repositories/InMemoryDatabase.js').InMemoryDatabase} database Data repository.
   */
  constructor(database) {
    this.database = database;
  }

  /**
   * Lists users with a derived count of their publications.
   * @returns {object[]} Public users with publication counters.
   */
  list() {
    return this.database.users.map((user) => ({
      ...user.toPublic(),
      publications: this.database.publications.filter((publication) => publication.ownerId === user.id).length
    }));
  }

  /**
   * Changes a user state from the admin panel.
   * @param {string} id User id.
   * @param {'active'|'inactive'} status New user status.
   * @returns {object} Public updated user.
   */
  changeStatus(id, status) {
    const user = this.database.users.find((item) => item.id === id);
    if (!user) throw new Error('Usuario no encontrado.');
    user.status = status;
    return user.toPublic();
  }

  /**
   * Finds a single public user profile.
   * @param {string} id User id.
   * @returns {object} Public profile.
   */
  profile(id) {
    const user = this.database.users.find((item) => item.id === id);
    if (!user) throw new Error('Usuario no encontrado.');
    return user.toPublic();
  }

  /**
   * Updates commercial profile data and keeps existing publications aligned
   * with the public business name shown in the catalog.
   * @param {string} id User id.
   * @param {object} payload Profile form payload.
   * @returns {object} Updated public profile.
   */
  updateProfile(id, payload) {
    const user = this.database.users.find((item) => item.id === id);
    if (!user) throw new Error('Usuario no encontrado.');
    const data = profileSchema.parse(payload);
    Object.assign(user, data);
    this.database.publications
      .filter((publication) => publication.ownerId === id)
      .forEach((publication) => {
        publication.ownerName = user.displayName();
      });
    return user.toPublic();
  }
}
