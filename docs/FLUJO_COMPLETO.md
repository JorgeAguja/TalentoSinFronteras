# Flujo completo del sistema

## Objetivo del sistema

Comunidad Local es una plataforma web para conectar visitantes, usuarios registrados, comercios locales y administradores. El sistema permite publicar productos o servicios, consultar publicaciones activas, gestionar perfiles comerciales, generar reportes y administrar solicitudes PQRS recibidas desde contacto.

## Roles

- Visitante: navega la pagina publica, consulta noticias, publicaciones, servicios, eventos y envia solicitudes de contacto.
- Usuario registrado: crea publicaciones, administra su catalogo, activa o desactiva publicaciones, genera reportes y edita su perfil comercial.
- Administrador: revisa todas las publicaciones, modera estados, gestiona usuarios, revisa bloqueos, atiende PQRS y configura parametros basicos de la demo.

## Credenciales demo

Usuario:

```text
Correo: olga@comunidad.test
Clave: 123456
```

Administrador:

```text
Correo: admin@comunidad.test
Clave: admin123
```

## Rutas principales

| Vista | Ruta |
| --- | --- |
| Inicio | `/` |
| Noticias | `/noticias` |
| Publicaciones publicas | `/publicaciones` |
| Contacto | `/contacto` |
| Publicar | `/publicar` |
| Login usuario | `/login` |
| Registro | `/registro` |
| Dashboard publicaciones usuario | `/dashboard/publicaciones` |
| Dashboard reportes usuario | `/dashboard/reportes` |
| Configuracion de perfil usuario | `/dashboard/configuracion` |
| Login administrador | `/admin/login` |
| Publicaciones globales admin | `/admin/publicaciones` |
| PQRS admin | `/admin/pqrs` |
| Usuarios admin | `/admin/usuarios` |
| Bloqueados admin | `/admin/bloqueados` |
| Configuracion admin | `/admin/configuracion` |

## Flujo del visitante

1. El visitante entra a la pagina de inicio.
2. Puede navegar por noticias, publicaciones, servicios, eventos y contacto.
3. En publicaciones puede buscar por producto, categoria o comerciante.
4. Solo se muestran publicaciones activas.
5. Al abrir una publicacion se incrementa el numero de vistas.
6. Si usa el formulario de contacto, se crea una solicitud que el administrador revisa en PQRS.

```mermaid
flowchart LR
  A["Visitante"] --> B["Inicio"]
  B --> C["Publicaciones"]
  C --> D["Buscar y ver detalle"]
  B --> E["Contacto"]
  E --> F["Crear solicitud PQRS"]
  F --> G["Panel admin PQRS"]
```

## Flujo de registro e inicio de sesion

1. El visitante puede crear una cuenta desde `/registro`.
2. El sistema registra el usuario como rol `user`.
3. El usuario inicia sesion en `/login`.
4. Al iniciar sesion, el encabezado publico muestra el usuario conectado.
5. Desde el menu de usuario puede ir al panel o cerrar sesion.
6. Si el administrador desactiva al usuario, el usuario no puede iniciar sesion ni crear publicaciones.

## Flujo de creacion de publicaciones

1. El usuario ingresa a `/publicar`.
2. Si no ha iniciado sesion, el sistema le solicita iniciar sesion o crear cuenta.
3. Si tiene sesion activa, diligencia el formulario de publicacion.
4. La publicacion queda asociada al usuario y a su nombre comercial.
5. La publicacion aparece en el dashboard del usuario.
6. Si la publicacion esta activa, aparece tambien en el catalogo publico.
7. Si el usuario la desactiva desde el dashboard, se oculta automaticamente del catalogo publico.

```mermaid
flowchart TD
  A["Usuario autenticado"] --> B["Crear publicacion"]
  B --> C["Guardar en API"]
  C --> D["Dashboard usuario"]
  D --> E{"Estado activo?"}
  E -->|Si| F["Catalogo publico"]
  E -->|No| G["Oculta para visitantes"]
```

## Flujo del dashboard de usuario

### Publicaciones

- Lista las publicaciones del usuario.
- Permite buscar por nombre, categoria o estado.
- Permite activar o desactivar publicaciones.
- Permite abrir una ventana de detalle.
- Las vistas se actualizan cuando los visitantes abren publicaciones publicas.

### Reportes

- Muestra meses simulados para evidenciar datos historicos.
- Resume publicaciones, activas y vistas.
- Permite descargar reporte mensual.
- El reporte toma datos del usuario autenticado.

### Configuracion

- Permite editar informacion del perfil:
  - responsable
  - nombre publico o comercial
  - NIT
  - telefono
  - ciudad
  - direccion
  - tipo de cuenta
- El nombre comercial actualizado se refleja como creador en publicaciones activas y catalogo publico.

## Flujo administrativo

### Publicaciones globales

El administrador puede revisar todas las publicaciones de todos los usuarios.

Funciones:

