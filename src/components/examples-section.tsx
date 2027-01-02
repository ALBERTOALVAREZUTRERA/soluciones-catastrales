import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";

/** Ejemplos explicativos, no expedientes de clientes. Los casos reales van en src/data/casos.ts. */
const EJEMPLOS = [
  {
    titulo: "Catastro atribuye más metros construidos de los reales.",
    problema: "La ficha catastral suma superficie que no existe o que está mal calculada, y el IBI se liquida sobre ese dato.",
    actuacion: "Se mide el inmueble, se compara con la ficha y se comunica la discrepancia a Catastro con planos y fotografías, conforme al artículo 18 de la Ley del Catastro Inmobiliario.",
    resultado: "Si Catastro acepta la corrección, el valor catastral se recalcula y el IBI posterior se liquida sobre la superficie correcta.",
    slug: "subsanacion-discrepancias-catastrales",
  },
  {
    titulo: "La escritura no coincide con Catastro y la firma está parada.",
    problema: "La finca real no encaja con la parcela catastral y la notaría o el Registro piden su representación gráfica.",
    actuacion: "Se hace el levantamiento en ETRS89, se genera el GML y se solicita el informe de validación gráfica (IVGA).",
    resultado: "Con esa documentación puede tramitarse el procedimiento del artículo 199 de la Ley Hipotecaria. La inscripción la decide el registrador.",
    slug: "representacion-grafica-alternativa",
  },
  {
    titulo: "Dos vecinos discuten por el lindero de un olivar.",
    problema: "Han desaparecido los mojones y cada propietario sitúa la linde en un lugar distinto.",
    actuacion: "Se estudian los títulos y la cartografía, se mide con GNSS RTK y se prepara un informe pericial con el lindero que resulta.",
    resultado: "El informe sirve de base para un acuerdo y el replanteo de los mojones. Si no lo hay, puede aportarse en el procedimiento que corresponda.",
    slug: "deslinde-y-amojonamiento",
  },
  {
    titulo: "Hay una nave agrícola sin declarar.",
    problema: "La construcción existe, pero no figura en Catastro ni en el Registro de la Propiedad.",
    actuacion: "Se mide la huella, se genera el GML de edificio, se obtiene el informe de ubicación (ICUC) y se prepara la declaración catastral.",
    resultado: "Catastro incorpora la construcción y el informe queda disponible para la escritura de obra nueva. La situación urbanística se estudia aparte.",
    slug: "informe-catastral-ubicacion-construcciones",
  },
];

export function ExamplesSection() {
  return (
    <section id="ejemplos" className="border-t border-slate-200 bg-slate-50 py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading title="Problemas habituales y cómo se resuelven.">
          Son ejemplos explicativos de trabajos frecuentes en la provincia de Jaén. No describen el expediente de ningún cliente.
        </SectionHeading>
        <div className="grid gap-4 md:grid-cols-2">
          {EJEMPLOS.map(({ titulo, problema, actuacion, resultado, slug }) => (
            <article key={slug} className="rounded-lg border border-slate-200 bg-white p-4 md:p-5">
              <h3 className="font-semibold text-primary">{titulo}</h3>
              <dl className="mt-2 space-y-2 text-sm text-slate-700">
                <div><dt className="font-semibold">Problema inicial.</dt><dd>{problema}</dd></div>
                <div><dt className="font-semibold">Actuación técnica.</dt><dd>{actuacion}</dd></div>
                <div><dt className="font-semibold">Resultado que se busca.</dt><dd>{resultado}</dd></div>
              </dl>
              <Link href={`/servicios/${slug}`} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
                Ver este servicio
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
