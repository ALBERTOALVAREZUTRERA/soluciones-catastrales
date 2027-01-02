import assert from "node:assert/strict";
import { describe, test } from "node:test";

import sitemap from "../../src/app/sitemap";
import { GUIAS, getGuia } from "../../src/data/guias";
import { GUIAS_NOTIFICACIONES } from "../../src/data/guias-notificaciones";
import { HERRAMIENTAS_SEO } from "../../src/data/herramientas-seo";
import {
  UNIDADES_AGRARIAS,
  convertMetricToTraditional,
  convertTraditionalToMetric,
  evaluateDiscrepancyWithCatastro,
} from "../../src/data/medidas-agrarias";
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

test("las guías de notificaciones tienen extensión, tabla, fuentes y preguntas suficientes", () => {
  assert.equal(GUIAS_NOTIFICACIONES.length, 4);
  for (const guia of GUIAS_NOTIFICACIONES) {
    const texto = [
      guia.resumen, ...guia.sintomas, ...guia.documentacion,
      ...guia.pasos.flatMap((paso) => [paso.titulo, paso.detalle]),
      ...(guia.secciones ?? []).flatMap((s) => [s.titulo, ...(s.parrafos ?? []), ...(s.lista ?? [])]),
      guia.tabla?.titulo ?? "", ...(guia.tabla?.cabeceras ?? []), ...(guia.tabla?.filas.flat() ?? []),
      ...guia.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ];
    const palabras = texto.join(" ").split(/\s+/).length;
    assert.ok(palabras >= 1100 && palabras <= 1300, `${guia.slug}: ${palabras} palabras`);
    assert.ok(guia.faqs.length >= 5 && guia.fuentes?.length, guia.slug);
    for (const fila of guia.tabla?.filas ?? []) assert.equal(fila.length, guia.tabla?.cabeceras.length, guia.slug);
    for (const frase of texto) assert.match(frase, /[.?]$/, frase);
  }
});

describe("contenido SEO en herramientas", () => {
  test("las 7 herramientas tienen FAQs, pasos y enlaces internos verificados", () => {
    const entries = Object.values(HERRAMIENTAS_SEO);
    assert.equal(entries.length, 7);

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
    assert.ok(urls.has(absoluteUrl("/herramientas/detector-errores-catastrales")));
    assert.ok(urls.has(absoluteUrl("/herramientas/conversor-medidas-agrarias")));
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

describe("conversor de medidas agrarias antiguas", () => {
  test("convierte cuerdas, celemines y cuartillos de Jaén con precisión oficial", () => {
    assert.ok(UNIDADES_AGRARIAS.length >= 10);
    // 1 cuerda + 6 celemines = 1,5 cuerdas de Jaén (6262,78 * 1,5 = 9394,17 m²)
    const res = convertTraditionalToMetric("cuerda-jaen", 1, 6, 0);
    assert.ok(Math.abs(res.metrosCuadrados - 9394.17) < 0.01);
    assert.equal(res.haEnteras, 0);
    assert.equal(res.areas, 93);
    assert.ok(Math.abs(res.centiareas - 94.17) < 0.01);

    const inverse = convertMetricToTraditional(9394.17, "cuerda-jaen");
    assert.equal(inverse.unidadesEnteras, 1);
    assert.equal(inverse.celeminesEnteros, 6);
    assert.ok(inverse.cuartillosDecimal < 0.01);
  });

  test("clasifica la discrepancia frente a Catastro según tramos hipotecarios", () => {
    assert.equal(
      evaluateDiscrepancyWithCatastro(10_000, 10_400)?.tramoHipotecario,
      "hasta-5",
    );
    assert.equal(
      evaluateDiscrepancyWithCatastro(10_000, 10_800)?.tramoHipotecario,
      "entre-5-y-10",
    );
    assert.equal(
      evaluateDiscrepancyWithCatastro(10_000, 11_500)?.tramoHipotecario,
      "superior-10",
    );
  });
});
