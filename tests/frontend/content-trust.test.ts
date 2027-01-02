import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { join } from "node:path";

const readSource = (path: string) =>
  readFileSync(join(process.cwd(), path), "utf8");

describe("contenido comercial verificable", () => {
  test("la portada no publica métricas ni promesas de resultado sin respaldo", () => {
    const home = readSource("src/app/page.tsx");
    const processPortal = readSource("src/components/process-portal.tsx");
    const content = `${home}\n${processPortal}`;

    for (const unsupportedClaim of [
      "5.000+",
      "98%",
      "Casos de Éxito",
      "Respuesta Técnica",
      "menos de 24 horas",
      "valor exacto",
      "Simulador oficial",
    ]) {
      assert.doesNotMatch(content, new RegExp(unsupportedClaim, "i"));
    }
  });

  test("cada tarjeta de servicio usa una imagen propia que existe", () => {
    const { placeholderImages } = JSON.parse(readSource("src/app/lib/placeholder-images.json")) as {
      placeholderImages: { id: string; imageUrl: string }[];
    };
    const images = new Map(placeholderImages.map(({ id, imageUrl }) => [id, imageUrl]));
    const ids = [...readSource("src/components/services-section.tsx").matchAll(/imgId: "([^"]+)"/g)].map((m) => m[1]);

    assert.ok(ids.length > 0);
    for (const id of ids) {
      const url = images.get(id) ?? "";
      assert.ok(url.startsWith("/servicios/"), `${id} no tiene imagen propia`);
      assert.ok(existsSync(join(process.cwd(), "public", url)), `${url} no existe`);
    }
  });

  test("las llamadas principales llevan al formulario desde cualquier ruta", () => {
    const navbar = readSource("src/components/navbar.tsx");
    const faq = readSource("src/components/technical-faq.tsx");
    const serviceCard = readSource("src/components/service-card.tsx");

    assert.match(navbar, /href="\/#tramites"/);
    assert.match(faq, /href="\/#tramites"/);
    assert.match(serviceCard, /href="\/#tramites"/);
  });

  test("el pie ofrece contacto real y no contiene enlaces vacíos", () => {
    const footer = readSource("src/components/footer.tsx");

    assert.match(footer, /href="tel:\+34665890608"/);
    assert.match(
      footer,
      /href="mailto:alberto@solucionescatastrales\.app"/,
    );
    assert.equal(footer.includes("alberto.alvarez.utrera"), false);
    assert.match(footer, /Calle Nueva nº 5, Andújar \(Jaén\)/);
    assert.doesNotMatch(footer, /href="#"/);
  });

  test("WhatsApp es un enlace accesible y seguro", () => {
    const whatsapp = readSource("src/components/whatsapp-button.tsx");

    assert.match(whatsapp, /href="https:\/\/wa\.me\/34665890608/);
    assert.match(whatsapp, /aria-label="Consultar por WhatsApp"/);
    assert.match(whatsapp, /rel="noopener noreferrer"/);
  });

  test("la sección de opiniones de Google enlaza al perfil verificado sin inventar reseñas", () => {
    const home = readSource("src/app/page.tsx");
    const layout = readSource("src/app/layout.tsx");
    const footer = readSource("src/components/footer.tsx");
    const googleReviews = readSource("src/components/google-reviews-section.tsx");

    assert.match(home, /<GoogleReviewsSection\s*\/>/);
    assert.match(layout, /hasMap:\s*GOOGLE_BUSINESS_MAPS_URL/);
    assert.match(layout, /sameAs:\s*\[GOOGLE_BUSINESS_MAPS_URL\]/);
    assert.match(footer, /href=\{GOOGLE_BUSINESS_REVIEW_URL\}/);
    assert.match(googleReviews, /href=\{GOOGLE_BUSINESS_REVIEW_URL\}/);
    assert.match(googleReviews, /href=\{GOOGLE_BUSINESS_MAPS_URL\}/);
    assert.match(googleReviews, /rel="noopener noreferrer"/);
    assert.doesNotMatch(layout, /aggregateRating/i);
  });
});
