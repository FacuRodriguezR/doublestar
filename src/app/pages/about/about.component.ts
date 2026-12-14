import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../config/site.config';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent implements OnInit {
  private seo = inject(SeoService);

  readonly importador = SITE.importador;
  readonly ubicacion = `${SITE.ubicacion.ciudad}, ${SITE.ubicacion.provincia}`;

  readonly valores = [
    {
      titulo: 'Seguridad',
      texto: 'Cada neumático se diseña y se prueba para ofrecer agarre y estabilidad en las condiciones reales de uso.',
    },
    {
      titulo: 'Tecnología',
      texto: 'Procesos automatizados y control de calidad digital para lograr un producto consistente, unidad por unidad.',
    },
    {
      titulo: 'Respaldo',
      texto: 'Importación oficial, atención local y garantía válida en todo el país.',
    },
  ];

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Nosotros | Doublestar Argentina',
      path: '/about',
      description:
        'Conocé Doublestar, fabricante de neumáticos desde 1921 con planta Industria 4.0, importado oficialmente en Argentina por Guerrini Neumáticos.',
    });
  }
}
