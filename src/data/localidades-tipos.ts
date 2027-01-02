/** Página local de captación: /topografo-catastro/[municipio]. */
export interface Localidad {
  /** Mismo slug que en /ibi/[municipio]. */
  slug: string;
  nombre: string;
  /** Título de la página y H1, con punto final en el H1. */
  title: string;
  description: string;
  intro: string[];
  secciones: { titulo: string; parrafos?: string[]; lista?: string[] }[];
  faqs: { question: string; answer: string }[];
  /** Slugs de SERVICIOS. */
  servicios: string[];
  /** Slugs de GUIAS. */
  guias: string[];
}

/** Lista ligera para el pie, que también se carga en páginas de cliente. */
export const LOCALIDADES_MENU = [
  { nombre: "Andújar", slug: "andujar" },
  { nombre: "Jaén", slug: "jaen" },
  { nombre: "Linares", slug: "linares" },
  { nombre: "Bailén", slug: "bailen" },
  { nombre: "Úbeda", slug: "ubeda" },
  { nombre: "Baeza", slug: "baeza" },
  { nombre: "Martos", slug: "martos" },
  { nombre: "Alcalá la Real", slug: "alcala-la-real" },
];
