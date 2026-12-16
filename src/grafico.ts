import { SUITE_DEMO, executarSuite } from "./nucleo.ts";

// grafico.svg determinístico, gerado pelo próprio código a partir da demo.
export function graficoSvg(): string {
  const r = executarSuite(SUITE_DEMO);
  const W = 820, H = 360;
  const barras = [
    { rotulo: "casos na suíte", valor: r.total, cor: "#2dd4bf" },
    { rotulo: "verdes (passaram)", valor: r.passaram, cor: "#b6ff3c" },
    { rotulo: "vermelhos (falharam)", valor: r.falharam, cor: "#ff5470" },
  ];
  const max = Math.max(...barras.map((b) => b.valor), 1);
  const linhas = barras.map((b, i) => {
    const y = 120 + i * 64;
    const w = Math.round((b.valor / max) * 430);
    return [
      `<text x="48" y="${y + 22}" fill="#c9f5ec" font-size="16" font-family="sans-serif">${b.rotulo}</text>`,
      `<rect x="300" y="${y}" width="${w}" height="30" rx="15" fill="${b.cor}"/>`,
      `<text x="${312 + w}" y="${y + 22}" fill="#eafff8" font-size="18" font-weight="bold" font-family="sans-serif">${b.valor}</text>`,
    ].join("\n  ");
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" rx="24" fill="#04211c"/>
  <text x="48" y="58" fill="#eafff8" font-size="26" font-weight="bold" font-family="sans-serif">ARA 113 · Testes do Zero</text>
  <text x="48" y="86" fill="#7fd8c8" font-size="15" font-family="sans-serif">suíte da demonstração — ${r.passaram}/${r.total} verdes (${r.taxa}%), 1 vermelho de propósito</text>
  ${linhas.join("\n  ")}
</svg>
`;
}
