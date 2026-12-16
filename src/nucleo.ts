// ARA 113 · Testes do Zero — núcleo puro e testável (sem rede, sem disco).
// Uma suíte é uma lista de casos: operação conhecida + entradas + esperado.
// Executar a suíte é exatamente o ciclo que um test runner faz de verdade:
// preparar (entradas), agir (operação), conferir (comparar com o esperado).

export type Valor = number | string | boolean;

export interface CasoTeste {
  nome: string;
  operacao: string;
  entradas: Valor[];
  esperado: Valor;
}

export interface ResultadoCaso {
  nome: string;
  operacao: string;
  entradas: Valor[];
  esperado: Valor;
  obtido: Valor | null;
  passou: boolean;
  erro: string | null;
  leitura: string;
}

export interface ResultadoSuite {
  total: number;
  passaram: number;
  falharam: number;
  taxa: number; // 0–100, inteiro
  semaforo: "verde" | "amarelo" | "vermelho";
  veredito: string;
  resultados: ResultadoCaso[];
  dicas: string[];
}

// As "funções sob teste": código de exemplo, pequeno de propósito.
export const OPERACOES: Record<string, { descricao: string; fn: (...a: Valor[]) => Valor }> = {
  soma: { descricao: "soma dois números", fn: (a, b) => Number(a) + Number(b) },
  media: {
    descricao: "média de uma lista de notas (entradas = notas)",
    fn: (...notas) => {
      if (notas.length === 0) throw new Error("média de lista vazia não existe");
      const soma = notas.reduce((s: number, n) => s + Number(n), 0);
      return Math.round((soma / notas.length) * 100) / 100;
    },
  },
  ehPar: { descricao: "diz se o número é par", fn: (a) => Number(a) % 2 === 0 },
  maior: { descricao: "o maior de dois números", fn: (a, b) => Math.max(Number(a), Number(b)) },
  inverter: {
    descricao: "inverte um texto",
    fn: (a) => [...String(a)].reverse().join(""),
  },
  desconto: {
    descricao: "preço com desconto percentual, arredondado a centavos",
    fn: (preco, pct) => Math.round(Number(preco) * (1 - Number(pct) / 100) * 100) / 100,
  },
  saudacao: {
    descricao: "monta uma saudação com o nome",
    fn: (nome) => `Olá, ${String(nome).trim()}!`,
  },
};

function ehValor(v: unknown): v is Valor {
  return typeof v === "number" || typeof v === "string" || typeof v === "boolean";
}

export function validarSuite(bruto: unknown): CasoTeste[] {
  const lista = Array.isArray(bruto)
    ? bruto
    : (bruto as { casos?: unknown })?.casos;
  if (!Array.isArray(lista) || lista.length === 0) {
    throw new Error('a suíte precisa de uma lista "casos" com pelo menos um caso');
  }
  return lista.map((item, i) => {
    const c = item as Partial<CasoTeste>;
    if (typeof c?.nome !== "string" || c.nome.trim() === "") {
      throw new Error(`caso ${i + 1}: falta o campo "nome"`);
    }
    if (typeof c.operacao !== "string" || !(c.operacao in OPERACOES)) {
      throw new Error(
        `caso "${c.nome}": operação desconhecida "${String(c.operacao)}" ` +
          `(conhecidas: ${Object.keys(OPERACOES).join(", ")})`,
      );
    }
    if (!Array.isArray(c.entradas) || !c.entradas.every(ehValor)) {
      throw new Error(`caso "${c.nome}": "entradas" deve ser uma lista de números/textos/booleanos`);
    }
    if (!ehValor(c.esperado)) {
      throw new Error(`caso "${c.nome}": falta o campo "esperado" (número, texto ou booleano)`);
    }
    return { nome: c.nome, operacao: c.operacao, entradas: c.entradas, esperado: c.esperado };
  });
}

