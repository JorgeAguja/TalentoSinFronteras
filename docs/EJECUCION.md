# Guia de ejecucion

## Requisitos

- Node.js 22 o superior.
- npm 11 o superior.

## Instalar dependencias

```bash
cd "/Users/jorgeaguja/Documents/TalentoSinFronteras-main"
npm install
```

## Ejecutar en desarrollo

Usa dos terminales.

Terminal 1:

```bash
npm run api
```

Si macOS muestra un error por demasiados archivos vigilados durante `node --watch`, usa:

```bash
npm run api:prod
```

Terminal 2:

```bash
npm run dev
```

Abre la aplicacion en:

```text
http://localhost:5173
```

Documentacion Swagger:

```text
http://localhost:4000/docs
```

## Ejecutar en modo produccion local

```bash
npm run build
npm run api
```

Luego entra a:

```text
http://localhost:4000
```

## Ejecutar con Docker

```bash
docker compose up --build
```

La aplicacion queda en:

```text
http://localhost:4000
```

## Comandos de validacion

```bash
npm run lint
npm run test:coverage
npm run test:integration
npm run test:e2e
npm run build
```

## Credenciales demo

Usuario:

```text
olga@comunidad.test
123456
```

Usuarios adicionales:

```text
mariana@comunidad.test / 123456
sofia@comunidad.test / 123456
carlos@comunidad.test / 123456
```

Administrador:

```text
admin@comunidad.test
admin123
```
