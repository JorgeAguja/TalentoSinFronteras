import { createApp } from './app.js';

const port = Number(process.env.PORT || 4000);
const app = createApp();

/**
 * Starts the HTTP API used by Vite during development and by the production build.
 */
app.listen(port, () => {
  console.log(`API disponible en http://localhost:${port}`);
  console.log(`Swagger disponible en http://localhost:${port}/docs`);
});
