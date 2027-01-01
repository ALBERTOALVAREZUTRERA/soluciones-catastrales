import Image from "next/image";
import { Landmark } from "lucide-react";

/** Foto real de Alberto, en /public. Con null se muestra el emblema de la marca. */
const FOTO_PROFESIONAL: string | null = null;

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
