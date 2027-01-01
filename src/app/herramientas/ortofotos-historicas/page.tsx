import { History } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { CatastroTimeWrapper } from "@/components/catastro-time-wrapper";
import { HistoricalCartography } from "@/components/historical-cartography";
import { ToolHelpCard } from "@/components/shared/tool-help-card";
import { ToolHeader } from "@/components/shared/tool-header";
import { createPageMetadata } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Ortofotografías históricas y parcelario catastral por años",
  description:
    "Compare el parcelario catastral de distintos años y acceda a las ortofotografías históricas de los años 80 y 90. Útil para estudiar lindes, construcciones y cambios en una finca.",
  path: "/herramientas/ortofotos-historicas",
});

export default function OrtofotosHistoricasPage() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-white font-body">
      <Navbar />
      <div className="container mx-auto px-4 pt-10 md:px-8 md:pt-16">
        <ToolHeader
          title="Ortofotografías históricas."
          description="Busque una parcela, compare el parcelario catastral de otros años y consulte las fotografías aéreas antiguas del Catastro."
          Icon={History}
        />
      </div>
      <CatastroTimeWrapper />
      <HistoricalCartography />
      <div className="container mx-auto px-4 py-10 md:px-8">
        <ToolHelpCard tool="visor" />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
