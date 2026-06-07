# Documentacion del codigo

Esta guia explica como esta organizado el proyecto y que responsabilidad tiene cada modulo. Sirve como mapa para continuar el desarrollo sin tener que leer todos los archivos desde cero.

## Vista general

La aplicacion esta separada en dos capas:

- `client/src`: interfaz React, rutas, componentes reutilizables, sesion local y cliente API.
- `server`: API Express, rutas REST, controladores, servicios de negocio, modelos y repositorio en memoria.

El frontend puede funcionar con el backend prendido. Si el backend no responde, algunas pantallas usan datos demo locales para que la experiencia siga siendo funcional durante la presentacion.

Para grabar o presentar el flujo completo, usa `docs/GUION_VIDEO.md`. Ese archivo contiene la secuencia recomendada, credenciales, texto de narracion y resultados esperados.

## Frontend

### Entrada y ruteo

- `client/src/main.jsx`: monta React en el DOM.
- `client/src/App.jsx`: define el mapa de rutas y decide que pagina renderizar segun `window.location.pathname`.
- `client/src/api.js`: centraliza todas las llamadas `fetch` al backend.
- `client/src/session.js`: guarda, lee y limpia la sesion del usuario en `localStorage`.
- `client/src/demoAuth.js`: credenciales demo, registro local y fallback cuando la API no esta disponible.
- `client/src/data.js`: datos estaticos usados por secciones publicas.

### Componentes compartidos

- `components/PublicNav.jsx`: barra publica, menu de navegacion y estado de sesion.
- `components/Footer.jsx`: pie de pagina.
- `components/SectionLabel.jsx`: etiqueta visual de seccion.
- `components/CtaBanner.jsx`: bloque de llamado a la accion.
- `components/DashboardLayout.jsx`: estructura comun para dashboard de usuario y admin.

### Paginas publicas

- `pages/Home.jsx`: landing, estadisticas, secciones de oferta, eventos y CTA.
- `pages/News.jsx`: listado de noticias.
- `pages/Publications.jsx`: catalogo publico de publicaciones activas.
- `pages/Contact.jsx`: formulario de contacto/PQRS.
- `pages/CreatePublication.jsx`: formulario para crear producto, servicio o noticia.
- `pages/Login.jsx`: login de usuario y administrador.
- `pages/Register.jsx`: registro funcional con validacion propia y fallback local.

### Dashboard de usuario

- `pages/DashboardPublications.jsx`: publicaciones propias, busqueda y detalle.
- `pages/DashboardReports.jsx`: listado de reportes mensuales.
- `pages/DashboardReportDownload.jsx`: vista de reporte generado.
- `pages/DashboardSettings.jsx`: edicion de perfil comercial.

### Administracion

- `pages/AdminPublications.jsx`: gestion global de publicaciones.
- `pages/AdminUsers.jsx`: gestion de usuarios.
- `pages/AdminBlocked.jsx`: publicaciones bloqueadas.
- `pages/AdminPqrs.jsx`: administracion y cierre de PQRS.
- `pages/AdminSettings.jsx`: configuracion administrativa.

### Estilos

- `styles/global.css`: estilos de toda la aplicacion.
- Las variables principales viven en `:root`.
- Los formularios usan variables tipograficas:
  - `--form-label-size`
  - `--form-text-size`
  - `--form-placeholder-size`
- Las pantallas operativas usan pesos moderados para facilitar lectura repetida.

### Assets visuales

- `assets/generated/community-hero.jpg`: hero principal, noticias, login admin y fondos destacados.
- `assets/generated/community-learning.jpg`: secciones de plataforma, noticias, publicaciones y login usuario.
- `assets/generated/product-school.jpg`: publicaciones y productos de papeleria.
- `assets/generated/product-snacks.jpg`: publicaciones de tienda/snacks.
- `assets/generated/service-support.jpg`: servicios, registro y apoyo academico.
- `assets/generated/contact-support.jpg`: formulario de contacto/PQRS.
- `assets/generated/publication-muted.jpg`: publicaciones bloqueadas o inactivas.

## Backend

### Entrada y aplicacion

- `server/index.js`: levanta el servidor HTTP y define el puerto.
- `server/app.js`: crea la app Express, conecta servicios, rutas, Swagger y archivos estaticos.
- `server/swagger.js`: configuracion de documentacion Swagger.

