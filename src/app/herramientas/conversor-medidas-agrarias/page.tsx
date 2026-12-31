"use client";

import Link from "next/link";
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

          <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 text-slate-700">
            <h2 className="font-headline text-xl font-bold text-primary">Cómo comparar la cabida de una escritura con Catastro.</h2>
            <p>
              Si el título indica 2 hectáreas, 35 áreas y 40 centiáreas, sume 20.000, 3.500 y 40 m².
              La superficie es de 23.540 m². Si la parcela figura en Catastro con 23.700 m², la diferencia es de 160 m².
            </p>
            <p>
              Si el título emplea fanegas, compruebe primero la equivalencia del término municipal.
              Antes de atribuir la diferencia a un lindero, compruebe que compara las mismas parcelas en el{" "}
              <Link className="font-semibold text-primary underline" href="/herramientas/visor-catastral">visor catastral</Link>.
            </p>
          </section>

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
