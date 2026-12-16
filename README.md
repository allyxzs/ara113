# ARA 113 · Testes do Zero

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="84" alt="logo do ARA 113 — um semáforo de testes">

**Por que testar e como escrever o primeiro teste — com um semáforo que acende de verdade.**

“Funcionava ontem” não é garantia de nada. Um teste é uma promessa escrita:
*dado isto, o código devolve aquilo.* O ARA 113 ensina esse ciclo rodando uma
suíte simulada na sua máquina: você aperta o botão, os casos acendem um a um
em verde ou vermelho, e o semáforo mostra o placar. Um dos casos da
demonstração falha **de propósito** (a expectativa está errada: 10% de desconto
em 200 é 180, não 170) — porque ver o vermelho acontecer, sem quebrar nada de
verdade, é a lição mais importante: vermelho não é fracasso, é o teste
apontando onde a promessa e o código divergem.

Tudo roda local e privado, só em `127.0.0.1:1130`, sem rede externa, sem CDN,
sem telemetria e sem nenhuma dependência — só a biblioteca padrão do Node.

## O que ele faz

- **Suíte simulada interativa**: 6 casos sobre funções de exemplo (`soma`,
  `media`, `ehPar`, `maior`, `inverter`, `desconto`, `saudacao`), revelados um
  a um como num test runner de verdade, com taxa grande e semáforo
  verde/amarelo/vermelho. Um interruptor “corrigir a expectativa errada”
  mostra a suíte toda verde.
- **Anatomia de um teste**: preparar → agir → conferir (arrange/act/assert),
  com exemplo concreto.
- **Sua própria suíte**: escreva casos em JSON (`nome`, `operacao`,
  `entradas`, `esperado`) e rode pela CLI ou pela API; cada falha explica o
  esperado, o obtido e a pergunta certa (“o erro está no código ou na minha
  expectativa?”).
- **Dicas de quem já sofreu**: nome de teste que conta a regra, casos de
  borda (zero, vazio, máximo), rodar a cada mudança.

## Demonstração (saída real de `./bin/ara113 demo`)

```text
ARA 113 · Testes do Zero — demonstração (dados fictícios, data de referência 2026-12-16)

Por que testar? Porque “funcionava ontem” não é garantia de nada.
Um teste é uma promessa escrita: dado isto, o código devolve aquilo.

Suíte simulada: 6 casos
  ✓ VERDE    soma de dois positivos
      soma(2, 3) = 5 — como esperado.
  ✓ VERDE    soma com zero não muda nada
      soma(7, 0) = 7 — como esperado.
  ✓ VERDE    média de notas iguais é a própria nota
      media(8, 8, 8) = 8 — como esperado.
  ✓ VERDE    quatro é par
      ehPar(4) = true — como esperado.
  ✓ VERDE    inverter um palíndromo devolve o mesmo texto
      inverter(arara) = arara — como esperado.
  ✗ VERMELHO desconto de 10% em 200 (expectativa errada de propósito)
      esperava 170, mas desconto(200, 10) devolveu 180. Ou o código está errado, ou a expectativa está.

Placar: 5/6 verdes (83%) — semáforo amarelo.
```

![print da interface](assets/print.png)

![gráfico da suíte demo](assets/grafico.svg)

## Como rodar

Requer Node 22 ou mais novo (TypeScript com type stripping nativo, zero
dependências para instalar).

```sh
./bin/ara113 demo                              # suíte simulada no terminal
./bin/ara113 rodar exemplo/suite-exemplo.json  # a sua suíte (sai com código 1 se algo falhar)
./bin/ara113 grafico > assets/grafico.svg      # gráfico determinístico
./bin/ara113 serve                             # página em http://127.0.0.1:1130
make check                                     # testes + gráfico + demo + exemplo
```

Uma suíte sua é um JSON simples:

```json
{
  "casos": [
    { "nome": "média de três notas", "operacao": "media", "entradas": [7, 8, 9], "esperado": 8 }
  ]
}
```

## API local (127.0.0.1:1130)

| Rota | O que devolve |
|---|---|
| `GET /` | a página interativa |
| `GET /api/health` | `{"ok":true,"agente":"ara113","porta":1130}` |
| `GET /api/demo` | a suíte da demonstração já executada, em JSON |
| `POST /api/rodar` | executa a suíte enviada (`{"casos":[...]}`); 400 explicado se inválida |

## Testes

```sh
node --test tests/*.test.ts   # ou: make test
```

19 testes cobrindo o núcleo (caso verde, caso vermelho com esperado × obtido,
erro da operação virando caso vermelho, semáforo nas três cores, validação da
suíte), demo e gráfico determinísticos, servidor (health/demo/POST/página) e
a CLI.

## Privacidade

Nada sai da sua máquina: o servidor escuta só em `127.0.0.1`, a página não
carrega nada de fora e nenhum dado é gravado ou enviado. As funções sob teste
são exemplos didáticos embutidos — este agente ensina o ciclo de testar, não
executa código arbitrário seu.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
