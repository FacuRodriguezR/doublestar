import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import { readFile } from 'node:fs/promises';
import { SITE } from './app/config/site.config';
import { Neumatico, slugModelo } from './app/model/neumaticos-model';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
/**
 * Hosts aceptados por el render del servidor (protección contra SSRF).
 * Se arma solo a partir de SITE.url (con y sin "www"); se pueden sumar otros con la
 * variable de entorno ALLOWED_HOSTS, separados por coma.
 */
function hostsPermitidos(): string[] {
  const hosts = ['localhost', '127.0.0.1', '192.168.2.110'];
  if (SITE.url) {
    const host = new URL(SITE.url).hostname;
    const sinWww = host.replace(/^www\./, '');
    hosts.push(sinWww, `www.${sinWww}`);
  }
  const extra = process.env['ALLOWED_HOSTS'];
  if (extra) hosts.push(...extra.split(',').map((h) => h.trim()).filter(Boolean));
  return [...new Set(hosts)];
}

const angularApp = new AngularNodeAppEngine({
  allowedHosts: hostsPermitidos(),
});


/** Dominio público: el configurado en SITE.url o, si está vacío, el de la request */
function origen(req: express.Request): string {
  return SITE.url || `${req.protocol}://${req.get('host')}`;
}

const PAGINAS_ESTATICAS = [
  '/home',
  '/models/auto',
  '/about',
  '/porqueDoublestar',
  '/contact',
  '/faqs',
  '/garantiaporkilometraje',
  '/garantiadesatisfaccion',
  '/privacidad',
  '/cookies',
];

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${origen(req)}/sitemap.xml\n`);
});

app.get('/sitemap.xml', async (req, res, next) => {
  try {
    const ruta = join(browserDistFolder, 'assets', 'data', 'neumaticos.json');
    const catalogo: Neumatico[] = JSON.parse(await readFile(ruta, 'utf-8'));
    const categorias = [...new Set(catalogo.map((n) => n.category.toLowerCase()))];

    const rutas = [
      ...PAGINAS_ESTATICAS,
      ...categorias.map((c) => `/models/${c}`),
      ...catalogo.map((n) => `/models/${n.category.toLowerCase()}/model/${slugModelo(n.modelo)}`),
    ];
    const base = origen(req);
    const urls = [...new Set(rutas)]
      .map((r) => `  <url><loc>${base}${r}</loc></url>`)
      .join('\n');

    res
      .type('application/xml')
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  } catch (error) {
    next(error);
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
