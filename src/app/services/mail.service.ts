import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { plantillaConfirmacionConsulta } from './mail-templates';

const API_URL = 'https://api.redautoshop.com.ar';
// Mismo endpoint que usa el formulario de Kpatos
const ENDPOINT = `${API_URL}/pedidos/emaildoubles`;

export interface ContactoForm {
  nombreApellido: string;
  email: string;
  telefono: string;
  empresa?: string;
  provinciaCiudad: string;
  motivoConsulta: string;
  mensaje: string;
}

/** Evita que el texto ingresado por el usuario se interprete como HTML dentro del mail */
function escapar(valor: string | undefined): string {
  return (valor ?? '')
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

@Injectable({
  providedIn: 'root',
})
export class MailService {
  private http = inject(HttpClient);

  enviarEmail(form: ContactoForm): Observable<unknown> {
    const cuerpo = plantillaConfirmacionConsulta({
      nombreApellido: escapar(form.nombreApellido),
      email: escapar(form.email),
      telefono: escapar(form.telefono),
      empresa: escapar(form.empresa),
      provinciaCiudad: escapar(form.provinciaCiudad),
      motivoConsulta: escapar(form.motivoConsulta),
      mensaje: escapar(form.mensaje),
    });

    // Misma estructura de solicitud que Kpatos
    const solicitud = {
      envio: form,
      cliente: form.email,
      subject: `Recibimos tu consulta por: ${form.motivoConsulta}`,
      body: cuerpo,
      text: '-',
    };

    return this.http.post(ENDPOINT, solicitud);
  }
}
