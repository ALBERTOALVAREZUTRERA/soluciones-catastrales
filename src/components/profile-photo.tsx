import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Landmark } from "lucide-react";

/** Foto real de Alberto. Mientras no exista el archivo se muestra el emblema de la marca. */
const FOTO = "/images/alberto-alvarez.jpg";
const FOTO_PROFESIONAL = existsSync(join(process.cwd(), "public", FOTO)) ? FOTO : null;

export function ProfilePhoto() {
  return (
    <div className="relative flex h-32 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary md:h-72 md:w-60">
      {FOTO_PROFESIONAL ? (
        <Image
          src={FOTO_PROFESIONAL}
          alt="Alberto Álvarez Utrera, ingeniero técnico forestal."
          fill
          sizes="(min-width: 768px) 240px, 112px"
          className="object-cover"
        />
      ) : (
        <Landmark className="h-12 w-12 text-emerald-300 md:h-20 md:w-20" aria-hidden="true" />
      )}
    </div>
  );
}
