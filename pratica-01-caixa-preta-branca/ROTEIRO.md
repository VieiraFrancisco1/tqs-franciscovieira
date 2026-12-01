# Prática 01: caixa-preta x caixa-branca com IA

**Disciplina:** Teste e Qualidade de Software, ADS, IFCE Campus Boa Viagem
**Nome:** Francisco de Assis Vieira Filho

## O que você vai fazer

Um colega escreveu a função que calcula o preço do ingresso do **Cine Sertão**, e ela precisa ser testada antes de ir para produção. Você vai pedir testes a uma IA de três formas e depois medir o que cada uma alcançou:

- **Caixa-preta:** a IA conhece só a **especificação**, o que a função *deveria* fazer.
- **Caixa-branca:** a IA conhece só o **código**, como a função *foi feita*.
- **Caixa-cinza:** a IA conhece **as duas coisas**, e a especificação é a referência.

## O que tem nesta pasta

| Arquivo | Conteúdo |
|---|---|
| `especificacao.md` | As regras do preço do ingresso |
| `src/ingresso.js` | O código do colega, que você vai testar |
| `test/` | Onde você vai salvar os testes gerados pela IA |
| `ROTEIRO.md` | Este roteiro, com a ficha de registro no final |

---

## Passo 0: o seu repositório da disciplina (10 min, só na primeira prática)

Todas as práticas da disciplina ficam num **único repositório seu**, uma pasta por prática. No fim do semestre, ele vira o seu portfólio de testes.

1. No GitHub, crie um repositório **público** chamado **`tqs-seunome`** (exemplo: `tqs-maria-silva`), marcando a opção **Add a README file**.
2. Descompacte o `pratica-estudante.zip`. A pasta descompactada se chama **`pratica-01-caixa-preta-branca`**.
3. Você vai enviar essa pasta para o repositório no **Passo 7**, no fim da aula. Por enquanto, trabalhe nela no computador.

> Nas próximas práticas, o repositório já existe: você só acrescenta a pasta nova.

---

## Passo 1: abrir a pasta e conferir o Node (5 min)

1. Abra a pasta `pratica-01-caixa-preta-branca` no editor (VS Code ou outro).
2. Abra um terminal **dentro da pasta** (no VS Code: menu *Terminal* > *New Terminal*).
3. Digite:

```
node -v
```

Deve aparecer `v20` ou um número maior. Se aparecer `v18` ou um erro, chame o professor.

> **Atenção:** neste momento, abra **só** o arquivo `especificacao.md`. Não abra o `src/ingresso.js` ainda.

---

## Passo 2: rodada da caixa-preta (20 min)

1. Leia a especificação com calma.
2. Abra uma **conversa nova** numa IA (ChatGPT, Gemini, Claude, Copilot ou outra).
3. Copie o texto abaixo, cole na IA e, no lugar indicado, cole **todo** o conteúdo do `especificacao.md`:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para a função descrita na especificação abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Cubra todas as regras, os valores de fronteira e os casos de erro.
Responda só com o código, num único arquivo.

[COLE AQUI O CONTEÚDO DE especificacao.md]
```

4. Na pasta `test`, crie o arquivo **`caixa-preta.test.js`** e cole nele o código que a IA gerou.
5. No terminal, rode:

```
node --test test/caixa-preta.test.js
```

6. No fim da saída aparecem as linhas `pass` (testes que passaram) e `fail` (testes que falharam). Anote os números na ficha.

---

## Passo 3: rodada da caixa-branca (15 min)

1. Agora sim, abra o arquivo `src/ingresso.js`.
2. Abra **outra conversa nova** na IA. Não use a mesma conversa: a IA desta rodada não pode ter visto a especificação.
3. Copie o texto abaixo, cole na IA e, no lugar indicado, cole **todo** o conteúdo do `src/ingresso.js`:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para o código abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Cubra todos os caminhos do código: cada if e cada condição.
Responda só com o código, num único arquivo.

[COLE AQUI O CONTEÚDO DE src/ingresso.js]
```

4. Na pasta `test`, crie o arquivo **`caixa-branca.test.js`** e cole nele o código gerado.
5. No terminal, rode:

```
node --test test/caixa-branca.test.js
```

6. Anote os números na ficha.

---

## Passo 4: rodada da caixa-cinza (15 min)

1. Abra **mais uma conversa nova** na IA.
2. Copie o texto abaixo e cole, nos lugares indicados, a especificação e o código:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para a função abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Use o código para encontrar todos os caminhos que precisam ser testados,
mas tire os resultados esperados SOMENTE da especificação.
Se o código fizer algo que a especificação não prevê, escreva um teste que
espere o comportamento da especificação.
Responda só com o código, num único arquivo.

ESPECIFICAÇÃO:
[COLE AQUI O CONTEÚDO DE especificacao.md]

