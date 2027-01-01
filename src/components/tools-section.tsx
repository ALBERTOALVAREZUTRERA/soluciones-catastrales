import { LayoutGrid } from "lucide-react";
import { HERRAMIENTAS } from "@/data/herramientas";
import { SectionHeading } from "@/components/shared/section-heading";
import { ToolCards } from "@/components/tool-cards";

export function ToolsSection() {
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading title="Herramientas gratuitas.">Sin registro. Los resultados son orientativos.</SectionHeading>
        <ToolCards
          compact
          items={[
            ...HERRAMIENTAS.slice(0, 5),
            {
              nombre: "Todas las herramientas",
              descripcion: "Detector de errores, GML de edificio, medidas agrarias y tipos de IBI.",
              href: "/herramientas",
              Icon: LayoutGrid,
            },
          ]}
        />
      </div>
    </section>
  );
}
