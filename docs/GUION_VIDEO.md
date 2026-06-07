# Guion actualizado para video de demostracion

Este guion esta pensado para grabar una presentacion de 8 a 12 minutos mostrando el flujo completo del proyecto. Incluye que decir, que mostrar en pantalla y que resultado esperar.

## Preparacion antes de grabar

Abre dos terminales.

Terminal 1:

```bash
cd "/Users/jorgeaguja/Documents/TalentoSinFronteras-main"
npm run api:prod
```

Terminal 2:

```bash
cd "/Users/jorgeaguja/Documents/TalentoSinFronteras-main"
npm run dev
```

Abre la URL que muestre Vite, normalmente:

```text
http://localhost:5173
```

Si el puerto 5173 esta ocupado, usa el puerto que aparezca en la terminal, por ejemplo `http://localhost:5174`.

Credenciales para el video:

```text
Usuario:
olga@comunidad.test
123456

Administrador:
admin@comunidad.test
admin123
```

Usuarios adicionales para busquedas:

```text
mariana@comunidad.test / 123456
sofia@comunidad.test / 123456
carlos@comunidad.test / 123456
```

## 1. Introduccion del proyecto

Duracion sugerida: 30 segundos.

Pantalla: pagina de inicio.

Narracion:

```text
En este video presento Talento Sin Fronteras, una plataforma web para conectar usuarios, comercios, servicios y noticias dentro de una comunidad. El sistema permite navegar publicaciones publicas, registrar usuarios, crear productos, servicios o noticias, gestionar un dashboard de usuario y administrar moderacion, PQRS y cuentas desde un panel administrativo.
```

Accion:

- Mostrar el hero.
- Mostrar rapidamente el menu superior.
- Bajar hasta la seccion de estadisticas.

Resultado esperado:

- Se ven publicaciones activas, usuarios activos, servicios y vistas.
- La grafica de estadisticas carga con datos del backend.

## 2. Recorrido publico

Duracion sugerida: 1 minuto.

Pantalla: `/`, `/noticias`, `/publicaciones`.

Narracion:

```text
Primero pruebo el flujo de un visitante. Sin iniciar sesion, el usuario puede revisar informacion general, consultar noticias y navegar el catalogo publico. Esta parte solo muestra publicaciones activas, por lo que el contenido bloqueado o inactivo no aparece para visitantes.
```

Accion:

1. Entrar a `Noticias`.
2. Mostrar las noticias cargadas.
3. Entrar a `Publicaciones`.
4. Buscar `mariana` o `snacks`.
5. Abrir una publicacion con el boton `Ver`.

Resultado esperado:

- El buscador filtra publicaciones.
- La tarjeta de detalle aparece.
- El contador de vistas aumenta.

## 3. Contacto y PQRS

Duracion sugerida: 1 minuto.

Pantalla: `/contacto`.

Narracion:

```text
Ahora pruebo el formulario de contacto. Este formulario crea una solicitud tipo PQRS, que despues el administrador puede revisar y cerrar desde su panel.
```

Accion:

Llenar el formulario:

```text
Nombre: Laura
Apellido: Bernal
Correo: laura@test.com
Tipo de solicitud: Peticion
Asunto: Ayuda para publicar
Mensaje: Necesito apoyo para crear una publicacion de mi negocio local.
```

Resultado esperado:

```text
Solicitud enviada correctamente.
```

## 4. Registro de usuario

Duracion sugerida: 1 minuto.

Pantalla: `/registro`.

Narracion:

```text
El sistema tambien permite crear nuevas cuentas. El formulario valida campos obligatorios, correo, contrasena minima y confirmacion de contrasena. Si la API no responde, el proyecto tiene un fallback local para mantener funcional la demo.
```

Accion:

Llenar:

```text
Nombre completo: Laura Bernal
Correo electronico: laura.video@test.com
Tipo de cuenta: Independiente
Nombre comercial: Laura Servicios
Telefono: 3001234567
Ciudad: Usme
Contrasena: 123456
Confirmar contrasena: 123456
```

Resultado esperado:

```text
Cuenta creada.
```

La pagina redirige al dashboard del usuario.

## 5. Login de usuario

Duracion sugerida: 40 segundos.

Pantalla: `/login`.

Narracion:

```text
Para continuar con un usuario de prueba estable, inicio sesion con Olga. Esta cuenta ya viene cargada en los datos semilla del proyecto.
```

Accion:

Usar:

```text
Correo: olga@comunidad.test
Contrasena: 123456
```

Resultado esperado:

- Redireccion a `/dashboard/publicaciones`.
- Se muestra el panel de usuario.

## 6. Dashboard de usuario

Duracion sugerida: 1 minuto.

Pantalla: `/dashboard/publicaciones`.

Narracion:

```text
En el dashboard, el usuario administra sus publicaciones. Puede ver totales, publicaciones activas, bloqueadas, vistas, buscar contenido y cambiar la visibilidad de sus publicaciones.
```

Accion:

1. Mostrar contadores.
2. Buscar `cuadernos`.
3. Cambiar el estado con el switch.
4. Abrir detalle de una publicacion activa.

Resultado esperado:

- El filtro reduce la tabla.
- El estado cambia entre visible y oculta.
- El detalle se abre solo cuando la publicacion esta activa.

## 7. Crear publicacion

Duracion sugerida: 1 minuto.

Pantalla: `/publicar`.

Narracion:

```text
Ahora creo una publicacion. El usuario puede escoger si es producto, servicio o noticia. Segun el tipo, el sistema muestra la confirmacion correcta y redirige a la seccion correspondiente.
```

Accion para producto:

