// ARA 197 — Inteligência Artificial Explicada (núcleo)
// O que é IA, limites e uso responsável: conceitos, quiz, cenários
// "isso é IA?" e checklist de uso responsável. Zero dependências.

export interface Conceito { termo: string; explicacao: string; exemplo: string }
export const CONCEITOS: Conceito[] = [
  { termo: "Inteligência artificial", explicacao: "Programas que executam tarefas que associamos a inteligência: reconhecer padrões, prever, gerar texto e imagem. Não é uma mente: é estatística em escala.", exemplo: "O corretor que sugere a próxima palavra e o filtro de spam do e-mail." },
  { termo: "Aprendizado de máquina", explicacao: "Em vez de regras escritas à mão, o programa ajusta números internos a partir de muitos exemplos, até acertar o padrão.", exemplo: "Mostrar 10 mil fotos de gatos e cachorros até ele separar os dois." },
  { termo: "Rede neural", explicacao: "Camadas de 'neurônios' matemáticos ligados por pesos. Cada camada transforma os números; o treino ajusta os pesos para errar menos.", exemplo: "Reconhecer um rosto: bordas viram olhos, olhos viram rosto." },
  { termo: "Modelo de linguagem (LLM)", explicacao: "Rede neural treinada em bilhões de textos para prever a próxima palavra. Fluência não é compreensão: ele não 'sabe', ele continua padrões.", exemplo: "Chatbots que escrevem e-mails convincentes — e às vezes inventam fatos." },
  { termo: "Dados de treino", explicacao: "Os exemplos dos quais o modelo aprende. Se os dados são enviesados, velhos ou errados, o modelo repete o problema com confiança.", exemplo: "Treinar só com currículos de um grupo faz o filtro preferir esse grupo." },
  { termo: "Viés", explicacao: "Tendência sistemática a favorecer ou prejudicar alguém, herdada dos dados ou das escolhas de quem construiu o sistema.", exemplo: "Reconhecimento facial que erra mais em certos tons de pele." },
  { termo: "Alucinação", explicacao: "Quando um modelo de linguagem afirma algo falso com total confiança — datas, citações e fontes inventadas.", exemplo: "Citar um artigo científico que nunca existiu." },
  { termo: "Prompt", explicacao: "A instrução que você dá ao modelo. Contexto claro e exemplos melhoram a resposta, mas não transformam chute em fato.", exemplo: "'Explique para uma criança de 10 anos, em 3 frases' funciona melhor que 'explique'." },
];

export interface Pergunta { pergunta: string; opcoes: string[]; certa: number; porque: string }
export const QUIZ: Pergunta[] = [
  { pergunta: "Um modelo de linguagem responde principalmente…", opcoes: ["consultando uma enciclopédia interna", "prevendo a próxima palavra provável", "pensando como uma pessoa", "copiando respostas prontas"], certa: 1, porque: "LLMs preveem continuações prováveis do texto; fluência não é consulta a fatos." },
  { pergunta: "O que é alucinação em IA?", opcoes: ["o computador sonhar", "afirmar algo falso com confiança", "erro de digitação do usuário", "a tela piscar"], certa: 1, porque: "O modelo completa padrões mesmo sem saber — e soa convincente." },
  { pergunta: "De onde vem boa parte do viés de um sistema de IA?", opcoes: ["do processador", "dos dados de treino e das escolhas humanas", "da internet ser rápida", "do usuário final"], certa: 1, porque: "Dados enviesados ensinam o preconceito; escolhas de projeto também." },
  { pergunta: "Qual destas tarefas pede MAIS cautela ao usar IA generativa?", opcoes: ["rascunhar um convite de aniversário", "resumir suas próprias anotações", "decidir dose de remédio", "gerar ideias de nomes"], certa: 2, porque: "Saúde exige fonte confiável e profissional; IA pode inventar com confiança." },
  { pergunta: "Aprendizado de máquina é…", opcoes: ["o computador ganhar consciência", "ajustar padrões a partir de exemplos", "programar cada regra à mão", "usar uma calculadora maior"], certa: 1, porque: "O sistema aprende regularidades dos exemplos, sem entender o mundo." },
  { pergunta: "Um bom hábito ao receber uma resposta de IA é…", opcoes: ["copiar e colar direto", "conferir fatos importantes em fontes primárias", "pedir para ela confirmar a si mesma", "assumir que está certo se soar bem"], certa: 1, porque: "Verificação independente é o antídoto da alucinação." },
  { pergunta: "Seus dados pessoais num chatbot gratuito…", opcoes: ["somem ao fechar a aba", "podem ser guardados e usados conforme os termos", "ficam só no seu aparelho sempre", "viram sua propriedade intelectual"], certa: 1, porque: "Leia os termos: o que você cola pode sair da sua máquina." },
  { pergunta: "IA 'entende' o que escreve?", opcoes: ["sim, como uma pessoa", "não: manipula padrões estatísticos de linguagem", "só em inglês", "só quando acerta"], certa: 1, porque: "Não há compreensão nem intenção — há previsão de padrões." },
];

