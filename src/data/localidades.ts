import { LOCALIDADES_A } from "./localidades-a";
import { LOCALIDADES_B } from "./localidades-b";

export const LOCALIDADES_UPDATED_AT = "2027-01-02";
export const LOCALIDADES = [...LOCALIDADES_A, ...LOCALIDADES_B];

export function getLocalidad(slug: string) {
  return LOCALIDADES.find((item) => item.slug === slug) ?? null;
}
