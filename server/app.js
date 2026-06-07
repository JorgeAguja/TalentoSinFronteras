import cors from 'cors';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createControllers } from './controllers/createControllers.js';
import { InMemoryDatabase } from './repositories/InMemoryDatabase.js';
import { createApiRoutes } from './routes/apiRoutes.js';
import { AuthService } from './services/AuthService.js';
import { ContactService } from './services/ContactService.js';
import { PublicationService } from './services/PublicationService.js';
import { ReportService } from './services/ReportService.js';
import { StatsService } from './services/StatsService.js';
import { UserService } from './services/UserService.js';
import { setupSwagger } from './swagger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Creates the Express application and wires dependencies manually.
 * This keeps the backend testable because integration tests can inject a fresh
 * in-memory database without starting a real HTTP server.
 * @param {InMemoryDatabase} database Repository used by services.
 * @returns {import('express').Express} Configured Express app.
 */
export function createApp(database = new InMemoryDatabase()) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  const services = {
    authService: new AuthService(database),
    publicationService: new PublicationService(database),
    userService: new UserService(database),
    reportService: new ReportService(database),
    contactService: new ContactService(database),
    statsService: new StatsService(database)
  };

  app.use('/assets', express.static(path.resolve(__dirname, '../assets')));
  app.use('/api', createApiRoutes(createControllers(services)));
  setupSwagger(app);

  const distPath = path.resolve(__dirname, '../dist');
  app.use(express.static(distPath));
  app.get(/.*/, (_request, response) => {
    response.sendFile(path.join(distPath, 'index.html'));
  });

  return app;
}
