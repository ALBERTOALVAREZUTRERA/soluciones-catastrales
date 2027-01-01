import Link from "next/link";
import { normalizeCadastralReference, isValidCadastralReference } from "@/lib/catastro-reference";

export function DetectorLink({ rc }: { rc: string }) {
  const suffix = isValidCadastralReference(rc) ? "?rc=" + normalizeCadastralReference(rc) : "";
  return <Link prefetch={false} className="inline-block py-2 text-sm font-semibold underline underline-offset-4" href={"/herramientas/detector-errores-catastrales" + suffix}>Comprobar posibles errores catastrales</Link>;
}
