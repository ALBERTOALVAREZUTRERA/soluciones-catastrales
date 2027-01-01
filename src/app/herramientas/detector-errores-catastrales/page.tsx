import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ToolHelpCard } from "@/components/shared/tool-help-card";
import { ToolSeoSection } from "@/components/shared/tool-seo-section";
import { JsonLd } from "@/components/json-ld";
import { HERRAMIENTAS_SEO } from "@/data/herramientas-seo";
import { createPageMetadata, toolJsonLd } from "@/lib/site-config";
import Detector from "./detector";

const tool = {
  breadcrumbName: HERRAMIENTAS_SEO.detector.breadcrumbName,
  faqs: HERRAMIENTAS_SEO.detector.faqs,
  title: "Detector gratuito de errores catastrales.",
  description: "Compare la superficie, el uso y la antigüedad de su inmueble con la ficha catastral. Obtenga una revisión orientativa gratuita y pasos concretos para comprobar las diferencias.",
  path: "/herramientas/detector-errores-catastrales",
};
export const metadata = createPageMetadata(tool);

export default function Page() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-slate-50 text-slate-900">
      <JsonLd data={toolJsonLd(tool)} />
      <div className="print:hidden"><Navbar /></div>
      <div className="relative overflow-hidden bg-primary pb-20 pt-32 text-white print:bg-white print:py-4 print:text-black">
        <svg aria-hidden="true" viewBox="0 0 400 240" className="absolute right-0 top-16 hidden h-64 opacity-60 lg:block print:hidden" fill="none" stroke="#75b6bc">
          <path d="M0 64L167 8L318 53L404 16M38 52L91 244M105 29L130 99L50 126M158 12L194 95L331 58L385 240M0 211L180 156L254 240M198 204L401 115M271 0L295 60M339 86L400 63M104 0L192 235"/>
          <path d="M194 95L331 58L355 135L218 174Z" fill="#efb74b" fillOpacity=".28" stroke="#ffda83" strokeWidth="3"/>
          {[[194,95],[331,58],[355,135],[218,174]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="#fff"/>)}
        </svg>
        <div className="relative mx-auto max-w-5xl px-5">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-300">Herramienta gratuita · Sin registro.</p>
          <h1 className="mt-4 max-w-2xl font-headline text-4xl font-bold md:text-5xl">Detector de errores catastrales.</h1>
          <p className="mt-4 max-w-xl leading-7">Compare la ficha del Catastro con sus planos y documentos. Identifique qué datos conviene revisar antes de iniciar un trámite.</p>
        </div>
      </div>
      <Detector />
      <div className="print:hidden">
        <div className="mx-auto max-w-5xl px-5 pb-12">
          <ToolHelpCard tool="detector" />
          <ToolSeoSection toolKey="detector" />
        </div>
        <Footer />
      </div>
    </main>
  );
}
