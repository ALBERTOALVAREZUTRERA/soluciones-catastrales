import Link from "next/link";
import { ArrowRight, CheckCircle2, Landmark, Scale } from "lucide-react";

export function TechnicalResolution() {
  return (
    <section id="resolucion-tecnica" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-4 uppercase tracking-tight">
            Resolución Técnica de Expedientes
          </h2>
          <div className="h-1 w-20 bg-accent mx-auto mb-6" />
          <p className="text-muted-foreground text-lg">
            Preparamos la documentación técnica para resolver discrepancias inmobiliarias: levantamientos topográficos, informes y apoyo en expedientes ante Catastro, Ayuntamientos y Registro de la Propiedad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Trámites Registrales */}
          <Link href="/tramites-registrales" className="group">
            <div className="bg-white rounded-2xl border-2 border-slate-200 group-hover:border-primary shadow-lg group-hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
              <div className="bg-primary p-8">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                  <Scale className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Subsanación Registral</h3>
                <p className="text-blue-200/80 text-sm">Registro de la Propiedad y Notarías</p>
              </div>
              <div className="p-8 space-y-3">
                {[
                  "Rectificación de Cabida (Art. 199 LH)",
                  "Expediente Notarial de Rectificación (Art. 201 LH)",
                  "Segregaciones y Agrupaciones",
                  "Declaración de Obra Nueva Registral",
                  "Inmatriculación de Fincas (Art. 203 LH)",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                    {item}
                  </div>
                ))}
                <div className="pt-4 flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all">
                  Ver todos los trámites <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </Link>

          {/* Trámites Catastrales */}
          <Link href="/tramites-catastrales" className="group">
            <div className="bg-white rounded-2xl border-2 border-slate-200 group-hover:border-accent shadow-lg group-hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
              <div className="bg-accent p-8">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                  <Landmark className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Ingeniería Catastral</h3>
                <p className="text-white/70 text-sm">Dirección General del Catastro</p>
              </div>
              <div className="p-8 space-y-3">
                {[
                  "Declaración de Alteración (Modelo 900D)",
                  "Cambio de Titularidad Catastral",
                  "Modificación de Linderos y Superficie",
                  "Obra Nueva ante Catastro",
                  "Segregación, Agrupación y División",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                    {item}
                  </div>
                ))}
                <div className="pt-4 flex items-center gap-2 text-accent font-bold text-sm group-hover:gap-3 transition-all">
                  Ver todos los trámites <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
