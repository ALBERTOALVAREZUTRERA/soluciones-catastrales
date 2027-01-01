"use client";

import Link from "next/link";
import { Landmark, Mail, Phone, MapPin, Star } from "lucide-react";
import { useState, useEffect } from "react";
import {
  GOOGLE_BUSINESS_MAPS_URL,
  GOOGLE_BUSINESS_REVIEW_URL,
} from "@/lib/site-config";

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contacto" className="bg-primary text-white pt-16 pb-8 [@media(max-height:480px)]:pb-1">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Landmark className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold tracking-tight font-headline">
                SOLUCIONES <span className="text-accent">CATASTRALES</span>
              </span>
            </Link>
            <p className="text-gray-300 text-sm">
              Ingeniería técnica especializada en archivos GML, coordinación Catastro-Registro y regularización técnica de la propiedad en Jaén.
            </p>
            <p className="text-xs text-gray-400">
              Atención directa por Alberto Álvarez Utrera.
            </p>
          </div>

          {/* Links */}
          <div>
            <h2 className="text-lg font-bold mb-6 font-headline">Servicios</h2>
            <ul className="space-y-3.5 text-sm text-gray-300">
              <li><Link href="/servicios/levantamiento-topografico" className="hover:text-accent">Levantamientos y planos georreferenciados</Link></li>
              <li><Link href="/servicios/medicion-de-fincas" className="hover:text-accent">Medición de fincas y deslindes</Link></li>
              <li><Link href="/servicios/rectificacion-de-cabida" className="hover:text-accent">Exceso y rectificación de cabida</Link></li>
              <li><Link href="/servicios/inmatriculacion-expediente-de-dominio" className="hover:text-accent">Inmatriculación y expediente de dominio</Link></li>
              <li><Link href="/servicios/obra-nueva-antigua-certificado-antiguedad" className="hover:text-accent">Obra nueva antigua y antigüedad</Link></li>
              <li><Link href="/servicios/ordenacion-de-montes" className="hover:text-accent">Ordenación de montes</Link></li>
              <li><Link href="/servicios/plan-prevencion-incendios-autoproteccion" className="hover:text-accent">Prevención de incendios y autoprotección</Link></li>
              <li><Link href="/servicios/plan-tecnico-de-caza" className="hover:text-accent">Plan técnico de caza</Link></li>
              <li><Link href="/servicios/representacion-grafica-alternativa" className="hover:text-accent">Representación gráfica alternativa e ICUC</Link></li>
              <li><Link href="/servicios/subsanacion-discrepancias-catastrales" className="hover:text-accent">Subsanación de discrepancias catastrales</Link></li>
              <li><Link href="/servicios/revision-valor-catastral-ibi" className="hover:text-accent">Revisión de valor catastral e IBI</Link></li>
              <li><Link href="/servicios/nota-simple-registro-propiedad" className="hover:text-accent">Nota simple del Registro</Link></li>
              <li><Link href="/servicios/proyecto-caseta-aperos-nave-agraria" className="hover:text-accent">Proyectos de casetas y naves agrarias</Link></li>
              <li><Link href="/servicios/valoracion-agraria" className="hover:text-accent">Valoraciones agrarias y periciales</Link></li>
              <li><Link href="/servicios/segregacion-de-fincas" className="hover:text-accent">Segregaciones, servidumbres y caminos</Link></li>
              <li><Link href="/servicios" className="font-semibold text-accent/90 underline decoration-accent/30 hover:text-accent">Ver todos los servicios técnicos</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h2 className="text-lg font-bold mb-6 font-headline">Recursos y Herramientas</h2>
            <ul className="space-y-3.5 text-sm text-gray-300">
              <li><Link href="/guias" className="font-semibold text-accent/90 underline decoration-accent/30 hover:text-accent">Guías prácticas de Catastro e IBI</Link></li>
              <li><Link href="/herramientas/conversor-gml" className="hover:text-accent">Conversor GML de parcela</Link></li>
              <li><Link href="/herramientas/conversor-edificio" className="hover:text-accent">Conversor GML de edificio (ICUC)</Link></li>
              <li><Link href="/herramientas/calculadora" className="hover:text-accent">Calculadora de IBI urbano</Link></li>
              <li><Link href="/herramientas/calculadora-rustica" className="hover:text-accent">Calculadora de IBI rústico y olivar</Link></li>
              <li><Link href="/herramientas/conversor-medidas-agrarias" className="hover:text-accent">Conversor de cuerdas y fanegas a m²</Link></li>
              <li><Link href="/herramientas/detector-errores-catastrales" className="hover:text-accent">Detector de errores catastrales</Link></li>
                        <li><Link href="/herramientas/visor-catastral" className="hover:text-accent">Visor cartográfico catastral</Link></li>
              <li><Link href="/ibi" className="hover:text-accent">Tipos de IBI por municipio en Jaén</Link></li>
              <li><Link href="/tramites-catastrales" className="hover:text-accent">Trámites catastrales</Link></li>
              <li><Link href="/tramites-registrales" className="hover:text-accent">Trámites registrales</Link></li>
              <li><a href="/descargas/guia-supervivencia-catastral.pdf" download className="hover:text-accent">Guía catastral en PDF</a></li>
              <li><a href="https://www1.sedecatastro.gob.es/Cartografia/mapa.aspx?historica=SI" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Visor Cartografía Histórica</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-lg font-bold mb-6 font-headline">Contacto</h2>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-accent" />
                <a
                  href={GOOGLE_BUSINESS_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  Calle Nueva nº 5, Andújar (Jaén)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent" />
                <a href="tel:+34665890608" className="hover:text-accent">+34 665 890 608</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <a href="mailto:alberto@solucionescatastrales.app" className="hover:text-accent text-xs sm:text-sm break-all">
                  alberto@solucionescatastrales.app
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Star className="h-5 w-5 text-accent shrink-0" />
                <a
                  href={GOOGLE_BUSINESS_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent font-medium text-accent/90 underline decoration-accent/30"
                >
                  Dejar reseña en Google
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 pb-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-gray-300">
          <span className="font-semibold text-accent">IBI y topografía en Jaén:</span>
          <Link href="/ibi/andujar" className="hover:text-accent hover:underline">Andújar</Link>
          <span aria-hidden="true">·</span>
          <Link href="/ibi/jaen" className="hover:text-accent hover:underline">Jaén</Link>
          <span aria-hidden="true">·</span>
          <Link href="/ibi/linares" className="hover:text-accent hover:underline">Linares</Link>
          <span aria-hidden="true">·</span>
          <Link href="/ibi/ubeda" className="hover:text-accent hover:underline">Úbeda</Link>
          <span aria-hidden="true">·</span>
          <Link href="/ibi/martos" className="hover:text-accent hover:underline">Martos</Link>
          <span aria-hidden="true">·</span>
          <Link href="/ibi/alcala-la-real" className="hover:text-accent hover:underline">Alcalá la Real</Link>
          <span aria-hidden="true">·</span>
          <Link href="/ibi/bailen" className="hover:text-accent hover:underline">Bailén</Link>
          <span aria-hidden="true">·</span>
          <Link href="/ibi/baeza" className="hover:text-accent hover:underline">Baeza</Link>
          <span aria-hidden="true">·</span>
          <Link href="/ibi" className="font-semibold text-accent/90 underline decoration-accent/30 hover:text-accent">Los 97 municipios</Link>
        </div>

        <div className="border-t border-white/10 pt-8 mt-6 text-center text-sm text-gray-400">
          <p>© {year || "..."} SOLUCIONES CATASTRALES. Todos los derechos reservados. Alberto Álvarez - Ingeniero Técnico Forestal.</p>
          <p className="mt-2 text-[10px] opacity-40 italic tracking-wider uppercase">
            Plataforma técnica diseñada y desarrollada por Alberto Álvarez Utrera
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[10px] opacity-60 uppercase tracking-tighter decoration-accent/30 underline-offset-4">
            <Link href="/legal/aviso-legal" className="hover:text-accent hover:underline">Aviso Legal</Link>
            <Link href="/legal/privacidad" className="hover:text-accent hover:underline">Política de Privacidad</Link>
            <Link href="/legal/cookies" className="hover:text-accent hover:underline">Cookies</Link>
            <Link href="/legal/terminos" className="hover:text-accent hover:underline">Términos y Condiciones</Link>
          </div>
          <a
            href="https://www.google.com/preferences/favorites?q=solucionescatastrales.app"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mt-6 flex min-h-12 w-fit max-w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-bold leading-snug text-primary shadow-sm transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
          >
            <Star aria-hidden="true" className="h-5 w-5 shrink-0 fill-current text-accent" />
            <span>
              Añádenos a tus favoritos en Google.
              <span className="sr-only"> Se abre en una pestaña nueva.</span>
            </span>
          </a>
          <div className="mt-6 pt-6 [@media(max-height:480px)]:mt-2 [@media(max-height:480px)]:pt-2 border-t border-white/5 text-[9px] opacity-30 flex flex-col items-center gap-1">
            <p>SOFTWARE MAPA POR LEAFLET. ICONOS POR FONT AWESOME (CC BY 4.0).</p>
            <p>ACCESO A DATOS CATASTRALES VÍA SEDE ELECTRÓNICA DEL CATASTRO (WMS/WFS).</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
