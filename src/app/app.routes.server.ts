import { RenderMode, ServerRoute } from '@angular/ssr';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Neumatico, slugModelo } from './model/neumaticos-model';

/** Lee el catálogo en tiempo de build para generar una página estática por categoría y por modelo */
async function leerCatalogo(): Promise<Neumatico[]> {
  const ruta = join(process.cwd(), 'public', 'assets', 'data', 'neumaticos.json');
  return JSON.parse(await readFile(ruta, 'utf-8'));
}

export const serverRoutes: ServerRoute[] = [
  {
    path: 'models/:categoria/model/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const catalogo = await leerCatalogo();
      return catalogo.map((n) => ({ categoria: n.category.toLowerCase(), id: slugModelo(n.modelo) }));
    },
  },
  {
    path: 'models/:categoria',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const catalogo = await leerCatalogo();
      const categorias = new Set(catalogo.map((n) => n.category.toLowerCase()));
      return [...categorias].map((categoria) => ({ categoria }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
