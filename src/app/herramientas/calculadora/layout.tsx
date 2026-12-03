import { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { HERRAMIENTAS_SEO } from '@/data/herramientas-seo';
import { createPageMetadata, toolJsonLd } from '@/lib/site-config';

const seo = HERRAMIENTAS_SEO.calculadora;

const tool = {
    title: 'Calculadora de valor catastral e IBI urbano gratis',
    description: 'Estima el valor catastral de tu inmueble (suelo y construcción según el RD 1020/1993) por referencia catastral. Comprueba si pagas IBI de más y cómo solicitar su revisión.',
    path: '/herramientas/calculadora',
    breadcrumbName: seo.breadcrumbName,
    faqs: seo.faqs,
};

export const metadata: Metadata = createPageMetadata(tool);

export default function CalculadoraLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <><JsonLd data={toolJsonLd(tool)} />{children}</>;
}
