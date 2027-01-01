"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Landmark, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { casosPublicados } from "@/data/casos";

type NavLink = { name: string; href: string };
type NavEntry = NavLink | { name: string; items: NavLink[] };

const NAVIGATION: NavEntry[] = [
  { name: "Inicio", href: "/" },
  { name: "Servicios", href: "/servicios" },
  {
    name: "Herramientas gratuitas",
    items: [
      { name: "Todas las herramientas", href: "/herramientas" },
      { name: "Detector de errores catastrales", href: "/herramientas/detector-errores-catastrales" },
      { name: "GML de parcela", href: "/herramientas/conversor-gml" },
      { name: "GML de edificio", href: "/herramientas/conversor-edificio" },
      { name: "Calculadora urbana", href: "/herramientas/calculadora" },
      { name: "Calculadora rústica", href: "/herramientas/calculadora-rustica" },
      { name: "Cuerdas y fanegas a m²", href: "/herramientas/conversor-medidas-agrarias" },
      { name: "Ortofotografías históricas", href: "/herramientas/ortofotos-historicas" },
      { name: "Tipos de IBI por municipio", href: "/ibi" },
    ],
  },
  { name: "Visor catastral", href: "/herramientas/visor-catastral" },
  // El enlace aparece junto con la sección, cuando hay algún caso documentado.
  ...(casosPublicados().length > 0 ? [{ name: "Casos resueltos", href: "/#casos-resueltos" }] : []),
  {
    name: "Guías y consultas",
    items: [
      { name: "Guías prácticas", href: "/guias" },
      { name: "Preguntas frecuentes", href: "/#preguntas-frecuentes" },
      { name: "Trámites catastrales", href: "/tramites-catastrales" },
      { name: "Trámites registrales", href: "/tramites-registrales" },
      { name: "Presupuesto paso a paso", href: "/presupuesto" },
    ],
  },
  { name: "Sobre mí", href: "/sobre-mi" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const mobileLink = (link: NavLink, className: string) => (
    <Link
      key={link.href}
      href={link.href}
      className={`flex min-h-11 items-center ${className}`}
      aria-current={pathname === link.href ? "page" : undefined}
      onClick={() => setIsOpen(false)}
    >
      {link.name}
    </Link>
  );

  return (
    <nav aria-label="Navegación principal" className="relative [@media(min-height:481px)]:sticky top-0 z-[60] has-[#menu-movil]:z-[110] w-full bg-primary text-primary-foreground shadow-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex h-16 items-center justify-between gap-4 md:h-20">
          <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2" aria-label="Soluciones Catastrales y Registrales, inicio">
            <Landmark aria-hidden="true" className="h-8 w-8 text-emerald-300" />
            <span className="text-base min-[360px]:text-lg md:text-xl font-bold tracking-tight font-headline uppercase leading-none">
              SOLUCIONES <span className="text-green-300 block text-[10px] min-[360px]:text-xs md:text-sm tracking-widest">CATASTRALES Y REGISTRALES</span>
            </span>
          </Link>

          <div className="hidden items-center gap-4 whitespace-nowrap xl:flex 2xl:gap-6">
            {NAVIGATION.map((entry) =>
              "items" in entry ? (
                <DropdownMenu key={entry.name}>
                  <DropdownMenuTrigger className="flex min-h-11 items-center gap-1 text-sm font-medium hover:text-emerald-200">
                    {entry.name} <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="z-[70] border-slate-200 bg-white">
                    {entry.items.map((item) => (
                      <DropdownMenuItem key={item.href} asChild className="min-h-10 cursor-pointer">
                        <Link href={item.href} className="w-full">{item.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={entry.href}
                  href={entry.href}
                  className="flex min-h-11 items-center text-sm font-medium hover:text-emerald-200 aria-[current=page]:underline aria-[current=page]:underline-offset-8"
                  aria-current={pathname === entry.href ? "page" : undefined}
                >
                  {entry.name}
                </Link>
              ),
            )}
            <Button className="h-11 bg-accent font-bold text-white hover:bg-accent/90" asChild>
              <Link href="/#tramites">Consultar mi caso</Link>
            </Button>
          </div>

          <button
            type="button"
            className="xl:hidden min-h-11 min-w-11 p-2 rounded-md hover:bg-white/10"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            aria-expanded={isOpen}
            aria-controls="menu-movil"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="menu-movil" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b bg-white text-primary md:max-h-[calc(100dvh-5rem)] xl:hidden">
          <div className="flex flex-col gap-1 p-4">
            <Button className="mb-2 h-11 w-full bg-accent font-bold text-white hover:bg-accent/90" asChild>
              <Link href="/#tramites" onClick={() => setIsOpen(false)}>Consultar mi caso</Link>
            </Button>
            {NAVIGATION.map((entry) =>
              "items" in entry ? (
                <details key={entry.name} className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                    {entry.name}
                    <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="border-l-2 border-slate-200 pl-4">
                    {entry.items.map((item) => mobileLink(item, "text-slate-800"))}
                  </div>
                </details>
              ) : (
                mobileLink(entry, "font-semibold")
              ),
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