- filtro por texto
- filtro por tipo
- filtro por estado
- conteo total, activas, inactivas y bloqueadas
- cambio de estado:
  - activar
  - ocultar
  - bloquear

### PQRS

El formulario de contacto crea casos PQRS. El administrador puede:

1. Ver resumen de casos totales, abiertos, en revision y cerrados.
2. Buscar por asunto, correo o mensaje.
3. Filtrar por tipo y estado.
4. Abrir un caso en una ventana de detalle.
5. Revisar datos del solicitante y mensaje.
6. Escribir comentario de seguimiento.
7. Marcar si el caso fue solucionado o no solucionado.
8. Guardar el seguimiento.

Reglas:

- Si se marca `Solucionado`, el caso queda `Cerrada`.
- Si se marca `No solucionado`, el caso queda `En revision`.
- El comentario queda visible dentro del detalle del caso.

```mermaid
flowchart TD
  A["Contacto publico"] --> B["Caso PQRS abierto"]
  B --> C["Admin abre detalle"]
  C --> D["Escribe comentario"]
  D --> E{"Se soluciono?"}
  E -->|Si| F["Estado Cerrada"]
  E -->|No| G["Estado En revision"]
```

### Usuarios

El administrador puede:

- listar usuarios registrados
- consultar correo, tipo de cuenta y fecha
- activar o desactivar usuarios

Si un usuario queda inactivo:

- no puede iniciar sesion
- no puede crear publicaciones
- se protege el acceso al dashboard

### Bloqueados

El administrador puede revisar publicaciones bloqueadas o contenido retirado de catalogo publico.

### Configuracion

Incluye parametros basicos de demo:

- nombre de plataforma
- correo de soporte
- modo de moderacion
- habilitar o deshabilitar registro publico

## Flujo de datos principales

### Usuario

Modelo: `server/models/User.js`

Campos principales:

- id
- name
- email
- role
- status
- accountType
- businessName
- nit
- phone
- address
- city

### Publicacion

Modelo: `server/models/Publication.js`

Campos principales:

- id
- title
- type
- category
- description
- contactEmail
- phone
- ownerId
- ownerName
- image
- views
- status

### PQRS

Entidad almacenada en `InMemoryDatabase.messages`.

Campos principales:

- id
- name
- lastName
- email
- type
- subject
- message
- status
- solved
- adminComment
- resolvedAt
- createdAt

## Arquitectura

```mermaid
flowchart LR
  A["React + Vite"] --> B["API client"]
  B --> C["Express API"]
  C --> D["Controllers"]
  D --> E["Services OOP"]
  E --> F["InMemoryDatabase"]
  E --> G["Models"]
  C --> H["Swagger"]
```

Capas:

- Frontend: vistas React, componentes, estilos responsive y manejo de sesion.
- API client: `client/src/api.js`, centraliza llamadas HTTP.
- Backend: Express con controladores REST.
- Servicios: reglas de negocio orientadas a objetos.
- Repositorio: almacenamiento en memoria para prototipo academico.
- Modelos: entidades del dominio.

## Endpoints relevantes

Autenticacion:

- `POST /api/auth/login`
- `POST /api/auth/register`

Publicaciones:

- `GET /api/publications`
- `POST /api/publications`
- `GET /api/publications/:id`
- `POST /api/publications/:id/view`
- `PATCH /api/publications/:id/status`
- `GET /api/publications/summary`

Usuarios:

- `GET /api/users`
- `GET /api/users/:id/profile`
- `PATCH /api/users/:id/profile`
- `PATCH /api/users/:id/status`

PQRS:

- `POST /api/contact`
- `GET /api/contact/messages`
- `PATCH /api/contact/messages/:id/status`
- `PATCH /api/contact/messages/:id/resolution`

Reportes:

- `GET /api/reports`
- `GET /api/reports/available`
- `GET /api/reports/:month/download`

Otros:

- `GET /api/health`
- `GET /api/stats`
- `POST /api/newsletter`

## Pruebas

Comandos:

```bash
npm run lint
npm run test
npm run test:coverage
npm run test:integration
npm run test:e2e
npm run build
```

Cobertura esperada:

- unitarias sobre servicios y modelos
- integracion sobre API con Supertest
- EndToEnd con Playwright

## CI/CD

El workflow `.github/workflows/ci-cd.yml` se ejecuta en:

- Pull Request hacia `main`
- Push a `main`

Pasos:

1. Instalar dependencias.
2. Ejecutar lint.
3. Ejecutar pruebas con coverage.
4. Generar build.
5. Job de deploy listo para conectar Vercel, Render o Railway.

## Despliegue sugerido

- Frontend: Vercel.
- Backend: Render o Railway.
- Variables:
  - `PORT`
  - `VITE_API_URL`
  - `APP_BASE_URL`

## Ejecucion local resumida

Terminal 1:

```bash
npm run api
```

Terminal 2:

```bash
npm run dev
```

Abrir:

```text
http://localhost:5173
```

Swagger:

```text
http://localhost:4000/docs
```
