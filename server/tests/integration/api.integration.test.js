import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../app.js';
import { InMemoryDatabase } from '../../repositories/InMemoryDatabase.js';

describe('API integration', () => {
  const app = createApp(new InMemoryDatabase());

  it('returns health status', async () => {
    const response = await request(app).get('/api/health').expect(200);
    expect(response.body.status).toBe('ok');
  });

  it('creates and lists publications', async () => {
    await request(app)
      .post('/api/publications')
      .send({
        title: 'Impresiones economicas',
        type: 'Producto',
        category: 'Papeleria',
        description: 'Servicio de impresion para estudiantes y vecinos.',
        contactEmail: 'impresiones@test.com',
        phone: '3002223344',
        ownerName: 'Papeleria Central'
      })
      .expect(201);

    const response = await request(app).get('/api/publications?q=Impresiones').expect(200);
    expect(response.body[0].title).toBe('Impresiones economicas');
  });

  it('generates downloadable reports', async () => {
    const response = await request(app).get('/api/reports/Abril/download?ownerId=u-1').expect(200);
    expect(response.text).toContain('Abril');
    expect(response.headers['content-type']).toContain('text/csv');
  });

  it('increments publication views through the API', async () => {
    const response = await request(app).post('/api/publications/p-1/view').expect(200);
    expect(response.body.views).toBeGreaterThan(20);
  });

  it('updates user commercial profile', async () => {
    const response = await request(app)
      .patch('/api/users/u-1/profile')
      .send({
        name: 'Olga Mercedes',
        responsibleName: 'Olga Mercedes',
        businessName: 'Tienda Comunitaria Olga',
        nit: '901888777-6',
        phone: '3001234567',
        address: 'Calle 12 # 4-50',
        city: 'Bogota',
        accountType: 'Tienda'
      })
      .expect(200);
    expect(response.body.displayName).toBe('Tienda Comunitaria Olga');
  });

  it('creates and manages PQRS cases', async () => {
    const created = await request(app)
      .post('/api/contact')
      .send({
        name: 'Ana',
        lastName: 'Perez',
        email: 'ana@test.com',
        type: 'Reclamo',
        subject: 'No puedo publicar',
        message: 'El formulario no me permite completar una publicacion nueva.'
      })
      .expect(201);

    const listed = await request(app).get('/api/contact/messages?q=publicar').expect(200);
    expect(listed.body.some((item) => item.id === created.body.id)).toBe(true);

    const updated = await request(app)
      .patch(`/api/contact/messages/${created.body.id}/status`)
      .send({ status: 'closed' })
      .expect(200);
    expect(updated.body.status).toBe('closed');

    const resolved = await request(app)
      .patch(`/api/contact/messages/${created.body.id}/resolution`)
      .send({
        solved: false,
        adminComment: 'Se reviso el caso, pero falta que el usuario adjunte mas datos.'
      })
      .expect(200);
    expect(resolved.body.status).toBe('in_review');
    expect(resolved.body.adminComment).toContain('falta');
  });
});
