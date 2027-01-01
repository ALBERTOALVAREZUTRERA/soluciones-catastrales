/**
 * Casos reales resueltos. La sección y su enlace del menú solo aparecen cuando
 * hay algún caso con `publicado: true`.
 *
 * Antes de publicar: documentación auténtica y anonimizada, sin nombres,
 * referencias catastrales completas ni datos que identifiquen al cliente.
 */
export type CasoResuelto = {
  publicado: boolean;
  titulo: string;
  problema: string;
  actuacion: string;
  resultado: string;
  /** Rutas de /public/casos/. */
  imagenAnterior: string;
  imagenPosterior: string;
};

const casoPendiente: CasoResuelto = {
  publicado: false,
  titulo: "",
  problema: "",
  actuacion: "",
  resultado: "",
  imagenAnterior: "",
  imagenPosterior: "",
};

// Tres espacios preparados. Sustituya cada uno por los datos de un caso real.
export const CASOS: CasoResuelto[] = [
  { ...casoPendiente },
  { ...casoPendiente },
  { ...casoPendiente },
];

export const casosPublicados = (casos: CasoResuelto[] = CASOS) =>
  casos.filter(
    (caso) =>
      caso.publicado &&
      [caso.titulo, caso.problema, caso.actuacion, caso.resultado, caso.imagenAnterior, caso.imagenPosterior].every(Boolean),
  );
