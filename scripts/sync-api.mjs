#!/usr/bin/env node
/**
 * Sincroniza las medidas de cada modelo con la API de RedAutoshop.   Uso: npm run sync:api
 *
 * Lee src/app/config/api-modelos.json:
 *   api.url        → endpoint de artículos (devuelve todos los proveedores)
 *   api.proveedor  → valor del campo `proveedor` de la marca ("DOUBLESTAR")
 *   alias          → diseño de la API → nombre del modelo en el sitio (si difieren)
 *
 * Qué hace con public/assets/data/neumaticos.json:
 *   - Cada modelo guarda en `medidasCatalogo` las medidas del catálogo oficial (se copian de
 *     `measurement` la primera vez).
 *   - Si el diseño está en la API: `measurement` = medidas que se importan, con índice de carga y
 *     velocidad (ej.: "205/55R16 91V"), y `medidasFuente` = "api".
 *   - Si no está en la API: `measurement` = `medidasCatalogo`, y `medidasFuente` = "catalogo".
 *   - Los textos, líneas e imágenes no se tocan.
 *   - Avisa qué diseños de la API no tienen modelo en el sitio (hay que cargarlos a mano).
 *
 * Opciones:  --archivo <ruta>  usa un JSON descargado en lugar de la API (para pruebas)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const raiz = process.cwd();
const RUTA_CONFIG = 'src/app/config/api-modelos.json';
const RUTA_CATALOGO = 'public/assets/data/neumaticos.json';
const args = process.argv.slice(2);
const opcion = (n) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? (args[i + 1] ?? true) : null;
};

const { api, alias = {} } = JSON.parse(readFileSync(join(raiz, RUTA_CONFIG), 'utf8'));
const textoCatalogo = readFileSync(join(raiz, RUTA_CATALOGO), 'utf8');
const catalogo = JSON.parse(textoCatalogo);
const avisos = [];

// --- 1. Descargar ---------------------------------------------------------------------------
let articulos;
if (opcion('archivo')) {
  articulos = JSON.parse(readFileSync(opcion('archivo'), 'utf8'));
} else {
  console.log(`Descargando ${api.url} ...`);
  const res = await fetch(api.url, { signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`La API respondió ${res.status}`);
  articulos = await res.json();
}
if (!Array.isArray(articulos)) articulos = articulos.data ?? articulos.items ?? [];
const limpio = (v) => (v == null ? '' : String(v).trim());
const deLaMarca = articulos.filter((a) => limpio(a.proveedor).toUpperCase() === api.proveedor.toUpperCase());
console.log(`${articulos.length} artículos, ${deLaMarca.length} de ${api.proveedor}.`);
if (!deLaMarca.length) throw new Error('No hay artículos de la marca: revisá api.proveedor. No se modificó el catálogo.');

// --- 2. Medidas por diseño --------------------------------------------------------------------
/**
 * La medida sale del `nombre` del artículo, que es el texto más fiel:
 *   "195/55 R16 DH03 91V XL-DOUBLESTAR"      → "195/55R16 91V XL"
 *   "195/75 R16C DL01 107/105R-DS"           → "195/75R16C 107/105R"
 *   "385/65 R22.5 DSR118 160K/158L"          → "385/65R22.5 160K/158L"
 *   "7.50R16 DUA100 122/118L-DOUBLESTAR"     → "7.50R16 122/118L"
 */
function medida(a, diseno) {
  const nombre = limpio(a.nombre).replace(/\s+/g, ' ').toUpperCase();
  const i = nombre.indexOf(` ${diseno} `);
  const iFin = i >= 0 ? i : nombre.lastIndexOf(` ${diseno}`);
  if (iFin < 0) return null;
  const tamanio = nombre.slice(0, iFin).replace(/\s+/g, '');
  if (!/^(LT)?[\d.]+(X[\d.]+)?(\/\d+)?Z?R[\d.]+/.test(tamanio)) return null;
  const indice = nombre
    .slice(iFin + diseno.length + 1)
    .replace(/-.*$/, '') // quita la marca ("-DOUBLESTAR", "-DS")
    .replace(/\s+/g, ' ')
    .trim();
  return indice ? `${tamanio} ${indice}` : tamanio;
}

/** Orden: rodado, ancho, perfil */
function claveMedida(m) {
  const x = m.replace(/^LT/, '').match(/^([\d.]+)(?:X[\d.]+)?(?:\/(\d+))?Z?R([\d.]+)/i);
  return x ? [parseFloat(x[3]), parseFloat(x[1]), parseFloat(x[2] ?? '0')] : [999, 0, 0];
}
const ordenar = (a, b) => {
  const [ka, kb] = [claveMedida(a), claveMedida(b)];
  return ka[0] - kb[0] || ka[1] - kb[1] || ka[2] - kb[2] || a.localeCompare(b);
};

const medidasApi = new Map(); // modelo (en mayúsculas) → medidas
for (const a of deLaMarca) {
  const diseno = limpio(a.diseno).toUpperCase();
  if (!diseno) continue;
  const m = medida(a, diseno);
  if (!m) {
    avisos.push(`No se pudo leer la medida de "${limpio(a.nombre)}" (art. ${a.idarticulo}).`);
    continue;
  }
  const modelo = (alias[diseno] ?? diseno).toUpperCase();
  if (!medidasApi.has(modelo)) medidasApi.set(modelo, new Set());
  medidasApi.get(modelo).add(m);
}

// --- 3. Actualizar el catálogo ----------------------------------------------------------------
const desdeApi = [];
const soloCatalogo = [];
for (const n of catalogo) {
  if (n.medidasCatalogo == null) n.medidasCatalogo = n.measurement ?? '';
  const api = medidasApi.get(n.modelo.toUpperCase());
  if (api?.size) {
    n.measurement = [...api].sort(ordenar).join(', ');
    n.medidasFuente = 'api';
    desdeApi.push(`${n.modelo} (${api.size})`);
  } else {
    n.measurement = n.medidasCatalogo;
    n.medidasFuente = 'catalogo';
    soloCatalogo.push(n.modelo);
  }
}

const enSitio = new Set(catalogo.map((n) => n.modelo.toUpperCase()));
const faltantes = [...medidasApi.keys()].filter((m) => !enSitio.has(m));
if (faltantes.length) {
  avisos.unshift(
    `Diseños de la API sin modelo en el sitio (cargarlos en ${RUTA_CATALOGO}): ${faltantes
      .map((m) => `${m} → ${[...medidasApi.get(m)].join(', ')}`)
      .join(' | ')}`,
  );
}

// Respeta los saltos de línea del archivo (CRLF en Windows)
const eol = textoCatalogo.includes('\r\n') ? '\r\n' : '\n';
writeFileSync(join(raiz, RUTA_CATALOGO), (JSON.stringify(catalogo, null, 2) + '\n').replace(/\n/g, eol));

console.log(`\n✔ ${RUTA_CATALOGO}`);
console.log(`   Medidas de la API (${desdeApi.length}): ${desdeApi.join(', ')}`);
if (soloCatalogo.length) {
  console.log(`   Sin artículos en la API, con medidas del catálogo (${soloCatalogo.length}): ${soloCatalogo.join(', ')}`);
}
avisos.forEach((a) => console.log(`  ⚠  ${a}`));
