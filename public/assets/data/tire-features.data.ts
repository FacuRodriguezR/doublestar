export interface FeatureInfo {
    title: string;
    uso?: string;
    caracteristicas?: string;
    rendimiento?: string;
    descripcion?: string; // Para los que tienen texto corrido
}

export const TIRE_FEATURES: Record<string, FeatureInfo> = {
    'HP': {
        title: 'HP (High Performance / Alto Rendimiento)',
        descripcion: 'Están diseñados para ofrecer un mejor manejo, mayor tracción y una respuesta de frenado superior a altas velocidades en comparación con los neumáticos estándar. Suelen usarse en autos sedán de gama media-alta o vehículos deportivos ligeros.',
        rendimiento: 'Ofrecen un buen equilibrio entre rendimiento dinámico y comodidad de marcha, aunque el compuesto de goma puede desgastarse un poco más rápido.'
    },
    'UHP': {
        title: 'UHP (Ultra High Performance / Ultra Alto Rendimiento)',
        descripcion: 'Llevan las características de los neumáticos HP al extremo. Están pensados específicamente para autos deportivos de gran potencia, altas velocidades y conducción exigente.',
        caracteristicas: 'Proporcionan un agarre excepcional y una precisión de dirección muy alta, especialmente en curvas cerradas y frenadas bruscas.',
        rendimiento: 'Su vida útil suele ser más corta, consumen más combustible y pueden transferir más las imperfecciones del asfalto.'
    },
    'HT': {
        title: 'HT (Highway Terrain / Terreno de Autopista o Asfalto)',
        uso: 'Diseñados principalmente para SUVs, camionetas y vehículos 4x4 que circulan entre un 80% y 90% sobre asfalto.',
        caracteristicas: 'Conducción suave, silenciosa, cómoda y con un menor desgaste a lo largo del tiempo.',
        rendimiento: 'Muy poca capacidad para el uso off-road; no recomendables para barro profundo o terrenos muy irregulares.'
    },
    'AT': {
        title: 'AT (All Terrain / Todo Terreno)',
        uso: 'Uso mixto, generalmente un 50% asfalto y un 50% off-road (tierra, ripio, barro ligero o nieve).',
        caracteristicas: 'Dibujo más profundo y agresivo que los HT, con tacos más separados y flancos reforzados.',
        rendimiento: 'Punto de equilibrio ideal para ciudad y escapadas frecuentes a la montaña. Algo más ruidosos que los HT.'
    },
    'MT': {
        title: 'MT (Mud Terrain / Terreno Fangoso)',
        uso: 'Pensados para el trabajo pesado o el off-road extremo (80% fuera del asfalto).',
        caracteristicas: 'Diseño muy agresivo con bloques grandes y canales anchos que expulsan el barro automáticamente.',
        rendimiento: 'Imbatibles en barro y rocas. En asfalto son ruidosos, aumentan el consumo y tienen mayor distancia de frenado.'
    },
    'RT': {
        title: 'RT (Rugged Terrain / Terreno Escabroso)',
        uso: 'Híbrido exacto entre el AT y el MT.',
        caracteristicas: 'Aspecto visual muy robusto (como un MT) y tracción superior en terrenos difíciles, pero silencioso en asfalto.',
    },
    'VAN': {
        title: 'VAN (Utilitario / Carga)',
        uso: 'Vehículos comerciales y de carga.',
        caracteristicas: 'Estructura reforzada para soportar grandes pesos y largas jornadas de trabajo.'
    }
};