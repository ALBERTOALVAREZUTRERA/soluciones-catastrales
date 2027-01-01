import Link from "next/link";
import { normalizeCadastralReference, isValidCadastralReference } from "@/lib/catastro-reference";

export function DetectorLink({ rc }: { rc: string }) {
  const query = isValidCadastralReference(rc) ? { rc: normalizeCadastralReference(rc) } : undefined;
  return <Link prefetch={false} className="inline-block py-2 text-sm font-semibold underline underline-offset-4" href={{ pathname: "/herramientas/detector-errores-catastrales", query }}>Comprobar posibles errores catastrales</Link>;
}
