import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import { toolHelpForPath } from "../../src/data/tool-help";

test("cada herramienta publicada tiene su oferta de ayuda", () => {
  const tools = readdirSync("src/app/herramientas", { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  assert.ok(tools.length > 0);
  for (const tool of tools) {
    assert.ok(toolHelpForPath(`/herramientas/${tool}`), tool);
  }
  assert.equal(toolHelpForPath("/servicios"), undefined);
});
