import assert from "node:assert/strict";
import test from "node:test";
import { casosPublicados, CASOS } from "../../src/data/casos";
import { cleanReference, parseContact } from "../../src/lib/contact-form";
import { contactRequestSchema } from "../../src/lib/contact-server";

test("el campo único distingue teléfono y correo, y rechaza lo que no permite contestar", () => {
  assert.deepEqual(parseContact(" 600 000 000 "), { email: "", phone: "600 000 000" });
  assert.deepEqual(parseContact("+34 600-000-000"), { email: "", phone: "+34 600-000-000" });
  assert.deepEqual(parseContact("laura@example.com"), { email: "laura@example.com", phone: "" });
  for (const bad of ["", "Laura", "12345", "laura@", "laura@example", "llame al 600000000"]) {
    assert.equal(parseContact(bad), null, bad);
  }
});

test("lo que envía el formulario lo acepta la API, con municipio y sin elegir procedimiento", () => {
  const result = contactRequestSchema.safeParse({
    name: "Laura García",
    ...parseContact("600 000 000"),
    type: "Consulta desde la web",
    municipality: "Andújar",
    ref: cleanReference("23005a001-00001 0000 xx"),
    message: "La superficie no coincide.",
    privacyAccepted: true,
    website: "",
  });
  assert.equal(result.success, true);
  assert.equal(result.data?.municipality, "Andújar");
  assert.equal(result.data?.ref, "23005A001000010000XX");
});

test("los casos sin documentar no se publican", () => {
  assert.equal(CASOS.length, 3);
  const completo = { publicado: true, titulo: "a", problema: "b", actuacion: "c", resultado: "d", imagenAnterior: "/e", imagenPosterior: "/f" };
  assert.equal(casosPublicados([completo, { ...completo, resultado: "" }, { ...completo, publicado: false }]).length, 1);
});
