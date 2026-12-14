// ARA 498 Tipografia — núcleo puro, sem rede e sem dependências.
// Escala tipográfica, pares de fontes do sistema, ritmo vertical,
// medida de linha, análise de CSS e espécime imprimível.

export interface Degrau {
  passo: number;
  nome: string;
  px: number;
  rem: number;
  pt: number;
  linhaPx: number;
  linhaRazao: number;
}

export interface ParDeFontes {
  id: string;
  nome: string;
  clima: string;
  uso: string;
  contraste: number; // 1 (parecido) a 5 (opostos)
  titulo: string;
  texto: string;
  mono: string;
}

export const RAZOES: Record<string, number> = {
  "segunda-maior": 1.125,
  "terca-menor": 1.2,
  "terca-maior": 1.25,
  "quarta-justa": 1.333,
  "quarta-aumentada": 1.414,
  "quinta-justa": 1.5,
  "razao-aurea": 1.618,
};

const NOMES: Record<number, string> = {
  [-3]: "micro",
  [-2]: "legenda",
  [-1]: "pequeno",
  0: "corpo",
  1: "destaque",
  2: "subtitulo",
  3: "titulo-3",
  4: "titulo-2",
  5: "titulo-1",
  6: "cartaz",
  7: "lambe-lambe",
  8: "outdoor",
};

export function arredondar(valor: number, casas: number = 2): number {
  const f = 10 ** casas;
  return Math.round(valor * f) / f;
}

function validarNumero(valor: unknown, campo: string, min: number, max: number): number {
  if (typeof valor !== "number" || !Number.isFinite(valor) || valor < min || valor > max) {
    throw new Error(`${campo} deve ser um número entre ${min} e ${max}.`);
  }
  return valor;
}

/** Altura de linha encaixada na grade: menor múltiplo da baseline >= fonte * fator. */
export function linhaNaGrade(fontePx: number, baseline: number = 8, fator: number = 1.4): number {
  validarNumero(fontePx, "fontePx", 1, 500);
  validarNumero(baseline, "baseline", 1, 64);
  validarNumero(fator, "fator", 1, 3);
  return Math.ceil((fontePx * fator) / baseline) * baseline;
}

export function gerarEscala(
  base: number = 16,
  razao: number = 1.25,
  de: number = -2,
  ate: number = 6,
  baseline: number = 8,
): Degrau[] {
  validarNumero(base, "base", 8, 32);
  validarNumero(razao, "razao", 1.05, 2);
  if (!Number.isInteger(de) || !Number.isInteger(ate) || de < -3 || ate > 8 || de > ate) {
    throw new Error("passos devem ser inteiros com -3 <= de <= ate <= 8.");
  }
  validarNumero(baseline, "baseline", 1, 64);
  const degraus: Degrau[] = [];
  for (let passo = de; passo <= ate; passo++) {
    const pxBruto = base * razao ** passo;
    // Títulos grandes pedem entrelinha mais fechada que texto corrido.
    const fator = pxBruto >= 40 ? 1.1 : pxBruto >= 24 ? 1.25 : 1.5;
    const linhaPx = linhaNaGrade(pxBruto, baseline, fator);
    degraus.push({
      passo,
      nome: NOMES[passo] ?? `passo-${passo}`,
      px: arredondar(pxBruto),
      rem: arredondar(pxBruto / 16, 4),
      pt: arredondar(pxBruto * 0.75),
      linhaPx,
      linhaRazao: arredondar(linhaPx / pxBruto, 3),
    });
  }
  return degraus;
}

export function nomeDaRazao(razao: number): string {
  for (const [nome, valor] of Object.entries(RAZOES)) {
    if (Math.abs(valor - razao) < 0.001) return nome;
  }
  return "personalizada";
}

