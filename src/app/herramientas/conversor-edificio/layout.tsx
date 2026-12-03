import { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { HERRAMIENTAS_SEO } from '@/data/herramientas-seo';
import { createPageMetadata, toolJsonLd } from '@/lib/site-config';

const seo = HERRAMIENTAS_SEO['gml-edificio'];

const tool = {
    title: 'Conversor DXF a GML de edificio para Catastro e ICUC gratis',
    description: 'Convierte planos DXF de edificación a formato GML INSPIRE oficial para escrituras de declaración de obra nueva y el Informe Catastral de Ubicación de las Construcciones (ICUC).',
    path: '/herramientas/conversor-edificio',
    breadcrumbName: seo.breadcrumbName,
    faqs: seo.faqs,
};

export const metadata: Metadata = createPageMetadata(tool);

export default function BuildingConverterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <><JsonLd data={toolJsonLd(tool)} />{children}</>;
}
