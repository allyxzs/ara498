<p align="center"><img src="assets/logo.svg" width="180" alt="Logo do 498 Tipografia: Aa gigante num cartaz vermelho colado com fita"></p>

# 498 Tipografia

**Letra grande, cola fresca: escala e ritmo sem baixar fonte nenhuma.**

<p align="center"><img src="assets/demo.gif" width="820" alt="Demonstração: cartazes lambe-lambe sendo colados na parede — escala 16×1,25, ritmo e fiscal de CSS com nota 87/100"></p>

O **498 Tipografia** é o agente ARA especialista em tipografia local: monta
escala tipográfica por razão musical, sugere pares de fontes **só do sistema**
(nada de CDN, nada de download de fonte — aqui isso é o próprio tema), calcula
ritmo vertical na grade, mede a linha de texto, fiscaliza o CSS que você colar
e gera um espécime imprimível. Tudo em português, tudo na sua máquina: o
servidor escuta só em `127.0.0.1:4980` e nenhum dado sai daí.

A interface é uma **parede de lambe-lambe**: cartazes de papel rasgado colados
tortos com fita e cola escorrendo, letras garrafais em Impact/Georgia do
sistema, carimbo de "100% local" e pauta azul no cartaz do ritmo. Cada seção é
um cartaz de cor própria — vermelho, creme, azul, amarelo e verde — sobre a
parede de tijolos desenhada em CSS.

<p align="center"><img src="assets/print.png" width="820" alt="Print da parede: Aa TIPOGRAFIA no cartaz vermelho, escala 16×1,25 no creme, ritmo e medida no amarelo, fiscal de CSS 87/100 no verde"></p>

## O que ele faz

- **Escala tipográfica** — base + razão (segunda maior 1,125; terça menor 1,2;
  terça maior 1,25; quarta justa 1,333; quarta aumentada 1,414; quinta justa
  1,5; razão áurea 1,618; ou personalizada), degraus de `legenda` a `cartaz`
  com px, rem, pt e altura de linha encaixada na grade.
- **Pares de fontes do sistema** — 8 casamentos curados (Editorial clássico,
  Cartaz de rua, Humanista calmo, Serifada de livro, Grotesca suíça, Máquina
  de escrever, Revista de banca, Terminal amigável), cada um com clima, uso,
  contraste 1–5 e as pilhas `font-family` prontas para colar.
- **Ritmo vertical** — baseline configurável, linha do corpo na grade e
  espaços nomeados que dobram (respiro, aperto, parágrafo, bloco, seção,
  capítulo, praça).
- **Medida de linha** — caracteres por linha estimados (largura média ≈ 0,5em),
  veredito contra a faixa ideal de 45–75 e a largura ideal em px.
- **Fiscal de CSS** — cole um CSS e ele aponta tamanhos fora da escala,
  pilhas de fontes demais e `line-height` fora da grade, com nota de 0 a 100.
  O CSS analisado nunca sai da máquina.
- **Espécime imprimível** — HTML autossuficiente de uma página com a escala
  inteira, alfabeto completo com acentos e `@media print` (Ctrl+P e cola no
  mural).
- **Gráfico SVG** da escala, gerado pelo próprio código e conferido byte a
  byte nos testes e no CI.

<p align="center"><img src="assets/grafico.svg" width="820" alt="Gráfico de barras da escala 16px × 1,25, de legenda 10,24px a cartaz 61,04px"></p>

## Como rodar

Requisito único: **Node ≥ 22** (ele executa TypeScript nativamente; não há
dependências para instalar, nem `npm install`, nem rede).

```sh
./ara498 help        # todos os comandos
./ara498 demo        # demonstração determinística em JSON
./ara498 serve       # parede lambe-lambe em http://127.0.0.1:4980/
```

## Exemplos reais (valores conferidos)

Escala padrão — base 16px, terça maior (1,25), grade de 8px:

```console
$ ./ara498 escala
Escala 16px × 1.25 (terca-maior), grade de 8px
passo  nome          px      rem     pt    linha
   -2  legenda        10.24    0.64   7.68  16px (1.563×)
   -1  pequeno         12.8    0.8    9.6  24px (1.875×)
    0  corpo             16       1     12  24px (1.5×)
    1  destaque          20    1.25     15  32px (1.6×)
    2  subtitulo         25  1.5625  18.75  32px (1.28×)
    3  titulo-3       31.25  1.9531  23.44  40px (1.28×)
    4  titulo-2       39.06  2.4414   29.3  56px (1.434×)
    5  titulo-1       48.83  3.0518  36.62  56px (1.147×)
    6  cartaz         61.04  3.8147  45.78  72px (1.18×)
```

Ritmo e medida:

```console
$ ./ara498 ritmo
Corpo 16px, linha 24px na grade de 8px
  espaço respiro    8px (0.5rem)
  espaço aperto     16px (1rem)
  espaço paragrafo  32px (2rem)
  espaço bloco      64px (4rem)
  espaço secao      128px (8rem)
  espaço capitulo   256px (16rem)
  espaço praca      512px (32rem)
Coluna de 640px: ~80 caracteres/linha — longa: cansa em texto corrido.
Largura ideal p/ 16px: 360–600px.
```

Fiscalizando um CSS local (o da demo tira **87/100**: um tamanho fora da
escala, 17px, e uma linha fora da grade, 23px):

```console
$ ./ara498 analise meu.css
Nota 87/100
• tamanhos fora da escala 16×1.25: 17px.
• 3 pilha(s) de fontes: dentro do limite saudável de 3.
• line-height fora da grade de 8px: 23px.
• line-height sem unidade (1.5): boa prática, escala junto com a fonte.
tamanhos: 10.24, 12.8, 16, 17, 25, 61.04px · famílias: 3
```

Outros comandos:

```sh
./ara498 escala --base 18 --razao 1,5 --baseline 4
./ara498 pares
./ara498 ritmo --base 18 --largura 720
./ara498 analise - < meu.css          # também lê da stdin
./ara498 especime --par editorial-classico --saida especime.html
./ara498 grafico --saida assets/grafico.svg
```

## Web e API

`./ara498 serve` sobe a parede em `http://127.0.0.1:4980/` (só loopback,
nunca `0.0.0.0`). A API JSON responde **200/400/404/405** conforme o caso:

| Rota | Método | O que faz |
| --- | --- | --- |
| `/` | GET | parede lambe-lambe (HTML/CSS/JS inline, zero CDN) |
| `/api/saude` | GET | `{ ok, agente, endereco, porta }` |
| `/api/demo` | GET | a demonstração determinística |
| `/api/pares` | GET | os 8 pares de fontes do sistema |
| `/api/grafico.svg` | GET | gráfico SVG da escala padrão |
| `/api/escala` | POST | `{ base, razao, baseline, de, ate }` → degraus |
| `/api/ritmo` | POST | `{ base, baseline, larguraPx }` → ritmo + medida |
| `/api/analise` | POST | `{ css, base, razao, baseline }` → achados + nota |
| `/api/especime` | POST | `{ par, base, razao, frase }` → `{ html }` imprimível |

```sh
curl -s -X POST http://127.0.0.1:4980/api/escala \
  -H 'content-type: application/json' -d '{"base":16,"razao":1.25}'
# → degraus de 10.24px (legenda) a 61.04px (cartaz)
```

## Testes

```sh
node --test tests/testes.ts   # ou: make test
```

14 testes com o runner nativo do Node: degraus-âncora da escala, linhas na
grade, razões nomeadas, os 8 pares sem URL externa, ritmo que dobra, medida
de 640px = 80 caracteres, nota 87 da análise-demo, espécime escapado e sem
rede, gráfico byte a byte contra `assets/grafico.svg`, demo determinística e
a API respondendo 200/400/404/405 num servidor efêmero.

Para regenerar os assets visuais a partir da saída real da demo (requer
Pillow, só nessa hora):

```sh
make assets    # grafico.svg pelo código + demo.gif/print.png via PIL
```

## Estrutura

```
ara498                  lançador (sh → node src/cli.ts)
src/nucleo.ts           escala, pares, ritmo, medida, análise, espécime, SVG, demo
src/pagina.ts           a parede lambe-lambe (HTML/CSS/JS inline)
src/servidor.ts         servidor 127.0.0.1:4980 + API JSON
src/cli.ts              demo, serve, escala, pares, ritmo, analise, especime, grafico, help
tests/testes.ts         14 testes (node --test)
tools/gerar_assets.py   demo.gif + print.png 820×460 via PIL, da demo real
assets/                 logo.svg, demo.gif, print.png, grafico.svg
Makefile · CHANGELOG.md · LICENSE (MIT) · .github/workflows/ci.yml
```

## Limitações honestas

- As pilhas são de fontes do sistema: o desenho exato muda entre Windows,
  macOS e Linux (é o preço — e a graça — de não baixar fonte nenhuma).
- Caracteres por linha é estimativa pela largura média de 0,5em; fontes
  condensadas ou muito largas deslocam o número real.
- O fiscal de CSS é leitura por expressões regulares de `font-size`,
  `font-family` e `line-height` em px/rem/em/pt — não interpreta variáveis
  CSS, `clamp()`, cascata nem herança.
- A altura de linha usa fatores fixos por faixa de tamanho (1,5 no corpo,
  1,25 em subtítulos, 1,1 em cartaz) encaixados na grade; é ponto de partida,
  não lei.
- Sem rede por desenho: não busca fontes, não mede páginas alheias, não
  sincroniza nada. Se um dia você pedir uma URL explicitamente, isso será um
  comando novo e documentado — hoje ele não existe.

## Licença

MIT © 2026 allyxzs. Cole, rasgue, recole.
