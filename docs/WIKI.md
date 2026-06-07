# Wiki del repositorio

## Vision del producto

Comunidad Local conecta usuarios, pequenos comercios, servicios de apoyo y noticias comunitarias en una misma plataforma.

## Roles

- Visitante: navega inicio, noticias, publicaciones y contacto.
- Usuario: inicia sesion, crea publicaciones y genera reportes.
- Administrador: revisa usuarios, publicaciones globales, publicaciones bloqueadas, PQRS y configuracion basica.

## Historias de usuario

1. Como visitante quiero explorar productos y servicios para encontrar ofertas cercanas.
2. Como usuario quiero crear una publicacion para visibilizar mi producto o servicio.
3. Como usuario quiero generar reportes mensuales para revisar mi actividad.
4. Como administrador quiero revisar usuarios para controlar el uso de la plataforma.
5. Como administrador quiero consultar publicaciones bloqueadas para auditar incumplimientos.
6. Como administrador quiero atender PQRS para registrar comentarios de seguimiento y cerrar solicitudes solucionadas.
7. Como usuario quiero editar mi perfil comercial para que mis publicaciones muestren el nombre correcto del negocio.

## Flujo PQRS

1. El visitante diligencia el formulario de contacto.
2. El sistema crea una solicitud visible en `/admin/pqrs`.
3. El administrador abre el caso.
4. El administrador registra un comentario.
5. Si la solicitud fue solucionada, el estado queda `Cerrada`.
6. Si no fue solucionada, queda `En revision`.

## Decisiones tecnicas

- React y Vite por velocidad de desarrollo frontend.
- Express por simplicidad para API REST.
- Servicios orientados a objetos para evidenciar separacion de responsabilidades.
- Repositorio en memoria para prototipo funcional reemplazable por base de datos.
- Swagger para documentacion viva de API.

## Despliegue sugerido

- Frontend: Vercel.
- Backend: Render o Railway.
- Variables: `PORT`, `VITE_API_URL`, `APP_BASE_URL`.
