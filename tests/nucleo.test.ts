import { test } from "node:test";
import assert from "node:assert/strict";
import { CONCEITOS, QUIZ, CENARIOS, CHECKLIST, corrigirQuiz, notaResponsavel, demo, graficoSVG } from "../src/nucleo.ts";
import { criarServidor } from "../src/main.ts";

test("conceitos cobrem limites da IA", () => {
  const termos = CONCEITOS.map((c) => c.termo.toLowerCase()).join(" ");
  for (const t of ["alucinação", "viés", "dados de treino", "rede neural"]) assert.ok(termos.includes(t), t);
});

test("quiz perfeito tira 100", () => {
  const r = corrigirQuiz(QUIZ.map((q) => q.certa));
  assert.equal(r.acertos, QUIZ.length);
  assert.equal(r.nota, 100);
});

test("quiz zerado explica cada erro", () => {
  const r = corrigirQuiz(QUIZ.map((q) => (q.certa + 1) % q.opcoes.length));
  assert.equal(r.acertos, 0);
  assert.ok(r.detalhe.every((d) => d.porque.length > 10));
});

test("cenários misturam IA e não-IA", () => {
  assert.ok(CENARIOS.some((c) => c.ehIA) && CENARIOS.some((c) => !c.ehIA));
});

test("checklist completo = 100, vazio = 0", () => {
  assert.equal(notaResponsavel(CHECKLIST.map(() => true)).nota, 100);
  const vazio = notaResponsavel(CHECKLIST.map(() => false));
  assert.equal(vazio.nota, 0);
  assert.equal(vazio.faltando.length, CHECKLIST.length);
});

test("demo determinística com ressalva", () => {
  assert.deepEqual(demo(), demo());
  assert.ok(demo().ressalva.includes("educacional"));
  assert.equal(demo().exemplo_quiz.acertos, 7);
});

test("grafico determinístico", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("uso responsável"));
});

test("servidor health/demo/quiz/página", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const porta = (srv.address() as any).port;
  try {
    const h = await (await fetch(`http://127.0.0.1:${porta}/api/health`)).json();
    assert.equal(h.agente, "ara197");
    assert.equal(h.ok, true);
    const d = await (await fetch(`http://127.0.0.1:${porta}/api/demo`)).json();
    assert.equal(d.conceitos.length, 8);
    const q = await (await fetch(`http://127.0.0.1:${porta}/api/quiz`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ respostas: QUIZ.map((x) => x.certa) }),
    })).json();
    assert.equal(q.nota, 100);
    const pagina = await (await fetch(`http://127.0.0.1:${porta}/`)).text();
    assert.ok(pagina.includes("Limites da IA"));
  } finally {
    srv.close();
  }
});
