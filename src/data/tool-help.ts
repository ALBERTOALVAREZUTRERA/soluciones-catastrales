import type { ToolSeoKey } from "@/data/herramientas-seo";

export interface ToolHelp {
  title: string;
  text: string;
  whatsappMessage: string;
}

/** Ayuda profesional que se ofrece en cada herramienta gratuita. */
export const TOOL_HELP: Record<ToolSeoKey, ToolHelp> = {
  detector: {
    title: "¿Necesita comprobar una diferencia?",
    text: "Revisamos la ficha y los planos antes de proponer una medición o un trámite ante Catastro.",
    whatsappMessage: "Hola, quiero revisar una diferencia detectada en mi ficha catastral.",
  },
  "gml-parcela": {
    title: "¿Catastro le ha rechazado el GML?",
    text: "Revisamos el archivo, corregimos la geometría y preparamos la validación gráfica. Si hace falta medir la finca, también hacemos el levantamiento.",
    whatsappMessage: "Hola, he usado el generador GML de parcela y necesito ayuda con mi caso.",
  },
  "gml-edificio": {
    title: "¿Necesita el ICUC o declarar una obra nueva?",
    text: "Preparamos el GML del edificio, el informe de ubicación de construcciones y la documentación técnica para la Notaría y el Registro.",
    whatsappMessage: "Hola, he usado el conversor GML de edificio y necesito ayuda con mi caso.",
  },
  calculadora: {
    title: "¿El valor no coincide con el de su recibo?",
    text: "Puede haber un error en la superficie, la antigüedad o la categoría de la construcción. Revisamos los datos de Catastro y, si procede, tramitamos la corrección.",
    whatsappMessage: "Hola, he usado la calculadora de valor catastral y quiero revisar los datos de mi inmueble.",
  },
  "calculadora-rustica": {
    title: "¿Catastro no refleja bien su finca?",
    text: "Revisamos cultivos, superficies y construcciones y, si hay diferencias, preparamos la corrección ante Catastro.",
    whatsappMessage: "Hola, he usado la calculadora rústica y quiero revisar los datos de mi finca.",
  },
  visor: {
    title: "¿Los linderos del mapa no coinciden con la realidad?",
    text: "Medimos la finca, comparamos el resultado con Catastro y la escritura y le indicamos cómo corregir la diferencia.",
    whatsappMessage: "Hola, he consultado mi parcela en el visor y los linderos o la superficie no coinciden.",
  },
  "medidas-agrarias": {
    title: "¿La escritura y Catastro no dicen los mismos metros?",
    text: "Medimos la finca y preparamos la documentación para corregir la superficie en Catastro y en el Registro.",
    whatsappMessage: "Hola, he convertido las medidas de mi escritura y no coinciden con Catastro.",
  },
};

const TOOL_BY_PATH: Record<string, ToolSeoKey> = {
  "/herramientas/detector-errores-catastrales": "detector",
  "/herramientas/conversor-gml": "gml-parcela",
  "/herramientas/conversor-edificio": "gml-edificio",
  "/herramientas/calculadora": "calculadora",
  "/herramientas/calculadora-rustica": "calculadora-rustica",
  "/herramientas/visor-catastral": "visor",
  "/herramientas/ortofotos-historicas": "visor",
  "/herramientas/conversor-medidas-agrarias": "medidas-agrarias",
};

export function toolHelpForPath(pathname: string): ToolHelp | undefined {
  const key = TOOL_BY_PATH[pathname.replace(/\/$/, "")];
  return key && TOOL_HELP[key];
}
