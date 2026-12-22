import Link from "next/link";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";
import type { ToolSeoKey } from "@/data/herramientas-seo";
import { Calculator, Map as MapIcon, Building2, Trees, MapPin, Scale } from "lucide-react";

interface CrossSellingProps {
    currentTool: ToolSeoKey;
}

const OTHER_TOOLS: ReadonlyArray<{
    key: ToolSeoKey;
    label: string;
    href: string;
    Icon: typeof Calculator;
}> = [
    {
        key: "calculadora",
        label: "Calculadora Catastral Urbana",
        href: "/herramientas/calculadora",
        Icon: Calculator,
    },
    {
        key: "calculadora-rustica",
        label: "Calculadora Rústica y Olivar",
        href: "/herramientas/calculadora-rustica",
        Icon: Trees,
    },
    {
        key: "medidas-agrarias",
        label: "Cuerdas y Fanegas a m²",
        href: "/herramientas/conversor-medidas-agrarias",
        Icon: Scale,
    },
    {
        key: "gml-parcela",
        label: "Generador GML de Parcela",
        href: "/herramientas/conversor-gml",
        Icon: MapIcon,
    },
    {
        key: "gml-edificio",
        label: "Conversor GML de Edificio",
        href: "/herramientas/conversor-edificio",
        Icon: Building2,
    },
    {
        key: "visor",
        label: "Visor Cartográfico Catastral",
        href: "/herramientas/visor-catastral",
        Icon: MapPin,
    },
];

export function CrossSelling({ currentTool }: CrossSellingProps) {
    const visibleTools = OTHER_TOOLS.filter((tool) => tool.key !== currentTool);

    return (
        <div className="pt-16 pb-8 border-t border-slate-200 mt-12 text-center space-y-8">
            <div className="rounded-2xl bg-primary p-8 text-white space-y-4">
                <h2 className="text-2xl font-bold">¿Necesita el trabajo firmado por un técnico?</h2>
                <p className="text-blue-100 max-w-2xl mx-auto">
                    Esta herramienta es gratuita y orientativa. Si Catastro, la Notaría o el Registro le exigen un GML validado, un informe o un levantamiento topográfico, lo preparamos con presupuesto previo.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                        href={whatsappUrl("Hola, he usado las herramientas de la web y necesito un trabajo técnico firmado.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#25D366] px-6 py-3 font-bold text-white"
                    >
                        Pedir presupuesto por WhatsApp
                    </a>
                    <Link
                        href="/#tramites"
                        className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-6 py-3 font-bold text-primary"
                    >
                        Enviar mi caso
                    </Link>
                    <Link
                        href="/servicios"
                        className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
                    >
                        Ver todos los servicios
                    </Link>
                </div>
            </div>

            <div className="space-y-3">
                <h2 className="text-3xl font-bold text-primary">Descubre nuestras Herramientas Técnicas Avanzadas</h2>
                <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                    Utilice el resto de utilidades gratuitas de cartografía, valoración catastral y generación de archivos GML INSPIRE o consulte nuestras{" "}
                    <Link href="/guias" className="font-semibold text-primary underline underline-offset-4 hover:text-accent">
                        guías prácticas de Catastro e IBI
                    </Link>
                    .
                </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
                {visibleTools.map(({ key, label, href, Icon }) => (
                    <Button
                        key={key}
                        variant="outline"
                        size="lg"
                        className="h-14 px-6 border-primary/30 text-primary hover:bg-primary/5 text-base w-full sm:w-auto"
                        asChild
                    >
                        <Link href={href}>
                            <Icon className="mr-2 h-5 w-5 text-accent" />
                            {label}
                        </Link>
                    </Button>
                ))}
            </div>
        </div>
    );
}
