import { ANATOMIA, SUITE_DEMO, executarSuite } from "./nucleo.ts";

export function textoDemo(): string {
  const r = executarSuite(SUITE_DEMO);
  const linhas: string[] = [];
  linhas.push("ARA 113 · Testes do Zero — demonstração (dados fictícios, data de referência 2026-12-16)");
  linhas.push("");
  linhas.push("Por que testar? Porque “funcionava ontem” não é garantia de nada.");
  linhas.push("Um teste é uma promessa escrita: dado isto, o código devolve aquilo.");
  linhas.push("");
  linhas.push(`Suíte simulada: ${r.total} casos`);
  for (const c of r.resultados) {
    linhas.push(`  ${c.passou ? "✓ VERDE   " : "✗ VERMELHO"} ${c.nome}`);
    linhas.push(`      ${c.leitura}`);
  }
  linhas.push("");
  linhas.push(`Placar: ${r.passaram}/${r.total} verdes (${r.taxa}%) — semáforo ${r.semaforo}.`);
  linhas.push(r.veredito);
  linhas.push("");
  linhas.push("Anatomia de um teste:");
  for (const a of ANATOMIA) linhas.push(`  ${a.parte}: ${a.texto}`);
  linhas.push("");
  linhas.push("Dicas:");
  for (const d of r.dicas) linhas.push(`  - ${d}`);
  return linhas.join("\n") + "\n";
}
