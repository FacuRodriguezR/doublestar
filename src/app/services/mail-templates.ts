import { SITE, whatsappUrl } from '../config/site.config';

/** Datos del formulario de contacto (ya escapados para HTML) */
export interface DatosConsulta {
  nombreApellido: string;
  email: string;
  telefono: string;
  empresa: string;
  provinciaCiudad: string;
  motivoConsulta: string;
  mensaje: string;
}

// Paleta Doublestar (misma que styles.css)
const C = {
  fondo: '#eceae8',
  oscuro: '#1a1a1a',
  oscuro2: '#20202f',
  naranja: '#c65a34',
  verde: '#477e50',
  texto: '#333333',
  textoSuave: '#6b6b6b',
  borde: '#e4e1de',
  claro: '#f7f5f3',
  blanco: '#ffffff',
};

const FUENTE = "'Montserrat', 'Segoe UI', Arial, sans-serif";

/**
 * Logo en PNG (los clientes de correo como Gmail no muestran SVG).
 * Se toma del servidor de RedAutoshop, igual que la plantilla de Kpatos; tamaño original 1680x156.
 */
const LOGO_URL = 'https://www.doublestar.com.ar/assets/images/icons/doublestar.png';
const LOGO_ANCHO = 260;
const LOGO_ALTO = Math.round((LOGO_ANCHO * 156) / 1680);

function fila(etiqueta: string, valor: string, ultima = false): string {
  return `
    <tr>
      <td width="38%" valign="top" style="padding: 12px 0; ${ultima ? '' : `border-bottom: 1px solid ${C.borde};`} font-family: ${FUENTE}; font-size: 11px; font-weight: 700; color: ${C.textoSuave}; text-transform: uppercase; letter-spacing: 1px;">
        ${etiqueta}
      </td>
      <td valign="top" style="padding: 12px 0; ${ultima ? '' : `border-bottom: 1px solid ${C.borde};`} font-family: ${FUENTE}; font-size: 14px; color: ${C.oscuro}; font-weight: 600;">
        ${valor}
      </td>
    </tr>`;
}

function boton(href: string, texto: string, color: string): string {
  return `
    <td align="center" style="padding: 0 6px 12px 6px;">
      <a href="${href}" target="_blank" style="display: inline-block; background-color: ${color}; color: ${C.blanco}; font-family: ${FUENTE}; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; text-decoration: none; padding: 14px 26px; border-radius: 10px;">
        ${texto}
      </a>
    </td>`;
}

/**
 * Mail de confirmación que recibe quien completa el formulario de contacto.
 * HTML con tablas y estilos en línea para que se vea bien en Gmail, Outlook y móviles.
 */
