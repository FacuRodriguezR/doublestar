import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../config/site.config';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-privacidad',
  imports: [RouterLink],
  templateUrl: './privacidad.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacidadComponent implements OnInit {
  private seo = inject(SeoService);

  readonly site = SITE;
  // TODO: actualizar cada vez que cambie el texto
  readonly actualizacion = 'diciembre de 2026';

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Política de privacidad | Doublestar Argentina',
      description: 'Cómo tratamos los datos personales que nos enviás a través del sitio de Doublestar Argentina.',
      path: '/privacidad',
    });
  }
}
