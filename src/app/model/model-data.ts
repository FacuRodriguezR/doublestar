export interface EtiquetaEU {
    consumo: string;        // Clasificación de eficiencia de combustible (A-G)
    mojado: string;         // Clasificación de agarre en superficies mojadas (A-G)
    ruidoDb: number;        // Nivel de ruido externo en decibelios (dB)
    ruidoGrado: string;     // Grado de ruido representado por letras (A, B, C)
}

export interface ProductTire {
    title: string;
    description: string;
    description2: string;
    caracteristicas: string;
    rendimientos: string;
    icon: string;
    bgImage: string;
    imageFeed: string;
    scores: Record<string, number | string>;
    etiquetaEU: EtiquetaEU;
}

export const PRODUCT_INFO: Record<string, ProductTire> = {
    'FM518': {
        title: 'UHP - Ultra High Performance',
        description: 'Neumático de ultra alto rendimiento diseñado para ofrecer el máximo control en vehículos de alta gama.',
        description2: 'Su diseño asimétrico optimiza el contacto con el suelo, garantizando una estabilidad superior incluso en curvas cerradas a alta velocidad.',
        caracteristicas: 'Surcos longitudinales anchos para una evacuación eficiente del agua y reducción del aquaplaning.',
        rendimientos: 'Excelente respuesta de frenado en superficies tanto secas como mojadas, con un rodar silencioso.',
        icon: '/assets/images/icons/icon-tipo/UHP.svg',
        bgImage: '/assets/images/background/BG4_518.webp',
        imageFeed: '/assets/images/uso/518_uso2.webp',
        scores: { seco: 9.8, todoTerreno: 'N/A' },
        etiquetaEU: {
            consumo: 'C',
            mojado: 'C',
            ruidoDb: 71,
            ruidoGrado: 'B'
        }
    },
    'KT3000': {
        title: 'HT - Highway Terrain',
        description: 'El equilibrio perfecto entre confort y durabilidad para viajes largos en carretera.',
        description2: 'Especialmente desarrollado para sedanes y SUVs que buscan una conducción suave y un bajo consumo de combustible.',
        caracteristicas: 'Secuencia de bloques optimizada que reduce drásticamente el ruido en el habitáculo.',
        rendimientos: 'Compuesto de sílice de última generación que mejora el agarre y extiende la vida útil de la banda de rodadura.',
        icon: '/assets/images/icons/icon-tipo/AS.svg',
        bgImage: '/assets/images/background/BG5_kt3000.webp',
        imageFeed: '/assets/images/uso/KT3000_contexto2.webp',
        scores: { seco: 9.0, todoTerreno: 6.0 },
        etiquetaEU: {
            consumo: 'C',
            mojado: 'B',
            ruidoDb: 66,
            ruidoGrado: 'A'
        }
    },
    'FM501': {
        title: 'AT - All Terrain / Todo Terreno',
        description: 'Diseñado para conductores que no conocen límites, ofreciendo tracción en asfalto y fuera de él.',
        description2: 'Ideal para pick-ups y vehículos 4x4 que enfrentan caminos de ripio, tierra o arena sin sacrificar el confort en ciudad.',
        caracteristicas: 'Surcos en zigzag y hombros reforzados para evitar daños por piedras o impactos laterales.',
        rendimientos: 'Capacidad de autolimpieza superior para mantener la tracción constante en terrenos sueltos.',
        icon: '/assets/images/icons/icon-tipo/AT.svg',
        bgImage: '/assets/images/background/BG3_fm501.webp',
        imageFeed: '/assets/images/uso/501_uso1.webp',
        scores: { seco: 8.5, todoTerreno: 9.0 },
        etiquetaEU: {
            consumo: 'D', // Clasificación estándar para la gama AT mixta de la marca
            mojado: 'B',
            ruidoDb: 72,
            ruidoGrado: 'B'
        }
    },
    'FM523': {
        title: 'MT - Mud Terrain / Terreno Fangoso',
        description: 'La bestia del off-road. Diseñado para dominar el barro más profundo y los terrenos más accidentados.',
        description2: 'Su estructura reforzada y bloques masivos están preparados para el uso extremo y el trabajo pesado.',
        caracteristicas: 'Bloques con diseño de "gancho" que muerden el terreno y canales ultra anchos para expulsar el lodo.',
        rendimientos: 'Resistencia extrema a pinchaduras y cortes, ideal para expediciones 4x4 y travesías de montaña.',
        icon: '/assets/images/icons/icon-tipo/MT.svg',
        bgImage: '/assets/images/background/BG1_MT.webp',
        imageFeed: '/assets/images/uso/fm523_contexto2.webp',
        scores: { seco: 8.0, todoTerreno: 10 },
        etiquetaEU: {
            consumo: 'E', // Por resistencia a la rodadura de bloques masivos off-road
            mojado: 'C',
            ruidoDb: 74,
            ruidoGrado: 'C'
        }
    },
    'FM913': {
        title: 'VAN / Utilitario de Carga',
        description: 'El socio ideal para tu negocio. Resistencia máxima para vehículos comerciales y furgones.',
        description2: 'Construido para soportar cargas pesadas de manera continua manteniendo la estabilidad del vehículo.',
        caracteristicas: 'Carcasa de alta resistencia y laterales protegidos contra los roces frecuentes con cordones.',
        rendimientos: 'Alto kilometraje garantizado, reduciendo el costo operativo por kilómetro recorrido.',
        icon: '/assets/images/icons/icon-tipo/UHP.svg',
        bgImage: '/assets/images/background/BG2_fm913.webp',
        imageFeed: '/assets/images/uso/fm913_contexto2.webp',
        scores: { seco: 8.5, todoTerreno: 'N/A' },
        etiquetaEU: {
            consumo: 'D',
            mojado: 'B',
            ruidoDb: 71,
            ruidoGrado: 'B'
        }
    },
    'FM916': {
        title: 'VAN / Transporte de Pasajeros y Carga',
        description: 'Máxima seguridad y durabilidad para el transporte ligero y furgonetas modernas.',
        description2: 'Un neumático robusto que combina la capacidad de carga con un manejo confortable y seguro bajo cualquier clima.',
        caracteristicas: 'Diseño de banda de rodadura optimizado para un desgaste uniforme y mayor tracción en mojado.',
        rendimientos: 'Gran estabilidad en frenadas con carga completa y excelente disipación de calor.',
        icon: '/assets/images/icons/icon-tipo/UHP.svg',
        bgImage: '/assets/images/background/BG5_fm916.webp',
        imageFeed: '/assets/images/uso/fm916_contexto1.webp',
        scores: { seco: 8.8, todoTerreno: 'N/A' },
        etiquetaEU: {
            consumo: 'D',
            mojado: 'B',
            ruidoDb: 72,
            ruidoGrado: 'B'
        }
    }
};