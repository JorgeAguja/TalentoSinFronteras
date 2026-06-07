# Comunidad Local

Plataforma web para conectar comunidad, comercio local y apoyo academico. Permite consultar publicaciones, noticias, servicios, eventos, contactar soporte, crear publicaciones, administrar usuarios, revisar bloqueos y generar reportes.

## Documentacion principal

- [Flujo completo del sistema](docs/FLUJO_COMPLETO.md)
- [Guia de ejecucion](docs/EJECUCION.md)
- [Documentacion del codigo](docs/CODIGO.md)
- [Documento final APA base](docs/ENTREGA_FINAL_APA.md)
- [Retrospectiva](docs/RETROSPECTIVA.md)
- [Wiki base del repositorio](docs/WIKI.md)

## Tecnologias

- Frontend: React, Vite, CSS responsive y lucide-react.
- Backend: Node.js, Express y arquitectura orientada a objetos por modelos, servicios, repositorios y controladores.
- Documentacion API: Swagger en `/docs`.
- Pruebas: Vitest, Supertest y Playwright.
- CI/CD: GitHub Actions.
- Contenedores: Dockerfile y docker-compose.

## Instalacion

```bash
npm install
```

## Ejecucion local paso a paso

Abre dos terminales en la carpeta del proyecto:

`/Users/jorgeaguja/Documents/TalentoSinFronteras-main`

### 1. Levantar backend

Terminal 1:

```bash
npm run api
```

En macOS, si `npm run api` falla por limite de archivos vigilados, ejecuta:

```bash
npm run api:prod
```

El backend queda disponible en:

- API: `http://localhost:4000/api`
- Salud: `http://localhost:4000/api/health`
- Swagger: `http://localhost:4000/docs`

### 2. Levantar frontend

Terminal 2:

```bash
npm run dev
```

El frontend queda disponible en:

- App: `http://localhost:5173`

### 3. Rutas principales

- Inicio: `http://localhost:5173/`
- Noticias: `http://localhost:5173/noticias`
- Publicaciones: `http://localhost:5173/publicaciones`
- Crear publicacion: `http://localhost:5173/publicar`
- Contacto: `http://localhost:5173/contacto`
- Login usuario: `http://localhost:5173/login`
- Login admin: `http://localhost:5173/admin/login`
- Dashboard usuario: `http://localhost:5173/dashboard/publicaciones`
- Reportes usuario: `http://localhost:5173/dashboard/reportes`
- Usuarios admin: `http://localhost:5173/admin/usuarios`
- Bloqueados admin: `http://localhost:5173/admin/bloqueados`
- Publicaciones globales admin: `http://localhost:5173/admin/publicaciones`
- PQRS admin: `http://localhost:5173/admin/pqrs`
- Configuracion admin: `http://localhost:5173/admin/configuracion`

## Credenciales demo

- Usuario: `olga@comunidad.test` / `123456`
- Usuario tienda: `mariana@comunidad.test` / `123456`
- Usuario servicios: `sofia@comunidad.test` / `123456`
- Usuario emprendimiento: `carlos@comunidad.test` / `123456`
- Admin: `admin@comunidad.test` / `admin123`

## Scripts

```bash
npm run lint
npm run test
npm run test:coverage
npm run test:integration
npm run test:e2e
npm run build
```

## Ejecucion de pruebas para evidencias

### Coverage minimo 85%

```bash
npm run test:coverage
```

Resultado esperado: pruebas unitarias e integracion aprobadas y coverage superior al 85%.

### Tres pruebas de integracion

```bash
npm run test:integration
```

Este comando valida:

- `GET /api/health`
- Creacion/listado de publicaciones
- Descarga de reporte mensual

### Tres pruebas EndToEnd

La primera vez instala Chromium:

```bash
npx playwright install chromium
```

Luego ejecuta:

```bash
npm run test:e2e
```

Este comando valida:

- Landing publica con CTA
- Creacion de publicacion
- Pantalla de reporte generado

## Documentacion del codigo

El codigo cuenta con JSDoc en los modulos principales:

- `server/app.js`
- `server/controllers/createControllers.js`
- `server/repositories/InMemoryDatabase.js`
- `server/services/*.js`
- `server/models/*.js`
- `client/src/api.js`
- Componentes y paginas clave del frontend

## Arquitectura

```mermaid
flowchart LR
  UI["React/Vite"] --> API["Express API"]
  API --> Controllers["Controllers"]
  Controllers --> Services["OOP Services"]
  Services --> Repo["InMemoryDatabase"]
  Services --> Models["User, Publication, Report"]
  API --> Swagger["Swagger Docs"]
```

## Endpoints principales

- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/publications`
- `POST /api/publications`
- `PATCH /api/publications/:id/status`
- `GET /api/users`
- `PATCH /api/users/:id/status`
- `GET /api/users/:id/profile`
- `PATCH /api/users/:id/profile`
- `GET /api/blocked`
- `GET /api/reports`
- `GET /api/reports/:month/download`
- `POST /api/contact`
- `GET /api/contact/messages`
- `PATCH /api/contact/messages/:id/status`
- `PATCH /api/contact/messages/:id/resolution`
- `POST /api/newsletter`
- `GET /api/stats`

## Docker

```bash
docker compose up --build
```

La entrega no exige instalar Docker; los archivos se incluyen para aprendizaje y reproducibilidad.

## CI/CD

El pipeline `.github/workflows/ci-cd.yml` se ejecuta en Pull Request hacia `main` y en push a `main`. Valida instalacion, lint, pruebas con coverage y build. El job de deploy queda listo para conectar Vercel, Render o Railway mediante secretos.
