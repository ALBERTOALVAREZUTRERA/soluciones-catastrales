"use client";

import { Scale } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Toaster } from "@/components/ui/toaster";
import { ToolHeader } from "@/components/shared/tool-header";
import { ToolSeoSection } from "@/components/shared/tool-seo-section";
import { ToolHelpCard } from "@/components/shared/tool-help-card";
import { CrossSelling } from "@/components/shared/cross-selling";
import { AgrarianConverter } from "@/components/tools/agrarian-converter";

export default function ConversorMedidasAgrariasPage() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-slate-50 font-body">
      <Navbar />

      <div className="container mx-auto py-12 px-4">
        <div className="max-w-5xl mx-auto space-y-8">
          <ToolHeader
            title="Conversor de Cuerdas, Fanegas y Celemines a m²"
            description="Pasa al instante medidas agrarias antiguas de escrituras de Jaén, Andalucía y Marco Real a metros cuadrados y hectáreas, y compáralas con la superficie de Catastro."
            Icon={Scale}
          />

          <AgrarianConverter />

          <ToolHelpCard tool="medidas-agrarias" />
          <ToolSeoSection toolKey="medidas-agrarias" />
          <CrossSelling currentTool="medidas-agrarias" />
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
      <Toaster />
    </main>
  );
}
