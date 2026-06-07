import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Comunidad Local API',
      version: '1.0.0',
      description: 'API para publicaciones, usuarios, reportes, contacto y autenticacion.'
    },
    servers: [{ url: '/api' }]
  },
  apis: ['./server/routes/*.js']
});

/**
 * Mounts the Swagger UI and JSON specification endpoints.
 * @param {import('express').Express} app Express application.
 */
export function setupSwagger(app) {
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get('/docs.json', (_request, response) => response.json(swaggerSpec));
}
