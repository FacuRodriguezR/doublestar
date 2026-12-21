import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { SeoData } from '../../models/seo-models';
import { SITE, urlAbsoluta } from '../config/site.config';

const IMAGEN_DEFAULT = '/assets/images/icons/doublestar.png';
const ID_JSON_LD = 'jsonld-pagina';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private titleService = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);

  /**
   * Actualiza título, meta etiquetas, URL canónica y datos estructurados de la página actual.
   * Funciona también en el prerender (SSR), así que todo queda en el HTML estático.
   */
  public updateSeoData(data: SeoData): void {
    const imagen = urlAbsoluta(data.ogImage || IMAGEN_DEFAULT);
    const url = data.path && SITE.url ? urlAbsoluta(data.path) : '';

    this.titleService.setTitle(data.title);
    this.meta.updateTag({ name: 'description', content: data.description });

    if (data.keywords) {
      this.meta.updateTag({ name: 'keywords', content: data.keywords });
    } else {
      this.meta.removeTag('name="keywords"');
    }

    // Open Graph (Facebook, LinkedIn, WhatsApp)
    this.meta.updateTag({ property: 'og:title', content: data.title });
    this.meta.updateTag({ property: 'og:description', content: data.description });
    this.meta.updateTag({ property: 'og:image', content: imagen });
    this.meta.updateTag({ property: 'og:type', content: data.ogType ?? 'website' });
    if (url) {
      this.meta.updateTag({ property: 'og:url', content: url });
    } else {
      this.meta.removeTag('property="og:url"');
    }

    // Twitter / X
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: data.title });
    this.meta.updateTag({ name: 'twitter:description', content: data.description });
    this.meta.updateTag({ name: 'twitter:image', content: imagen });

    this.setCanonical(url);
    this.setJsonLd(data.jsonLd);
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(datos: Record<string, unknown> | undefined): void {
    this.document.getElementById(ID_JSON_LD)?.remove();
    if (!datos) return;

    const script = this.document.createElement('script');
    script.id = ID_JSON_LD;
    script.type = 'application/ld+json';
    // Escapa "<" para que el contenido no pueda cerrar la etiqueta <script>
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', ...datos }).replace(/</g, '\\u003c');
    this.document.head.appendChild(script);
  }
}
