import { describe, expect, it } from 'vitest';
import { InMemoryDatabase } from '../repositories/InMemoryDatabase.js';
import { ContactService } from '../services/ContactService.js';
import { StatsService } from '../services/StatsService.js';
import { UserService } from '../services/UserService.js';

describe('support and admin services', () => {
  it('stores contact messages', () => {
    const database = new InMemoryDatabase();
    const service = new ContactService(database);
    const message = service.sendMessage({
      name: 'Laura',
      lastName: 'Bernal',
      email: 'laura@test.com',
      message: 'Necesito ayuda para crear una publicacion.'
    });
    expect(message.id).toContain('m-');
    expect(message.status).toBe('open');
    expect(message.type).toBe('Solicitud');
    expect(database.messages).toContain(message);
  });

  it('lists and updates PQRS cases', () => {
    const database = new InMemoryDatabase();
    const service = new ContactService(database);
    const caseItem = service.sendMessage({
      name: 'Mateo',
      lastName: 'Gomez',
      email: 'mateo@test.com',
      type: 'Queja',
      subject: 'Problema con una publicacion',
      message: 'Una publicacion aparece con informacion incompleta para contactar al negocio.'
    });
    expect(service.listMessages({ query: 'publicacion', type: 'Queja' })).toEqual(expect.arrayContaining([caseItem]));
    expect(service.changeMessageStatus(caseItem.id, 'closed').status).toBe('closed');
  });

  it('stores PQRS resolution comments', () => {
    const database = new InMemoryDatabase();
    const service = new ContactService(database);
    const caseItem = service.sendMessage({
      name: 'Sofia',
      lastName: 'Diaz',
      email: 'sofia@test.com',
      type: 'Peticion',
      subject: 'Falla de acceso',
      message: 'No puedo ingresar al panel para revisar mis publicaciones.'
    });
    const updated = service.resolveMessage(caseItem.id, {
      solved: true,
      adminComment: 'Se valido la cuenta y el usuario pudo ingresar correctamente.'
    });
    expect(updated.status).toBe('closed');
    expect(updated.solved).toBe(true);
    expect(updated.adminComment).toContain('usuario pudo ingresar');
    expect(updated.resolvedAt).toBeTruthy();
  });

  it('subscribes valid newsletter emails', () => {
    const database = new InMemoryDatabase();
    const result = new ContactService(database).subscribe('novedades@test.com');
    expect(result.subscribed).toBe(true);
    expect(database.newsletter).toHaveLength(1);
  });

  it('summarizes platform statistics', () => {
    const stats = new StatsService(new InMemoryDatabase()).summary(new Date('2026-06-06T00:00:00.000Z'));
    expect(stats.publications).toBe(10);
    expect(stats.services).toBe(3);
    expect(stats.users).toBe(5);
    expect(stats.feedback).toBe(1);
    expect(stats.registrations).toBe(4);
    expect(stats.views).toBe(151);
    expect(stats.chart).toHaveLength(5);
    expect(stats.chart.reduce((sum, segment) => sum + segment.percent, 0)).toBe(100);
  });

  it('lists users with publication counters', () => {
    const users = new UserService(new InMemoryDatabase()).list();
    expect(users[0].publications).toBeGreaterThan(0);
    expect(users[0].password).toBeUndefined();
  });

  it('changes user status', () => {
    const service = new UserService(new InMemoryDatabase());
    const user = service.changeStatus('u-1', 'inactive');
    expect(user.status).toBe('inactive');
  });

  it('updates commercial profile and publication owner name', () => {
    const database = new InMemoryDatabase();
    const service = new UserService(database);
    const user = service.updateProfile('u-1', {
      name: 'Olga Mercedes',
      responsibleName: 'Olga Mercedes',
      businessName: 'Comercial La Esquina',
      nit: '900111222-3',
      phone: '3001234567',
      address: 'Calle 10 # 20-30',
      city: 'Bogota',
      accountType: 'Tienda'
    });
    expect(user.displayName).toBe('Comercial La Esquina');
    expect(database.publications.find((publication) => publication.ownerId === 'u-1').ownerName).toBe('Comercial La Esquina');
  });
});
