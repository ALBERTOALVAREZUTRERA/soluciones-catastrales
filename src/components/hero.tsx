import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="hero relative w-full overflow-hidden py-10 md:py-20">
      {/* La foto solo se pinta a partir de 768 px: en móvil no se descarga. */}
      <link rel="preload" as="image" href="/servicios/hero_servicios.webp" media="(min-width: 768px)" />
      <div className="hero-visual absolute inset-0 z-0" aria-hidden="true" />

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="max-w-3xl">
          <h1 className="font-headline text-[1.625rem] font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            Soluciones catastrales, registrales y topográficas en Jaén y Andalucía.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100 md:text-xl">
            Medimos su finca, corregimos discrepancias catastrales y preparamos la documentación técnica necesaria para Notaría y Registro de la Propiedad.
          </p>
          <p className="mt-3 text-sm font-semibold text-emerald-200 md:text-base">
            Alberto Álvarez Utrera. Ingeniero Técnico Forestal.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" className="bg-accent font-bold text-white hover:bg-accent/90" asChild>
              <a href="#tramites">Consultar mi caso</a>
            </Button>
            <Button size="lg" className="bg-white font-bold text-primary hover:bg-slate-100" asChild>
              <Link href="/servicios">Ver servicios</Link>
            </Button>
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-slate-100 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {["Primera orientación sin compromiso.", "Presupuesto previo.", "Atención directa por el técnico."].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
