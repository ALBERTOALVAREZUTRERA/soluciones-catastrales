import { Button } from "@/components/ui/button";
import {
  GOOGLE_BUSINESS_MAPS_URL,
  GOOGLE_BUSINESS_REVIEW_URL,
} from "@/lib/site-config";
import { ExternalLink, MapPin, ShieldCheck, Star } from "lucide-react";

export type VerifiedGoogleReview = {
  author: string;
  context: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
};

/**
 * Reseñas reales de la ficha de Google, copiadas literalmente el 23/12/2026.
 * Añadir solo reseñas publicadas en la ficha, sin corregir el texto.
 */
export const VERIFIED_GOOGLE_REVIEWS: VerifiedGoogleReview[] = [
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
    author: "Jesus P",
    context: "Reseña en Google, diciembre de 2026.",
    rating: 5,
    comment: "Grandes Profesionales",
  },
  {
    author: "robert",
    context: "Reseña en Google, diciembre de 2026.",
    rating: 5,
    comment: "Genial",
  },
];

export function GoogleReviewsSection() {
  const hasReviews = VERIFIED_GOOGLE_REVIEWS.length > 0;

  return (
    <section
      id="opiniones-google"
      aria-labelledby="opiniones-google-heading"
      className="py-20 bg-slate-50 border-y border-slate-200 scroll-mt-24"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/15 text-primary px-4 py-1.5 rounded-full mb-4 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
              <span>Perfil de Empresa Verificado en Google</span>
            </div>
            <h2
              id="opiniones-google-heading"
              className="text-3xl md:text-4xl font-bold font-headline text-primary mb-4 uppercase tracking-tight"
            >
              Opiniones en Google
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Ficha oficial verificada de{" "}
              <strong className="text-primary">
                Soluciones Catastrales y Registrales, Alberto Álvarez
              </strong>{" "}
              en Andújar (Jaén).
            </p>
          </div>

          {hasReviews ? (
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {VERIFIED_GOOGLE_REVIEWS.map((review, index) => (
                <article
                  key={`${review.author}-${index}`}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div
                      className="flex items-center gap-1 text-amber-500"
                      aria-label={`Valoración: ${review.rating} de 5 estrellas`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      “{review.comment}”
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <p className="font-bold text-primary text-sm">
                      {review.author}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {review.context}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 md:p-10 shadow-sm text-center space-y-6">
              <div
                className="flex items-center justify-center gap-1.5 text-amber-500"
                aria-hidden="true"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-6 w-6 fill-amber-400/20" />
                ))}
              </div>
              <div className="space-y-3 max-w-2xl mx-auto">
                <h3 className="text-xl md:text-2xl font-bold font-headline text-primary">
                  Valore nuestra atención técnica en Google
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Si hemos realizado para usted un levantamiento topográfico, un
                  archivo GML, una subsanación catastral o registral o una
                  revisión de IBI, su reseña en Google ayuda a otros
                  propietarios de Jaén y Andalucía a conocer nuestro trabajo.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white font-bold px-8 h-13 w-full sm:w-auto whitespace-normal shadow-md"
                  asChild
                >
                  <a
                    href={GOOGLE_BUSINESS_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Star className="h-4 w-4 mr-2 shrink-0" />
                    Publicar reseña en Google
                    <ExternalLink className="h-4 w-4 ml-2 shrink-0" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/25 text-primary hover:bg-primary hover:text-white font-semibold px-8 h-13 w-full sm:w-auto whitespace-normal"
                  asChild
                >
                  <a
                    href={GOOGLE_BUSINESS_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="h-4 w-4 mr-2 shrink-0" />
                    Ver ficha en Google Maps
                  </a>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground pt-2">
                Las opiniones se publican y verifican directamente en el Perfil
                de Empresa de Google.
              </p>
            </div>
          )}

          {hasReviews && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-bold px-8 h-13 w-full sm:w-auto whitespace-normal shadow-md"
                asChild
              >
                <a
                  href={GOOGLE_BUSINESS_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Star className="h-4 w-4 mr-2 shrink-0" />
                  Publicar reseña en Google
                  <ExternalLink className="h-4 w-4 ml-2 shrink-0" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/25 text-primary hover:bg-primary hover:text-white font-semibold px-8 h-13 w-full sm:w-auto whitespace-normal"
                asChild
              >
                <a
                  href={GOOGLE_BUSINESS_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="h-4 w-4 mr-2 shrink-0" />
                  Ver todas en Google Maps
                </a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
