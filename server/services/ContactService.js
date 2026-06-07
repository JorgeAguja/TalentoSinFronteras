import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  type: z.enum(['Peticion', 'Queja', 'Reclamo', 'Sugerencia', 'Solicitud']).default('Solicitud'),
  subject: z.string().min(3).default('Solicitud de soporte'),
  message: z.string().min(10)
});

const statusSchema = z.enum(['open', 'in_review', 'closed']);

const resolutionSchema = z.object({
  solved: z.boolean(),
  adminComment: z.string().min(2)
});

export class ContactService {
  /**
   * @param {import('../repositories/InMemoryDatabase.js').InMemoryDatabase} database Data repository.
   */
  constructor(database) {
    this.database = database;
  }

  /**
   * Validates and stores a contact message.
   * @param {object} payload Contact form payload.
   * @returns {object} Stored message.
   */
  sendMessage(payload) {
    const message = {
      id: this.database.nextId('m'),
      ...contactSchema.parse(payload),
      status: 'open',
      createdAt: new Date().toISOString()
    };
    this.database.messages.push(message);
    return message;
  }

  /**
   * Lists support cases for the admin dashboard.
   * @param {{ query?: string, status?: string, type?: string }} filters Case filters.
   * @returns {object[]} Filtered PQRS messages.
   */
  listMessages(filters = {}) {
    const query = String(filters.query || '').toLowerCase();
    return this.database.messages
      .filter((message) => {
        const matchesText = [message.name, message.lastName, message.email, message.subject, message.message, message.type]
          .some((value) => String(value).toLowerCase().includes(query));
        const matchesStatus = !filters.status || filters.status === 'Todos' || message.status === filters.status;
        const matchesType = !filters.type || filters.type === 'Todos' || message.type === filters.type;
        return matchesText && matchesStatus && matchesType;
      })
      .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
  }

  /**
   * Updates the lifecycle state of a support case.
   * @param {string} id Case id.
   * @param {string} status Next state.
   * @returns {object} Updated message.
   */
  changeMessageStatus(id, status) {
    const message = this.database.messages.find((item) => item.id === id);
    if (!message) {
      throw new Error('Caso PQRS no encontrado.');
    }
    message.status = statusSchema.parse(status);
    return message;
  }

  /**
   * Stores the admin follow-up note and marks whether the case was solved.
   * @param {string} id Case id.
   * @param {{ solved: boolean, adminComment: string }} payload Resolution data.
   * @returns {object} Updated message.
   */
  resolveMessage(id, payload) {
    const message = this.database.messages.find((item) => item.id === id);
    if (!message) {
      throw new Error('Caso PQRS no encontrado.');
    }
    const resolution = resolutionSchema.parse(payload);
    message.solved = resolution.solved;
    message.adminComment = resolution.adminComment;
    message.resolvedAt = new Date().toISOString();
    message.status = resolution.solved ? 'closed' : 'in_review';
    return message;
  }

  /**
   * Subscribes an email to community news.
   * @param {string} email Subscriber email.
   * @returns {{ email: string, subscribed: boolean }} Subscription result.
   */
  subscribe(email) {
    if (!z.string().email().safeParse(email).success) {
      throw new Error('Correo invalido.');
    }
    this.database.newsletter.push({ id: this.database.nextId('n'), email, createdAt: new Date().toISOString() });
    return { email, subscribed: true };
  }
}
