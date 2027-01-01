import assert from "node:assert/strict";
import test from "node:test";

import { generateDXFWithBackend, queryCatastro } from "../../src/lib/backend-api";

test("la consulta catastral reintenta una sola vez ante un error 5xx", async () => {
  const originalFetch = globalThis.fetch;
  const replies = [500, 200, 500, 500, 400];
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    return Response.json({ ok: true }, { status: replies.shift() });
  }) as typeof fetch;

  try {
    assert.deepEqual(await queryCatastro("/catastro/buscar-rc", {}), { ok: true });
    assert.equal(calls, 2);
    await assert.rejects(queryCatastro("/catastro/buscar-rc", {}), /HTTP 500/);
    assert.equal(calls, 4);
    await assert.rejects(queryCatastro("/catastro/buscar-rc", {}), /HTTP 400/);
    assert.equal(calls, 5);
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test("la descarga conserva el archivo binario generado", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_input, init) => {
    assert.ok(init?.signal);
    return new Response(new Blob(["DXF"]), { status: 200 });
  }) as typeof fetch;

  try {
    const result = await generateDXFWithBackend([], "25830");
    assert.equal(await result.text(), "DXF");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("la descarga muestra el detalle seguro devuelto por el backend", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => new Response(
    JSON.stringify({ detail: "La geometría no es válida" }),
    { status: 400, headers: { "Content-Type": "application/json" } },
  )) as typeof fetch;

  try {
    await assert.rejects(
      generateDXFWithBackend([], "25830"),
      /La geometría no es válida/,
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("la descarga rechaza archivos vacíos y esperas agotadas", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = (async () => new Response(new Blob([]), { status: 200 })) as typeof fetch;
    await assert.rejects(generateDXFWithBackend([], "25830"), /archivo generado está vacío/);

    globalThis.fetch = (async () => {
      throw new DOMException("cancelada", "AbortError");
    }) as typeof fetch;
    await assert.rejects(generateDXFWithBackend([], "25830"), /tiempo de espera/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
