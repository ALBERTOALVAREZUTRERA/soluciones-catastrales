import { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site-config'
import { IBI_MUNICIPIOS } from '@/lib/ibi-municipios'
import { SERVICIOS } from '@/data/servicios'
import { LOCALIDADES, LOCALIDADES_UPDATED_AT } from '@/data/localidades'
import { GUIAS } from '@/data/guias'
import { JAEN_MUNICIPAL_IBI_VERIFIED_ON } from '@/data/cadastral-municipal-ibi'

const SITE_UPDATED_AT = new Date('2026-12-03T09:00:00Z')
const SERVICES_UPDATED_AT = new Date('2026-11-11T09:00:00Z')
const CONTENT_UPDATED_AT = new Date('2026-12-30T00:00:00Z')
const REVIEW_UPDATED_AT = new Date('2027-01-01T09:00:00Z')
const HOME_UPDATED_AT = new Date('2027-01-02T12:00:00Z')
const IBI_UPDATED_AT = new Date(Math.max(
    REVIEW_UPDATED_AT.getTime(),
    Date.parse(`${JAEN_MUNICIPAL_IBI_VERIFIED_ON}T09:00:00Z`),
))
const LEGAL_UPDATED_AT = new Date('2026-08-01T09:00:00Z')

const FEATURED_IBI_SLUGS = new Set([
    'andujar',
    'jaen',
    'linares',
    'ubeda',
    'martos',
    'alcala-la-real',
    'bailen',
    'baeza',
    'la-carolina',
    'jodar',
    'mancha-real',
    'torredonjimeno',
    'torredelcampo',
    'villacarrillo',
    'cazorla',
])

export default function sitemap(): MetadataRoute.Sitemap {
    const pages: Array<{
        path: string
        priority: number
        changeFreq: MetadataRoute.Sitemap[0]['changeFrequency']
        lastModified: Date
    }> = [
        // Página principal
        { path: '',                                     priority: 1.0,  changeFreq: 'weekly',  lastModified: HOME_UPDATED_AT },
        // Servicios y trámites
        { path: '/servicios',                           priority: 0.9,  changeFreq: 'weekly',  lastModified: HOME_UPDATED_AT },
        ...SERVICIOS.map((servicio) => ({
            path: `/servicios/${servicio.slug}`,
            priority: 0.85,
            changeFreq: 'monthly' as const,
            lastModified: servicio.updatedAt ? new Date(`${servicio.updatedAt}T09:00:00Z`) : SERVICES_UPDATED_AT,
        })),
        // Topografía y Catastro por municipio
        ...LOCALIDADES.map((item) => ({
            path: `/topografo-catastro/${item.slug}`,
            priority: 0.85,
            changeFreq: 'monthly' as const,
            lastModified: new Date(`${LOCALIDADES_UPDATED_AT}T09:00:00Z`),
        })),
        { path: '/tramites-registrales',                priority: 0.9,  changeFreq: 'monthly', lastModified: new Date('2026-12-22T09:00:00Z') },
        { path: '/tramites-catastrales',                priority: 0.9,  changeFreq: 'monthly', lastModified: new Date('2026-12-22T09:00:00Z') },
        { path: '/sobre-mi',                            priority: 0.8,  changeFreq: 'monthly', lastModified: HOME_UPDATED_AT },
        { path: '/presupuesto',                         priority: 0.8,  changeFreq: 'monthly', lastModified: HOME_UPDATED_AT },
        // Guías técnicas orientadas al problema del propietario
        { path: '/guias',                               priority: 0.9,  changeFreq: 'weekly',  lastModified: HOME_UPDATED_AT },
        ...GUIAS.map((guia) => ({
            path: `/guias/${guia.slug}`,
            priority: 0.85,
            changeFreq: 'monthly' as const,
            lastModified: new Date(`${guia.updatedAt}T09:00:00Z`),
        })),
        // Herramientas (alto valor SEO — tráfico orgánico nacional y local)
        { path: '/herramientas',                        priority: 0.9,  changeFreq: 'monthly', lastModified: HOME_UPDATED_AT },
        { path: '/herramientas/ortofotos-historicas',   priority: 0.85, changeFreq: 'monthly', lastModified: HOME_UPDATED_AT },
        { path: '/herramientas/conversor-gml',          priority: 0.95, changeFreq: 'weekly',  lastModified: SITE_UPDATED_AT },
        { path: '/herramientas/calculadora',            priority: 0.95, changeFreq: 'weekly',  lastModified: REVIEW_UPDATED_AT },
        { path: '/herramientas/conversor-edificio',     priority: 0.9,  changeFreq: 'weekly',  lastModified: SITE_UPDATED_AT },
        { path: '/herramientas/calculadora-rustica',    priority: 0.9,  changeFreq: 'weekly',  lastModified: REVIEW_UPDATED_AT },
        { path: '/herramientas/conversor-medidas-agrarias', priority: 0.92, changeFreq: 'weekly', lastModified: CONTENT_UPDATED_AT },
        { path: '/herramientas/detector-errores-catastrales', priority: 0.9, changeFreq: 'monthly', lastModified: new Date('2027-01-01T10:00:00Z') },
        { path: '/herramientas/visor-catastral',        priority: 0.88, changeFreq: 'weekly',  lastModified: SITE_UPDATED_AT },
        // IBI por municipio (captación local en Jaén)
        { path: '/ibi',                                 priority: 0.88, changeFreq: 'monthly', lastModified: IBI_UPDATED_AT },
        ...IBI_MUNICIPIOS.map((item) => ({
            path: `/ibi/${item.slug}`,
            priority: FEATURED_IBI_SLUGS.has(item.slug) ? 0.82 : 0.72,
            changeFreq: (FEATURED_IBI_SLUGS.has(item.slug) ? 'monthly' : 'yearly') as MetadataRoute.Sitemap[0]['changeFrequency'],
            lastModified: IBI_UPDATED_AT,
        })),
        // Legales (baja prioridad)
        { path: '/legal/aviso-legal',                   priority: 0.3,  changeFreq: 'yearly',  lastModified: LEGAL_UPDATED_AT },
        { path: '/legal/privacidad',                    priority: 0.3,  changeFreq: 'yearly',  lastModified: CONTENT_UPDATED_AT },
        { path: '/legal/cookies',                       priority: 0.3,  changeFreq: 'yearly',  lastModified: CONTENT_UPDATED_AT },
        { path: '/legal/terminos',                      priority: 0.3,  changeFreq: 'yearly',  lastModified: LEGAL_UPDATED_AT },
    ]

    return pages.map(({ path, priority, changeFreq, lastModified }) => ({
        url: absoluteUrl(path || '/'),
        lastModified,
        changeFrequency: changeFreq,
        priority,
    }))
}
