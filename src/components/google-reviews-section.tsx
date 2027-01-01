import { Button } from "@/components/ui/button";
import {
  GOOGLE_BUSINESS_MAPS_URL,
  GOOGLE_BUSINESS_REVIEW_URL,
} from "@/lib/site-config";
import { SectionHeading } from "@/components/shared/section-heading";
import { Star } from "lucide-react";

export type VerifiedGoogleReview = {
  author: string;
  context: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
};

/**
 * Reseñas reales de la ficha de Google, copiadas literalmente el 23/12/2026.
 * Añadir solo reseñas publicadas en la ficha, sin corregir el texto.
 * La portada muestra las tres primeras: las de servicios profesionales van delante.
 */
export const VERIFIED_GOOGLE_REVIEWS: VerifiedGoogleReview[] = [
  {
    author: "Jesus P",
    context: "Reseña en Google, diciembre de 2026.",
    rating: 5,
    comment: "Grandes Profesionales",
  },
  {
    author: "kodowi",
    context: "Reseña en Google, diciembre de 2026.",
    rating: 5,
    comment: "Su página web va perfecta. He conseguido en medio minuto lo que llevo horas intentando en otras páginas.",
  },
  {
    author: "Clara Lapeña",
    context: "Reseña en Google, diciembre de 2026.",
    rating: 5,
    comment: "Genial , el conversor!! gracias",
  },
  {
    author: "robert",
    context: "Reseña en Google, diciembre de 2026.",
    rating: 5,
    comment: "Genial",
  },
];

export function GoogleReviewsSection() {
  return (
    <section
      id="opiniones-google"
      aria-labelledby="opiniones-google-heading"
      className="border-t border-slate-200 bg-slate-50 py-10 md:py-16"
    >
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading id="opiniones-google-heading" title="Opiniones en Google.">
          Reseñas publicadas en la ficha de Soluciones Catastrales y Registrales, en Andújar (Jaén).
        </SectionHeading>

        <div className="grid gap-3 md:grid-cols-3">
          {VERIFIED_GOOGLE_REVIEWS.slice(0, 3).map((review) => (
            <article key={review.author} className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4">
              <div
                role="img"
                className="flex gap-1 text-amber-500"
                aria-label={`Valoración: ${review.rating} de 5 estrellas.`}
              >
                {Array.from({ length: review.rating }, (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="flex-1 text-slate-700">“{review.comment}”</blockquote>
              <p className="text-sm">
                <strong className="text-primary">{review.author}</strong>
                <span className="block text-xs text-slate-600">{review.context}</span>
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" className="h-11 border-primary/30 font-bold text-primary" asChild>
            <a href={GOOGLE_BUSINESS_MAPS_URL} target="_blank" rel="noopener noreferrer">
              Ver todas en Google Maps
            </a>
          </Button>
          <Button variant="ghost" className="h-11 font-bold text-primary" asChild>
            <a href={GOOGLE_BUSINESS_REVIEW_URL} target="_blank" rel="noopener noreferrer">
              Publicar reseña en Google
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
