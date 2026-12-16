#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { executarSuite, validarSuite } from "./nucleo.ts";
import { textoDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA } from "./servidor.ts";

const VERSAO = "ara113 1.0.0";
const [comando, arg] = process.argv.slice(2);

function ajuda(): string {
  return [
    "ARA 113 · Testes do Zero — por que testar e como escrever o primeiro teste",
    "",
    "Uso:",
    "  ara113 demo                    suíte simulada com 1 vermelho de propósito",
    "  ara113 rodar <suite.json>      roda a sua suíte (casos: nome/operacao/entradas/esperado)",
    "  ara113 grafico                 imprime o grafico.svg (determinístico)",
    `  ara113 serve                   página local em http://127.0.0.1:${PORTA}`,
    "  ara113 --version               versão",
    "",
    "Operações conhecidas: soma, media, ehPar, maior, inverter, desconto, saudacao",
  ].join("\n") + "\n";
}

try {
  if (comando === "demo") process.stdout.write(textoDemo());
  else if (comando === "grafico") process.stdout.write(graficoSvg());
  else if (comando === "rodar") {
    if (!arg) throw new Error("informe o arquivo da suíte: ara113 rodar exemplo/suite-exemplo.json");
    const casos = validarSuite(JSON.parse(readFileSync(arg, "utf-8")));
    const r = executarSuite(casos);
    for (const c of r.resultados) {
      console.log(`${c.passou ? "✓ VERDE   " : "✗ VERMELHO"} ${c.nome} — ${c.leitura}`);
    }
    console.log(`\nPlacar: ${r.passaram}/${r.total} verdes (${r.taxa}%) — semáforo ${r.semaforo}.`);
    console.log(r.veredito);
    if (r.falharam > 0) process.exitCode = 1;
  } else if (comando === "serve") servir();
  else if (comando === "--version" || comando === "-v") console.log(VERSAO);
  else process.stdout.write(ajuda());
} catch (e) {
  console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
  process.exitCode = 2;
}
