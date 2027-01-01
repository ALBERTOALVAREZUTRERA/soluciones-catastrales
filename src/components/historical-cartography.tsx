
"use client";

import { Globe, FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HistoricalCartography() {
    return (
        <section className="border-y bg-slate-50 py-10 md:py-16">
            <div className="container mx-auto px-4 md:px-8">
                <div>
                    <div className="max-w-3xl space-y-5">
                        <h2 className="text-2xl font-bold text-primary font-headline md:text-3xl">
                            La memoria visual de nuestro territorio.
                        </h2>

                        <div className="space-y-6 text-slate-600 leading-relaxed">
                            <p>
                                A finales de los años 80, el <strong>Centro de Gestión Catastral</strong> elaboró ortofotografías a escala 1:5.000 para casi todo el territorio nacional, creando un registro gráfico sin precedentes.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="p-4 bg-white rounded-lg border border-slate-200">
                                    <Globe className="h-6 w-6 text-accent mb-3" />
                                    <h3 className="font-bold text-primary mb-1">Mosaico COG</h3>
                                    <p className="text-sm">Digitalización y georreferenciación optimizada de 60.000 ortofotografías analógicas.</p>
                                </div>
                                <div className="p-4 bg-white rounded-lg border border-slate-200">
                                    <FileText className="h-6 w-6 text-accent mb-3" />
                                    <h3 className="font-bold text-primary mb-1">Valor Pericial</h3>
                                    <p className="text-sm">Información territorial inédita útil para análisis históricos y estudios periciales.</p>
                                </div>
                            </div>

                            <p className="border-l-4 border-accent pl-4 text-sm">
                                "Este patrimonio permite conservar información territorial que no existía en formato digital, proporcionando una memoria visual de España entre los 80 y los 90."
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-6" asChild>
                                <a href="https://www1.sedecatastro.gob.es/Cartografia/mapa.aspx?historica=SI" target="_blank" rel="noopener noreferrer">
                                    Acceder al Visor Histórico <ArrowRight className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                            <Button variant="outline" className="border-slate-200 text-slate-600 font-bold h-12 px-6 hover:bg-slate-100" asChild>
                                <a href="https://www.catastro.meh.es/ayuda/manual_visor/manual_visor_tematico.pdf" target="_blank" rel="noopener noreferrer">
                                    Ver Resolución DGC
                                </a>
                            </Button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