// Pilhas só de fontes que já vêm no sistema: nada é baixado, nunca.
export const PARES: ParDeFontes[] = [
  {
    id: "editorial-classico",
    nome: "Editorial clássico",
    clima: "jornal sério, livro bem impresso",
    uso: "artigos longos, documentação, blogs",
    contraste: 4,
    titulo: "Georgia, 'Times New Roman', Times, serif",
    texto: "-apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    mono: "ui-monospace, 'SF Mono', Consolas, 'Liberation Mono', monospace",
  },
  {
    id: "cartaz-de-rua",
    nome: "Cartaz de rua",
    clima: "lambe-lambe, show de sábado, cola fresca",
    uso: "landing pages, eventos, chamadas grandes",
    contraste: 5,
    titulo: "Impact, 'Arial Narrow Bold', 'Franklin Gothic Medium', sans-serif",
    texto: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    mono: "'Courier New', Courier, monospace",
  },
  {
    id: "humanista-calmo",
    nome: "Humanista calmo",
    clima: "interface amigável, leitura sem esforço",
    uso: "aplicativos, painéis, formulários",
    contraste: 2,
    titulo: "'Segoe UI', -apple-system, Roboto, 'Noto Sans', sans-serif",
    texto: "'Segoe UI', -apple-system, Roboto, 'Noto Sans', sans-serif",
    mono: "ui-monospace, Consolas, 'DejaVu Sans Mono', monospace",
  },
  {
    id: "serifada-de-livro",
    nome: "Serifada de livro",
    clima: "romance, ensaio, margem larga",
    uso: "textos longos, e-books, relatórios",
    contraste: 1,
    titulo: "'Palatino Linotype', Palatino, Georgia, serif",
    texto: "Georgia, 'Noto Serif', 'Times New Roman', serif",
    mono: "'Courier New', Courier, monospace",
  },
  {
    id: "grotesca-suica",
    nome: "Grotesca suíça",
    clima: "grade, sinalização, aeroporto",
    uso: "sistemas de design, dados, tabelas",
    contraste: 2,
    titulo: "'Helvetica Neue', Helvetica, Arial, 'Liberation Sans', sans-serif",
    texto: "'Helvetica Neue', Helvetica, Arial, 'Liberation Sans', sans-serif",
    mono: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
  },
  {
    id: "maquina-de-escrever",
    nome: "Máquina de escrever",
    clima: "roteiro, ata, fita de tinta gasta",
    uso: "notas, changelogs, poesia concreta",
    contraste: 3,
    titulo: "'Courier New', Courier, monospace",
    texto: "Georgia, 'Times New Roman', serif",
    mono: "'Courier New', Courier, monospace",
  },
  {
    id: "revista-de-banca",
    nome: "Revista de banca",
    clima: "manchete gritada, legenda miúda",
    uso: "portais de notícia, capas, chamadas",
    contraste: 5,
    titulo: "'Arial Black', 'Archivo Black', Gadget, sans-serif",
    texto: "Verdana, Geneva, Tahoma, sans-serif",
    mono: "Consolas, 'Lucida Console', monospace",
  },
  {
    id: "terminal-amigavel",
    nome: "Terminal amigável",
    clima: "código com respiro, log legível",
    uso: "ferramentas de dev, docs técnicas",
    contraste: 3,
    titulo: "ui-monospace, 'Cascadia Code', Consolas, monospace",
    texto: "-apple-system, 'Segoe UI', Roboto, sans-serif",
    mono: "ui-monospace, 'Cascadia Code', Consolas, monospace",
  },
];

export function buscarPar(id: string): ParDeFontes {
  const par = PARES.find((p) => p.id === id);
  if (!par) throw new Error(`par desconhecido: ${id}. Opções: ${PARES.map((p) => p.id).join(", ")}.`);
  return par;
}

export interface Ritmo {
  baseline: number;
  corpoPx: number;
  linhaCorpoPx: number;
  espacos: { nome: string; px: number; rem: number }[];
}

export function ritmoVertical(base: number = 16, baseline: number = 8): Ritmo {
  validarNumero(base, "base", 8, 32);
  validarNumero(baseline, "baseline", 2, 32);
  const nomes = ["respiro", "aperto", "paragrafo", "bloco", "secao", "capitulo", "praca"];
  return {
    baseline,
    corpoPx: base,
    linhaCorpoPx: linhaNaGrade(base, baseline, 1.5),
    espacos: nomes.map((nome, i) => {
      const px = baseline * 2 ** i;
      return { nome, px, rem: arredondar(px / 16, 4) };
    }),
  };
}

export interface Medida {
  larguraPx: number;
  fontePx: number;
  caracteresPorLinha: number;
  veredito: string;
  larguraIdealPx: { min: number; max: number };
}

/** Estimativa clássica: largura média do caractere ≈ 0,5em. Ideal: 45–75 caracteres. */
export function medirLinha(larguraPx: number, fontePx: number = 16): Medida {
  validarNumero(larguraPx, "larguraPx", 50, 5000);
  validarNumero(fontePx, "fontePx", 6, 200);
  const cpl = Math.round(larguraPx / (fontePx * 0.5));
  const veredito =
    cpl < 35 ? "curta demais: quebra o ritmo a cada suspiro"
    : cpl < 45 ? "curta: boa para legenda e coluna lateral"
    : cpl <= 75 ? "ideal: o olho volta sem se perder"
    : cpl <= 90 ? "longa: cansa em texto corrido"
    : "longa demais: o olho tropeça na volta";
  return {
    larguraPx,
    fontePx,
    caracteresPorLinha: cpl,
    veredito,
    larguraIdealPx: { min: Math.round(45 * fontePx * 0.5), max: Math.round(75 * fontePx * 0.5) },
  };
}

