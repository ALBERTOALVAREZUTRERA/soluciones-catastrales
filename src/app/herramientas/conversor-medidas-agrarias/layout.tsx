import { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { HERRAMIENTAS_SEO } from "@/data/herramientas-seo";
import { createPageMetadata, toolJsonLd } from "@/lib/site-config";

const seo = HERRAMIENTAS_SEO["medidas-agrarias"];

const tool = {
  title: "Conversor de cuerdas, fanegas y celemines a m² y hectáreas",
  description:
    "Calcula cuántos metros cuadrados y hectáreas tiene una cuerda de tierra en Jaén, una fanega, un celemín, una aranzada o un marjal según las tablas oficiales de 1852.",
  path: "/herramientas/conversor-medidas-agrarias",
  breadcrumbName: seo.breadcrumbName,
  faqs: seo.faqs,
};

export const metadata: Metadata = createPageMetadata(tool);

export default function ConversorMedidasAgrariasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={toolJsonLd(tool)} />
      {children}
    </>
  );
}
