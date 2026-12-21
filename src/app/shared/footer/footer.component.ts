import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../config/site.config';

interface SeccionFooter {
  titulo: string;
  links: { texto: string; ruta: string }[];
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly redes = SITE.redes;
  readonly importador = SITE.importador;
  readonly anio = new Date().getFullYear();

  /** Columnas en escritorio y acordeones en mobile */
  readonly secciones: SeccionFooter[] = [
    {
      titulo: 'Neumáticos',
      links: [
        { texto: 'Auto', ruta: '/models/auto' },
        { texto: 'SUV / Pick Up', ruta: '/models/camioneta' },
        { texto: 'Utilitario', ruta: '/models/utilitario' },
        { texto: 'Camión', ruta: '/models/camion' },
      ],
    },
    {
      titulo: 'Doublestar',
      links: [
        { texto: '¿Quiénes somos?', ruta: '/about' },
        { texto: '¿Por qué Doublestar?', ruta: '/porqueDoublestar' },
        { texto: 'Contacto', ruta: '/contact' },
      ],
    },
    {
      titulo: 'Asistencia',
      links: [
        { texto: 'Preguntas frecuentes', ruta: '/faqs' },
        { texto: 'Garantía por kilometraje', ruta: '/garantiaporkilometraje' },
        { texto: 'Garantía de satisfacción', ruta: '/garantiadesatisfaccion' },
      ],
    },
  ];
}
