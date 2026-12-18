/**
 * Información técnica de la línea Doublestar.
 *
 * - TIPOS: descripción de cada tipo de neumático (UHP, HP, HT, MT, VAN, camión).
 * - TIPO_POR_LINEA: mapea la línea del catálogo (campo `subcategoty` del JSON) a su tipo.
 * - BENEFICIOS: traducción de las etiquetas del campo `feature` del JSON.
 * - MODELO_EXTRA: datos opcionales por modelo (descripción propia, etiqueta UE).
 *   Solo cargar datos verificados con la ficha oficial del fabricante.
 */

export type TipoNeumatico =
  | 'UHP'
  | 'HP'
  | 'HT'
  | 'AT'
  | 'MT'
  | 'VAN'
  | 'TBR_LH'
  | 'TBR_DRIVE'
  | 'TBR_OFF'
  | 'TBR_LT';

export interface TipoInfo {
  siglas: string;
  nombre: string;
  descripcion: string;
  uso: string;
  caracteristicas: string;
  rendimiento: string;
}

export const TIPOS: Record<TipoNeumatico, TipoInfo> = {
  UHP: {
    siglas: 'UHP',
    nombre: 'Ultra High Performance / Ultra Alto Rendimiento',
    descripcion:
      'Pensados para autos deportivos y de alta gama, llevan al extremo el agarre y la precisión de dirección.',
    uso: 'Vehículos de alta potencia y conducción exigente, en asfalto seco y mojado.',
    caracteristicas:
      'Compuestos de goma de alta adherencia y diseños de banda que maximizan la superficie de contacto.',
    rendimiento: 'Respuesta inmediata en curvas y frenadas a alta velocidad.',
  },
  HP: {
    siglas: 'HP',
    nombre: 'High Performance / Alto Rendimiento',
    descripcion:
      'Ofrecen mejor manejo, más tracción y una respuesta de frenado superior que un neumático estándar.',
    uso: 'Autos sedán, hatchback y deportivos livianos de uso diario en ciudad y ruta.',
    caracteristicas: 'Compuesto optimizado para agarre lateral y canales para evacuar agua.',
    rendimiento: 'Buen equilibrio entre rendimiento dinámico y confort de marcha.',
  },
  HT: {
    siglas: 'HT',
    nombre: 'Highway Terrain / Asfalto',
    descripcion:
      'Diseñados para SUVs y camionetas que circulan mayormente sobre asfalto, con marcha suave y silenciosa.',
    uso: 'SUVs y camionetas con un 80 a 90 % de uso en calles y rutas pavimentadas.',
    caracteristicas: 'Baja resistencia a la rodadura y desgaste parejo.',
    rendimiento: 'Confort acústico, estabilidad en ruta y buena vida útil.',
  },
  AT: {
    siglas: 'AT',
    nombre: 'All Terrain / Todo Terreno',
    descripcion:
      'Uso mixto entre asfalto y caminos de tierra o ripio, con dibujo profundo y flancos reforzados.',
    uso: 'Camionetas y 4x4 con uso aproximado de 50 % asfalto y 50 % fuera de ruta.',
    caracteristicas: 'Tacos separados para tracción en terrenos sueltos y flancos resistentes a cortes.',
    rendimiento: 'Versatilidad para el día a día y escapadas fuera del asfalto.',
  },
  MT: {
    siglas: 'MT',
    nombre: 'Mud Terrain / Barro',
    descripcion:
      'Pensados para el off-road exigente, con bloques grandes y canales anchos que expulsan barro y piedras.',
    uso: 'Camionetas 4x4 con uso mayoritario fuera del asfalto: barro, piedra y huella.',
    caracteristicas: 'Bloques de gran tamaño y canales anchos que favorecen la autolimpieza.',
    rendimiento: 'Máxima tracción en terrenos difíciles. En asfalto son más ruidosos que un HT o AT.',
  },
  VAN: {
    siglas: 'VAN',
    nombre: 'Utilitario / Carga liviana',
    descripcion:
      'Estructura reforzada (identificada con la letra "C") y compuesto resistente a la abrasión para uso comercial intensivo.',
    uso: 'Utilitarios, furgones y vehículos de reparto con carga constante.',
    caracteristicas: 'Carcasa reforzada y flancos protegidos contra roces con cordones.',
    rendimiento: 'Durabilidad kilométrica y estabilidad con el vehículo cargado.',
  },
  TBR_LH: {
    siglas: 'TBR',
    nombre: 'Camión / Larga distancia',
    descripcion:
      'Neumáticos radiales para camión y ómnibus orientados a recorridos largos por ruta.',
    uso: 'Transporte de carga y pasajeros en rutas nacionales y autopistas.',
    caracteristicas: 'Diseño longitudinal para estabilidad direccional y desgaste parejo.',
    rendimiento: 'Bajo costo por kilómetro y estabilidad a velocidad crucero.',
  },
  TBR_DRIVE: {
    siglas: 'TBR',
    nombre: 'Camión / Tracción',
    descripcion:
      'Neumáticos radiales para eje de tracción de camión, con foco en agarre y resistencia al desgaste.',
    uso: 'Eje de tracción en transporte regional y urbano.',
    caracteristicas: 'Tacos transversales para tracción y diseño autolimpiante.',
    rendimiento: 'Agarre en arranques y pendientes, con buena resistencia a cortes y desgarros.',
  },
  TBR_OFF: {
    siglas: 'TBR',
    nombre: 'Camión / Fuera de ruta',
    descripcion:
      'Neumáticos radiales para camión que trabajan en caminos de tierra, ripio, minería y obra, donde la carcasa sufre cortes e impactos.',
    uso: 'Volcadores, camiones mineros y de construcción con uso mixto o mayormente fuera del asfalto.',
    caracteristicas: 'Tacos de gran tamaño, compuesto anti desgarro y talón reforzado para cargas pesadas.',
    rendimiento: 'Resistencia a cortes y pinchaduras, tracción en terreno suelto y larga vida útil.',
  },
  TBR_LT: {
    siglas: 'LT',
    nombre: 'Camión liviano',
    descripcion:
      'Neumáticos radiales para camiones livianos, minibuses y utilitarios de carga que circulan en ciudad y en ruta.',
    uso: 'Reparto urbano y regional, camiones livianos y minibuses.',
    caracteristicas: 'Diseño de banda con surcos longitudinales y compuesto de bajo desgaste.',
    rendimiento: 'Estabilidad de manejo, desgaste parejo y buen rendimiento kilométrico.',
  },
};

