import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const apiUrl = 'https://api.redautoshop.com.ar';

@Injectable({
  providedIn: 'root'
})
export class MailService {
  private http = inject(HttpClient);

  constructor() { }

  enviarEmail(contactForm: any): Observable<any> {
    // Armamos la plantilla HTML adaptada a la identidad premium y limpia de Kpatos
    const cuerpo = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Nueva Consulta - Kpatos</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f6f6f6; font-family: 'Segoe UI', Arial, sans-serif;">
      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f6f6f6; padding: 30px 0;">
        <tbody>
          <tr>
            <td align="center">
              
              <table border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.06);">
                <tbody>
                  
                  <tr>
                    <td align="center" style="background-color: #121417; padding: 35px 0; border-bottom: 4px solid #e5a922;">
                      <img src="https://www.redautoshop.com.ar/assets/images/icons/kpatos.svg" alt="Kpatos Tyres" style="display: block; height: 50px; width: auto;">
                    </td>
                  </tr>

                  <tr>
                    <td style="padding: 40px 35px;">
                      <h1 style="color: #121417; font-size: 20px; font-weight: 900; text-align: center; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 0.5px;">
                        ¡Hemos recibido tu consulta!
                      </h1>
                      <p style="color: #4a525d; font-size: 15px; text-align: center; margin: 0 0 30px 0; line-height: 1.5;">
                        Hola <b>${contactForm.nombreApellido}</b>, gracias por comunicarte con nosotros. Tu mensaje ya fue registrado y un asesor te responderá a la brevedad.
                      </p>

                      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #fcfbfa; border-radius: 12px; padding: 25px; border: 1px solid #f1f0ee;">
                        <tbody>
                          <tr>
                            <td style="padding-bottom: 12px; border-bottom: 1px solid #f1f0ee;">
                              <span style="color: #999999; font-size: 10px; text-transform: uppercase; font-weight: bold; tracking-width: 1px;">Motivo de Consulta</span><br>
                              <span style="color: #121417; font-size: 14px; font-weight: bold;">${contactForm.motivoConsulta}</span>
                            </td>
                          </tr>
                          ${contactForm.empresa ? `
                          <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #f1f0ee;">
                              <span style="color: #999999; font-size: 10px; text-transform: uppercase; font-weight: bold;">Empresa / Organización</span><br>
                              <span style="color: #333333; font-size: 14px;">${contactForm.empresa}</span>
                            </td>
                          </tr>
                          ` : ''}
                          <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #f1f0ee;">
                              <span style="color: #999999; font-size: 10px; text-transform: uppercase; font-weight: bold;">Ubicación</span><br>
                              <span style="color: #333333; font-size: 14px;">${contactForm.provinciaCiudad}</span>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #f1f0ee;">
                              <span style="color: #999999; font-size: 10px; text-transform: uppercase; font-weight: bold;">Contactos</span><br>
                              <span style="color: #333333; font-size: 14px;">${contactForm.email} | ${contactForm.telefono}</span>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding-top: 12px;">
                              <span style="color: #999999; font-size: 10px; text-transform: uppercase; font-weight: bold;">Mensaje enviado</span><br>
                              <p style="color: #4a525d; font-size: 13px; font-style: italic; margin: 6px 0 0 0; line-height: 1.6; white-space: pre-line;">"${contactForm.mensaje}"</p>
                            </td>
                          </tr>
                        </tbody>
                      </table>

                      <p style="color: #626c7a; font-size: 13px; text-align: center; margin: 30px 0 0 0; line-height: 1.5;">
                        Este contacto es gestionado a través de nuestro centro de atención.<br>
                        <strong style="color: #e5a922;">Kpatos Tyres Argentina</strong>
                      </p>
                    </td>
                  </tr>

                  <tr>
                    <td align="center" style="background-color: #fafafa; padding: 20px; border-top: 1px solid #f1f0ee;">
                      <a href="https://redautoshop.com.ar" style="color: #121417; font-size: 11px; font-weight: bold; text-decoration: none; letter-spacing: 1px;">VISITAR SITIO WEB</a>
                    </td>
                  </tr>
                </tbody>
              </table>

              <table border="0" cellpadding="0" cellspacing="0" width="600">
                <tbody>
                  <tr>
                    <td style="padding: 25px 20px 0 20px; color: #a1a1a1; font-size: 10px; text-align: center; line-height: 1.5; uppercase; tracking-wider">
                      Por favor no respondas a este correo. Mensaje automático de notificación.<br>
                      © 2026 Kpatos Tyres — Importador Oficial Guerrini Neumáticos SA.
                    </td>
                  </tr>
                </tbody>
              </table>

            </td>
          </tr>
        </tbody>
      </table>
    </body>
    </html>
    `;

    const solicitud = {
      envio: contactForm,
      cliente: contactForm.email, // Vinculado a 'email' del nuevo Form
      subject: `Recibimos tu consulta por: ${contactForm.motivoConsulta}`,
      body: cuerpo,
      text: '-'
    };

    return this.http.post<any>(`${apiUrl}/pedidos/emailkp`, solicitud);
  }
}