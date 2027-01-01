import Link from "next/link";
import { ClipboardCheck, MapPinned, ShieldCheck, UserRoundCheck } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { ProfilePhoto } from "@/components/profile-photo";
import { Button } from "@/components/ui/button";
import { COLEGIACION } from "@/lib/legal-config";
import { absoluteUrl, createPageMetadata, SITE_URL } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Alberto Álvarez Utrera, ingeniero técnico forestal en Andújar",
  description:
    "Alberto Álvarez Utrera, ingeniero técnico forestal con despacho en Andújar (Jaén). Topografía, Catastro, Registro de la Propiedad e informes periciales.",
  path: "/sobre-mi",
});

// Solo datos acreditados. Formación, experiencia y colegiación se añaden cuando Alberto aporte los justificantes.
const ESPECIALIDADES = [
  { titulo: "Topografía.", texto: "Medición de fincas, planos georreferenciados y replanteo de linderos.", slug: "levantamiento-topografico" },
  { titulo: "Catastro.", texto: "Subsanación de discrepancias, declaraciones y revisión del valor catastral.", slug: "subsanacion-discrepancias-catastrales" },
  { titulo: "Registro de la Propiedad.", texto: "Documentación técnica para rectificar cabida, inmatricular, segregar o agrupar fincas.", slug: "rectificacion-de-cabida" },
  { titulo: "Informes periciales.", texto: "Dictámenes sobre lindes, superficies y valoraciones.", slug: "informe-pericial-topografico" },
];

const COMPROMISOS = [
  { texto: "Revisión técnica personal.", Icon: UserRoundCheck },
  { texto: "Alcance y presupuesto previos.", Icon: ClipboardCheck },
  { texto: "Datos tratados con privacidad.", Icon: ShieldCheck },
  { texto: "Servicio en Jaén y Andalucía.", Icon: MapPinned },
];

export default function SobreMiPage() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-white font-body">
      <Navbar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: absoluteUrl("/sobre-mi"),
          inLanguage: "es-ES",
          mainEntity: {
            "@type": "Person",
            name: "Alberto Álvarez Utrera",
            jobTitle: "Ingeniero técnico forestal",
            url: absoluteUrl("/sobre-mi"),
            worksFor: { "@id": `${SITE_URL}/#business` },
          },
        }}
      />
      <div className="container mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-16">
        <div className="flex flex-col gap-6 sm:flex-row md:items-center md:gap-10">
          <ProfilePhoto />
          <div>
            <h1 className="font-headline text-3xl font-bold text-primary md:text-4xl">Alberto Álvarez Utrera.</h1>
            <p className="mt-1 text-lg font-semibold text-accent">Ingeniero Técnico Forestal.</p>
            {COLEGIACION && <p className="text-slate-700">{COLEGIACION}</p>}
            <p className="mt-4 text-slate-700">
              Tengo el despacho en Andújar y trabajo para propietarios de Jaén y del resto de Andalucía. Mido fincas, corrijo discrepancias con el Catastro y preparo la documentación técnica que piden la Notaría y el Registro de la Propiedad.
            </p>
            <p className="mt-3 text-slate-700">
              Los datos de colegiación figuran en el{" "}
              <Link href="/legal/aviso-legal" className="font-semibold text-primary underline underline-offset-4">aviso legal</Link>.
            </p>
          </div>
        </div>

        <h2 className="mb-4 mt-12 font-headline text-2xl font-bold text-primary">Especialidades.</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ESPECIALIDADES.map(({ titulo, texto, slug }) => (
            <li key={slug}>
              <Link href={`/servicios/${slug}`} className="block h-full rounded-lg border border-slate-200 p-4 hover:border-accent">
                <h3 className="font-semibold text-primary">{titulo}</h3>
                <p className="mt-1 text-sm text-slate-700">{texto}</p>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-12 font-headline text-2xl font-bold text-primary">Cómo trabajo.</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {COMPROMISOS.map(({ texto, Icon }) => (
            <li key={texto} className="flex items-center gap-3 text-slate-700">
              <Icon className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
              {texto}
            </li>
          ))}
        </ul>

        <Button size="lg" className="mt-10 bg-accent font-bold text-white hover:bg-accent/90" asChild>
          <Link href="/#tramites">Consultar mi caso</Link>
        </Button>
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
