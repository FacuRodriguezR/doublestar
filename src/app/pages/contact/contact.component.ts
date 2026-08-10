import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  // ¡Importante agregar ReactiveFormsModule y CommonModule aquí!
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Datos del formulario:', this.contactForm.value);
      // Aquí iría tu lógica para enviar los datos al backend (ej. un servicio HTTP)

      // Reseteamos el formulario tras un envío exitoso
      this.contactForm.reset();
      alert('¡Mensaje enviado con éxito!');
    } else {
      // Marcamos todos los campos como tocados para mostrar los errores visuales
      this.contactForm.markAllAsTouched();
    }
  }

  // Método auxiliar para facilitar la validación en el HTML
  isInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}