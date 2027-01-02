import Link from "next/link";
import { Landmark } from "lucide-react";
import { LOCALIDADES_MENU } from "@/data/localidades-tipos";
import {
  GOOGLE_BUSINESS_MAPS_URL,
  GOOGLE_BUSINESS_REVIEW_URL,
} from "@/lib/site-config";

const SERVICIOS_PIE = [
  ["Levantamiento topográfico", "levantamiento-topografico"],
  ["Medición de fincas", "medicion-de-fincas"],
  ["Rectificación de cabida", "rectificacion-de-cabida"],
  ["Inmatriculación de fincas", "inmatriculacion-expediente-de-dominio"],
  ["Obra nueva antigua", "obra-nueva-antigua-certificado-antiguedad"],
  ["Representación gráfica alternativa", "representacion-grafica-alternativa"],
  ["Subsanación catastral", "subsanacion-discrepancias-catastrales"],
  ["Revisión de valor e IBI", "revision-valor-catastral-ibi"],
  ["Segregación de fincas", "segregacion-de-fincas"],
  ["Nota simple del Registro", "nota-simple-registro-propiedad"],
  ["Casetas y naves agrarias", "proyecto-caseta-aperos-nave-agraria"],
  ["Valoración agraria", "valoracion-agraria"],
  ["Ordenación de montes", "ordenacion-de-montes"],
  ["Prevención de incendios", "plan-prevencion-incendios-autoproteccion"],
  ["Plan técnico de caza", "plan-tecnico-de-caza"],
].map(([nombre, slug]) => ({ nombre, href: `/servicios/${slug}` }));

const RECURSOS = [
  { nombre: "Todas las herramientas", href: "/herramientas" },
  { nombre: "Detector de errores", href: "/herramientas/detector-errores-catastrales" },
  { nombre: "GML de parcela", href: "/herramientas/conversor-gml" },
  { nombre: "GML de edificio", href: "/herramientas/conversor-edificio" },
  { nombre: "Calculadora urbana", href: "/herramientas/calculadora" },
  { nombre: "Calculadora rústica", href: "/herramientas/calculadora-rustica" },
  { nombre: "Cuerdas y fanegas a m²", href: "/herramientas/conversor-medidas-agrarias" },
  { nombre: "Visor catastral", href: "/herramientas/visor-catastral" },
  { nombre: "Ortofotografías históricas", href: "/herramientas/ortofotos-historicas" },
  { nombre: "Guías prácticas", href: "/guias" },
  { nombre: "Guía gratuita en PDF", href: "/guias#guia-gratuita" },
  { nombre: "Trámites catastrales", href: "/tramites-catastrales" },
  { nombre: "Trámites registrales", href: "/tramites-registrales" },
  { nombre: "Presupuesto paso a paso", href: "/presupuesto" },
];

const LINK = "inline-block py-1.5 underline-offset-4 hover:text-white hover:underline";

function Column({ title, links, children }: { title: string; links: { nombre: string; href: string }[]; children?: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 font-headline text-base font-bold text-white">{title}</h2>
      <ul>
        {links.map(({ nombre, href }) => (
          <li key={href}><Link href={href} className={LINK}>{nombre}</Link></li>
        ))}
        {children}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer id="contacto" className="bg-primary pb-16 pt-10 text-sm text-slate-200 [@media(max-height:480px)]:pb-1">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-8">
          <div className="col-span-2 space-y-2 lg:col-span-1">
            <h2 className="flex items-center gap-2 font-headline text-base font-bold text-white">
              <Landmark className="h-6 w-6 shrink-0 text-emerald-300" aria-hidden="true" />
              Despacho profesional.
            </h2>
            <p>Soluciones Catastrales y Registrales. Alberto Álvarez Utrera, Ingeniero Técnico Forestal.</p>
            <p>Topografía, Catastro, Registro de la Propiedad e informes periciales en Jaén y Andalucía.</p>
            <p>
              <a href={GOOGLE_BUSINESS_MAPS_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
                Calle Nueva nº 5, Andújar (Jaén)
              </a>
              <br />
              Lunes a viernes, de 9:00 a 14:00 y de 17:00 a 20:00.
            </p>
            <Link href="/sobre-mi" className={LINK}>Sobre mí</Link>
          </div>

          <Column title="Servicios." links={SERVICIOS_PIE}>
            <li><Link href="/servicios#todos-los-servicios" className={`${LINK} font-semibold text-emerald-200`}>Ver todos los servicios</Link></li>
          </Column>

          <Column title="Recursos y herramientas." links={RECURSOS}>
            <li>
              <a href="https://www1.sedecatastro.gob.es/Cartografia/mapa.aspx?historica=SI" target="_blank" rel="noopener noreferrer" className={LINK}>
                Cartografía histórica oficial
              </a>
            </li>
          </Column>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="mb-2 font-headline text-base font-bold text-white">Contacto e información legal.</h2>
            <ul className="grid grid-cols-2 gap-x-4 lg:block">
              <li><a href="tel:+34665890608" className={LINK}>+34 665 890 608</a></li>
              <li className="order-first col-span-2">
                <a href="mailto:alberto@solucionescatastrales.app" className={LINK}>alberto@<wbr />solucionescatastrales.app</a>
              </li>
              <li><a href={GOOGLE_BUSINESS_REVIEW_URL} target="_blank" rel="noopener noreferrer" className={LINK}>Dejar reseña en Google</a></li>
              <li>
                <a href="https://www.google.com/preferences/favorites?q=solucionescatastrales.app" target="_blank" rel="noopener noreferrer" className={LINK}>
                  Añadir a favoritos en Google
                </a>
              </li>
              <li><Link href="/legal/aviso-legal" className={LINK}>Aviso legal</Link></li>
              <li><Link href="/legal/privacidad" className={LINK}>Política de privacidad</Link></li>
              <li><Link href="/legal/cookies" className={LINK}>Cookies</Link></li>
              <li><Link href="/legal/terminos" className={LINK}>Términos y condiciones</Link></li>
            </ul>
          </div>
        </div>

        <nav aria-label="Topografía y Catastro por municipio" className="mt-8 flex flex-wrap items-center gap-x-4 border-t border-white/20 pt-4">
          <span className="font-semibold text-white">Topografía y Catastro en:</span>
          {LOCALIDADES_MENU.map(({ nombre, slug }) => (
            <Link key={slug} href={`/topografo-catastro/${slug}`} className={LINK}>{nombre}</Link>
          ))}
        </nav>
        <nav aria-label="IBI por municipio" className="flex flex-wrap items-center gap-x-4">
          <span className="font-semibold text-white">IBI en:</span>
          {LOCALIDADES_MENU.map(({ nombre, slug }) => (
            <Link key={slug} href={`/ibi/${slug}`} className={LINK}>{nombre}</Link>
          ))}
          <Link href="/ibi" className={`${LINK} font-semibold text-emerald-200`}>Los 97 municipios</Link>
        </nav>

        <p className="mt-4 border-t border-white/20 pt-4 text-xs">
          © Soluciones Catastrales y Registrales. Mapas con Leaflet. Iconos de Font Awesome (CC BY 4.0). Datos catastrales de la Sede Electrónica del Catastro (WMS y WFS).
        </p>
      </div>
    </footer>
  );
}