```text
Nombre: Mochilas escolares
Tipo: Producto
Telefono: 3001234567
Categoria: Papeleria
Descripcion: Mochilas resistentes para estudiantes de la comunidad.
```

Resultado esperado:

```text
Producto creado
```

Redireccion:

```text
/publicaciones#productos
```

Accion opcional para noticia:

```text
Nombre: Jornada de integracion academica
Tipo: Noticia
Telefono: 3001234567
Categoria: Comunidad
Descripcion: La comunidad realizara una jornada de integracion para estudiantes y comercios locales.
```

Resultado esperado:

```text
Noticia creada
```

Redireccion:

```text
/noticias#noticias
```

## 8. Reportes de usuario

Duracion sugerida: 50 segundos.

Pantalla: `/dashboard/reportes`.

Narracion:

```text
El usuario tambien puede generar reportes mensuales. Estos reportes resumen publicaciones, estados y vistas acumuladas.
```

Accion:

1. Entrar a `Reportes`.
2. Buscar un mes.
3. Click en `Generar`.
4. Mostrar detalle del reporte.
5. Mostrar boton `Descargar CSV`.

Resultado esperado:

- Se abre el reporte mensual.
- El enlace de descarga apunta al endpoint de CSV.

## 9. Configuracion de perfil

Duracion sugerida: 50 segundos.

Pantalla: `/dashboard/configuracion`.

Narracion:

```text
En configuracion, el usuario edita su perfil comercial. El nombre del comercio se usa como creador visible en el catalogo y en las publicaciones.
```

Accion:

1. Cambiar `Nombre del comercio`.
2. Guardar perfil.

Resultado esperado:

```text
Perfil actualizado.
```

## 10. Login administrador

Duracion sugerida: 30 segundos.

Pantalla: `/admin/login`.

Narracion:

```text
Ahora pruebo el rol administrador, que tiene acceso a moderacion, usuarios, PQRS, bloqueados y configuracion.
```

Accion:

Usar:

```text
Correo: admin@comunidad.test
Contrasena: admin123
```

Resultado esperado:

- Redireccion a `/admin/publicaciones`.

## 11. Admin: publicaciones

Duracion sugerida: 1 minuto.

Pantalla: `/admin/publicaciones`.

Narracion:

```text
En publicaciones, el administrador ve todo el contenido de la plataforma. Puede buscar por titulo, creador o categoria, filtrar por tipo y estado, y cambiar la moderacion entre activa, oculta o bloqueada.
```

Accion:

1. Mostrar contadores: total, activas, inactivas, bloqueadas.
2. Buscar `mariana`.
3. Filtrar por `Noticia`.
4. Cambiar una publicacion a `Bloqueada`.

Resultado esperado:

- El buscador muestra resultados correctos.
- Los filtros funcionan.
- La publicacion bloqueada queda disponible en el modulo de bloqueados.

## 12. Admin: PQRS

Duracion sugerida: 1 minuto.

Pantalla: `/admin/pqrs`.

Narracion:

```text
En PQRS, el administrador atiende solicitudes enviadas desde contacto. Puede buscar casos, cambiar estados, abrir el detalle, escribir seguimiento y marcar si fue solucionado.
```

Accion:

1. Buscar `Laura` o `Ayuda`.
2. Abrir el caso.
3. Seleccionar `Solucionado`.
4. Escribir:

```text
Se reviso la solicitud y se oriento al usuario para crear su publicacion.
```

5. Guardar seguimiento.

Resultado esperado:

```text
Caso marcado como solucionado.
```

## 13. Admin: usuarios

Duracion sugerida: 50 segundos.

Pantalla: `/admin/usuarios`.

Narracion:

```text
En usuarios, el administrador revisa las cuentas registradas, su correo, tipo de cuenta, fecha de creacion y numero de publicaciones. Tambien puede activar o desactivar usuarios.
```

Accion:

1. Buscar `sofia` o `mariana`.
2. Desactivar y volver a activar un usuario.

Resultado esperado:

- El estado cambia en la tabla.
- Si un usuario queda inactivo, no puede iniciar sesion ni crear publicaciones.

## 14. Admin: bloqueados y configuracion

Duracion sugerida: 50 segundos.

Pantalla: `/admin/bloqueados` y `/admin/configuracion`.

Narracion:

```text
El modulo de bloqueados permite revisar publicaciones retiradas por moderacion. Finalmente, configuracion guarda opciones basicas de la demo, como nombre de plataforma, correo de soporte, modo de moderacion y registro publico.
```

Accion:

1. Entrar a `Bloqueados`.
2. Confirmar que aparecen contenidos bloqueados.
3. Entrar a `Configuracion`.
4. Cambiar modo de moderacion.
5. Guardar.

Resultado esperado:

```text
Configuracion guardada para esta demo.
```

## 15. Cierre del video

Duracion sugerida: 30 segundos.

Narracion:

```text
Con esto queda probado el flujo completo del proyecto: visitante, registro, login, catalogo publico, noticias, contacto, creacion de publicaciones, dashboard de usuario, reportes, perfil comercial, administracion, moderacion, PQRS, usuarios bloqueados y configuracion. El proyecto tambien incluye pruebas automatizadas, documentacion, datos semilla y una arquitectura preparada para reemplazar la base en memoria por una base de datos real.
```

Comandos finales opcionales para mostrar:

```bash
npm run lint
npm run build
npm run test
```

## Checklist rapido de grabacion

- Backend iniciado con `npm run api:prod`.
- Frontend iniciado con `npm run dev`.
- Navegador abierto en la URL de Vite.
- Credenciales demo listas.
- Contacto/PQRS probado antes de entrar al admin.
- Crear al menos una publicacion tipo Producto.
- Probar una busqueda en admin publicaciones.
- Cerrar con comandos de validacion.
