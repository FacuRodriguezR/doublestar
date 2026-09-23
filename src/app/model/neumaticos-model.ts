export interface Neumatico {
    modelo: string;
    category: string;
    subcategoty: string; // Nota: respeta el tipito del JSON (subcategoty en lugar de subcategory)
    feature: string;
    measurement: string;
    image?: string; // Es opcional porque el modelo 'D902' no incluye la propiedad 'image' en el JSON
}
