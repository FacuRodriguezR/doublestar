import { inject, Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { SeoData } from '../../models/seo-models';


@Injectable({
  providedIn: 'root'
})
export class SeoService {

  private titleService = inject(Title);
  private metaService = inject(Meta);

  /**
   * Actualiza el título y las meta etiquetas de la página actual
   */
  public updateSeoData(data: SeoData): void {
    // 1. Establecer el título
    this.titleService.setTitle(data.title);

    // 2. Meta descripción
    this.metaService.updateTag({
      name: 'description',
      content: data.description
    });

    // 3. Meta palabras clave (opcional)
    if (data.keywords) {
      this.metaService.updateTag({
        name: 'keywords',
        content: data.keywords
      });
    }

    // 4. Open Graph (para redes sociales como Facebook/LinkedIn)
    this.metaService.updateTag({
      property: 'og:title',
      content: data.title
    });

    this.metaService.updateTag({
      property: 'og:description',
      content: data.description
    });

    if (data.ogImage) {
      this.metaService.updateTag({
        property: 'og:image',
        content: data.ogImage
      });
    }
  }

}