### Rutas y controladores

- `server/routes/apiRoutes.js`: declara endpoints REST.
- `server/controllers/createControllers.js`: adapta HTTP a servicios; recibe request, llama servicio y responde JSON.

### Repositorio

- `server/repositories/InMemoryDatabase.js`: almacenamiento temporal para usuarios, publicaciones, contactos y reportes.
- Incluye datos semilla para pruebas: usuarios demo, productos, servicios, noticias, PQRS y una publicacion bloqueada.
- Es reemplazable por una base de datos real si el proyecto evoluciona.

### Modelos

- `server/models/User.js`: estructura de usuario, rol, estado y datos comerciales.
- `server/models/Publication.js`: estructura de publicacion/producto/servicio/noticia.
- `server/models/Report.js`: estructura de reporte mensual.

### Servicios

- `server/services/AuthService.js`: login, registro y validacion de credenciales.
- `server/services/PublicationService.js`: CRUD basico, estado, vistas, filtros y resumen.
- `server/services/UserService.js`: perfiles, usuarios, bloqueo/activacion.
- `server/services/ContactService.js`: contacto, newsletter, PQRS y resoluciones.
- `server/services/ReportService.js`: reportes mensuales y descarga.
- `server/services/StatsService.js`: estadisticas de plataforma calculadas desde datos reales del repositorio.

## Flujo de datos

```mermaid
flowchart LR
  UI["Pagina React"] --> API["client/src/api.js"]
  API --> Routes["server/routes/apiRoutes.js"]
  Routes --> Controllers["createControllers.js"]
  Controllers --> Services["services/*.js"]
  Services --> Repository["InMemoryDatabase"]
  Repository --> Services
  Services --> Controllers
  Controllers --> UI
```

## Flujos funcionales clave

### Registro

1. `Register.jsx` lee datos del formulario.
2. Valida campos, contrasena y confirmacion.
3. Intenta `api.register`.
4. Si la red falla, usa `demoRegister`.
5. Guarda sesion y entra a `/dashboard/publicaciones`.

### Login

1. `Login.jsx` arma credenciales segun rol.
2. Intenta `api.login`.
3. Si la red falla, usa `demoLogin`.
4. Redirige al dashboard de usuario o admin.

### Crear publicacion

1. `CreatePublication.jsx` valida que exista sesion.
2. Envia datos a `api.createPublication`.
3. El backend crea una `Publication`.
4. La pantalla muestra la confirmacion: `Producto creado`, `Servicio creado` o `Noticia creada`.
5. Redirige segun el tipo:
   - `Producto` a `/publicaciones#productos`.
   - `Servicio` a `/publicaciones#servicios`.
   - `Noticia` a `/noticias#noticias`.

### PQRS

1. `Contact.jsx` envia el caso a `/api/contact`.
2. `ContactService` lo guarda como solicitud.
3. `AdminPqrs.jsx` lista, abre, comenta y cierra casos.

## Pruebas

- `client/src/tests/App.test.jsx`: rutas basicas.
- `client/src/tests/Register.test.jsx`: validacion del registro y estado `Cuenta creada`.
- `client/src/tests/demoAuth.test.js`: login/registro demo y errores.
- `server/tests/*.test.js`: servicios del backend.
- `server/tests/integration/api.integration.test.js`: endpoints principales.

## Documentacion adicional

- `docs/EJECUCION.md`: instalacion, comandos y solucion de problemas al iniciar en macOS.
- `docs/FLUJO_COMPLETO.md`: descripcion funcional por roles, rutas y endpoints.
- `docs/GUION_VIDEO.md`: guion actualizado para grabar la demostracion completa.
- `docs/ENTREGA_FINAL_APA.md`: texto de entrega academica.
- `docs/WIKI.md`: referencia ampliada del proyecto.

## Convenciones para continuar

- Mantener las llamadas HTTP en `client/src/api.js`.
- Mantener reglas de negocio en `server/services`.
- Evitar duplicar logica de sesion; usar `session.js`.
- Si se agrega una pagina, registrarla en `App.jsx`.
- Si se agrega un endpoint, conectarlo en `apiRoutes.js`, `createControllers.js` y el servicio correspondiente.
- Documentar cada nuevo flujo en este archivo o en `docs/WIKI.md`.