export function executarCaso(caso: CasoTeste): ResultadoCaso {
  const base = {
    nome: caso.nome,
    operacao: caso.operacao,
    entradas: caso.entradas,
    esperado: caso.esperado,
  };
  try {
    const obtido = OPERACOES[caso.operacao].fn(...caso.entradas);
    const passou = obtido === caso.esperado;
    return {
      ...base,
      obtido,
      passou,
      erro: null,
      leitura: passou
        ? `${caso.operacao}(${caso.entradas.map(String).join(", ")}) = ${String(obtido)} — como esperado.`
        : `esperava ${String(caso.esperado)}, mas ${caso.operacao}(${caso.entradas.map(String).join(", ")}) devolveu ${String(obtido)}. Ou o código está errado, ou a expectativa está.`,
    };
  } catch (e) {
    return {
      ...base,
      obtido: null,
      passou: false,
      erro: e instanceof Error ? e.message : String(e),
      leitura: `a operação lançou erro: ${e instanceof Error ? e.message : String(e)}`,
    };
  }
}

export function executarSuite(casos: CasoTeste[]): ResultadoSuite {
  const resultados = casos.map(executarCaso);
  const passaram = resultados.filter((r) => r.passou).length;
  const total = resultados.length;
  const falharam = total - passaram;
  const taxa = Math.round((passaram / total) * 100);
  const semaforo = falharam === 0 ? "verde" : passaram === 0 ? "vermelho" : "amarelo";
  const veredito =
    falharam === 0
      ? "Suíte verde: tudo o que você prometeu, o código cumpre. É assim que se dorme tranquilo depois de mexer no código."
      : passaram === 0
        ? "Suíte toda vermelha: ou o código quebrou de vez, ou as expectativas foram escritas para outro comportamento. Comece pelo primeiro caso."
        : `${falharam} caso(s) vermelho(s): o teste fez o trabalho dele — apontou exatamente onde a promessa e o código divergem.`;
  const dicas: string[] = [];
  if (falharam > 0) {
    dicas.push("Leia a mensagem do caso que falhou antes de mexer no código: ela diz o esperado e o obtido.");
    dicas.push("Pergunte: o erro está no código ou na minha expectativa? Teste errado também existe.");
  }
  if (total < 3) dicas.push("Suíte pequena: acrescente um caso de borda (zero, vazio, valor máximo) para cada regra.");
  dicas.push("Um teste bom tem nome que conta a regra: “média de notas iguais é a própria nota”, não “teste 1”.");
  dicas.push("Rode a suíte a cada mudança. Verde rápido vale mais que verde uma vez por mês.");
  return { total, passaram, falharam, taxa, semaforo, veredito, resultados, dicas };
}

// Suíte da demonstração: fictícia, fixa e com UMA falha de propósito —
// ver o vermelho acontecer (sem quebrar nada de verdade) é a lição.
export const SUITE_DEMO: CasoTeste[] = [
  { nome: "soma de dois positivos", operacao: "soma", entradas: [2, 3], esperado: 5 },
  { nome: "soma com zero não muda nada", operacao: "soma", entradas: [7, 0], esperado: 7 },
  { nome: "média de notas iguais é a própria nota", operacao: "media", entradas: [8, 8, 8], esperado: 8 },
  { nome: "quatro é par", operacao: "ehPar", entradas: [4], esperado: true },
  { nome: "inverter um palíndromo devolve o mesmo texto", operacao: "inverter", entradas: ["arara"], esperado: "arara" },
  { nome: "desconto de 10% em 200 (expectativa errada de propósito)", operacao: "desconto", entradas: [200, 10], esperado: 170 },
];

export const ANATOMIA = [
  { parte: "Preparar (arrange)", texto: "Monte as entradas: os dados que a função vai receber. Ex.: notas [8, 8, 8]." },
  { parte: "Agir (act)", texto: "Chame a função uma única vez: media(8, 8, 8)." },
  { parte: "Conferir (assert)", texto: "Compare com o que você espera: o resultado tem de ser 8. Se não for, o teste fica vermelho e mostra os dois valores." },
];
