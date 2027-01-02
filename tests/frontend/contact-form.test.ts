import assert from "node:assert/strict";
import test from "node:test";
import { revisarAdjuntos } from "../../src/lib/adjuntos";
import { casosPublicados, CASOS } from "../../src/data/casos";
import { cleanReference, parsePhone } from "../../src/lib/contact-form";
import { contactRequestSchema } from "../../src/lib/contact-server";

test("el teléfono admite formatos españoles e internacionales y rechaza lo que no permite llamar", () => {
  for (const ok of ["600 000 000", "+34 600-000-000", "0034953000000", "953 00 00 00", "+33 1 23 45 67 89"]) {
    assert.equal(parsePhone(` ${ok} `), ok, ok);
  }
  for (const bad of ["", "Laura", "12345", "123 456 789", "+34 12345678", "laura@example.com", "llame al 600000000"]) {
    assert.equal(parsePhone(bad), null, bad);
  }
});

test("los adjuntos se limitan por número, tamaño y formato", () => {
  const pdf = { name: "recibo.PDF", size: 1000 };
  assert.equal(revisarAdjuntos([pdf, { name: "a.jpeg", size: 1 }, { name: "b.png", size: 1 }]), null);
  assert.match(revisarAdjuntos([pdf, pdf, pdf, pdf]) ?? "", /máximo de 3/);
  assert.match(revisarAdjuntos([{ name: "a.exe", size: 1 }]) ?? "", /no es un PDF/);
  assert.match(revisarAdjuntos([{ name: "a.pdf", size: 11 * 1024 * 1024 }]) ?? "", /10 MB/);
});

test("lo que envía el formulario lo acepta la API, con municipio y sin elegir procedimiento", () => {
  const result = contactRequestSchema.safeParse({
    name: "Laura García",
    phone: parsePhone("600 000 000"),
    email: "",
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
