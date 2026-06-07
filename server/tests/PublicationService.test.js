import { describe, expect, it } from 'vitest';
import { InMemoryDatabase } from '../repositories/InMemoryDatabase.js';
import { PublicationService } from '../services/PublicationService.js';

describe('PublicationService', () => {
  it('lists visible publications by default', () => {
    const service = new PublicationService(new InMemoryDatabase());
    expect(service.list().every((item) => item.status === 'active')).toBe(true);
  });

  it('creates a valid service publication', () => {
    const service = new PublicationService(new InMemoryDatabase());
    const created = service.create({
      title: 'Tutorias de matematicas',
      type: 'Servicio',
      category: 'Educacion',
      description: 'Apoyo academico para estudiantes de primeros semestres.',
      contactEmail: 'tutor@test.com',
      phone: '3001112233',
      ownerName: 'Tutor Comunidad'
    });
    expect(created.id).toContain('p-');
    expect(created.type).toBe('Servicio');
  });

  it('prevents inactive users from creating publications', () => {
    const database = new InMemoryDatabase();
    database.users.find((user) => user.id === 'u-1').status = 'inactive';
    const service = new PublicationService(database);
    expect(() => service.create({
      title: 'Producto no permitido',
      type: 'Producto',
      category: 'Revision',
      description: 'Intento de publicacion con usuario inactivo.',
      contactEmail: 'olga@comunidad.test',
      phone: '3001112233',
      ownerId: 'u-1',
      ownerName: 'Papeleria Olga'
    })).toThrow('Usuario inactivo');
  });

  it('changes publication status', () => {
    const database = new InMemoryDatabase();
    const service = new PublicationService(database);
    const changed = service.changeStatus('p-1', 'blocked');
    expect(changed.status).toBe('blocked');
    expect(service.blocked().some((item) => item.id === 'p-1')).toBe(true);
  });

  it('increments views and calculates summary counters', () => {
    const service = new PublicationService(new InMemoryDatabase());
    const updated = service.addView('p-1');
    const summary = service.summary('u-1');
    expect(updated.views).toBe(21);
    expect(summary.views).toBeGreaterThanOrEqual(51);
  });
});
