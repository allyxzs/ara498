// Testes do ARA 498 com o runner nativo do Node (node --test).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  PARES,
  analisarCss,
  buscarPar,
  demo,
  gerarEscala,
  gerarEspecime,
  gerarGraficoSvg,
  linhaNaGrade,
  medirLinha,
  nomeDaRazao,
  ritmoVertical,
} from "../src/nucleo.ts";
import { criarServidor } from "../src/servidor.ts";

test("escala 16 x 1.25 tem os degraus-âncora", () => {
  const e = gerarEscala(16, 1.25, -2, 6, 8);
  assert.equal(e.length, 9);
  assert.deepEqual(e.map((d) => d.px), [10.24, 12.8, 16, 20, 25, 31.25, 39.06, 48.83, 61.04]);
  assert.equal(e[2].nome, "corpo");
  assert.equal(e[8].nome, "cartaz");
  assert.equal(e[2].rem, 1);
  assert.equal(e[2].pt, 12);
});

test("alturas de linha caem na grade de 8px", () => {
  for (const d of gerarEscala(16, 1.25)) assert.equal(d.linhaPx % 8, 0, d.nome);
  assert.equal(linhaNaGrade(16, 8, 1.5), 24);
  assert.equal(linhaNaGrade(61.04, 8, 1.1), 72);
});

test("razões nomeadas e personalizada", () => {
  assert.equal(nomeDaRazao(1.25), "terca-maior");
  assert.equal(nomeDaRazao(1.618), "razao-aurea");
  assert.equal(nomeDaRazao(1.31), "personalizada");
});

test("escala rejeita entradas absurdas", () => {
  assert.throws(() => gerarEscala(4), /base/);
  assert.throws(() => gerarEscala(16, 3), /razao/);
  assert.throws(() => gerarEscala(16, 1.25, 5, 2), /passos/);
});

test("há 8 pares, todos só com fontes do sistema", () => {
  assert.equal(PARES.length, 8);
  const ids = new Set(PARES.map((p) => p.id));
  assert.equal(ids.size, 8);
  for (const p of PARES) {
    assert.ok(!/https?:|url\(|@import/.test(p.titulo + p.texto + p.mono), p.id);
    assert.ok(p.contraste >= 1 && p.contraste <= 5);
  }
  assert.equal(buscarPar("cartaz-de-rua").nome, "Cartaz de rua");
  assert.throws(() => buscarPar("inexistente"), /par desconhecido/);
});

test("ritmo vertical dobra a partir da baseline", () => {
  const r = ritmoVertical(16, 8);
  assert.equal(r.linhaCorpoPx, 24);
  assert.deepEqual(r.espacos.map((e) => e.px), [8, 16, 32, 64, 128, 256, 512]);
  assert.equal(r.espacos[3].rem, 4);
});

test("medida de linha: 640px a 16px = 80 caracteres, longa", () => {
  const m = medirLinha(640, 16);
  assert.equal(m.caracteresPorLinha, 80);
  assert.match(m.veredito, /longa/);
  assert.deepEqual(m.larguraIdealPx, { min: 360, max: 600 });
  assert.match(medirLinha(480, 16).veredito, /ideal/);
  assert.match(medirLinha(200, 16).veredito, /curta demais/);
});

test("análise da demo acha o tamanho fora da escala e a linha fora da grade", () => {
  const d = demo();
  assert.deepEqual(d.analiseDemo.tamanhosPx, [10.24, 12.8, 16, 17, 25, 61.04]);
  assert.equal(d.analiseDemo.familias.length, 3);
  assert.ok(d.analiseDemo.achados.some((a) => a.includes("17")));
  assert.ok(d.analiseDemo.achados.some((a) => a.includes("23px")));
  assert.equal(d.analiseDemo.nota, 87);
});

test("CSS limpo tira nota 100 e CSS vazio é erro", () => {
  const limpo = analisarCss("body{font-family:Georgia,serif;font-size:16px;line-height:24px}h1{font-size:25px;line-height:32px}");
  assert.equal(limpo.nota, 100);
  assert.throws(() => analisarCss("  "), /vazio/);
});

test("análise converte rem e pt para px", () => {
  const a = analisarCss("p{font-size:1rem}a{font-size:12pt}");
  assert.deepEqual(a.tamanhosPx, [16]);
});

test("espécime é autossuficiente e escapa a frase", () => {
  const html = gerarEspecime("editorial-classico", 16, 1.25, "<script>x</script>");
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(!/https?:\/\//.test(html));
  assert.ok(html.includes("@media print"));
  assert.ok(html.includes("61.04px"));
});

test("gráfico SVG é determinístico e bate byte a byte com o asset", () => {
  const svg = gerarGraficoSvg(16, 1.25);
  assert.equal(svg, gerarGraficoSvg(16, 1.25));
  const asset = readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf-8");
  assert.equal(svg, asset);
  assert.ok(svg.includes("61.04px / 3.8147rem / linha 72px"));
});

test("demo é determinística e traz os valores-âncora", () => {
  assert.deepEqual(demo(), demo());
  const d = demo();
  assert.equal(d.agente, "498 Tipografia");
  assert.equal(d.escala.degraus.length, 9);
  assert.equal(d.medida.caracteresPorLinha, 80);
  assert.equal(d.pares.length, 8);
});

test("API responde 200/400/404/405", async () => {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const porta = (servidor.address() as { port: number }).port;
  const base = `http://127.0.0.1:${porta}`;
  try {
    const saude = await fetch(`${base}/api/saude`);
    assert.equal(saude.status, 200);
    assert.equal((await saude.json()).porta, 4980);

    const escala = await fetch(`${base}/api/escala`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ base: 16, razao: 1.25 }),
    });
    assert.equal(escala.status, 200);
    assert.equal((await escala.json()).degraus[8].px, 61.04);

    const invalida = await fetch(`${base}/api/escala`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ base: 999 }),
    });
    assert.equal(invalida.status, 400);

    const jsonRuim = await fetch(`${base}/api/escala`, { method: "POST", body: "{ops" });
    assert.equal(jsonRuim.status, 400);

    assert.equal((await fetch(`${base}/nao-existe`)).status, 404);
    assert.equal((await fetch(`${base}/api/escala`)).status, 405);
    assert.equal((await fetch(`${base}/api/demo`, { method: "DELETE" })).status, 405);

    const pagina = await fetch(`${base}/`);
    assert.equal(pagina.status, 200);
    const html = await pagina.text();
    assert.ok(html.includes("lambe-lambe"));
    assert.ok(!/src="https?:|href="https?:/.test(html));
  } finally {
    servidor.close();
  }
});
