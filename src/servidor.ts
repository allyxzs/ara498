// Servidor local do ARA 498: só 127.0.0.1:4980, só stdlib do Node.
import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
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
import { PAGINA } from "./pagina.ts";

export const PORTA = 4980;
export const ENDERECO = "127.0.0.1";

function json(res: ServerResponse, status: number, corpo: unknown): void {
  const texto = JSON.stringify(corpo, null, 2);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(texto);
}

async function lerCorpo(req: IncomingMessage): Promise<Record<string, unknown>> {
  const pedacos: Buffer[] = [];
  let total = 0;
  for await (const pedaco of req) {
    total += (pedaco as Buffer).length;
    if (total > 262_144) throw new Error("corpo grande demais (máximo 256 KiB).");
    pedacos.push(pedaco as Buffer);
  }
  const texto = Buffer.concat(pedacos).toString("utf-8").trim();
  if (texto === "") return {};
  let dados: unknown;
  try {
    dados = JSON.parse(texto);
  } catch {
    throw new Error("JSON inválido no corpo da requisição.");
  }
  if (typeof dados !== "object" || dados === null || Array.isArray(dados)) {
    throw new Error("o corpo deve ser um objeto JSON.");
  }
  return dados as Record<string, unknown>;
}

function numero(corpo: Record<string, unknown>, campo: string, padrao: number): number {
  const valor = corpo[campo];
  if (valor === undefined) return padrao;
  if (typeof valor !== "number") throw new Error(`${campo} deve ser um número.`);
  return valor;
}

function texto(corpo: Record<string, unknown>, campo: string, padrao: string): string {
  const valor = corpo[campo];
  if (valor === undefined) return padrao;
  if (typeof valor !== "string") throw new Error(`${campo} deve ser um texto.`);
  return valor;
}

const ROTAS_GET = new Set(["/", "/api/saude", "/api/demo", "/api/pares", "/api/grafico.svg"]);
const ROTAS_POST = new Set(["/api/escala", "/api/ritmo", "/api/analise", "/api/especime"]);

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    const caminho = new URL(req.url ?? "/", `http://${ENDERECO}`).pathname;
    const metodo = req.method ?? "GET";
    try {
      if (ROTAS_GET.has(caminho)) {
        if (metodo !== "GET") return json(res, 405, { erro: `método ${metodo} não permitido em ${caminho}; use GET.` });
        if (caminho === "/") {
          res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
          return res.end(PAGINA);
        }
        if (caminho === "/api/saude") return json(res, 200, { ok: true, agente: "498 Tipografia", endereco: ENDERECO, porta: PORTA });
        if (caminho === "/api/demo") return json(res, 200, demo());
        if (caminho === "/api/pares") return json(res, 200, { pares: PARES });
        res.writeHead(200, { "content-type": "image/svg+xml; charset=utf-8" });
        return res.end(gerarGraficoSvg());
      }
      if (ROTAS_POST.has(caminho)) {
        if (metodo !== "POST") return json(res, 405, { erro: `método ${metodo} não permitido em ${caminho}; use POST.` });
        const corpo = await lerCorpo(req);
        if (caminho === "/api/escala") {
          const base = numero(corpo, "base", 16);
          const razao = numero(corpo, "razao", 1.25);
          const baseline = numero(corpo, "baseline", 8);
          return json(res, 200, {
            base, razao, baseline, nome: nomeDaRazao(razao),
            degraus: gerarEscala(base, razao, numero(corpo, "de", -2), numero(corpo, "ate", 6), baseline),
          });
        }
        if (caminho === "/api/ritmo") {
          const base = numero(corpo, "base", 16);
          const baseline = numero(corpo, "baseline", 8);
          const larguraPx = numero(corpo, "larguraPx", 640);
          return json(res, 200, { ritmo: ritmoVertical(base, baseline), medida: medirLinha(larguraPx, base) });
        }
        if (caminho === "/api/analise") {
          return json(res, 200, analisarCss(
            texto(corpo, "css", ""),
            numero(corpo, "base", 16),
            numero(corpo, "razao", 1.25),
            numero(corpo, "baseline", 8),
          ));
        }
        return json(res, 200, {
          html: gerarEspecime(
            texto(corpo, "par", "cartaz-de-rua"),
            numero(corpo, "base", 16),
            numero(corpo, "razao", 1.25),
            texto(corpo, "frase", "Cola, papel e letra grande"),
          ),
        });
      }
      return json(res, 404, { erro: `rota desconhecida: ${caminho}` });
    } catch (e) {
      return json(res, 400, { erro: e instanceof Error ? e.message : String(e) });
    }
  });
}

export function servir(porta: number = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, ENDERECO, () => {
    console.log(`498 Tipografia colado na parede: http://${ENDERECO}:${porta}/ (Ctrl+C descola)`);
  });
  return servidor;
}
