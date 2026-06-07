import { z } from 'zod';
import { Publication } from '../models/Publication.js';

const publicationSchema = z.object({
  title: z.string().min(3),
  type: z.enum(['Producto', 'Servicio', 'Noticia']),
  category: z.string().min(2),
  description: z.string().min(10),
  contactEmail: z.string().email(),
  phone: z.string().min(7),
  ownerId: z.string().optional(),
  ownerName: z.string().min(2).default('Usuario Comunidad')
});

const imageByType = {
  Noticia: '/assets/generated/community-learning.jpg',
  Producto: '/assets/generated/product-school.jpg',
  Servicio: '/assets/generated/service-support.jpg'
};

export class PublicationService {
  /**
   * @param {import('../repositories/InMemoryDatabase.js').InMemoryDatabase} database Data repository.
   */
  constructor(database) {
    this.database = database;
  }

  /**
   * Lists publications with optional filters for admin/user dashboards.
   * @param {object} filters Filter options.
   * @param {boolean} filters.includeBlocked Whether blocked publications are included.
   * @param {string} filters.ownerId Owner id filter.
   * @param {string} filters.query Search text.
   * @returns {Publication[]} Matching publications.
   */
  list({ includeBlocked = false, ownerId, query } = {}) {
    return this.database.publications
      .filter((publication) => includeBlocked || publication.isVisible())
      .filter((publication) => !ownerId || publication.ownerId === ownerId)
      .filter((publication) => {
        if (!query) return true;
        const search = query.toLowerCase();
        return [publication.title, publication.type, publication.category, publication.ownerName].some((value) =>
          String(value).toLowerCase().includes(search)
        );
      });
  }

  /**
   * Finds a publication by id and optionally includes blocked records.
   * @param {string} id Publication id.
   * @param {boolean} includeBlocked Whether blocked publications are allowed.
   * @returns {Publication} Found publication.
   */
  findById(id, includeBlocked = false) {
    const publication = this.database.publications.find((item) => item.id === id);
    if (!publication || (!includeBlocked && !publication.isVisible())) {
      throw new Error('Publicacion no encontrada.');
    }
    return publication;
  }

  /**
   * Creates a publication after schema validation.
   * @param {object} payload Publication form payload.
   * @returns {Publication} Created publication.
   */
  create(payload) {
    const data = publicationSchema.parse(payload);
    const ownerId = data.ownerId || 'u-1';
    const owner = this.database.users.find((user) => user.id === ownerId);
    if (owner && owner.status !== 'active') {
      throw new Error('Usuario inactivo. No puede crear publicaciones.');
    }
    const publication = new Publication({
      id: this.database.nextId('p'),
      ...data,
      ownerId,
      image: imageByType[data.type]
    });
    this.database.publications.unshift(publication);
    return publication;
  }

  /**
   * Updates the publication status, used for moderation.
   * @param {string} id Publication id.
   * @param {'active'|'blocked'|'inactive'} status New status.
   * @returns {Publication} Updated publication.
   */
  changeStatus(id, status) {
    const publication = this.database.publications.find((item) => item.id === id);
    if (!publication) throw new Error('Publicacion no encontrada.');
    publication.status = status;
    return publication;
  }

  /**
   * Increments the publication view counter.
   * @param {string} id Publication id.
   * @returns {Publication} Updated publication.
   */
  addView(id) {
    const publication = this.findById(id, true);
    publication.views += 1;
    return publication;
  }

  /**
   * Calculates dashboard counters for one owner or the whole platform.
   * @param {string} ownerId Optional owner id.
   * @returns {object} Dashboard counters.
   */
  summary(ownerId) {
    const list = this.database.publications.filter((publication) => !ownerId || publication.ownerId === ownerId);
    return {
      total: list.length,
      active: list.filter((publication) => publication.status === 'active').length,
      blocked: list.filter((publication) => publication.status === 'blocked').length,
      views: list.reduce((sum, publication) => sum + publication.views, 0)
    };
  }

  /**
   * Returns only blocked publications for the admin dashboard.
   * @returns {Publication[]} Blocked publications.
   */
  blocked() {
    return this.database.publications.filter((publication) => publication.status === 'blocked');
  }
}