export interface Analise {
  tamanhosPx: number[];
  familias: string[];
  alturasDeLinha: string[];
  achados: string[];
  nota: number;
}

/** Lê um CSS colado e aponta tamanhos fora de escala, famílias demais e linhas fora da grade. */
export function analisarCss(css: string, base: number = 16, razao: number = 1.25, baseline: number = 8): Analise {
  if (typeof css !== "string" || css.trim() === "") throw new Error("css vazio: cole algum CSS para analisar.");
  if (css.length > 200_000) throw new Error("css grande demais (máximo 200000 caracteres).");
  validarNumero(base, "base", 8, 32);
  validarNumero(razao, "razao", 1.05, 2);
  validarNumero(baseline, "baseline", 2, 32);

  const tamanhos = new Set<number>();
  for (const m of css.matchAll(/font-size\s*:\s*([\d.]+)(px|rem|em|pt)\b/gi)) {
    const valor = parseFloat(m[1]);
    const unidade = m[2].toLowerCase();
    const px = unidade === "px" ? valor : unidade === "pt" ? valor / 0.75 : valor * 16;
    tamanhos.add(arredondar(px));
  }
  const familias = new Set<string>();
  for (const m of css.matchAll(/font-family\s*:\s*([^;}]+)/gi)) {
    familias.add(m[1].trim().replace(/\s+/g, " ").toLowerCase());
  }
  const alturas = new Set<string>();
  for (const m of css.matchAll(/line-height\s*:\s*([^;}]+)/gi)) {
    alturas.add(m[1].trim());
  }

  const escala = gerarEscala(base, razao, -3, 8, baseline).map((d) => d.px);
  const achados: string[] = [];
  let nota = 100;

  if (tamanhos.size === 0) {
    achados.push("nenhum font-size encontrado: a escala está implícita (ou escondida em outro arquivo).");
    nota -= 20;
  }
  const fora = [...tamanhos].filter((t) => !escala.some((e) => Math.abs(e - t) / e < 0.03));
  if (fora.length > 0) {
    achados.push(`tamanhos fora da escala ${base}×${razao}: ${fora.sort((a, b) => a - b).join(", ")}px.`);
    nota -= Math.min(40, fora.length * 8);
  } else if (tamanhos.size > 0) {
    achados.push(`todos os ${tamanhos.size} tamanhos moram na escala ${base}×${razao}. Cartaz bem colado.`);
  }
  if (tamanhos.size > 8) {
    achados.push(`${tamanhos.size} tamanhos distintos: mais de 8 vira gritaria, não hierarquia.`);
    nota -= 15;
  }
  if (familias.size > 3) {
    achados.push(`${familias.size} pilhas de fontes distintas: acima de 3, o cartaz descola.`);
    nota -= Math.min(25, (familias.size - 3) * 8);
  } else if (familias.size > 0) {
    achados.push(`${familias.size} pilha(s) de fontes: dentro do limite saudável de 3.`);
  }
  const linhasPx = [...alturas]
    .map((a) => a.match(/^([\d.]+)px$/i))
    .filter((m) => m !== null)
    .map((m) => parseFloat((m as RegExpMatchArray)[1]));
  const foraDaGrade = linhasPx.filter((l) => l % baseline !== 0);
  if (foraDaGrade.length > 0) {
    achados.push(`line-height fora da grade de ${baseline}px: ${foraDaGrade.join(", ")}px.`);
    nota -= Math.min(20, foraDaGrade.length * 5);
  }
  const semUnidade = [...alturas].filter((a) => /^[\d.]+$/.test(a));
  if (semUnidade.length > 0) {
    achados.push(`line-height sem unidade (${semUnidade.join(", ")}): boa prática, escala junto com a fonte.`);
  }

  return {
    tamanhosPx: [...tamanhos].sort((a, b) => a - b),
    familias: [...familias].sort(),
    alturasDeLinha: [...alturas].sort(),
    achados,
    nota: Math.max(0, nota),
  };
}