CÓDIGO:
[COLE AQUI O CONTEÚDO DE src/ingresso.js]
```

3. Na pasta `test`, crie o arquivo **`caixa-cinza.test.js`** e cole nele o código gerado.
4. No terminal, rode:

```
node --test test/caixa-cinza.test.js
```

5. Anote os números na ficha.

---

## Passo 5: o que a caixa-preta deixou de ver? (10 min)

A **cobertura de código** mede quais linhas do código foram percorridas pelos testes. Rode os testes de **caixa-preta** de novo, agora medindo a cobertura:

```
node --test --experimental-test-coverage test/caixa-preta.test.js
```

Role até o **fim** da saída, até o trecho `start of coverage report`. Procure a linha do `ingresso.js`:

```
# file          | line % | branch % | funcs % | uncovered lines
#  ingresso.js  |  ...   |   ...    |   ...   | ...
```

A coluna **`uncovered lines`** mostra as linhas que **nenhum** teste de caixa-preta percorreu. Abra o `src/ingresso.js` e veja o que está nessas linhas. Anote na ficha.

---

## Passo 6: análise (15 min)

Abra lado a lado a especificação e os três arquivos de teste.

**Nos testes que FALHARAM:** quem está errado, o código ou o teste? Quem decide é a especificação.

**Nos testes que PASSARAM:** o valor esperado em cada teste está de acordo com a especificação? Procure testes que passaram, mas esperam um resultado que contraria alguma regra.

**Na cobertura:** as linhas não percorridas pela caixa-preta escondiam algum problema?

Preencha a ficha abaixo.

---

## Ficha de registro

| | Caixa-preta | Caixa-branca | Caixa-cinza |
|---|---|---|---|
| Quantos testes a IA gerou | 32 | 20 | 41 |
| Quantos passaram no código | 16 | 20 | 21 |
| Quantos falharam no código | 16 | 0 | 20 |
| Problemas do código encontrados (descreva) | Aos 2 anos cobra ingresso; aos 60 não aplica meia; acumula meia de estudante e idoso; não dá desconto em `ter`; não valida idades inválidas. | Nenhum apontado como falha pelos testes, pois eles reproduzem o comportamento do código. A comparação posterior com a especificação revelou os comportamentos incorretos listados abaixo. | Todos os problemas da caixa-preta, além da promoção indevida de quarta-feira para adolescentes de 13 a 17 anos e da aceitação indevida de `terca`. |
| Testes que passaram, mas esperam algo contrário à especificação (quais) | Nenhum. | 13 testes: idade igual a 2; quarta: início da promoção; quarta: fim da promoção; quarta: promoção precede desconto de estudante; idade igual a 60; estudante acima de 60; terca: inteira; terca: estudante; terca: estudante acima de 60; ter: sem desconto; idade negativa retorna zero; idade acima de 120; idade fracionária. | Nenhum. |

**IA usada:** ChatGPT.

**Cobertura da caixa-preta (Passo 5):** 88,89% das linhas, 88,24% das ramificações e 100% das funções. Linhas não percorridas: 17–18 e 30–31. Nas linhas 17–18 está o retorno de R$ 10,00 da promoção de quarta-feira, que não existe na especificação. Nas linhas 30–31 está a aplicação do desconto de 20% quando o dia é `terca`, um valor inválido pela especificação. O dia correto, `ter`, é aceito, mas não recebe o desconto.

**Pergunta 1:** qual das três rodadas encontrou mais problemas? Por que você acha que isso aconteceu?

A caixa-cinza encontrou mais problemas, porque conseguiu usar o código para identificar os caminhos que precisavam ser testados e a especificação para definir os resultados corretos. Assim, encontrou também a promoção de quarta-feira e a aceitação do dia `terca`, que não foram percebidas na caixa-preta. A caixa-branca teve todos os testes aprovados, mas isso não significa que o sistema esteja correto, porque alguns testes confirmaram comportamentos que contrariam a especificação.

**Pergunta 2:** se você só pudesse usar uma das abordagens para testar um sistema real, qual escolheria, e o que perderia?

Eu escolheria a caixa-cinza, pois ela permite verificar tanto as regras do sistema quanto os caminhos do código. Com isso, consigo identificar falhas que não seriam tão fáceis de perceber usando apenas uma das outras abordagens. Porém, perderia a independência de uma avaliação feita exclusivamente pela especificação e o foco isolado na estrutura interna do código. Também precisaria ter acesso ao código e a uma especificação confiável.

**Registro da execução:** Node.js v22.16.0. Cobertura adicional: caixa-branca e caixa-cinza obtiveram 100% de linhas, ramificações e funções. O código original não foi alterado.

**Observação metodológica:** as três rodadas foram elaboradas na mesma conversa, em etapas. A caixa-preta foi escrita antes de abrir o código, a caixa-branca caracterizou a implementação, e a caixa-cinza confrontou a implementação com a especificação. Não foram abertas três conversas independentes, como pede o roteiro.

---

## Passo 7: entrega no GitHub (5 min)

1. Abra o seu repositório `tqs-seunome` no GitHub.
2. Clique em **Add file** > **Upload files** e arraste a pasta **`pratica-01-caixa-preta-branca`** inteira (com a ficha preenchida e os três arquivos de teste).
3. Mensagem do commit: `Prática 01: caixa-preta x caixa-branca`. Clique em **Commit changes**.
4. **Confira** se a pasta apareceu no repositório com as subpastas `src` e `test`. Se não aparecerem, envie de novo.
5. Envie no Classroom o link do seu repositório.

> Quem preferir pode usar o terminal (`git add`, `git commit` e `git push`).