/** Línea del catálogo (campo `subcategoty`) → tipo de neumático */
export const TIPO_POR_LINEA: Record<string, TipoNeumatico> = {
  'UHP OPTIMUM': 'UHP',
  'HP MAXIMUM': 'HP',
  'SUV LANDRIDER': 'HT',
  'MT WILDTIGER': 'MT',
  'AT WILDWOLF': 'AT',
  'COMMERCIAL & VAN': 'VAN',
  'LONG-HAUL': 'TBR_LH',
  DRIVE: 'TBR_DRIVE',
  'OFF ROAD': 'TBR_OFF',
  'LIGHT TRUCK': 'TBR_LT',
};

export interface Beneficio {
  etiqueta: string;
  descripcion: string;
}

/** Etiquetas del campo `feature` del JSON (en inglés) → texto en español */
export const BENEFICIOS: Record<string, Beneficio> = {
  HANDLING: { etiqueta: 'Manejo preciso', descripcion: 'Respuesta de dirección firme y estable.' },
  'WET GRIP': { etiqueta: 'Agarre en mojado', descripcion: 'Adherencia y frenado sobre piso mojado.' },
  QUIET: { etiqueta: 'Silencioso', descripcion: 'Menor ruido de rodadura dentro del habitáculo.' },
  SAFE: { etiqueta: 'Seguridad', descripcion: 'Estabilidad y control en todo momento.' },
  COMFORT: { etiqueta: 'Confort', descripcion: 'Marcha suave que absorbe las irregularidades.' },
  ECONOMY: { etiqueta: 'Economía', descripcion: 'Baja resistencia a la rodadura para ahorrar combustible.' },
  'ANTI-WEAR': { etiqueta: 'Anti desgaste', descripcion: 'Compuesto que prolonga la vida útil.' },
  'ANTI-TEAR': { etiqueta: 'Anti desgarro', descripcion: 'Mayor resistencia a cortes y desgarros.' },
  'SELF-CLEANING': { etiqueta: 'Autolimpiante', descripcion: 'Expulsa piedras y barro de la banda.' },
  'BETTER GRIP': { etiqueta: 'Mejor tracción', descripcion: 'Agarre superior en arranques y pendientes.' },
  'EXCELLENT DRAINAGE': { etiqueta: 'Evacuación de agua', descripcion: 'Canales que reducen el riesgo de aquaplaning.' },
  REGIONAL: { etiqueta: 'Uso regional', descripcion: 'Pensado para recorridos regionales.' },
  'URBAN ROAD': { etiqueta: 'Uso urbano', descripcion: 'Apto para circulación en ciudad.' },
  'LONG-HAUL': { etiqueta: 'Larga distancia', descripcion: 'Pensado para recorridos largos por ruta.' },
  'HIGH MILEAGE': { etiqueta: 'Alto kilometraje', descripcion: 'Desgaste parejo y mayor vida útil.' },
  'HEAVY LOAD': { etiqueta: 'Carga pesada', descripcion: 'Talón y carcasa reforzados para más capacidad de carga.' },
  'OFF ROAD': { etiqueta: 'Fuera de ruta', descripcion: 'Preparado para tierra, ripio y caminos de obra.' },
  'MIX ROAD': { etiqueta: 'Uso mixto', descripcion: 'Rinde tanto en asfalto como en caminos sin pavimentar.' },
  'SHORT BRAKING DISTANCE': { etiqueta: 'Frenado corto', descripcion: 'Menor distancia de frenado.' },
  'LOW NOISE': { etiqueta: 'Bajo ruido', descripcion: 'Dibujo diseñado para rodar más silencioso.' },
};

