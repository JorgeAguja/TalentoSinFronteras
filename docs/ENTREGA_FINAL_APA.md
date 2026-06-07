# Entrega final del proyecto de software

## Portada

**Titulo:** Comunidad Local: plataforma comunitaria para productos, servicios y apoyo academico  
**Curso:** Proyecto de Software  
**Fecha:** 2 de junio de 2026  
**Equipo:** [Agregar integrantes]

## Introduccion

El proyecto Comunidad Local surge como respuesta a la necesidad de centralizar la informacion de productos, servicios, noticias y actividades de una comunidad academica/local. La solucion permite que usuarios publiquen ofertas, consulten servicios disponibles, reciban noticias y generen reportes de actividad, mientras que administradores pueden gestionar usuarios y publicaciones bloqueadas.

## Desarrollo del proyecto

### Problema inicial

La comunidad no contaba con un espacio digital unificado para divulgar productos, servicios, eventos y noticias relevantes. Esto reducia la visibilidad de pequenos negocios, dificultaba la conexion entre usuarios y limitaba el seguimiento administrativo de publicaciones.

### Solucion desarrollada

Se implemento una aplicacion web con interfaz publica, autenticacion, modulo de publicaciones, contacto, dashboard de usuario, reportes y panel administrativo. El backend se desarrollo con Node.js y Express usando clases de dominio, servicios y repositorio en memoria para evidenciar programacion orientada a objetos.

### Alcance planeado frente a alcance ejecutado

| Elemento | Alcance planeado | Alcance ejecutado |
| --- | --- | --- |
| Landing publica | Mostrar propuesta de valor | Implementado con hero, informacion, servicios y estadisticas |
| Publicaciones | Consultar productos/servicios | Implementado con catalogo y API |
| Crear publicacion | Formulario funcional | Implementado con validacion backend |
| Contacto | Formulario de soporte | Implementado con endpoint API |
| Dashboard usuario | Ver publicaciones/reportes | Implementado con tabla, generacion y descarga CSV |
| Admin | Gestionar usuarios y bloqueos | Implementado con vistas y endpoints |
| Persistencia real | Base de datos productiva | Pendiente; se uso repositorio en memoria por alcance academico |

### Funcionalidades no implementadas

No se implemento base de datos externa, carga real de imagenes ni autenticacion JWT productiva. Estas funcionalidades se justifican como pendientes porque el objetivo de esta entrega se centro en materializar el prototipo funcional, demostrar arquitectura, pruebas, documentacion y despliegue. La estructura actual permite reemplazar el repositorio en memoria por una base de datos sin rehacer la interfaz ni los servicios.

## Pruebas de software

El proyecto incluye pruebas unitarias con Vitest para servicios y componentes, tres pruebas de integracion con Supertest y tres pruebas EndToEnd con Playwright. El script `npm run test:coverage` genera el reporte de cobertura configurado al 85% para lineas, funciones y sentencias.

## Pipeline CI/CD

Se configuro GitHub Actions en `.github/workflows/ci-cd.yml`. El pipeline ejecuta instalacion de dependencias, lint, pruebas con coverage y build en cada Pull Request hacia `main`. En push a `main` queda preparado el job de despliegue automatico para conectar secretos de Vercel, Render o Railway.

## Aplicacion en produccion

El proyecto incluye `Dockerfile`, `docker-compose.yml` y `.env.example`. Para produccion se recomienda desplegar el frontend en Vercel y el backend en Render o Railway. El endpoint de salud `/api/health` permite verificar disponibilidad.

## Documentacion tecnica

El repositorio contiene README, arquitectura general, guia de instalacion, Swagger en `/docs`, documentacion JSDoc en clases principales y una guia de Wiki en `docs/WIKI.md`.

## Conclusiones

La solucion desarrollada materializa el prototipo funcional y atiende el problema inicial mediante una plataforma centralizada para publicaciones, servicios, contacto y administracion. La arquitectura separada por frontend, backend, servicios y modelos facilita mantenimiento, pruebas y evolucion futura.

## Referencias

Figma. (2026). *Proyecto Software* [Diseno de interfaz]. https://www.figma.com/  
OpenJS Foundation. (2026). *Node.js documentation*. https://nodejs.org/  
React. (2026). *React documentation*. https://react.dev/  
Microsoft. (2026). *Playwright documentation*. https://playwright.dev/
