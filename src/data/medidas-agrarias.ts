export interface AgrarianUnit {
  id: string;
  nombre: string;
  provinciaAmbito: string;
  metrosCuadrados: number;
  admiteCelemines: boolean;
  fuenteHistorica: string;
  notas: string;
}

/**
 * Equivalencias históricas documentadas conforme a la Real Orden de 9 de diciembre de 1852
 * (Gaceta de Madrid de 28 de diciembre de 1852), por la que se aprobaron las tablas oficiales
 * de correspondencia entre las medidas agrarias provinciales y el Sistema Métrico Decimal.
 */
export const UNIDADES_AGRARIAS: readonly AgrarianUnit[] = [
  {
    id: "cuerda-jaen",
    nombre: "Cuerda o fanega de tierra de Jaén",
    provinciaAmbito: "Jaén (provincial general)",
    metrosCuadrados: 6262.78,
    admiteCelemines: true,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Jaén · 8.963 varas cuadradas)",
    notas:
      "Medida tradicional predominante en escrituras antiguas de olivar y tierra calma en la provincia de Jaén. Se divide en 12 celemines (521,90 m²) y 48 cuartillos (130,47 m²).",
  },
  {
    id: "fanega-marco-real",
    nombre: "Fanega de Marco Real de Castilla",
    provinciaAmbito: "Marco Real (576 estadales²) · Uso general y campiñas",
    metrosCuadrados: 6439.56,
    admiteCelemines: true,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (576 estadales cuadrados)",
    notas:
      "Patrón castellano empleado con frecuencia en protocolos notariales, desamortizaciones y comarcas de campiña. Equivale a 12 celemines de 536,63 m² cada uno.",
  },
  {
    id: "aranzada-marco-real",
    nombre: "Aranzada de Marco Real",
    provinciaAmbito: "Marco Real (400 estadales²)",
    metrosCuadrados: 4471.92,
    admiteCelemines: false,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (400 estadales cuadrados)",
    notas:
      "Medida tradicional asociada históricamente a viñedo y olivar bajo patrón de 400 estadales cuadrados.",
  },
  {
    id: "fanega-cordoba",
    nombre: "Fanega de campiña de Córdoba",
    provinciaAmbito: "Córdoba (campiña y municipios limítrofes)",
    metrosCuadrados: 6121.22,
    admiteCelemines: true,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Córdoba)",
    notas:
      "Muy habitual en títulos históricos del eje del Guadalquivir y términos colindantes entre Jaén y Córdoba. Se divide en 12 celemines de 510,10 m².",
  },
  {
    id: "aranzada-cordoba",
    nombre: "Aranzada de Córdoba",
    provinciaAmbito: "Córdoba (olivar y viña)",
    metrosCuadrados: 3672.73,
    admiteCelemines: false,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Córdoba)",
    notas:
      "Unidad frecuente en fincas de olivar de Córdoba y comarcas próximas a la campiña occidental.",
  },
  {
    id: "aranzada-sevilla",
    nombre: "Aranzada de Sevilla",
    provinciaAmbito: "Sevilla y Bajo Guadalquivir",
    metrosCuadrados: 4755.78,
    admiteCelemines: false,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Sevilla)",
    notas:
      "Medida clásica de olivar, naranjal y viña en la provincia de Sevilla.",
  },
  {
    id: "fanega-sevilla",
    nombre: "Fanega de tierra de Sevilla",
    provinciaAmbito: "Sevilla (tierra calma)",
    metrosCuadrados: 5944.73,
    admiteCelemines: true,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Sevilla)",
    notas:
      "Empleada tradicionalmente para tierras de labor y cereal en Sevilla; se subdivide en 12 celemines de 495,39 m².",
  },
  {
    id: "marjal-granada",
    nombre: "Marjal de Granada",
    provinciaAmbito: "Granada y comarcas orientales",
    metrosCuadrados: 528.42,
    admiteCelemines: false,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Vega de Granada · 100 estadales)",
    notas:
      "Unidad tradicional de vega y regadío en Granada y zonas limítrofes con Sierra Mágina, Cazorla y Pozo Alcón.",
  },
  {
    id: "fanega-granada",
    nombre: "Fanega de tierra de Granada",
    provinciaAmbito: "Granada",
    metrosCuadrados: 4697.06,
    admiteCelemines: true,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Granada)",
    notas:
      "Medida provincial de secano documentada en las tablas oficiales de Granada, dividida en 12 celemines.",
  },
  {
    id: "fanega-malaga",
    nombre: "Fanega de tierra de Málaga",
    provinciaAmbito: "Málaga",
    metrosCuadrados: 6037.09,
    admiteCelemines: true,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Málaga)",
    notas:
      "Equivalencia oficial para tierras de sembradura en la provincia de Málaga, dividida en 12 celemines de 503,09 m².",
  },
  {
    id: "obrada-malaga",
    nombre: "Obrada o aranzada de Málaga",
    provinciaAmbito: "Málaga (viña y arboleda)",
    metrosCuadrados: 4024.72,
    admiteCelemines: false,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Málaga)",
    notas:
      "Medida histórica de viñedo y arbolado en comarcas malagueñas.",
  },
  {
    id: "tahulla-almeria",
    nombre: "Tahúlla (Almería y Sureste)",
    provinciaAmbito: "Almería y regadíos del Sureste",
    metrosCuadrados: 1118.0,
    admiteCelemines: false,
    fuenteHistorica: "R.O. de 9 de diciembre de 1852 (Almería · 1.600 varas cuadradas)",
    notas:
      "Unidad tradicional de tierras de riego en Almería y el levante peninsular.",
  },
];

