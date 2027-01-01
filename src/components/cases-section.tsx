import Image from "next/image";
import { casosPublicados } from "@/data/casos";
import { SectionHeading } from "@/components/shared/section-heading";

export function CasesSection() {
  const casos = casosPublicados();
  if (casos.length === 0) return null;

  return (
    <section id="casos-resueltos" className="border-t border-slate-200 bg-slate-50 py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading title="Casos reales resueltos.">Expedientes reales, publicados sin datos personales.</SectionHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {casos.map((caso) => (
            <article key={caso.titulo} className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { etiqueta: "Antes.", src: caso.imagenAnterior },
                  { etiqueta: "Después.", src: caso.imagenPosterior },
                ].map(({ etiqueta, src }) => (
                  <figure key={etiqueta}>
                    <Image src={src} alt={`${etiqueta} ${caso.titulo}`} width={400} height={300} sizes="(min-width: 768px) 17vw, 50vw" className="aspect-[4/3] w-full rounded object-cover" />
                    <figcaption className="mt-1 text-xs text-slate-600">{etiqueta}</figcaption>
                  </figure>
                ))}
              </div>
              <h3 className="mt-3 font-semibold text-primary">{caso.titulo}</h3>
              <dl className="mt-2 space-y-2 text-sm text-slate-700">
                <div><dt className="font-semibold">Problema.</dt><dd>{caso.problema}</dd></div>
                <div><dt className="font-semibold">Actuación.</dt><dd>{caso.actuacion}</dd></div>
                <div><dt className="font-semibold">Resultado.</dt><dd>{caso.resultado}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
