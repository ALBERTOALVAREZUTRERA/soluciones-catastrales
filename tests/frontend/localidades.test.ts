import assert from "node:assert/strict";
import test from "node:test";
import sitemap from "../../src/app/sitemap";
import { getGuia } from "../../src/data/guias";
import { LOCALIDADES } from "../../src/data/localidades";
import { LOCALIDADES_MENU } from "../../src/data/localidades-tipos";
import { getServicio } from "../../src/data/servicios";
import { getIbiMunicipio } from "../../src/lib/ibi-municipios";
import { absoluteUrl } from "../../src/lib/site-config";

const textos = (item: (typeof LOCALIDADES)[number]) => [
  ...item.intro,
  ...item.secciones.flatMap((s) => [...(s.parrafos ?? []), ...(s.lista ?? [])]),
  ...item.faqs.map((faq) => faq.answer),
];

test("las páginas locales tienen contenido propio, enlaces válidos y están en el sitemap", () => {
  const urls = new Set(sitemap().map(({ url }) => url));
  const vistas = new Map<string, string>();
  assert.deepEqual(LOCALIDADES.map(({ nombre, slug }) => ({ nombre, slug })), LOCALIDADES_MENU);

  for (const item of LOCALIDADES) {
    assert.ok(getIbiMunicipio(item.slug), item.slug);
    assert.ok(urls.has(absoluteUrl(`/topografo-catastro/${item.slug}`)), item.slug);
    assert.ok(item.description.length >= 110 && item.description.length <= 200, item.slug);
    for (const slug of item.servicios) assert.ok(getServicio(slug), `${item.slug} -> ${slug}`);
    for (const slug of item.guias) assert.ok(getGuia(slug), `${item.slug} -> ${slug}`);

    const todo = textos(item);
    const extra = [...item.secciones.map((s) => s.titulo), ...item.faqs.map((f) => f.question)];
    assert.ok([...todo, ...extra].join(" ").split(/\s+/).length >= 800, `${item.slug} no llega a 800 palabras`);
    for (const texto of todo) assert.match(texto, /\.$/, texto);

    for (const frase of todo.join(" ").split(/(?<=[.?!])\s+/).filter((f) => f.split(" ").length > 8)) {
      assert.equal(vistas.get(frase), undefined, `Frase repetida en ${vistas.get(frase)} y ${item.slug}: ${frase}`);
      vistas.set(frase, item.slug);
    }
  }
});
