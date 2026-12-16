import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((res) => servidor.listen(0, "127.0.0.1", res));
  const end = servidor.address() as { port: number };
  base = `http://127.0.0.1:${end.port}`;
});
after(() => servidor.close());

test("GET /api/health", async () => {
  const r = await (await fetch(`${base}/api/health`)).json() as any;
  assert.deepEqual(r, { ok: true, agente: "ara113", porta: 1130 });
});

test("GET /api/demo devolve a suíte demo executada", async () => {
  const r = await (await fetch(`${base}/api/demo`)).json() as any;
  assert.equal(r.total, 6);
  assert.equal(r.passaram, 5);
});

test("POST /api/rodar executa a suíte enviada", async () => {
  const resp = await fetch(`${base}/api/rodar`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ casos: [
      { nome: "soma", operacao: "soma", entradas: [1, 2], esperado: 3 },
    ] }),
  });
  const r = await resp.json() as any;
  assert.equal(resp.status, 200);
  assert.equal(r.semaforo, "verde");
});

test("POST /api/rodar com suíte inválida devolve 400 explicado", async () => {
  const resp = await fetch(`${base}/api/rodar`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ casos: [] }),
  });
  assert.equal(resp.status, 400);
});

test("GET / serve a página com o semáforo", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.match(html, /Testes do Zero/);
  assert.match(html, /semaforo/);
  assert.match(html, /Rodar suíte simulada/);
});
