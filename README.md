<p align="center">
  <img src="assets/demo.gif" width="820" alt="ARA 197 Inteligência Artificial Explicada em ação">
</p>

<p align="center">
  <img src="assets/logo.svg" width="96" alt="Logo do ARA 197 Inteligência Artificial Explicada">
</p>

# ARA 197 · Inteligência Artificial Explicada

**O que é IA, onde ela tropeça e como usar sem cair em cilada.**

O ARA 197 explica inteligência artificial para quem usa (ou vai usar) essas ferramentas no dia a dia: **8 conceitos** sem jargão (rede neural, modelo de linguagem, viés, alucinação…), um **quiz de 8 perguntas** com explicação de cada resposta, **cenários "isso é IA?"** para separar automação de aprendizado de máquina e um **checklist de uso responsável** com nota ponderada. TypeScript com o type stripping do Node 22+, zero dependências, só na sua máquina.

![Interface do ARA 197](assets/print.png)

## O que ele faz

- **Rede neural clicável** — cada nó de vidro acende um conceito na UI escura azul-neon.
- **Quiz com porquês** — não basta acertar: cada resposta vem com a explicação do limite envolvido.
- **Isso é IA?** — calculadora, termostato, filtro de spam e recomendação de vídeos, classificados e explicados.
- **Checklist ponderado** — conferir fatos e proteger dados valem mais; a nota mostra exatamente o que falta.
- **Limites em destaque** — alucinação, viés, privacidade e quando chamar um profissional, sem rodeio.

## Demo (saída real, determinística)

```text
ARA 197 — Inteligência Artificial Explicada (demo determinística, 2026-12-16)

Conceitos:
  - Inteligência artificial: Programas que executam tarefas que associamos a inteligência: reconhecer padrões, prever, gerar texto e imagem. Não é uma mente: é estatística em escala.
  - Aprendizado de máquina: Em vez de regras escritas à mão, o programa ajusta números internos a partir de muitos exemplos, até acertar o padrão.
  - Rede neural: Camadas de 'neurônios' matemáticos ligados por pesos. Cada camada transforma os números; o treino ajusta os pesos para errar menos.
  - Modelo de linguagem (LLM): Rede neural treinada em bilhões de textos para prever a próxima palavra. Fluência não é compreensão: ele não 'sabe', ele continua padrões.
  - Dados de treino: Os exemplos dos quais o modelo aprende. Se os dados são enviesados, velhos ou errados, o modelo repete o problema com confiança.
  - Viés: Tendência sistemática a favorecer ou prejudicar alguém, herdada dos dados ou das escolhas de quem construiu o sistema.
  - Alucinação: Quando um modelo de linguagem afirma algo falso com total confiança — datas, citações e fontes inventadas.
  - Prompt: A instrução que você dá ao modelo. Contexto claro e exemplos melhoram a resposta, mas não transformam chute em fato.

Quiz de exemplo: 7/8 (nota 88 — leitor crítico de IA)
Checklist de exemplo: nota 78 — bom, com lacunas

Ressalva: Conteúdo educacional: IA muda rápido e nenhum resumo substitui fontes primárias. Este agente não usa IA nenhuma — é código comum, local e determinístico.
```

![Gráfico do ARA 197](assets/grafico.svg)

## Como rodar

```bash
./bin/ara197 demo
./bin/ara197 quiz exemplo/respostas.json
./bin/ara197 serve
```

Depois abra `http://127.0.0.1:1970` — só nesta máquina.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara197","porta":1970}`
- `GET /api/demo` → conceitos, quiz, cenários, checklist e exemplos corrigidos
- `POST /api/quiz` → `{respostas:[...]}` devolve acertos, nota e explicação por pergunta
- `POST /api/responsavel` → `{marcados:[...]}` devolve nota e itens faltando

> **Ressalva honesta — limites da IA:** modelos de linguagem preveem palavras, não consultam fatos; podem inventar datas, citações e fontes com total confiança (alucinação), carregam vieses dos dados de treino e não substituem profissional de saúde, direito ou finanças. Confira fatos importantes em fontes primárias e não cole dados pessoais ou segredos em chatbots. Conteúdo educacional; IA muda rápido.

## Testes

```bash
make check   # testes + gráfico determinístico (diff) + demo + exemplo
```

## Privacidade

Local e privado: servidor só em `127.0.0.1:1970`, sem rede externa, sem CDN,
sem telemetria e zero dependências — só a biblioteca padrão. Nenhum dado sai
da sua máquina.

## Licença

MIT © 2026 allyxzs. Família ARA 1xx — Fundamentos & Aprendizado.
