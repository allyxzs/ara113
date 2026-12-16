import { test } from "node:test";
import assert from "node:assert/strict";
import { textoDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo é determinística e mostra o placar", () => {
  assert.equal(textoDemo(), textoDemo());
  assert.match(textoDemo(), /Placar: 5\/6 verdes \(83%\)/);
  assert.match(textoDemo(), /Anatomia de um teste/);
});

test("grafico é determinístico e é SVG válido", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /^<svg /);
  assert.match(graficoSvg(), /verdes \(passaram\)/);
});