export function plantillaConfirmacionConsulta(d: DatosConsulta): string {
  const anio = new Date().getFullYear();
  const fecha = new Date().toLocaleString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  const primerNombre = d.nombreApellido.split(' ')[0] || d.nombreApellido;
  const direccion = [SITE.direccion, SITE.ubicacion.ciudad, SITE.ubicacion.provincia].filter(Boolean).join(', ');
  const telefono = SITE.telefono ? `${SITE.telefono}${SITE.telefonoOpcion ? ` (opción ${SITE.telefonoOpcion})` : ''}` : '';

  const botones = [
    boton(whatsappUrl('Hola, envié una consulta desde la web de Doublestar.'), 'Escribinos por WhatsApp', C.verde),
    SITE.url ? boton(`${SITE.url}/models/auto`, 'Ver modelos', C.naranja) : '',
  ].join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="x-apple-disable-message-reformatting">
  <title>Recibimos tu consulta - Doublestar</title>
</head>
<body style="margin: 0; padding: 0; background-color: ${C.fondo}; -webkit-text-size-adjust: 100%;">
  <!-- Texto de vista previa (se ve en la bandeja de entrada) -->
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">
    Hola ${primerNombre}, recibimos tu consulta sobre "${d.motivoConsulta}". Te vamos a responder a la brevedad.
  </div>

  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: ${C.fondo};">
    <tr>
      <td align="center" style="padding: 32px 12px;">

        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" style="width: 100%; max-width: 600px; background-color: ${C.blanco}; border-radius: 18px; overflow: hidden;">

          <!-- ENCABEZADO -->
          <tr>
            <td style="background-color: ${C.oscuro}; background-image: linear-gradient(90deg, ${C.oscuro2}, #000000); padding: 34px 40px 30px 40px;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td valign="middle">
                    <img src="${LOGO_URL}" width="${LOGO_ANCHO}" height="${LOGO_ALTO}" alt="DOUBLESTAR"
                      style="display: block; width: ${LOGO_ANCHO}px; max-width: 100%; height: auto; border: 0; outline: none; text-decoration: none; font-family: ${FUENTE}; font-size: 24px; font-weight: 900; font-style: italic; color: ${C.verde};">
                  </td>
                  <td align="right" valign="middle" style="font-family: ${FUENTE}; font-size: 10px; font-weight: 700; color: #9a9a9a; text-transform: uppercase; letter-spacing: 2px;">
                    Neumáticos<br>Argentina
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Franja de acento -->
          <tr>
            <td style="font-size: 0; line-height: 0;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td width="70%" height="5" style="background-color: ${C.naranja}; font-size: 0; line-height: 0;">&nbsp;</td>
                  <td width="30%" height="5" style="background-color: ${C.verde}; font-size: 0; line-height: 0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- SALUDO -->
          <tr>
            <td style="padding: 42px 40px 10px 40px;">
              <p style="margin: 0 0 8px 0; font-family: ${FUENTE}; font-size: 11px; font-weight: 800; color: ${C.naranja}; text-transform: uppercase; letter-spacing: 3px;">
                Consulta recibida
              </p>
              <h1 style="margin: 0 0 16px 0; font-family: ${FUENTE}; font-size: 26px; line-height: 1.25; font-weight: 900; color: ${C.oscuro};">
                ¡Gracias, ${primerNombre}!
              </h1>
              <p style="margin: 0; font-family: ${FUENTE}; font-size: 15px; line-height: 1.6; color: ${C.texto};">
                Recibimos tu mensaje y ya está en manos de nuestro equipo. Un asesor se va a comunicar con vos a la
                brevedad${SITE.horario ? `, en nuestro horario de atención: <strong>${SITE.horario.toLowerCase()}</strong>` : ''}.
              </p>
            </td>
          </tr>

          <!-- RESUMEN -->
          <tr>
            <td style="padding: 26px 40px 0 40px;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: ${C.claro}; border-radius: 14px; border-left: 4px solid ${C.naranja};">
                <tr>
                  <td style="padding: 18px 24px 6px 24px;">
                    <p style="margin: 0; font-family: ${FUENTE}; font-size: 12px; font-weight: 900; color: ${C.oscuro}; text-transform: uppercase; letter-spacing: 1.5px;">
                      Resumen de tu consulta
                    </p>
                    <p style="margin: 4px 0 0 0; font-family: ${FUENTE}; font-size: 11px; color: ${C.textoSuave};">${fecha}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 0 24px 8px 24px;">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      ${fila('Motivo', d.motivoConsulta)}
                      ${fila('Nombre', d.nombreApellido)}
                      ${d.empresa ? fila('Empresa', d.empresa) : ''}
                      ${fila('Ubicación', d.provinciaCiudad)}
                      ${fila('Email', d.email)}
                      ${fila('Teléfono', d.telefono, true)}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- MENSAJE -->
          <tr>
            <td style="padding: 20px 40px 0 40px;">
              <p style="margin: 0 0 8px 0; font-family: ${FUENTE}; font-size: 11px; font-weight: 700; color: ${C.textoSuave}; text-transform: uppercase; letter-spacing: 1px;">
                Tu mensaje
              </p>
              <div style="font-family: ${FUENTE}; font-size: 14px; line-height: 1.65; color: ${C.texto}; background-color: ${C.blanco}; border: 1px solid ${C.borde}; border-radius: 12px; padding: 16px 18px; white-space: pre-line;">${d.mensaje}</div>
            </td>
          </tr>

          <!-- ACCIONES -->
          <tr>
            <td align="center" style="padding: 32px 34px 18px 34px;">
              <p style="margin: 0 0 16px 0; font-family: ${FUENTE}; font-size: 14px; color: ${C.texto};">
                ¿Necesitás una respuesta más rápida?
              </p>
              <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                <tr>${botones}</tr>
              </table>
            </td>
          </tr>

          <!-- DATOS DE CONTACTO -->
          <tr>
            <td style="background-color: ${C.oscuro}; padding: 26px 40px;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="font-family: ${FUENTE}; font-size: 12px; line-height: 1.8; color: #c9c4c0;">
                    <strong style="color: ${C.blanco}; font-size: 13px;">${SITE.importador}</strong><br>
                    Importador oficial de neumáticos ${SITE.marca} en Argentina<br>
                    ${direccion ? `${direccion}<br>` : ''}
                    ${telefono ? `Tel.: ${telefono}<br>` : ''}
                    ${SITE.email ? `<a href="mailto:${SITE.email}" style="color: ${C.naranja}; text-decoration: none;">${SITE.email}</a>` : ''}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- PIE -->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" style="width: 100%; max-width: 600px;">
          <tr>
            <td align="center" style="padding: 20px 20px 0 20px; font-family: ${FUENTE}; font-size: 10px; line-height: 1.6; color: #8a8580;">
              Este es un mensaje automático, por favor no lo respondas.<br>
              © ${anio} ${SITE.marca} · ${SITE.importador}
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;
}
