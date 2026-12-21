export interface SeoData {
    title: string;
    description: string;
    keywords?: string;
    ogImage?: string;
    /** Ruta de la página (ej.: '/about'). Se usa para la URL canónica y og:url si hay dominio configurado. */
    path?: string;
    /** Tipo Open Graph: 'website' por defecto, 'product' para fichas de modelo */
    ogType?: 'website' | 'product' | 'article';
    /** Datos estructurados schema.org (JSON-LD) propios de la página */
    jsonLd?: Record<string, unknown>;
}
