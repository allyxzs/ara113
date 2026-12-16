// Página única, sem CDN: escuro verde-azulado, vidro, neon lima,
// semáforo de testes como herói. Interação: rodar a suíte simulada.
export function paginaHtml(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 113 · Testes do Zero</title>
<style>
  * { box-sizing: border-box; margin: 0; }
  body { font-family: "Segoe UI", system-ui, sans-serif; color: #eafff8; min-height: 100vh;
    background: radial-gradient(900px 500px at 85% -10%, #0b4f43 0%, transparent 60%),
                radial-gradient(700px 420px at -10% 110%, #07332e 0%, transparent 55%),
                linear-gradient(160deg, #04211c, #031713 70%); padding: 28px 20px 48px; }
  .wrap { max-width: 1080px; margin: 0 auto; }
  header { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; justify-content: space-between; }
  h1 { font-size: clamp(28px, 4vw, 42px); letter-spacing: -.5px; }
  h1 .n { color: #b6ff3c; }
  .sub { color: #8fd8ca; margin-top: 6px; max-width: 560px; line-height: 1.5; }
  nav { display: flex; gap: 8px; }
  nav button { background: rgba(255,255,255,.06); color: #c9f5ec; border: 1px solid rgba(182,255,60,.25);
    padding: 9px 18px; border-radius: 999px; cursor: pointer; font-size: 14px; backdrop-filter: blur(8px); }
  nav button.ativo { background: #b6ff3c; color: #04211c; font-weight: 700; }
  .grade { display: grid; grid-template-columns: 300px 1fr; gap: 18px; margin-top: 24px; }
  @media (max-width: 760px) { .grade { grid-template-columns: 1fr; } }
  .vidro { background: rgba(255,255,255,.055); border: 1px solid rgba(255,255,255,.12);
    border-radius: 24px; padding: 22px; backdrop-filter: blur(14px);
    box-shadow: 0 18px 40px rgba(0,0,0,.35); }
  .semaforo { display: flex; flex-direction: column; align-items: center; gap: 14px;
    background: rgba(0,0,0,.35); border-radius: 28px; padding: 20px 0; width: 120px; margin: 0 auto; }
  .luz { width: 64px; height: 64px; border-radius: 50%; background: #123b34; transition: all .35s; }
  .luz.vermelha.acesa { background: #ff5470; box-shadow: 0 0 34px #ff5470; }
  .luz.amarela.acesa { background: #ffd23c; box-shadow: 0 0 34px #ffd23c; }
  .luz.verde.acesa { background: #b6ff3c; box-shadow: 0 0 38px #b6ff3c; }
  .taxa { font-size: 72px; font-weight: 800; text-align: center; line-height: 1; margin-top: 16px; }
  .taxa small { font-size: 26px; color: #8fd8ca; }
  .placar { text-align: center; color: #8fd8ca; margin-top: 6px; }
  .rodar { width: 100%; margin-top: 18px; background: linear-gradient(90deg, #b6ff3c, #2dd4bf);
    color: #04211c; border: 0; border-radius: 999px; padding: 15px; font-size: 16px;
    font-weight: 800; cursor: pointer; }
  .corrigir { display: flex; gap: 10px; align-items: center; margin-top: 14px; color: #c9f5ec; font-size: 14px; }
  .caso { display: flex; gap: 14px; align-items: flex-start; padding: 14px 16px; border-radius: 16px;
    background: rgba(0,0,0,.25); margin-bottom: 10px; opacity: .35; transition: opacity .3s; }
  .caso.feito { opacity: 1; }
  .selo { font-size: 12px; font-weight: 800; padding: 5px 12px; border-radius: 999px; white-space: nowrap; }
  .selo.ok { background: rgba(182,255,60,.18); color: #b6ff3c; border: 1px solid #b6ff3c; }
  .selo.mau { background: rgba(255,84,112,.15); color: #ff8fa5; border: 1px solid #ff5470; }
  .selo.espera { background: rgba(255,255,255,.07); color: #8fd8ca; }
  .caso b { display: block; margin-bottom: 3px; }
  .caso span { color: #8fd8ca; font-size: 14px; line-height: 1.45; }
  .veredito { margin-top: 14px; line-height: 1.55; color: #d9fff4; }
  .oculto { display: none; }
  .passos { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
  .passo b { color: #b6ff3c; display: block; margin-bottom: 8px; font-size: 17px; }
  .passo p, .dicas li { color: #c9f5ec; line-height: 1.55; }
  .dicas { padding-left: 20px; display: grid; gap: 10px; }
  code { background: rgba(0,0,0,.4); padding: 2px 8px; border-radius: 8px; color: #b6ff3c; }
  footer { color: #5f9c8f; font-size: 13px; margin-top: 26px; text-align: center; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1><span class="n">113</span> · Testes do Zero</h1>
      <p class="sub">Por que testar e como escrever o primeiro teste. Rode a suíte simulada e veja o semáforo acender — inclusive o vermelho, que é onde a lição mora.</p>
    </div>
    <nav>
      <button class="ativo" data-aba="suite">Suíte</button>
      <button data-aba="anatomia">Anatomia</button>
      <button data-aba="dicas">Dicas</button>
    </nav>
  </header>

  <section id="aba-suite" class="grade">
    <div class="vidro">
      <div class="semaforo">
        <div class="luz vermelha" id="luz-vermelha"></div>
        <div class="luz amarela" id="luz-amarela"></div>
        <div class="luz verde" id="luz-verde"></div>
      </div>
      <div class="taxa"><span id="taxa">—</span><small>%</small></div>
      <div class="placar" id="placar">aperte o botão para rodar</div>
      <button class="rodar" id="rodar">▶ Rodar suíte simulada</button>
      <label class="corrigir"><input type="checkbox" id="corrigir"> corrigir a expectativa errada (180, não 170)</label>
    </div>
    <div class="vidro">
      <div id="casos"></div>
      <p class="veredito" id="veredito"></p>
    </div>
  </section>

  <section id="aba-anatomia" class="vidro oculto" style="margin-top:24px">
    <div class="passos">
      <div class="passo"><b>1 · Preparar</b><p>Monte as entradas: os dados que a função vai receber. Ex.: notas <code>[8, 8, 8]</code>.</p></div>
      <div class="passo"><b>2 · Agir</b><p>Chame a função uma única vez: <code>media(8, 8, 8)</code>.</p></div>
      <div class="passo"><b>3 · Conferir</b><p>Compare com o esperado: tem de ser <code>8</code>. Se não for, fica vermelho e mostra os dois valores.</p></div>
    </div>
  </section>

  <section id="aba-dicas" class="vidro oculto" style="margin-top:24px">
    <ul class="dicas">
      <li>Nome de teste conta a regra: “média de notas iguais é a própria nota”, não “teste 1”.</li>
      <li>Comece pelo caminho feliz, depois um caso de borda: zero, vazio, valor máximo.</li>
      <li>Vermelho não é fracasso: é o teste apontando onde promessa e código divergem.</li>
      <li>Teste errado também existe — confira se a expectativa faz sentido antes de “corrigir” o código.</li>
      <li>Rode a suíte a cada mudança. Verde rápido vale mais que verde uma vez por mês.</li>
    </ul>
  </section>

  <footer>ARA 113 roda só em 127.0.0.1:1130 · nada sai da sua máquina · zero dependências</footer>
</div>
<script>
const SUITE = [
  { nome: "soma de dois positivos", operacao: "soma", entradas: [2, 3], esperado: 5 },
  { nome: "soma com zero não muda nada", operacao: "soma", entradas: [7, 0], esperado: 7 },
  { nome: "média de notas iguais é a própria nota", operacao: "media", entradas: [8, 8, 8], esperado: 8 },
  { nome: "quatro é par", operacao: "ehPar", entradas: [4], esperado: true },
  { nome: "inverter um palíndromo devolve o mesmo texto", operacao: "inverter", entradas: ["arara"], esperado: "arara" },
  { nome: "desconto de 10% em 200", operacao: "desconto", entradas: [200, 10], esperado: 170 }
];
const $ = (id) => document.getElementById(id);
function desenharCasos(resultados) {
  $("casos").innerHTML = SUITE.map((c, i) => {
    const r = resultados && resultados[i];
    const selo = !r ? '<span class="selo espera">aguardando</span>'
      : r.passou ? '<span class="selo ok">✓ VERDE</span>' : '<span class="selo mau">✗ VERMELHO</span>';
    return '<div class="caso' + (r ? " feito" : "") + '">' + selo +
      '<div><b>' + c.nome + '</b><span>' + (r ? r.leitura : c.operacao + "(" + c.entradas.join(", ") + ") deve dar " + c.esperado) + '</span></div></div>';
  }).join("");
}
desenharCasos(null);
document.querySelectorAll("nav button").forEach((b) => b.onclick = () => {
  document.querySelectorAll("nav button").forEach((x) => x.classList.remove("ativo"));
  b.classList.add("ativo");
  ["suite", "anatomia", "dicas"].forEach((a) => $("aba-" + a).classList.toggle("oculto", a !== b.dataset.aba));
});
$("rodar").onclick = async () => {
  const casos = SUITE.map((c) => ({ ...c }));
  if ($("corrigir").checked) casos[5].esperado = 180;
  desenharCasos(null);
  $("veredito").textContent = "";
  ["vermelha", "amarela", "verde"].forEach((c) => $("luz-" + c).classList.remove("acesa"));
  const resp = await fetch("/api/rodar", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ casos }) });
  const r = await resp.json();
  // revela um caso por vez, como um test runner de verdade
  for (let i = 1; i <= r.resultados.length; i++) {
    desenharCasos(r.resultados.slice(0, i).concat(Array(r.total - i).fill(null)).map((x, j) => j < i ? x : null));
    const parcial = r.resultados.slice(0, i);
    const ok = parcial.filter((x) => x.passou).length;
    $("taxa").textContent = Math.round(ok / i * 100);
    $("placar").textContent = ok + "/" + i + " verdes até aqui";
    await new Promise((res) => setTimeout(res, 420));
  }
  desenharCasos(r.resultados);
  $("taxa").textContent = r.taxa;
  $("placar").textContent = r.passaram + "/" + r.total + " verdes · " + r.falharam + " vermelho(s)";
  $("luz-" + r.semaforo).classList.add("acesa");
  $("veredito").textContent = r.veredito;
};
</script>
</body>
</html>
`;
}
