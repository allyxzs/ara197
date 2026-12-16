#!/usr/bin/env node
// ARA 197 — Inteligência Artificial Explicada (CLI + servidor local)
import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { CONCEITOS, corrigirQuiz, notaResponsavel, demo, graficoSVG } from "./nucleo.ts";
import { pagina } from "./pagina.ts";

const VERSAO = "1.0.0";
const PORTA = 1970;

function imprimirDemo() {
  const d = demo();
  console.log("ARA 197 — Inteligência Artificial Explicada (demo determinística, 2026-12-16)");
  console.log("\nConceitos:");
  for (const c of CONCEITOS) console.log(`  - ${c.termo}: ${c.explicacao}`);
  console.log(`\nQuiz de exemplo: ${d.exemplo_quiz.acertos}/${d.exemplo_quiz.total} (nota ${d.exemplo_quiz.nota} — ${d.exemplo_quiz.faixa})`);
  console.log(`Checklist de exemplo: nota ${d.exemplo_responsavel.nota} — ${d.exemplo_responsavel.faixa}`);
  console.log("\nRessalva:", d.ressalva);
}

function json(res: any, v: unknown, status = 200) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(v));
}

export function criarServidor() {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (url === "/api/health") return json(res, { ok: true, agente: "ara197", porta: PORTA });
    if (url === "/api/demo") return json(res, demo());
    if ((url === "/api/quiz" || url === "/api/responsavel") && req.method === "POST") {
      let corpo = "";
      req.on("data", (c) => (corpo += c));
      req.on("end", () => {
        try {
          const dados = JSON.parse(corpo || "{}");
          if (url === "/api/quiz") {
            if (!Array.isArray(dados.respostas)) return json(res, { erro: "envie {respostas:[...]}" }, 400);
            return json(res, corrigirQuiz(dados.respostas));
          }
          if (!Array.isArray(dados.marcados)) return json(res, { erro: "envie {marcados:[...]}" }, 400);
          return json(res, notaResponsavel(dados.marcados.map(Boolean)));
        } catch {
          return json(res, { erro: "JSON inválido" }, 400);
        }
      });
      return;
    }
    if (url === "/" || url === "/index.html") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(pagina);
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("não encontrado");
  });
}

const executadoDireto = process.argv[1]?.endsWith("main.ts");
const cmd = executadoDireto ? (process.argv[2] ?? "demo") : "biblioteca";
if (cmd === "--version" || cmd === "version") {
  console.log("ara197", VERSAO);
} else if (cmd === "demo") {
  imprimirDemo();
} else if (cmd === "quiz") {
  const arquivo = process.argv[3];
  if (!arquivo) { console.error("uso: ara197 quiz exemplo/respostas.json"); process.exit(2); }
  const dados = JSON.parse(readFileSync(arquivo, "utf-8"));
  const resultado = {
    quiz: corrigirQuiz(dados.respostas ?? []),
    responsavel: notaResponsavel((dados.marcados ?? []).map(Boolean)),
  };
  console.log(JSON.stringify(resultado, null, 2));
} else if (cmd === "grafico") {
  const dest = process.argv[3] ?? "assets/grafico.svg";
  writeFileSync(dest, graficoSVG());
  console.log("grafico escrito em", dest);
} else if (cmd === "serve") {
  criarServidor().listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 197 em http://127.0.0.1:${PORTA} (só nesta máquina)`));
} else if (cmd !== "biblioteca") {
  console.error("comandos: demo | quiz <arquivo.json> | grafico [destino] | serve | --version");
  process.exit(2);
}
