import { createServer, type Server } from "node:http";
import { SUITE_DEMO, executarSuite, validarSuite } from "./nucleo.ts";
import { paginaHtml } from "./pagina.ts";

export const PORTA = 1130;

function json(res: import("node:http").ServerResponse, status: number, corpo: unknown) {
  const texto = JSON.stringify(corpo);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(texto);
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(paginaHtml());
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara113", porta: PORTA });
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/demo") {
      json(res, 200, executarSuite(SUITE_DEMO));
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/rodar") {
      let corpo = "";
      req.on("data", (p) => { corpo += p; if (corpo.length > 100_000) req.destroy(); });
      req.on("end", () => {
        try {
          const casos = validarSuite(JSON.parse(corpo || "{}"));
          json(res, 200, executarSuite(casos));
        } catch (e) {
          json(res, 400, { ok: false, erro: e instanceof Error ? e.message : String(e) });
        }
      });
      return;
    }
    json(res, 404, { ok: false, erro: "rota não encontrada" });
  });
}

export function servir(porta: number = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 113 · Testes do Zero em http://127.0.0.1:${porta} (só local, Ctrl+C para parar)`);
  });
  return servidor;
}
