import { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { HERRAMIENTAS_SEO } from '@/data/herramientas-seo';
import { createPageMetadata, toolJsonLd } from '@/lib/site-config';

const seo = HERRAMIENTAS_SEO['gml-parcela'];

const tool = {
    title: 'Conversor DXF, KML y SHP a GML de Catastro gratis',
    description: 'Herramienta profesional para convertir planos topográficos DXF, SHP y KML a formato GML INSPIRE v4 para la Validación Gráfica Alternativa (IVGA) de la Sede Electrónica del Catastro.',
    path: '/herramientas/conversor-gml',
    breadcrumbName: seo.breadcrumbName,
    faqs: seo.faqs,
};

export const metadata: Metadata = createPageMetadata(tool);

export default function GmlConverterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <><JsonLd data={toolJsonLd(tool)} />{children}</>;
}
