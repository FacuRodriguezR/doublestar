# Doublestar Argentina

Sitio web de neumáticos Doublestar en Argentina (importador oficial: Guerrini Neumáticos S.A.).

Hecho con Angular 20 + SSR (Express), Tailwind CSS 4. Las páginas se prerenderizan en el build
(una por categoría y por modelo del catálogo).

## Requisitos

- Node.js 20 o superior
- `npm install`

## Desarrollo

```bash
npm start            # http://localhost:4200
```

## Build y producción

```bash
npm run build                    # genera dist/doublestar/{browser,server}
npm run serve:ssr:doublestar     # levanta el servidor Node (puerto 4000)
```

El sitio necesita un servidor con **Node** (no es un hosting estático): el servidor Express sirve
los archivos de `dist/doublestar/browser`, renderiza las páginas y genera `/sitemap.xml` y
`/robots.txt`. Se recomienda correrlo con PM2 (o similar) detrás de un reverse proxy con HTTPS.

Variables de entorno:

| Variable        | Uso                                                                   |
| --------------- | --------------------------------------------------------------------- |
| `PORT`          | Puerto del servidor (por defecto `4000`).                             |
| `ALLOWED_HOSTS` | Hosts extra aceptados por el servidor, separados por coma (opcional). |

Para desplegar se copia la carpeta `dist/doublestar` completa al servidor y se ejecuta
`node dist/doublestar/server/server.mjs`.

## Configuración

Los datos institucionales están centralizados en `src/app/config/site.config.ts`:

- `url`: dominio público, sin barra final (ej.: `https://www.doublestar.com.ar`). **Completarlo
  antes de publicar**: de ahí salen las URLs canónicas, `og:url`, el sitemap, robots.txt y los
  hosts que acepta el servidor.
- Contacto (WhatsApp, email, teléfono, dirección, horario).
- `redes`: las que estén vacías no se muestran en el sitio.

El formulario de contacto envía los mails a través de la API de RedAutoshop
(`src/app/services/mail.service.ts`).

## Catálogo de neumáticos

- `public/assets/data/neumaticos.json`: modelos, categorías, medidas e imágenes.
- `src/app/model/tire-data.ts`: textos y características de cada modelo.
- Imágenes: `public/assets/images/neumaticos/<MODELO>/` (en `.webp`).

Las medidas se sincronizan con la API de RedAutoshop:

```bash
npm run sync:api
```

El script (`scripts/sync-api.mjs`, configurado en `src/app/config/api-modelos.json`) actualiza las
medidas de cada modelo en `neumaticos.json` y avisa qué diseños de la API no tienen modelo en el
sitio. Después de sincronizar hay que volver a hacer el build para regenerar las páginas.

## Pendientes antes de publicar

- Completar `url` en `site.config.ts`.
- Sacar de `public/` los archivos de diseño que no usa el sitio (PSD y carpetas `PNG/`,
  `Con Fondo/`, `Sin Fondo/`), porque se copian completos al build.
- Confirmar que la API de mails acepte peticiones desde el dominio nuevo (CORS).
