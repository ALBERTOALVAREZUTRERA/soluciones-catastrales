import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { readFileSync } from "node:fs";
import { getGuia } from "../../src/data/guias";
import { SERVICIOS, getServicio } from "../../src/data/servicios";

describe("páginas de servicio", () => {
  test("cada servicio tiene URL única, contenido completo y enlaces válidos", () => {
    const slugs = SERVICIOS.map((servicio) => servicio.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const servicio of SERVICIOS) {
      assert.match(servicio.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
      assert.ok(servicio.description.length >= 110 && servicio.description.length <= 260, servicio.slug);
      assert.ok(servicio.cuando.length >= 3 && servicio.incluye.length >= 3 && servicio.faqs.length >= 2, servicio.slug);
      for (const related of servicio.relacionados) {
        assert.ok(getServicio(related), `${servicio.slug} -> ${related}`);
        assert.notEqual(related, servicio.slug);
      }
      for (const guia of servicio.guias ?? []) assert.ok(getGuia(guia), `${servicio.slug} -> ${guia}`);
    }
  });

  test("los trámites enlazan a su servicio y no citan modelos catastrales derogados", () => {
    const page = readFileSync("src/app/tramites-catastrales/page.tsx", "utf8");
    const slugs = [...page.matchAll(/^\s+servicio: "([^"]+)"/gm)].map((match) => match[1]);
    assert.equal(slugs.length, 6);
    for (const slug of slugs) assert.ok(getServicio(slug), slug);
    assert.doesNotMatch(page, /90[1-4]\b/);

    const registrales = readFileSync("src/app/tramites-registrales/page.tsx", "utf8");
    const registralSlugs = [...registrales.matchAll(/^\s+servicio: "([^"]+)"/gm)].map((match) => match[1]);
    assert.equal(registralSlugs.length, 5);
    for (const slug of registralSlugs) assert.ok(getServicio(slug), slug);
  });
});
