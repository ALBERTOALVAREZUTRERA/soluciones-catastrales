import Link from "next/link";
import { ChevronRight, FileWarning, Hammer, LandPlot, Receipt, Ruler, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";

const PROBLEMAS = [
  { texto: "Mi finca tiene una superficie incorrecta en Catastro.", slug: "subsanacion-discrepancias-catastrales", Icon: Ruler },
  { texto: "Tengo un problema de lindes con un vecino.", slug: "deslinde-y-amojonamiento", Icon: Users },
  { texto: "Creo que estoy pagando demasiado IBI.", slug: "reduccion-ibi", Icon: Receipt },
  { texto: "Necesito medir, segregar o agrupar una finca.", slug: "medicion-de-fincas", Icon: LandPlot },
  { texto: "Tengo una construcción sin declarar.", slug: "declaracion-catastral", Icon: Hammer },
  { texto: "Tengo problemas para inscribir mi propiedad.", slug: "inmatriculacion-expediente-de-dominio", Icon: FileWarning },
];

export function ProblemsSection() {
  return (
    <section id="servicios" className="bg-white py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading title="¿Qué problema necesita resolver?" />
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PROBLEMAS.map(({ texto, slug, Icon }) => (
            <li key={slug}>
              <Link
                href={`/servicios/${slug}`}
                className="group flex h-full min-h-16 items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-accent"
              >
                <Icon className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                <h3 className="flex-1 font-semibold leading-snug text-primary">{texto}</h3>
                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-accent" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Button variant="outline" size="lg" className="mt-6 border-primary/30 font-bold text-primary" asChild>
          <Link href="/servicios#todos-los-servicios">Ver todos los servicios</Link>
        </Button>
      </div>
    </section>
  );
}
