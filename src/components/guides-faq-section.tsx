import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/shared/section-heading";

const GUIAS_DESTACADAS = [
  { slug: "diferencia-metros-escritura-catastro-registro", titulo: "Diferencias de superficie entre la escritura y el Catastro." },
  { slug: "vecino-mueve-linde-catastro-olivar-finca", titulo: "Lindes entre propietarios: qué hacer si el vecino mueve la linde." },
  { slug: "revisar-valor-catastral-recibo-ibi-jaen", titulo: "Cómo comprobar el valor catastral y el recibo del IBI." },
];

const PREGUNTAS = [
  {
    pregunta: "¿Cuánto cuesta corregir un error catastral?",
    respuesta: "Depende de la superficie, del número de fincas, de si hay que medir y del procedimiento que corresponda. Con la referencia catastral y una explicación del problema le damos un presupuesto antes de empezar.",
  },
  {
    pregunta: "¿Qué documentación necesito?",
    respuesta: "Para la primera orientación basta con la referencia catastral y una descripción del problema. Para el expediente suelen hacer falta la escritura, la nota simple, el recibo del IBI y los planos o mediciones que conserve.",
  },
  {
    pregunta: "¿Cuánto tarda un expediente catastral?",
    respuesta: "Son procedimientos lentos, que con frecuencia superan los seis meses. El plazo depende de la Gerencia del Catastro, de la complejidad del caso y de que la documentación esté completa.",
  },
  {
    pregunta: "¿Es necesario medir la finca?",
    respuesta: "No siempre. Un error de uso, antigüedad o titularidad puede corregirse con documentos. Si se discuten la superficie o los linderos, hace falta comprobar la realidad sobre el terreno con una medición georreferenciada.",
  },
];

export function GuidesFaqSection() {
  return (
    <section id="preguntas-frecuentes" className="border-t border-slate-200 bg-white py-10 md:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: PREGUNTAS.map(({ pregunta, respuesta }) => ({
            "@type": "Question",
            name: pregunta,
            acceptedAnswer: { "@type": "Answer", text: respuesta },
          })),
        }}
      />
      <div className="container mx-auto grid gap-10 px-4 md:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading title="Guías destacadas." />
          <ul className="space-y-3">
            {GUIAS_DESTACADAS.map(({ slug, titulo }) => (
              <li key={slug}>
                <Link href={`/guias/${slug}`} className="group flex min-h-14 items-center gap-3 rounded-lg border border-slate-200 p-4 transition-colors hover:border-accent">
                  <h3 className="flex-1 font-semibold leading-snug text-primary">{titulo}</h3>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-accent" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Button variant="outline" className="mt-4 h-11 border-primary/30 font-bold text-primary" asChild>
            <Link href="/guias">Ver todas las guías</Link>
          </Button>
        </div>
        <div>
          <SectionHeading title="Preguntas frecuentes." />
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {PREGUNTAS.map(({ pregunta, respuesta }) => (
              <details key={pregunta} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-semibold text-primary">{pregunta}</h3>
                  <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-4 text-slate-700">{respuesta}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
