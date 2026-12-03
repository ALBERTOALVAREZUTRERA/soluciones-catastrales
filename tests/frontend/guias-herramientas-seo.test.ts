import assert from "node:assert/strict";
import { describe, test } from "node:test";

import sitemap from "../../src/app/sitemap";
import { GUIAS, getGuia } from "../../src/data/guias";
import { HERRAMIENTAS_SEO } from "../../src/data/herramientas-seo";
import { SERVICIOS, getServicio } from "../../src/data/servicios";
import { IBI_MUNICIPIOS, getIbiMunicipio } from "../../src/lib/ibi-municipios";
import { absoluteUrl, toolJsonLd } from "../../src/lib/site-config";

describe("guías prácticas SEO", () => {
  test("cada guía tiene URL única, metadatos equilibrados y enlaces internos válidos", () => {
    const slugs = GUIAS.map((guia) => guia.slug);
    assert.equal(new Set(slugs).size, slugs.length);

    for (const guia of GUIAS) {
      assert.match(guia.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
      assert.ok(
        guia.description.length >= 110 && guia.description.length <= 260,
        `Descripción fuera de rango en ${guia.slug}`,
      );
      assert.ok(guia.sintomas.length >= 3, guia.slug);
      assert.ok(guia.pasos.length >= 3, guia.slug);
      assert.ok(guia.documentacion.length >= 3, guia.slug);
      assert.ok(guia.faqs.length >= 2, guia.slug);

      for (const servicioSlug of guia.serviciosRelacionados) {
        assert.ok(getServicio(servicioSlug), `${guia.slug} -> servicio ${servicioSlug}`);
      }
      for (const otraSlug of guia.guiasRelacionadas) {
        assert.ok(getGuia(otraSlug), `${guia.slug} -> guía ${otraSlug}`);
        assert.notEqual(otraSlug, guia.slug);
      }
      for (const tool of guia.herramientas) {
        assert.match(tool.href, /^\/(herramientas\/[a-z0-9-]+|ibi)$/);
      }
    }
  });
});

describe("contenido SEO en herramientas", () => {
  test("las 5 herramientas tienen FAQs, pasos y enlaces internos verificados", () => {
    const entries = Object.values(HERRAMIENTAS_SEO);
    assert.equal(entries.length, 5);

    for (const item of entries) {
      assert.ok(item.pasos.length >= 4, item.key);
      assert.ok(item.casos.length >= 4, item.key);
      assert.ok(item.faqs.length >= 4, item.key);

      for (const link of item.enlacesServicios) {
        const slug = link.href.replace(/^\/servicios\//, "");
        assert.ok(getServicio(slug), `${item.key} -> ${link.href}`);
      }
      for (const link of item.enlacesGuias) {
        const slug = link.href.replace(/^\/guias\//, "");
        assert.ok(getGuia(slug), `${item.key} -> ${link.href}`);
      }
      for (const link of item.enlacesLocales ?? []) {
        if (link.href !== "/ibi") {
          const slug = link.href.replace(/^\/ibi\//, "");
          assert.ok(getIbiMunicipio(slug), `${item.key} -> ${link.href}`);
        }
      }
    }
  });

  test("toolJsonLd genera WebApplication, BreadcrumbList y FAQPage en @graph", () => {
    const seo = HERRAMIENTAS_SEO["gml-parcela"];
    const jsonLd = toolJsonLd({
      title: "Conversor GML",
      description: "Descripción de prueba",
      path: "/herramientas/conversor-gml",
      breadcrumbName: seo.breadcrumbName,
      faqs: seo.faqs,
    });

    assert.ok("@graph" in jsonLd && Array.isArray(jsonLd["@graph"]));
    const types = jsonLd["@graph"].map((node) => node["@type"]);
    assert.deepEqual(types, ["WebApplication", "BreadcrumbList", "FAQPage"]);
  });
});

describe("cobertura completa del sitemap", () => {
  test("incluye servicios, municipios, herramientas, guías y fechas lastModified", () => {
    const entries = sitemap();
    const urls = new Set(entries.map((entry: { url: string }) => entry.url));

    assert.ok(urls.has(absoluteUrl("/guias")));
    for (const guia of GUIAS) {
      assert.ok(urls.has(absoluteUrl(`/guias/${guia.slug}`)), guia.slug);
    }
    for (const servicio of SERVICIOS) {
      assert.ok(urls.has(absoluteUrl(`/servicios/${servicio.slug}`)), servicio.slug);
    }
    for (const municipio of IBI_MUNICIPIOS) {
      assert.ok(urls.has(absoluteUrl(`/ibi/${municipio.slug}`)), municipio.slug);
    }
    for (const entry of entries) {
      assert.ok(entry.lastModified instanceof Date, `Falta lastModified en ${entry.url}`);
    }
  });
});
