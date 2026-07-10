export const FEATURE_INFO: Record<string, { title: string, description: string, description2?: string, caracteristicas?: string, rendimientos?: string, scores?: any }> = {
    'HP': {
        title: 'High Performance / Alto Rendimiento',
        description: 'Están diseñados para ofrecer un mejor manejo, mayor tracción y una respuesta de frenado superior a altas velocidades.',
        description2: 'Suelen usarse en autos sedán de gama media-alta o vehículos deportivos ligeros. Ofrecen un buen equilibrio entre rendimiento dinámico y comodidad de marcha.',
        caracteristicas: 'Compuesto de goma optimizado para agarre lateral.',
        rendimientos: 'Excelente frenado en seco y mojado.'
    },
    'UHP': {
        title: 'Ultra High Performance / Ultra Alto Rendimiento',
        description: 'Llevan las características HP al extremo. Pensados para autos deportivos de gran potencia y conducción exigente.',
        description2: 'Proporcionan un agarre excepcional y una precisión de dirección muy alta en curvas cerradas y frenadas bruscas.',
        caracteristicas: 'Diseños de banda de rodadura especializados y compuestos de goma más blandos.',
        rendimientos: 'Máxima performance a altas velocidades; mayor transferencia de tracción.'
    },
    'HT': {
        title: 'Highway Terrain / Terreno de Autopista',
        description: 'Diseñados principalmente para asfalto. Brindan una conducción suave, silenciosa y cómoda.',
        description2: 'Ideales para SUVs y camionetas que circulan mayormente en rutas pavimentadas (80-90%).',
        caracteristicas: 'Menor resistencia al rodamiento y desgaste parejo.',
        rendimientos: 'Confort acústico superior y ahorro de combustible.'
    },
    'AT': {
        title: 'All Terrain / Todo Terreno',
        description: 'Uso mixto (50% asfalto, 50% off-road). Dibujo profundo para tracción en tierra, ripio o barro ligero.',
        description2: 'El punto de equilibrio ideal para el día a día en ciudad y escapadas frecuentes a la montaña.',
        caracteristicas: 'Tacos separados para mejorar la tracción en terrenos sueltos y flancos reforzados.',
        rendimientos: 'Resistencia a cortes y gran durabilidad en caminos de ripio.'
    },
    'MT': {
        title: 'Mud Terrain / Terreno Fangoso',
        description: '80% fuera de asfalto. Diseño agresivo con tacos grandes para expulsar barro y piedras.',
        description2: 'Pensados para el trabajo pesado o el off-road extremo donde la tracción es crítica.',
        caracteristicas: 'Bloques grandes y canales muy anchos que permiten que el neumático se "limpie" solo.',
        rendimientos: 'Tracción imbatible en barro profundo, rocas y terrenos accidentados.'
    },
    'RT': {
        title: 'Rugged Terrain / Terreno Escabroso',
        description: 'Híbrido entre AT y MT. Aspecto robusto con comportamiento civilizado en asfalto.',
        description2: 'Combina el look agresivo de un MT con el confort de marcha cercano a un AT.',
        caracteristicas: 'Diseño de hombros reforzados y banda central optimizada para asfalto.',
        rendimientos: 'Tracción superior en terrenos difíciles sin el ruido excesivo de un MT.'
    },
    'VAN': {
        title: 'Utilitario / Carga',
        description: 'Diseñados para vehículos de trabajo y transporte de carga, priorizando durabilidad y resistencia.',
        description2: 'Estructura reforzada para soportar largas jornadas y pesos elevados.',
        caracteristicas: 'Laterales protegidos contra roces de cordones y construcción robusta.',
        rendimientos: 'Máximo rendimiento kilométrico y estabilidad con carga.'
    }
};