/**
 * Datos institucionales y de contacto centralizados.
 * Header, footer, botón flotante, contacto, fichas de modelo, SEO y páginas legales leen de acá.
 * Los campos vacíos ('') se ocultan automáticamente en la web hasta que se completen.
 */
export const SITE = {
  marca: 'Doublestar',
  importador: 'Guerrini Neumáticos S.A.',
  /** Dominio público del sitio, sin barra final (ej.: 'https://www.doublestar.com.ar'). Se usa para URLs canónicas y datos estructurados. */
  // TODO: completar con el dominio definitivo. Es el ÚNICO lugar a tocar: de acá salen las URLs
  // canónicas, og:url, sitemap.xml, robots.txt y los hosts permitidos del servidor (src/server.ts).
  url: '',
  ubicacion: { ciudad: 'Godoy Cruz', provincia: 'Mendoza', pais: 'Argentina' },
  whatsapp: '5492612052000',
  // Fuente: https://kpatos.com.ar/contact y https://guerrinisa.com/contacto
  email: 'ventas@guerrinisa.com.ar',
  telefono: '(0261) 405-3000',
  telefonoOpcion: '2',
  telefonoHref: 'tel:+542614053000,2',
  direccion: 'Diamante 371',
  horario: 'Lunes a viernes de 08:30 a 18:00 hs',
  redes: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },
} as const;

export function whatsappUrl(mensaje?: string): string {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

/** Convierte una ruta relativa en absoluta si hay dominio configurado */
export function urlAbsoluta(ruta: string): string {
  if (/^https?:\/\//.test(ruta) || !SITE.url) return ruta;
  return `${SITE.url}${ruta.startsWith('/') ? '' : '/'}${ruta}`;
}