// Ordenadas de mayor a menor largo para que "WET GRIP" gane sobre una posible "GRIP"
const CLAVES_BENEFICIOS = Object.keys(BENEFICIOS).sort((a, b) => b.length - a.length);

/** Extrae los beneficios conocidos de un texto tipo "HANDLING WET GRIP QUIET SAFE" */
export function parseBeneficios(feature: string | undefined): Beneficio[] {
  let resto = ` ${(feature ?? '').toUpperCase()} `;
  const encontrados: Beneficio[] = [];
  for (const clave of CLAVES_BENEFICIOS) {
    const token = ` ${clave} `;
    if (resto.includes(token)) {
      encontrados.push(BENEFICIOS[clave]);
      resto = resto.replace(token, ' ');
    }
  }
  return encontrados;
}

export interface EtiquetaEU {
  consumo: string; // Eficiencia de combustible (A-E)
  mojado: string; // Agarre en mojado (A-E)
  ruidoDb: number; // Ruido externo en dB
  ruidoGrado: string; // Clase de ruido (A-C)
}

export interface ModeloExtra {
  /** Descripción propia del modelo (si no hay, se usa la del tipo) */
  descripcion?: string;
  /** Beneficios cargados a mano (si el campo `feature` no es una lista de etiquetas) */
  beneficios?: Beneficio[];
  /** Etiquetado UE: cargar solo con la ficha oficial del fabricante */
  etiquetaEU?: EtiquetaEU;
}

