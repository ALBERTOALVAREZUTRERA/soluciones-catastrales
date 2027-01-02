import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, Wrench } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";
import { GUIAS, getGuia } from "@/data/guias";
import { getServicio } from "@/data/servicios";
import { PERSONA_JSONLD } from "@/lib/legal-config";
import {
  absoluteUrl,
  createPageMetadata,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_PATH,
} from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIAS.map((guia) => ({ slug: guia.slug }));
}

export async function generateMetadata({ params }: Props) {
  const guia = getGuia((await params).slug);
  if (!guia) return {};
  return createPageMetadata({
    title: guia.title,
    description: guia.description,
    path: `/guias/${guia.slug}`,
  });
}

const h2 = "mt-12 font-headline text-2xl font-bold text-primary";

export default async function GuiaPage({ params }: Props) {
  const guia = getGuia((await params).slug);
  if (!guia) notFound();

  const url = absoluteUrl(`/guias/${guia.slug}`);
  const servicios = guia.serviciosRelacionados
    .map((slug) => getServicio(slug))
    .filter((item) => item !== null);
  const otrasGuias = guia.guiasRelacionadas
    .map((slug) => getGuia(slug))
    .filter((item) => item !== null);

  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-white font-body">
      <Navbar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: guia.title,
              description: guia.description,
              url,
              inLanguage: "es-ES",
              datePublished: guia.publishedAt,
              dateModified: guia.updatedAt,
              image: absoluteUrl(SOCIAL_IMAGE_PATH),
              author: PERSONA_JSONLD,
              publisher: {
                "@id": `${SITE_URL}/#business`,
                name: SITE_NAME,
              },
              mainEntityOfPage: url,
            },
            {
              "@type": "FAQPage",
              mainEntity: guia.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Guías prácticas", item: absoluteUrl("/guias") },
                { "@type": "ListItem", position: 3, name: guia.nombreCorto, item: url },
              ],
            },
          ],
        }}
      />

      <article className="container mx-auto max-w-4xl px-4 pb-20 pt-32 md:px-8">
        <nav aria-label="Ruta de navegación" className="text-sm text-slate-600">
          <Link href="/" className="underline">Inicio</Link> ·{" "}
          <Link href="/guias" className="underline">Guías prácticas</Link> · {guia.nombreCorto}
        </nav>

        <header className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Guía técnica · Lectura {guia.tiempoLectura} · Por Alberto Álvarez Utrera.
          </p>
          <h1 className="mt-2 font-headline text-3xl font-bold text-primary md:text-5xl">
            {guia.title}{/[.?!]$/.test(guia.title) ? "" : "."}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            {guia.resumen}
          </p>
        </header>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl(`Hola, he leído la guía "${guia.nombreCorto}" y quiero consultar mi caso.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#116b40] px-6 py-3 font-bold text-white hover:bg-[#0d5432]"
          >
            Consultar mi caso por WhatsApp
          </a>
          <Link
            href="/presupuesto"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-6 py-3 font-bold text-white"
          >
            Pedir presupuesto previo
          </Link>
        </div>

        {guia.tabla && (
          <>
            <h2 className={h2}>{guia.tabla.titulo}</h2>
            <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={guia.tabla.titulo}>
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm text-slate-700">
                <thead>
                  <tr>
                    {guia.tabla.cabeceras.map((cabecera) => (
                      <th key={cabecera} scope="col" className="border border-slate-200 bg-slate-100 p-3 font-bold text-primary">{cabecera}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {guia.tabla.filas.map((fila) => (
                    <tr key={fila[0]}>
                      {fila.map((celda, index) => (
                        <td key={index} className="border border-slate-200 p-3 align-top">{celda}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <h2 className={h2}>Situaciones habituales en las que aparece este problema.</h2>
        <ul className="mt-4 space-y-3 text-slate-700">
          {guia.sintomas.map((sintoma) => (
            <li key={sintoma} className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>{sintoma}</span>
            </li>
          ))}
        </ul>

        <h2 className={h2}>Procedimiento técnico paso a paso.</h2>
        <div className="mt-5 space-y-4">
          {guia.pasos.map((paso) => (
            <section
              key={paso.titulo}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="font-headline text-lg font-bold text-primary">
                {paso.titulo}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-700">
                {paso.detalle}
              </p>
            </section>
          ))}
        </div>

        {guia.secciones?.map((seccion) => (
          <section key={seccion.titulo}>
            <h2 className={h2}>{seccion.titulo}</h2>
            {seccion.parrafos?.map((parrafo) => (
              <p key={parrafo} className="mt-4 leading-relaxed text-slate-700">{parrafo}</p>
            ))}
            {seccion.lista && (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
                {seccion.lista.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}

        <h2 className={h2}>Documentación necesaria para estudiar el expediente.</h2>
        <ul className="mt-4 space-y-2.5 pl-1 text-slate-700">
          {guia.documentacion.map((doc) => (
            <li key={doc} className="flex items-start gap-3">
              <FileText className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>

        <h2 className={h2}>Herramientas gratuitas para comprobar su inmueble.</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {guia.herramientas.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-accent"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                Herramienta online
              </span>
              <h3 className="mt-1 font-headline text-lg font-bold text-primary group-hover:text-accent">
                {tool.nombre}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{tool.descripcion}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Abrir herramienta <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-primary p-8 text-white">
          <h2 className="font-headline text-2xl font-bold">
            Estudio previo con su referencia catastral.
          </h2>
          <p className="mt-3 text-blue-100 leading-relaxed">
            Indíquenos la referencia catastral o la localización de su finca o vivienda. Analizamos la cartografía, le explicamos el procedimiento aplicable y le facilitamos presupuesto cerrado sin compromiso en Jaén y Andalucía.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+34665890608"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-6 py-3 font-bold text-white"
            >
              Llamar al 665 890 608
            </a>
            <a
              href={whatsappUrl(`Hola, quiero consultar un expediente sobre: ${guia.nombreCorto}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#116b40] px-6 py-3 font-bold text-white hover:bg-[#0d5432]"
            >
              Escribir por WhatsApp
            </a>
            <Link
              href="/#tramites"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/40 px-6 py-3 font-bold text-white"
            >
              Formulario de contacto
            </Link>
          </div>
        </div>

        <h2 className={h2}>Preguntas frecuentes.</h2>
        <div className="mt-4 space-y-6">
          {guia.faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 border-t border-slate-200 pt-10">
          <div>
            <h2 className="font-headline text-xl font-bold text-primary">
              Servicios técnicos relacionados.
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
              {servicios.map((servicio) => (
                <li key={servicio.slug}>
                  <Link href={`/servicios/${servicio.slug}`} className="underline hover:text-accent">
                    {servicio.nombre}
                  </Link>
                  .
                </li>
              ))}
              <li>
                <Link href="/servicios" className="font-semibold underline hover:text-accent">
                  Ver todos los servicios técnicos
                </Link>
                .
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-headline text-xl font-bold text-primary">
              Otras guías relacionadas.
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
              {otrasGuias.map((otra) => (
                <li key={otra.slug}>
                  <Link href={`/guias/${otra.slug}`} className="underline hover:text-accent">
                    {otra.title}
                  </Link>
                  .
                </li>
              ))}
              <li>
                <Link href="/guias" className="font-semibold underline hover:text-accent">
                  Ver todas las guías prácticas
                </Link>
                .
              </li>
            </ul>
          </div>
        </div>

        {guia.fuentes && (
          <>
            <h2 className={h2}>Normativa consultada.</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-slate-700">
              {guia.fuentes.map((fuente) => (
                <li key={fuente.href}>
                  <a href={fuente.href} target="_blank" rel="noopener noreferrer" className="underline">{fuente.nombre}</a>.
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-10 text-sm text-slate-600">
          Información técnica de carácter orientativo conforme a la normativa catastral e hipotecaria vigente. La solución aplicable a cada inmueble requiere revisar su título, su parcela y la ponencia o cartografía oficial correspondiente.
        </p>
      </article>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
