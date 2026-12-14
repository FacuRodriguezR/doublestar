export interface Neumatico {
    modelo: string;
    category: string;
    subcategoty: string; // Nota: respeta el tipito del JSON (subcategoty en lugar de subcategory)
    feature: string;
    measurement: string;
    image?: string; // Es opcional porque el modelo 'D902' no incluye la propiedad 'image' en el JSON
}

/** Identificador del modelo apto para URL: reemplaza espacios por guiones (ej.: "APEX RACING" → "APEX-RACING") */
export function slugModelo(modelo: string): string {
    return modelo.trim().replace(/\s+/g, '-');
}
