import { test } from "node:test";
import assert from "node:assert/strict";
import { SUITE_DEMO, executarCaso, executarSuite, validarSuite } from "../src/nucleo.ts";

test("caso que passa fica verde com leitura clara", () => {
  const r = executarCaso({ nome: "soma", operacao: "soma", entradas: [2, 3], esperado: 5 });
  assert.equal(r.passou, true);
  assert.equal(r.obtido, 5);
  assert.match(r.leitura, /como esperado/);
});

test("caso que falha mostra esperado e obtido", () => {
  const r = executarCaso({ nome: "desconto", operacao: "desconto", entradas: [200, 10], esperado: 170 });
  assert.equal(r.passou, false);
  assert.equal(r.obtido, 180);
  assert.match(r.leitura, /esperava 170/);
});

test("erro da operação vira caso vermelho, não exceção", () => {
  const r = executarCaso({ nome: "média vazia", operacao: "media", entradas: [], esperado: 0 });
  assert.equal(r.passou, false);
  assert.match(r.erro ?? "", /lista vazia/);
});

test("suíte demo: 5 de 6 verdes, semáforo amarelo", () => {
  const r = executarSuite(SUITE_DEMO);
  assert.equal(r.total, 6);
  assert.equal(r.passaram, 5);
  assert.equal(r.falharam, 1);
  assert.equal(r.taxa, 83);
  assert.equal(r.semaforo, "amarelo");
});

test("suíte toda certa acende o verde", () => {
  const r = executarSuite([{ nome: "par", operacao: "ehPar", entradas: [4], esperado: true }]);
  assert.equal(r.semaforo, "verde");
  assert.equal(r.taxa, 100);
});

test("suíte toda errada acende o vermelho", () => {
  const r = executarSuite([{ nome: "par", operacao: "ehPar", entradas: [4], esperado: false }]);
  assert.equal(r.semaforo, "vermelho");
});

test("validarSuite aceita {casos:[...]} e lista pura", () => {
  const caso = { nome: "x", operacao: "soma", entradas: [1, 1], esperado: 2 };
  assert.equal(validarSuite({ casos: [caso] }).length, 1);
  assert.equal(validarSuite([caso]).length, 1);
});

test("validarSuite rejeita operação desconhecida com dica", () => {
  assert.throws(
    () => validarSuite([{ nome: "x", operacao: "raiz", entradas: [9], esperado: 3 }]),
    /operação desconhecida/,
  );
});

test("validarSuite rejeita suíte vazia e caso sem esperado", () => {
  assert.throws(() => validarSuite({ casos: [] }), /pelo menos um caso/);
  assert.throws(
    () => validarSuite([{ nome: "x", operacao: "soma", entradas: [1, 1] }]),
    /esperado/,
  );
});
