import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";
import { getGuia } from "@/data/guias";
import { LOCALIDADES, getLocalidad } from "@/data/localidades";
import { getServicio } from "@/data/servicios";
import { CREDENCIAL } from "@/lib/legal-config";
import { absoluteUrl, createPageMetadata, SITE_URL } from "@/lib/site-config";

type Props = { params: Promise<{ municipio: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALIDADES.map((item) => ({ municipio: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const item = getLocalidad((await params).municipio);
  if (!item) return {};
  return createPageMetadata({
    title: item.title,
    description: item.description,
    path: `/topografo-catastro/${item.slug}`,
  });
}

const h2 = "mt-12 font-headline text-2xl font-bold text-primary";
const enlace = "underline underline-offset-4";

export default async function LocalidadPage({ params }: Props) {
  const item = getLocalidad((await params).municipio);
  if (!item) notFound();
  const url = absoluteUrl(`/topografo-catastro/${item.slug}`);
  const servicios = item.servicios.map((slug) => getServicio(slug)).filter((servicio) => servicio !== null);
  const guias = item.guias.map((slug) => getGuia(slug)).filter((guia) => guia !== null);

  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-white font-body">
      <Navbar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: item.title,
              description: item.description,
              url,
              serviceType: "Topografía, Catastro y Registro de la Propiedad",
              provider: { "@type": "ProfessionalService", "@id": `${SITE_URL}/#business` },
              areaServed: {
                "@type": "City",
                name: item.nombre,
                containedInPlace: { "@type": "AdministrativeArea", name: "Provincia de Jaén" },
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: item.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Servicios", item: absoluteUrl("/servicios") },
                { "@type": "ListItem", position: 3, name: item.nombre, item: url },
              ],
            },
          ],
        }}
      />
      <article className="container mx-auto max-w-4xl px-4 pb-20 pt-32 md:px-8">
        <nav aria-label="Ruta de navegación" className="text-sm text-slate-600">
          <Link href="/" className="underline">Inicio</Link> ·{" "}
          <Link href="/servicios" className="underline">Servicios</Link> · {item.nombre}
        </nav>

        <h1 className="mt-4 font-headline text-3xl font-bold text-primary md:text-5xl">{item.title}.</h1>
        <p className="mt-3 text-sm font-semibold text-accent">Alberto Álvarez Utrera. {CREDENCIAL}</p>
        {item.intro.map((parrafo) => (
          <p key={parrafo} className="mt-5 text-lg leading-relaxed text-slate-700">{parrafo}</p>
        ))}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/presupuesto" className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-6 py-3 font-bold text-white">
            Pedir presupuesto
          </Link>
          <a
            href={whatsappUrl(`Hola, quiero consultar un trabajo de topografía o Catastro en ${item.nombre}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#116b40] px-6 py-3 font-bold text-white hover:bg-[#0d5432]"
          >
            Consultar por WhatsApp
          </a>
        </div>

        {item.secciones.map((seccion) => (
          <section key={seccion.titulo}>
            <h2 className={h2}>{seccion.titulo}</h2>
            {seccion.parrafos?.map((parrafo) => (
              <p key={parrafo} className="mt-4 leading-relaxed text-slate-700">{parrafo}</p>
            ))}
            {seccion.lista && (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
                {seccion.lista.map((texto) => <li key={texto}>{texto}</li>)}
              </ul>
            )}
          </section>
        ))}

        <h2 className={h2}>Preguntas frecuentes.</h2>
        <div className="mt-4 space-y-6">
          {item.faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-headline text-xl font-bold text-primary">Servicios.</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
              {servicios.map((servicio) => (
                <li key={servicio.slug}><Link href={`/servicios/${servicio.slug}`} className={enlace}>{servicio.nombre}</Link>.</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-headline text-xl font-bold text-primary">Herramientas y guías gratuitas.</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
              <li><Link href={`/ibi/${item.slug}`} className={enlace}>Tipo de IBI y revisión catastral en {item.nombre}</Link>.</li>
              <li><Link href="/herramientas/detector-errores-catastrales" className={enlace}>Detector de errores catastrales</Link>.</li>
              <li><Link href="/herramientas/visor-catastral" className={enlace}>Visor catastral</Link>.</li>
              {guias.map((guia) => (
                <li key={guia.slug}><Link href={`/guias/${guia.slug}`} className={enlace}>{guia.nombreCorto}</Link>.</li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-12 font-headline text-xl font-bold text-primary">Otros municipios.</h2>
        <ul className="mt-3 flex flex-wrap gap-x-4 text-sm">
          {LOCALIDADES.filter((otra) => otra.slug !== item.slug).map((otra) => (
            <li key={otra.slug}><Link href={`/topografo-catastro/${otra.slug}`} className="inline-block py-1.5 underline">{otra.nombre}</Link></li>
          ))}
        </ul>
      </article>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
