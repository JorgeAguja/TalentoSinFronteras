import { Router } from 'express';

/**
 * @openapi
 * /api/health:
 *   get:
 *     summary: Verifica disponibilidad del backend.
 *     responses:
 *       200:
 *         description: API disponible.
 */
/**
 * Creates the API router and binds each endpoint to its controller.
 * @param {object} controllers Controller groups created by createControllers.
 * @returns {import('express').Router} Configured API router.
 */
export function createApiRoutes(controllers) {
  const router = Router();

  router.get('/health', (_request, response) => response.json({ status: 'ok', service: 'comunidad-local' }));

  /**
   * @openapi
   * /api/auth/login:
   *   post:
   *     summary: Inicia sesion como usuario o administrador.
   */
  router.post('/auth/login', controllers.auth.login);

  /**
   * @openapi
   * /api/auth/register:
   *   post:
   *     summary: Registra un nuevo usuario.
   */
  router.post('/auth/register', controllers.auth.register);

  /**
   * @openapi
   * /api/publications:
   *   get:
   *     summary: Lista publicaciones visibles o filtradas.
   *   post:
   *     summary: Crea una publicacion de producto, servicio o noticia.
   */
  router.get('/publications', controllers.publications.list);
  router.post('/publications', controllers.publications.create);
  router.get('/publications/summary', controllers.publications.summary);
  router.get('/publications/:id', controllers.publications.detail);
  router.post('/publications/:id/view', controllers.publications.view);
  router.patch('/publications/:id/status', controllers.publications.status);
  router.get('/blocked', controllers.publications.blocked);

  /**
   * @openapi
   * /api/users:
   *   get:
   *     summary: Lista usuarios administrables.
   */
  router.get('/users', controllers.users.list);
  router.get('/users/:id/profile', controllers.users.profile);
  router.patch('/users/:id/profile', controllers.users.updateProfile);
  router.patch('/users/:id/status', controllers.users.status);

  /**
   * @openapi
   * /api/reports:
   *   get:
   *     summary: Genera un reporte mensual del usuario.
   */
  router.get('/reports', controllers.reports.monthly);
  router.get('/reports/available', controllers.reports.available);
  router.get('/reports/:month/download', controllers.reports.download);

  /**
   * @openapi
   * /api/contact:
   *   post:
   *     summary: Envia un mensaje de contacto.
   */
  router.get('/contact/messages', controllers.contact.list);
  router.patch('/contact/messages/:id/status', controllers.contact.status);
  router.patch('/contact/messages/:id/resolution', controllers.contact.resolution);
  router.post('/contact', controllers.contact.send);
  router.post('/newsletter', controllers.contact.subscribe);
  router.get('/stats', controllers.stats.summary);

  return router;
}