export function getAgrarianUnit(id: string): AgrarianUnit {
  return UNIDADES_AGRARIAS.find((unit) => unit.id === id) ?? UNIDADES_AGRARIAS[0];
}

export interface AgrarianConversionResult {
  metrosCuadrados: number;
  hectareas: number;
  haEnteras: number;
  areas: number;
  centiareas: number;
}

export function convertTraditionalToMetric(
  unitId: string,
  unidadesPrincipales: number,
  celemines = 0,
  cuartillos = 0,
): AgrarianConversionResult {
  const unit = getAgrarianUnit(unitId);
  const safeMain = Number.isFinite(unidadesPrincipales) ? Math.max(0, unidadesPrincipales) : 0;
  const safeCelemines =
    unit.admiteCelemines && Number.isFinite(celemines) ? Math.max(0, celemines) : 0;
  const safeCuartillos =
    unit.admiteCelemines && Number.isFinite(cuartillos) ? Math.max(0, cuartillos) : 0;

  const totalUnits = safeMain + safeCelemines / 12 + safeCuartillos / 48;
  const metrosCuadrados = totalUnits * unit.metrosCuadrados;
  const hectareas = metrosCuadrados / 10_000;

  const totalRoundedSqm = Math.round(metrosCuadrados * 100) / 100;
  const haEnteras = Math.floor(totalRoundedSqm / 10_000);
  const remAfterHa = totalRoundedSqm - haEnteras * 10_000;
  const areas = Math.floor(remAfterHa / 100);
  const centiareas = Math.round((remAfterHa - areas * 100) * 100) / 100;

  return {
    metrosCuadrados,
    hectareas,
    haEnteras,
    areas,
    centiareas,
  };
}

export interface ReverseTraditionalBreakdown {
  unidadesDecimal: number;
  unidadesEnteras: number;
  celeminesEnteros: number;
  cuartillosDecimal: number;
}

export function convertMetricToTraditional(
  metrosCuadrados: number,
  unitId: string,
): ReverseTraditionalBreakdown {
  const unit = getAgrarianUnit(unitId);
  const safeSqm = Number.isFinite(metrosCuadrados) ? Math.max(0, metrosCuadrados) : 0;
  const unidadesDecimal = safeSqm / unit.metrosCuadrados;

  if (!unit.admiteCelemines) {
    return {
      unidadesDecimal,
      unidadesEnteras: Math.floor(unidadesDecimal),
      celeminesEnteros: 0,
      cuartillosDecimal: 0,
    };
  }

  const unidadesEnteras = Math.floor(unidadesDecimal + 1e-9);
  const remCelemines = Math.max(0, (unidadesDecimal - unidadesEnteras) * 12);
  const celeminesEnteros = Math.min(11, Math.floor(remCelemines + 1e-9));
  const cuartillosDecimal = Math.max(0, (remCelemines - celeminesEnteros) * 4);

  return {
    unidadesDecimal,
    unidadesEnteras,
    celeminesEnteros,
    cuartillosDecimal,
  };
}

export interface CadastralDiscrepancyEvaluation {
  diffSqm: number;
  diffPercent: number;
  tramoHipotecario: "hasta-5" | "entre-5-y-10" | "superior-10";
  orientacionTecnica: string;
}

export function evaluateDiscrepancyWithCatastro(
  escrituraSqm: number,
  catastroSqm: number,
): CadastralDiscrepancyEvaluation | null {
  if (
    !Number.isFinite(escrituraSqm) ||
    !Number.isFinite(catastroSqm) ||
    escrituraSqm <= 0 ||
    catastroSqm <= 0
  ) {
    return null;
  }

  const diffSqm = catastroSqm - escrituraSqm;
  const diffPercent = (Math.abs(diffSqm) / escrituraSqm) * 100;

  if (diffPercent <= 5) {
    return {
      diffSqm,
      diffPercent,
      tramoHipotecario: "hasta-5",
      orientacionTecnica:
        "Diferencia inferior o igual al 5 %: suele admitirse rectificación directa de cabida en escritura, siempre que no existan dudas sobre la identidad de la finca ni invasión de linderos.",
    };
  }

  if (diffPercent <= 10) {
    return {
      diffSqm,
      diffPercent,
      tramoHipotecario: "entre-5-y-10",
      orientacionTecnica:
        "Diferencia entre el 5 % y el 10 %: el artículo 201.3 de la Ley Hipotecaria permite acreditarla con certificación catastral descriptiva y gráfica si Catastro refleja fielmente la realidad física medida.",
    };
  }

  return {
    diffSqm,
    diffPercent,
    tramoHipotecario: "superior-10",
    orientacionTecnica:
      "Diferencia superior al 10 %: requiere expediente hipotecario específico (artículos 199 o 201.1 de la Ley Hipotecaria) o subsanación catastral previa (art. 18.1 TRLCI) con levantamiento topográfico georreferenciado y archivo GML.",
  };
}