export const MODELO_EXTRA: Record<string, ModeloExtra> = {
  D902: {
    // Traducción del texto del catálogo
    descripcion:
      'Su dibujo longitudinal con finas ranuras laterales brinda excelente estabilidad de manejo y desempeño antideslizante. Los protectores en el fondo de los surcos y los expulsores de piedras reducen la penetración de piedras en la banda.',
    beneficios: [
      { etiqueta: 'Estabilidad', descripcion: 'Dibujo longitudinal para mantener la trayectoria.' },
      { etiqueta: 'Antideslizante', descripcion: 'Ranuras laterales finas que mejoran el agarre.' },
      { etiqueta: 'Expulsor de piedras', descripcion: 'Protege el fondo de los surcos.' },
    ],
  },
  DU05: {
    // No figura en el catálogo PCR 2025-03: datos de la ficha UE (EPREL) y fuentes públicas
    descripcion:
      'Neumático de verano para auto, pensado para el uso diario en ciudad y autopista. Su dibujo asimétrico favorece la evacuación de agua y aporta estabilidad y buen agarre en piso mojado.',
  },
  // Descripciones traducidas de los catálogos oficiales Doublestar (PCR 2025-03 y TBR 2025-03)
  W01: {
    descripcion:
      'Neumático All Terrain para camionetas y SUVs. El diseño escalonado de los bordes de los tacos y los surcos autolimpiantes evitan la retención de piedras y reducen el daño a la banda. Su dibujo inspirado en la garra de un lobo mejora el agarre un 15 %, y el flanco con diseño tipo escudo reduce hasta un 80 % la probabilidad de daño al golpear un cordón.',
  },
  DSR266: {
    descripcion:
      'Neumático para todas las posiciones en larga distancia. Sus tres surcos longitudinales en zigzag generan poco calor y ofrecen buena resistencia en mojado; el compuesto anti desgaste prolonga la vida útil y reduce el consumo de combustible, y el hombro cerrado aporta buena respuesta de dirección.',
  },
  DSR118: {
    descripcion:
      'Neumático para eje de remolque y semirremolque en larga distancia y uso urbano. Sus cinturones de acero reforzados mejoran la capacidad de carga y la seguridad; la carcasa de alta flexión aumenta la durabilidad y permite recaparlo, y su dibujo de bajo ruido brinda una excelente respuesta de dirección.',
  },
  DUA100: {
    descripcion:
      'Neumático para todas las posiciones de camiones livianos y minibuses. Su diseño de banda y compuesto exclusivos aumentan el kilometraje y reducen el desgaste irregular; los cuatro surcos longitudinales brindan excelente manejo y evacuación de agua, y la estructura de cinturones optimizada mejora la estabilidad.',
  },
  DFA101: {
    descripcion:
      'Neumático de tracción para uso mixto y minería. Su dibujo de tacos grandes ofrece excelente tracción y agarre en caminos mineros con baja generación de calor, y el compuesto especial resiste desgarros, pinchaduras y desgaste.',
  },
  DSR157: {
    descripcion:
      'Neumático para todas las posiciones en uso fuera de ruta. El talón reforzado y la mayor resistencia de los alambres de acero aumentan la durabilidad un 20 %; el dibujo longitudinal profundo da buena tracción y capacidad de ascenso, y su compuesto con resina anti desgarro refuerza la carcasa.',
  },
  DSR668: {
    descripcion:
      'Neumático para todas las posiciones en uso fuera de ruta y carga pesada. El talón reforzado mejora la capacidad de carga y el dibujo de tacos grandes brinda excelente resistencia a las pinchaduras.',
  },
  DSR688: {
    descripcion:
      'Neumático para todas las posiciones en uso fuera de ruta y carga pesada. El talón reforzado mejora la capacidad de carga y el dibujo de tacos grandes brinda excelente resistencia a las pinchaduras.',
  },
};
