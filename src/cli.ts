#!/usr/bin/env node
// CLI do ARA 498 Tipografia. Node >= 22 executa TypeScript nativamente
// (type stripping); nenhuma dependência externa, nenhuma rede.
import { readFileSync, writeFileSync } from "node:fs";
import {
  PARES,
  analisarCss,
  demo,
  gerarEscala,
  gerarEspecime,
  gerarGraficoSvg,
  medirLinha,
  nomeDaRazao,
  ritmoVertical,
} from "./nucleo.ts";
import { servir } from "./servidor.ts";

const AJUDA = `498 Tipografia — letra grande, cola fresca: escala e ritmo sem baixar fonte nenhuma.

Uso: ./ara498 <comando> [opções]

Comandos:
  demo                      demonstração determinística (JSON)
  serve                     sobe a parede em http://127.0.0.1:4980/
  escala [--base 16] [--razao 1.25] [--baseline 8]
                            escala tipográfica em tabela
  pares                     pares de fontes do sistema
  ritmo [--base 16] [--baseline 8] [--largura 640]
                            ritmo vertical + medida de linha
  analise <arquivo.css>     fiscaliza um CSS local (ou "-" para stdin)
  especime [--par cartaz-de-rua] [--base 16] [--razao 1.25] [--saida especime.html]
                            espécime imprimível em HTML
  grafico [--base 16] [--razao 1.25] [--saida assets/grafico.svg]
                            gráfico SVG da escala
  help                      esta ajuda

Tudo roda local e privado: nenhum dado sai da máquina, nenhuma fonte é baixada.
Requisito: Node >= 22 (TypeScript nativo, sem instalar nada).`;

function opcao(args: string[], nome: string, padrao: string): string {
  const i = args.indexOf(`--${nome}`);
  if (i === -1) return padrao;
  if (i + 1 >= args.length) throw new Error(`--${nome} pede um valor.`);
  return args[i + 1];
}

function numeroOpcao(args: string[], nome: string, padrao: number): number {
  const bruto = opcao(args, nome, String(padrao));
  const valor = Number(bruto.replace(",", "."));
  if (!Number.isFinite(valor)) throw new Error(`--${nome} deve ser número; veio "${bruto}".`);
  return valor;
}

function main(): void {
  const [comando = "help", ...args] = process.argv.slice(2);
  switch (comando) {
    case "help":
    case "--help":
    case "-h":
      console.log(AJUDA);
      return;
    case "demo":
      console.log(JSON.stringify(demo(), null, 2));
      return;
    case "serve":
      servir();
      return;
    case "escala": {
      const base = numeroOpcao(args, "base", 16);
      const razao = numeroOpcao(args, "razao", 1.25);
      const baseline = numeroOpcao(args, "baseline", 8);
      console.log(`Escala ${base}px × ${razao} (${nomeDaRazao(razao)}), grade de ${baseline}px`);
      console.log("passo  nome          px      rem     pt    linha");
      for (const d of gerarEscala(base, razao, -2, 6, baseline)) {
        console.log(
          `${String(d.passo).padStart(5)}  ${d.nome.padEnd(13)} ${String(d.px).padStart(6)}  ` +
          `${String(d.rem).padStart(6)}  ${String(d.pt).padStart(5)}  ${d.linhaPx}px (${d.linhaRazao}×)`,
        );
      }
      return;
    }
    case "pares":
      for (const p of PARES) {
        console.log(`${p.nome} (${p.id}) — contraste ${p.contraste}/5`);
        console.log(`  clima: ${p.clima} · uso: ${p.uso}`);
        console.log(`  título: ${p.titulo}`);
        console.log(`  texto:  ${p.texto}`);
      }
      return;
    case "ritmo": {
      const base = numeroOpcao(args, "base", 16);
      const baseline = numeroOpcao(args, "baseline", 8);
      const largura = numeroOpcao(args, "largura", 640);
      const ritmo = ritmoVertical(base, baseline);
      const medida = medirLinha(largura, base);
      console.log(`Corpo ${ritmo.corpoPx}px, linha ${ritmo.linhaCorpoPx}px na grade de ${baseline}px`);
      for (const e of ritmo.espacos) console.log(`  espaço ${e.nome.padEnd(10)} ${e.px}px (${e.rem}rem)`);
      console.log(`Coluna de ${largura}px: ~${medida.caracteresPorLinha} caracteres/linha — ${medida.veredito}.`);
      console.log(`Largura ideal p/ ${base}px: ${medida.larguraIdealPx.min}–${medida.larguraIdealPx.max}px.`);
      return;
    }
    case "analise": {
      const arquivo = args[0];
      if (!arquivo) throw new Error("uso: ./ara498 analise <arquivo.css> (ou - para stdin)");
      const css = arquivo === "-" ? readFileSync(0, "utf-8") : readFileSync(arquivo, "utf-8");
      const resultado = analisarCss(
        css,
        numeroOpcao(args, "base", 16),
        numeroOpcao(args, "razao", 1.25),
        numeroOpcao(args, "baseline", 8),
      );
      console.log(`Nota ${resultado.nota}/100`);
      for (const achado of resultado.achados) console.log(`• ${achado}`);
      console.log(`tamanhos: ${resultado.tamanhosPx.join(", ")}px · famílias: ${resultado.familias.length}`);
      return;
    }
    case "especime": {
      const saida = opcao(args, "saida", "especime.html");
      const html = gerarEspecime(
        opcao(args, "par", "cartaz-de-rua"),
        numeroOpcao(args, "base", 16),
        numeroOpcao(args, "razao", 1.25),
        opcao(args, "frase", "Cola, papel e letra grande"),
      );
      writeFileSync(saida, html);
      console.log(`Espécime colado em ${saida} (${Buffer.byteLength(html)} bytes). Abra e imprima com Ctrl+P.`);
      return;
    }
    case "grafico": {
      const saida = opcao(args, "saida", "assets/grafico.svg");
      const svg = gerarGraficoSvg(numeroOpcao(args, "base", 16), numeroOpcao(args, "razao", 1.25));
      writeFileSync(saida, svg);
      console.log(`Gráfico colado em ${saida} (${Buffer.byteLength(svg)} bytes).`);
      return;
    }
    default:
      console.error(`Comando desconhecido: ${comando}\n`);
      console.error(AJUDA);
      process.exitCode = 2;
  }
}

try {
  main();
} catch (e) {
  console.error(`Descolou: ${e instanceof Error ? e.message : String(e)}`);
  process.exitCode = 1;
}
