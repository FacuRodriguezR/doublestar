import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-cookies',
  imports: [RouterLink],
  templateUrl: './cookies.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CookiesComponent implements OnInit {
  private seo = inject(SeoService);

  // TODO: actualizar cada vez que cambie el texto
  readonly actualizacion = 'diciembre de 2026';

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Política de cookies | Doublestar Argentina',
      description: 'Información sobre el uso de cookies y tecnologías similares en el sitio de Doublestar Argentina.',
      path: '/cookies',
    });
  }
}
