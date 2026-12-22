import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { contactClickEvent } from "../../src/lib/free-tool-feedback";

test("clasifica los enlaces de contacto y descarta los de compartir", () => {
  assert.equal(contactClickEvent("tel:+34665890608"), "phone_click");
  assert.equal(contactClickEvent("mailto:alberto@solucionescatastrales.app"), "email_click");
  assert.equal(contactClickEvent("https://wa.me/34665890608?text=Hola"), "whatsapp_click");
  assert.equal(contactClickEvent("https://wa.me/?text=34665890608"), null);
  assert.equal(contactClickEvent("https://www.solucionescatastrales.app/servicios"), null);
});

test("los enlaces a /#tramites solo pueden llevar al formulario", () => {
  const owners = readdirSync("src", { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => readFileSync(`src/${file}`, "utf8").includes('id="tramites"'));
  assert.deepEqual(owners, ["components/process-portal.tsx"]);
});
