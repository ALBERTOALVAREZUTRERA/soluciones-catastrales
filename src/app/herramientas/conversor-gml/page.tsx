"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GmlConverter } from "@/components/tools/gml-converter";
import { Toaster } from "@/components/ui/toaster";
import { ToolHeader } from "@/components/shared/tool-header";
import { ToolSeoSection } from "@/components/shared/tool-seo-section";
import { ToolHelpCard } from "@/components/shared/tool-help-card";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { CrossSelling } from "@/components/shared/cross-selling";
import { Map as MapIcon } from "lucide-react";

export default function GmlConverterPage() {
    return (
        <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-slate-50 font-body">
            <Navbar />

            <div className="container mx-auto py-12 px-4">
                <div className="max-w-5xl mx-auto space-y-8">
                    <ToolHeader
                        title="Generador GML de Parcela"
                        description="Transforma planos topográficos DXF, SHP o coordenadas a GML y comprueba el archivo antes de validarlo en la Sede Electrónica del Catastro."
                        Icon={MapIcon}
                    />

                    <div className="w-full">
                        <GmlConverter />
                    </div>

                    <ToolHelpCard tool="gml-parcela" />
                    <ToolSeoSection toolKey="gml-parcela" />
                    <CrossSelling currentTool="gml-parcela" />
                </div>
            </div>

            <Footer />
            <WhatsAppButton />
            <Toaster />
        </main>
    );
}
