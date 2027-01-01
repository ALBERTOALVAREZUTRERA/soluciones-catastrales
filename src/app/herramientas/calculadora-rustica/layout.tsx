import { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { HERRAMIENTAS_SEO } from '@/data/herramientas-seo';
import { createPageMetadata, toolJsonLd } from '@/lib/site-config';

const seo = HERRAMIENTAS_SEO['calculadora-rustica'];

const tool = {
    title: 'Calculadora de valor catastral e IBI rústico (olivar y fincas)',
    description: 'Obtenga una estimación orientativa del valor catastral y la cuota de IBI de fincas rústicas, olivar y construcciones agrarias en Jaén y Andalucía.',
    path: '/herramientas/calculadora-rustica',
    breadcrumbName: seo.breadcrumbName,
    faqs: seo.faqs,
};

export const metadata: Metadata = createPageMetadata(tool);

export default function CalculadoraRusticaLayout({ children }: { children: React.ReactNode }) {
    return <><JsonLd data={toolJsonLd(tool)} />{children}</>;
}
