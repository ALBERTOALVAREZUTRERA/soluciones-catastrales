import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Map as MapIcon } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { LeadMagnet } from "@/components/lead-magnet";
import { TechnicalFaq } from "@/components/technical-faq";
import { JsonLd } from "@/components/json-ld";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";
import { GUIAS } from "@/data/guias";
import { absoluteUrl, createPageMetadata, SITE_URL } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Guías prácticas de Catastro, lindes, GML y revisión de IBI",
  description:
    "Guías técnicas claras sobre exceso de metros en Catastro, diferencias con la escritura, problemas de lindes en olivar, validación de archivos GML (IVGA), obra nueva (ICUC) y revisión del recibo de IBI.",
  path: "/guias",
});

export default function GuiasIndexPage() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-slate-50 font-body">
      <Navbar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "Guías prácticas de Catastro, lindes, GML y revisión de IBI",
              description:
                "Criterios técnicos y procedimientos para resolver discrepancias catastrales, problemas de cabida, linderos, archivos GML e impuestos inmobiliarios.",
              url: absoluteUrl("/guias"),
              inLanguage: "es-ES",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}/#business` },
              hasPart: GUIAS.map((guia) => ({
                "@type": "Article",
                headline: guia.title,
                url: absoluteUrl(`/guias/${guia.slug}`),
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Guías prácticas", item: absoluteUrl("/guias") },
              ],
            },
          ],
        }}
      />

      <section className="container mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-8">
        <nav aria-label="Ruta de navegación" className="text-sm text-slate-600">
          <Link href="/" className="underline">Inicio</Link> · Guías prácticas
        </nav>

        <header className="mt-6 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
            Ingeniería catastral y registral
          </span>
          <h1 className="mt-4 font-headline text-3xl font-bold text-primary md:text-5xl">
            Guías prácticas de Catastro, linderos, archivos GML e IBI.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-700">
            Respuestas técnicas directas a los problemas más habituales de propietarios, herederos, compradores y profesionales ante la Gerencia del Catastro, notarías y Registros de la Propiedad en Jaén y Andalucía.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GUIAS.map((guia) => (
            <article
              key={guia.slug}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-accent hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Lectura estimada · {guia.tiempoLectura}
              </p>
              <h2 className="mt-2 font-headline text-xl font-bold text-primary">
                <Link href={`/guias/${guia.slug}`} className="hover:text-accent">
                  {guia.title}{/[.?!]$/.test(guia.title) ? "" : "."}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                {guia.description}
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href={`/guias/${guia.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-accent"
                >
                  Consultar procedimiento paso a paso
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h2 className="flex items-center gap-2 font-headline text-2xl font-bold text-primary">
              <Calculator className="h-6 w-6 text-accent" aria-hidden="true" />
              Compruebe primero su inmueble gratis.
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed">
              Antes de iniciar un expediente puede revisar los datos de su parcela en nuestras herramientas gratuitas de valoración catastral, visor oficial y conversión a GML INSPIRE.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/herramientas/calculadora"
                className="rounded-md border border-primary/30 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5"
              >
                Calculadora IBI urbano
              </Link>
              <Link
                href="/herramientas/calculadora-rustica"
                className="rounded-md border border-primary/30 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5"
              >
                Calculadora rústica
              </Link>
              <Link
                href="/herramientas/conversor-gml"
                className="rounded-md border border-primary/30 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5"
              >
                Conversor GML
              </Link>
              <Link
                href="/herramientas/visor-catastral"
                className="rounded-md border border-primary/30 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                  Visor catastral
                </span>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-primary p-8 text-white">
            <h2 className="font-headline text-2xl font-bold">
              ¿Quiere que estudiemos su referencia catastral?
            </h2>
            <p className="mt-3 text-blue-100 leading-relaxed">
              Envíenos la referencia catastral o la ubicación de la finca y una breve explicación del problema. Revisamos la viabilidad técnica y le damos presupuesto cerrado antes de actuar.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl("Hola, he leído las guías de la web y quiero consultar un caso catastral.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#116b40] px-6 py-3 font-bold text-white hover:bg-[#0d5432]"
              >
                Consultar por WhatsApp
              </a>
              <Link
                href="/#tramites"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-6 py-3 font-bold text-white"
              >
                Enviar formulario
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LeadMagnet />
      <TechnicalFaq />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
