export interface Neumatico {
    modelo: string;
    category: string;
    subcategoty: string; // Nota: respeta el tipito del JSON (subcategoty en lugar de subcategory)
    feature: string;
    /** Medidas publicadas. Las escribe `npm run sync:api`: las de la API si el modelo se importa, si no las del catálogo */
    measurement: string;
    /** Medidas del catálogo oficial Doublestar (respaldo cuando el modelo no está en la API) */
    medidasCatalogo?: string;
    /** De dónde salen las medidas publicadas */
    medidasFuente?: 'api' | 'catalogo';
    image?: string; // Opcional: un modelo sin foto muestra su nombre en lugar de la imagen
}

/** Identificador del modelo apto para URL: reemplaza espacios por guiones (ej.: "APEX RACING" → "APEX-RACING") */
export function slugModelo(modelo: string): string {
    return modelo.trim().replace(/\s+/g, '-');
}

/** Categorías en el orden en que se muestran, con su nombre visible */
export const NOMBRE_CATEGORIA: Record<string, string> = {
    auto: 'Auto',
    camioneta: 'SUV / Pick Up',
    utilitario: 'Utilitario',
    camion: 'Camión',
};