export interface Cenario { caso: string; ehIA: boolean; explicacao: string }
export const CENARIOS: Cenario[] = [
  { caso: "Calculadora somando 2 + 2", ehIA: false, explicacao: "Regra fixa e determinística: não aprende de exemplos nem lida com incerteza." },
  { caso: "Filtro de spam que melhora com o tempo", ehIA: true, explicacao: "Aprende padrões de mensagens marcadas: aprendizado de máquina clássico." },
  { caso: "Termostato que liga o ar aos 24 °C", ehIA: false, explicacao: "Automação por regra simples — útil, mas não é IA." },
  { caso: "App que reconhece seu rosto para desbloquear", ehIA: true, explicacao: "Rede neural treinada em imagens, lidando com variação e probabilidade." },
  { caso: "Planilha com fórmula de média", ehIA: false, explicacao: "Cálculo programado à mão, sem aprendizado." },
  { caso: "Recomendação de vídeos 'para você'", ehIA: true, explicacao: "Modelo prevê o que você assistiria, a partir do seu histórico." },
];

export const CHECKLIST: { item: string; peso: number }[] = [
  { item: "Conferi os fatos importantes em fonte primária", peso: 3 },
  { item: "Não colei dados pessoais nem segredos no prompt", peso: 3 },
  { item: "Deixei claro onde a IA ajudou (transparência)", peso: 2 },
  { item: "Revisei o texto final com meus próprios olhos", peso: 2 },
  { item: "Não usei a resposta para decisão médica/jurídica/financeira sem profissional", peso: 3 },
  { item: "Considerei quem pode ser prejudicado por um erro aqui", peso: 2 },
  { item: "Guardei a fonte original do que citei", peso: 1 },
  { item: "Sei explicar o resultado sem dizer 'a IA disse'", peso: 2 },
];

export function corrigirQuiz(respostas: number[]) {
  let acertos = 0;
  const detalhe = QUIZ.map((q, i) => {
    const ok = respostas[i] === q.certa;
    if (ok) acertos++;
    return { pergunta: q.pergunta, sua: respostas[i] ?? null, certa: q.certa, ok, porque: q.porque };
  });
  const nota = Math.round((acertos / QUIZ.length) * 100);
  const faixa = nota >= 85 ? "leitor crítico de IA" : nota >= 60 ? "no caminho certo" : nota >= 35 ? "começando a desconfiar (ótimo)" : "hora de rever os conceitos";
  return { acertos, total: QUIZ.length, nota, faixa, detalhe };
}

export function notaResponsavel(marcados: boolean[]) {
  const max = CHECKLIST.reduce((s, c) => s + c.peso, 0);
  const pontos = CHECKLIST.reduce((s, c, i) => s + (marcados[i] ? c.peso : 0), 0);
  const nota = Math.round((pontos / max) * 100);
  const faixa = nota >= 85 ? "uso responsável exemplar" : nota >= 60 ? "bom, com lacunas" : nota >= 35 ? "risco moderado: revise antes de publicar" : "pare e revise: risco alto";
  const faltando = CHECKLIST.filter((_, i) => !marcados[i]).map((c) => c.item);
  return { pontos, max, nota, faixa, faltando };
}

export function demo() {
  return {
    agente: "ara197",
    data_referencia: "2026-12-16",
    conceitos: CONCEITOS,
    quiz: QUIZ.map(({ pergunta, opcoes }) => ({ pergunta, opcoes })),
    cenarios: CENARIOS,
    checklist: CHECKLIST,
    exemplo_quiz: corrigirQuiz([1, 1, 1, 2, 1, 1, 1, 0]),
    exemplo_responsavel: notaResponsavel([true, true, false, true, true, false, true, true]),
    ressalva: "Conteúdo educacional: IA muda rápido e nenhum resumo substitui fontes primárias. Este agente não usa IA nenhuma — é código comum, local e determinístico.",
  };
}

export function graficoSVG(): string {
  // nota do checklist conforme itens marcados (em ordem de peso)
  const ordem = [...CHECKLIST].sort((a, b) => b.peso - a.peso);
  let barras = "";
  let acumulado: boolean[] = CHECKLIST.map(() => false);
  const notas: number[] = [0];
  for (const item of ordem) {
    acumulado = acumulado.map((v, i) => v || CHECKLIST[i] === item);
    notas.push(notaResponsavel(acumulado).nota);
  }
  notas.forEach((nota, i) => {
    const alt = (nota / 100) * 220;
    const x = 80 + i * 72;
    const cor = i === notas.length - 1 ? "#38bdf8" : "#2563eb";
    barras += `<rect x="${x}" y="${300 - alt}" width="48" height="${alt}" rx="8" fill="${cor}"/><text x="${x + 24}" y="${288 - alt}" fill="#e0f2fe" font-size="14" text-anchor="middle">${nota}</text><text x="${x + 24}" y="330" fill="#93a7c9" font-size="13" text-anchor="middle">${i} itens</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="380" viewBox="0 0 760 380">
<rect width="760" height="380" rx="18" fill="#0a1120"/>
<text x="40" y="48" fill="#eaf6ff" font-family="sans-serif" font-size="22" font-weight="bold">Checklist de uso responsável: nota por itens cumpridos</text>
<text x="40" y="74" fill="#93a7c9" font-family="sans-serif" font-size="14">itens em ordem de peso · nota de 0 a 100 · ARA 197</text>
${barras}
<line x1="60" y1="300" x2="720" y2="300" stroke="#1e3a5f" stroke-width="2"/>
<text x="40" y="362" fill="#93a7c9" font-family="sans-serif" font-size="13">Conferir fatos e proteger dados pessoais valem mais que todo o resto junto.</text>
</svg>
`;
}
