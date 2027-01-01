import { normalizeCadastralReference } from "./catastro-reference";

export type RecordData = {
  encontrado: boolean; rc: string; municipio?: string; uso?: string;
  seleccion_aproximada?: boolean; num_inmuebles?: number;
  superficie_parcela?: number; superficie_construida?: number; anio_const?: number;
};
export function checkRecord(data: RecordData, rc: string) {
  if (!data?.encontrado || !data.rc || normalizeCadastralReference(data.rc) !== rc)
    throw new Error("No hemos localizado una ficha que coincida con esta referencia.");
  if (data.seleccion_aproximada || (data.num_inmuebles ?? 1) > 1)
    throw new Error("Hay varios inmuebles. Introduzca los 20 caracteres de la referencia individual.");
}

export const fields = {
  built: "Superficie construida (m²)",
  land: "Superficie de la parcela completa (m²)",
  year: "Año de construcción",
};
export type Field = keyof typeof fields;
export const keys = Object.keys(fields) as Field[];
export type Values = Record<Field, string>;
export const blank: Values = { built: "", land: "", year: "" };
export function fromRecord(d: RecordData): Values {
  const positive = (v?: number) => v && Number.isFinite(v) && v > 0 ? String(v) : "";
  return { built: positive(d.superficie_construida), land: positive(d.superficie_parcela), year: positive(d.anio_const) };
}
const advice = {
  built: "Compare el plano acotado y la ficha por plantas. Compruebe anexos y elementos comunes.",
  land: "Contraste la parcela completa con un levantamiento y compruebe los linderos en el visor.",
  year: "Revise el certificado final de obra y las reformas. La antigüedad efectiva puede ser distinta del año original.",
};
export function compare(record: Values, actual: Values, use: string, annex: string) {
  const checks: { label: string; detail: string; review: boolean }[] = [];
  for (const key of keys) {
    const a = record[key].trim(), b = actual[key].trim();
    if (!b) continue;
    if (!a) throw new Error("Falta el dato catastral para comparar " + fields[key].toLowerCase() + ".");
    const year = key === "year";
    const parse = (s: string) => {
      const n = Number(s.replace(",", "."));
      if (!(year ? /^\d{4}$/.test(s) && n <= new Date().getFullYear() : /^\d{1,10}([.,]\d{1,2})?$/.test(s)) || n <= 0)
        throw new Error("Revise " + fields[key].toLowerCase() + (year ? ". Indique cuatro cifras y un año que no sea futuro." : ". Use un número positivo sin separador de miles y hasta dos decimales."));
      return n;
    };
    const x = parse(a), y = parse(b), diff = Math.round(x * 100) - Math.round(y * 100);
    const fmt = (n: number) => year ? String(n) : n.toLocaleString("es-ES") + " m²";
    const gap = Math.abs(diff) / 100;
    checks.push({ label: fields[key], review: diff !== 0, detail:
      "Catastro: " + fmt(x) + ". Su dato: " + fmt(y) + ". " + (!diff ? "Ambos datos coinciden." :
      (year ? "Diferencia de " + gap + (gap === 1 ? " año. " : " años. ") : "En Catastro figuran " + fmt(gap) + (diff > 0 ? " más. " : " menos. ")) + advice[key]) });
  }
  for (const [label, answer, tip] of [
    ["Uso del inmueble", use, "Contraste el uso declarado con el de cada local y su documentación."],
    ["Construcciones y anexos", annex, "Identifique el anexo que falta o sobra y reúna planos y fotografías fechadas."],
  ]) if (answer === "same" || answer === "different")
    checks.push({label, review: answer === "different", detail: answer === "different" ? "Indica una diferencia. " + tip : "Indica que coincide con la ficha."});
  if (!checks.length) throw new Error("Complete al menos una comparación o responda una pregunta sobre la ficha.");
  return checks;
}
