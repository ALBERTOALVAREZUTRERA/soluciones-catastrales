import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { ToolCards } from "@/components/tool-cards";
import { HERRAMIENTAS } from "@/data/herramientas";
import { absoluteUrl, createPageMetadata } from "@/lib/site-config";

const TITLE = "Herramientas gratuitas de Catastro, GML e IBI";
const DESCRIPTION =
  "Visor catastral, conversores GML de parcela y edificio, calculadoras de valor catastral, detector de errores, medidas agrarias y ortofotografías históricas. Gratis y sin registro.";

export const metadata = createPageMetadata({ title: TITLE, description: DESCRIPTION, path: "/herramientas" });

export default function HerramientasPage() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-slate-50 font-body">
      <Navbar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: absoluteUrl("/herramientas"),
          inLanguage: "es-ES",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: HERRAMIENTAS.map((herramienta, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: herramienta.nombre,
              url: absoluteUrl(herramienta.href),
            })),
          },
        }}
      />
      <div className="container mx-auto px-4 py-10 md:px-8 md:py-16">
        <h1 className="font-headline text-3xl font-bold text-primary md:text-4xl">Herramientas gratuitas de Catastro, GML e IBI.</h1>
        <p className="mb-8 mt-3 max-w-3xl text-slate-700">
          Puede usarlas sin registrarse. Los resultados son orientativos: si Catastro, la Notaría o el Registro le exigen un documento firmado, hay que prepararlo con los datos reales de la finca.
        </p>
        <ToolCards items={HERRAMIENTAS} />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