function escaparHtml(texto: string): string {
  return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Espécime de uma página, pronto para imprimir (Ctrl+P), sem nenhum recurso externo. */
export function gerarEspecime(parId: string = "cartaz-de-rua", base: number = 16, razao: number = 1.25, frase: string = "Cola, papel e letra grande"): string {
  const par = buscarPar(parId);
  const escala = gerarEscala(base, razao, -2, 6);
  const linhas = escala
    .slice()
    .reverse()
    .map(
      (d) =>
        `<div class="linha"><span class="rotulo">${d.nome} · ${d.px}px · ${d.rem}rem</span>` +
        `<p style="font-size:${d.px}px;line-height:${d.linhaPx}px">${escaparHtml(frase)}</p></div>`,
    )
    .join("\n");
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<title>Espécime — ${escaparHtml(par.nome)} — ARA 498 Tipografia</title>
<style>
body{font-family:${par.texto};color:#1a1512;margin:40px;background:#fdf8ec}
h1{font-family:${par.titulo};font-size:64px;line-height:64px;margin:0 0 8px;text-transform:uppercase}
.meta{font-family:${par.mono};font-size:12px;margin-bottom:32px}
.linha{border-top:2px solid #1a1512;padding:10px 0}
.rotulo{font-family:${par.mono};font-size:11px;letter-spacing:.08em;text-transform:uppercase}
p{margin:4px 0;font-family:${par.titulo}}
.alfabeto{font-size:28px;line-height:40px;margin-top:32px}
@media print{body{margin:16mm;background:#fff}}
</style></head><body>
<h1>Aa ${escaparHtml(par.nome)}</h1>
<div class="meta">ARA 498 Tipografia · base ${base}px · razão ${razao} (${nomeDaRazao(razao)}) · título: ${escaparHtml(par.titulo)} · texto: ${escaparHtml(par.texto)}</div>
${linhas}
<div class="alfabeto">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 áàâãéêíóôõúç ÁÀÂÃÉÊÍÓÔÕÚÇ</div>
</body></html>
`;
}

/** Gráfico SVG determinístico da escala: barras proporcionais ao tamanho da fonte. */
export function gerarGraficoSvg(base: number = 16, razao: number = 1.25): string {
  const escala = gerarEscala(base, razao, -2, 6);
  const largura = 820;
  const alturaLinha = 44;
  const altura = 90 + escala.length * alturaLinha + 30;
  const maxPx = escala[escala.length - 1].px;
  const cores = ["#c0392b", "#d35400", "#b7950b", "#1e8449", "#21618c", "#6c3483", "#922b21", "#145a32", "#7d6608"];
  const barras = escala
    .map((d, i) => {
      const y = 90 + i * alturaLinha;
      const w = Math.max(6, Math.round((d.px / maxPx) * 520));
      return (
        `<rect x="190" y="${y}" width="${w}" height="26" fill="${cores[i % cores.length]}"/>` +
        `<text x="10" y="${y + 19}" font-family="monospace" font-size="14" fill="#1a1512">${d.nome}</text>` +
        `<text x="${200 + w}" y="${y + 19}" font-family="monospace" font-size="14" fill="#1a1512">${d.px}px / ${d.rem}rem / linha ${d.linhaPx}px</text>`
      );
    })
    .join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">
<rect width="${largura}" height="${altura}" fill="#fdf8ec"/>
<text x="10" y="38" font-family="Georgia, serif" font-size="30" font-weight="bold" fill="#1a1512">ARA 498 Tipografia — escala ${base}px × ${razao}</text>
<text x="10" y="64" font-family="monospace" font-size="14" fill="#5d4a36">razão ${nomeDaRazao(razao)} · alturas de linha na grade de 8px · gerado localmente, sem rede</text>
${barras}
</svg>
`;
}

export const CSS_DEMO = `body { font-family: Georgia, serif; font-size: 16px; line-height: 24px; }
h1 { font-family: Impact, sans-serif; font-size: 61.04px; line-height: 64px; }
h2 { font-size: 25px; line-height: 32px; }
.legenda { font-size: 12.8px; line-height: 1.5; }
.aviso { font-size: 17px; line-height: 23px; }
.rodape { font-family: 'Courier New', monospace; font-size: 10.24px; }`;

export function demo() {
  const escala = gerarEscala(16, 1.25, -2, 6, 8);
  const ritmo = ritmoVertical(16, 8);
  const medida = medirLinha(640, 16);
  const analise = analisarCss(CSS_DEMO, 16, 1.25, 8);
  return {
    agente: "498 Tipografia",
    slogan: "Letra grande, cola fresca: escala e ritmo sem baixar fonte nenhuma.",
    escala: { base: 16, razao: 1.25, nome: nomeDaRazao(1.25), degraus: escala },
    ritmo,
    medida,
    pares: PARES.map((p) => ({ id: p.id, nome: p.nome, contraste: p.contraste })),
    analiseDemo: analise,
  };
}
