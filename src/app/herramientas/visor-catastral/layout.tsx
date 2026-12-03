import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { HERRAMIENTAS_SEO } from '@/data/herramientas-seo';
import { createPageMetadata, toolJsonLd } from '@/lib/site-config';

const seo = HERRAMIENTAS_SEO.visor;

const tool = {
    title: 'Visor catastral oficial: mapa de parcelas, ortofoto y referencia',
    description: 'Consulta cualquier parcela catastral de España sobre cartografía oficial del Catastro y ortofoto PNOA. Localiza su referencia catastral y comprueba linderos y superficies.',
    path: '/herramientas/visor-catastral',
    breadcrumbName: seo.breadcrumbName,
    faqs: seo.faqs,
};

export const metadata: Metadata = createPageMetadata(tool);

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <><JsonLd data={toolJsonLd(tool)} />{children}</>;
}
