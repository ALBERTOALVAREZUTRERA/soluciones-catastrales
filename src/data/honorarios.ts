/** Asistente de /presupuesto: necesidades, factores del precio e importes «desde». */
export type Propiedad = "rustica" | "urbana";

export const NECESIDADES = [
  {
    id: "escritura",
    texto: "Vender/Heredar (El Notario pide GML)",
    factores: ["Superficie y número de parcelas colindantes.", "Necesidad de informe de validación gráfica (IVGA).", "Diferencia entre escritura, Catastro y realidad."],
  },
  {
    id: "linderos",
    texto: "Discrepancia de linderos con un vecino o Catastro",
    factores: ["Longitud del lindero y número de colindantes.", "Títulos, mojones y cartografía que haya que estudiar.", "Necesidad de informe pericial o de validación gráfica (IVGA)."],
  },
  {
    id: "ibi",
    texto: "Me cobran un IBI excesivo",
    factores: ["Número de inmuebles y de construcciones.", "Necesidad de medir en campo.", "Alcance del expediente ante Catastro."],
  },
  {
    id: "segregacion",
    texto: "Quiero Segregar o Dividir la parcela",
    factores: ["Superficie y número de fincas resultantes.", "Número de parcelas colindantes.", "Licencia municipal y validación gráfica (IVGA)."],
  },
  {
    id: "notificacion",
    texto: "He recibido una notificación/requerimiento",
    factores: ["Tipo de procedimiento y plazo que quede.", "Necesidad de medir en campo.", "Documentación que haya que preparar."],
  },
  {
    id: "medicion",
    texto: "Necesito medirla o saber dónde están los hitos (Topografía)",
    factores: ["Superficie, relieve y vegetación.", "Número de linderos y de puntos que haya que marcar.", "Plano, certificado o archivo que necesite."],
  },
] as const;

export type NecesidadId = (typeof NECESIDADES)[number]["id"];

/**
 * Honorarios mínimos en euros, sin IVA. Los fija Alberto. Con null, el asistente
 * muestra de qué depende el precio, sin importe.
 */
export const HONORARIOS_DESDE: Record<NecesidadId, Record<Propiedad, number | null>> = {
  escritura: { rustica: null, urbana: null },
  linderos: { rustica: null, urbana: null },
  ibi: { rustica: null, urbana: null },
  segregacion: { rustica: null, urbana: null },
  notificacion: { rustica: null, urbana: null },
  medicion: { rustica: null, urbana: null },
};
