
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ServicesSection } from "@/components/services-section";
import { ProcessPortal } from "@/components/process-portal";
import { CatastroTimeWrapper } from "@/components/catastro-time-wrapper";
import { TechnicalFaq } from "@/components/technical-faq";
import { GoogleReviewsSection } from "@/components/google-reviews-section";
import { HistoricalCartography } from "@/components/historical-cartography";
import { TopographyQuiz } from "@/components/topography-quiz";
import { LeadMagnet } from "@/components/lead-magnet";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Toaster } from "@/components/ui/toaster";
import { GUIAS } from "@/data/guias";
import Link from "next/link";
import {
  Scale,
  Landmark,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Calculator,
  Map,
  TrendingDown,
  ClipboardCheck,
  UserRoundCheck,
  ShieldCheck,
  MapPinned,
} from "lucide-react";

export default function Home() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen font-body selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <ServicesSection />

      {/* ── Sección Calculadoras y GML (Destacados) ── */}
      <section className="py-16 bg-white relative z-20 -mt-10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Calculadora Rústica */}
            <Link href="/herramientas/calculadora-rustica" className="group">
              <div className="bg-emerald-50 border-2 border-emerald-100 hover:border-emerald-500 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col items-center text-center">
                <div className="bg-emerald-500 text-white p-4 rounded-full mb-4 group-hover:scale-110 transition-transform shadow-md">
                  <TrendingDown className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-emerald-950 mb-2">Calculadora Rústica</h3>
                <p className="text-emerald-800/80 text-sm mb-4">Descubre si estás pagando de más en el IBI de tus fincas u olivos en la provincia de Jaén.</p>
                <div className="mt-auto text-emerald-600 font-bold text-sm flex items-center gap-2">
                  Calcular Ahorro <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>

            {/* Calculadora Urbana */}
            <Link href="/herramientas/calculadora" className="group">
              <div className="bg-blue-50 border-2 border-blue-100 hover:border-blue-500 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col items-center text-center">
                <div className="bg-blue-500 text-white p-4 rounded-full mb-4 group-hover:scale-110 transition-transform shadow-md">
                  <Calculator className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-2">Calculadora Urbana</h3>
                <p className="text-blue-800/80 text-sm mb-4">Estimación orientativa basada en el RD 1020/1993 para revisar pisos, solares y naves.</p>
                <div className="mt-auto text-blue-600 font-bold text-sm flex items-center gap-2">
                  Simular Valor <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>

            {/* Conversor GML */}
            <Link href="/herramientas/conversor-gml" className="group">
              <div className="bg-purple-50 border-2 border-purple-100 hover:border-purple-500 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col items-center text-center">
                <div className="bg-purple-500 text-white p-4 rounded-full mb-4 group-hover:scale-110 transition-transform shadow-md">
                  <Map className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-purple-950 mb-2">GML Catastral Gratis</h3>
                <p className="text-purple-800/80 text-sm mb-4">Convierte KML, DXF y SHP a GML para preparar su comprobación en la Sede del Catastro.</p>
                <div className="mt-auto text-purple-600 font-bold text-sm flex items-center gap-2">
                  Crear GML <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </div>
          <p className="mt-8 text-center text-sm text-slate-600">
            ¿Quiere saber qué tipo de IBI aplica su ayuntamiento?{" "}
            <Link href="/ibi" className="font-semibold text-primary underline underline-offset-4">
              Consulte los tipos de IBI de los municipios de Jaén
            </Link>. Si su escritura indica fanegas o cuerdas, utilice el{" "}
            <Link href="/herramientas/conversor-medidas-agrarias" className="font-semibold text-primary underline underline-offset-4">
              conversor de medidas agrarias a metros cuadrados
            </Link>.
          </p>
        </div>
      </section>

      {/* ── Sección Trámites ── */}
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

      <CatastroTimeWrapper />
      <HistoricalCartography />

      {/* Compromisos de servicio verificables */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in-up flex flex-col items-center" style={{ animationDelay: '0.1s' }}>
              <UserRoundCheck className="h-10 w-10 text-accent mb-4" />
              <p className="text-sm uppercase tracking-wider font-semibold">Revisión técnica personal</p>
            </div>
            <div className="animate-fade-in-up flex flex-col items-center" style={{ animationDelay: '0.2s' }}>
              <ClipboardCheck className="h-10 w-10 text-accent mb-4" />
              <p className="text-sm uppercase tracking-wider font-semibold">Alcance y presupuesto previos</p>
            </div>
            <div className="animate-fade-in-up flex flex-col items-center" style={{ animationDelay: '0.3s' }}>
              <ShieldCheck className="h-10 w-10 text-accent mb-4" />
              <p className="text-sm uppercase tracking-wider font-semibold">Datos tratados con privacidad</p>
            </div>
            <div className="animate-fade-in-up flex flex-col items-center" style={{ animationDelay: '0.4s' }}>
              <MapPinned className="h-10 w-10 text-accent mb-4" />
              <p className="text-sm uppercase tracking-wider font-semibold">Servicio en Jaén y Andalucía</p>
            </div>
          </div>
        </div>
      </section>

      <TopographyQuiz />
      <LeadMagnet />

      {/* Guías prácticas orientadas a dudas reales de propietarios */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
              Guías técnicas paso a paso
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-4">
              Soluciones a los problemas más habituales con Catastro, lindes e IBI
            </h2>
            <p className="text-slate-600 text-base md:text-lg">
              Explicaciones claras sobre exceso de metros en el recibo del IBI, diferencias entre escritura y Catastro, invasión de linderos en olivar y validación de archivos GML.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {GUIAS.map((guia) => (
              <Link
                key={guia.slug}
                href={`/guias/${guia.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-accent hover:shadow-md flex flex-col"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Lectura · {guia.tiempoLectura}
                </span>
                <h3 className="mt-2 font-headline text-lg font-bold text-primary group-hover:text-accent transition-colors">
                  {guia.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 flex-1">
                  {guia.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary group-hover:gap-2.5 transition-all">
                  Leer guía completa <ArrowRight className="h-4 w-4 text-accent" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/guias"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary/90"
            >
              Ver todas las guías prácticas
            </Link>
          </div>
        </div>
      </section>

      <TechnicalFaq />
      <GoogleReviewsSection />
      <ProcessPortal />
      <Footer />
      <WhatsAppButton />
      <Toaster />
    </main>
  );
}
