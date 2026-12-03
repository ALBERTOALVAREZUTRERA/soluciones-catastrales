import Link from "next/link";
import { BookOpen, CheckCircle2, FileCheck2, MapPinned } from "lucide-react";
import { HERRAMIENTAS_SEO, type ToolSeoKey } from "@/data/herramientas-seo";

interface ToolSeoSectionProps {
  toolKey: ToolSeoKey;
}

export function ToolSeoSection({ toolKey }: ToolSeoSectionProps) {
  const content = HERRAMIENTAS_SEO[toolKey];

  return (
    <section
      aria-labelledby={`guia-tecnica-${toolKey}`}
      className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10 space-y-10 text-left"
    >
      <div className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
          <FileCheck2 className="h-4 w-4 text-accent" aria-hidden="true" />
          Criterio técnico y normativo
        </span>
        <h2
          id={`guia-tecnica-${toolKey}`}
          className="font-headline text-2xl font-bold text-primary md:text-3xl"
        >
          {content.heading}
        </h2>
        <p className="text-base leading-relaxed text-slate-700">
          {content.resumenTecnico}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-6">
          <h3 className="font-headline text-lg font-bold text-primary">
            {content.pasosTitulo}
          </h3>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
            {content.pasos.map((paso, index) => (
              <li key={paso} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span>{paso}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-6">
          <h3 className="font-headline text-lg font-bold text-primary">
            {content.casosTitulo}
          </h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
            {content.casos.map((caso) => (
              <li key={caso} className="flex gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{caso}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-5">
          <h3 className="flex items-center gap-2 font-headline text-base font-bold text-primary">
            <FileCheck2 className="h-5 w-5 text-accent" aria-hidden="true" />
            Servicios técnicos relacionados
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {content.enlacesServicios.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-medium text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 p-5">
          <h3 className="flex items-center gap-2 font-headline text-base font-bold text-primary">
            <BookOpen className="h-5 w-5 text-accent" aria-hidden="true" />
            Guías prácticas paso a paso
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {content.enlacesGuias.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-medium text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {content.enlacesLocales && content.enlacesLocales.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="flex items-center gap-2 font-headline text-base font-bold text-primary">
            <MapPinned className="h-5 w-5 text-accent" aria-hidden="true" />
            Consulta rápida de tipos de IBI en municipios de Jaén
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {content.enlacesLocales.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4 border-t border-slate-200 pt-8">
        <h3 className="font-headline text-xl font-bold text-primary">
          Preguntas frecuentes sobre esta herramienta
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {content.faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-5"
            >
              <h4 className="font-bold text-slate-900">{faq.question}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
