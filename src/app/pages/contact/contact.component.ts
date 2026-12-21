import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MailService, ContactoForm } from '../../services/mail.service';
import { SeoService } from '../../services/seo.service';
import { SITE, whatsappUrl } from '../../config/site.config';

type EstadoEnvio = 'inicial' | 'enviando' | 'ok' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent implements OnInit {
  private fb = inject(FormBuilder);
  private mail = inject(MailService);
  private seo = inject(SeoService);

  readonly site = SITE;
  readonly whatsapp = whatsappUrl('Hola, quiero hacer una consulta sobre neumáticos Doublestar.');
  readonly estado = signal<EstadoEnvio>('inicial');

  // Mismas opciones que el formulario de kpatos.com.ar/contact
  readonly motivos = [
    'Información de productos',
    'Disponibilidad',
    'Puntos de venta',
    'Garantías',
    'Distribución mayorista',
    'Soporte técnico',
    'Consultas frecuentes',
  ];

  readonly contactForm = this.fb.nonNullable.group({
    nombreApellido: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9+()\s-]{6,20}$/)]],
    empresa: [''],
    provinciaCiudad: ['', Validators.required],
    motivoConsulta: ['', Validators.required],
    mensaje: ['', [Validators.required, Validators.minLength(10)]],
  });

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Contacto | Neumáticos Doublestar Argentina',
      description:
        'Comunicate con el importador oficial de neumáticos Doublestar en Argentina. Consultas sobre productos, garantía, puntos de venta y reventa.',
      path: '/contact',
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    if (this.estado() === 'enviando') return;

    this.estado.set('enviando');
    const datos: ContactoForm = this.contactForm.getRawValue();

    this.mail
      .enviarEmail(datos)
      .pipe(finalize(() => this.estado() === 'enviando' && this.estado.set('error')))
      .subscribe({
        next: () => {
          this.estado.set('ok');
          this.contactForm.reset();
        },
        error: () => this.estado.set('error'),
      });
  }

  nuevaConsulta(): void {
    this.estado.set('inicial');
  }

  isInvalid(field: keyof ContactoForm): boolean {
    const control = this.contactForm.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }
}
