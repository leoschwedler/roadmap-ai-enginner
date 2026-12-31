export const CHECKOUT_BASE_URL = "https://pay.kiwify.com.br/eN0zJkg";
export const SUPPORT_EMAIL = "developerschwedler@gmail.com";
export const PRICE_DISPLAY = "R$ 37,00";

/**
 * Repassa parâmetros de rastreamento (utm_* e fbclid) da URL atual para o checkout da Kiwify.
 */
export function getCheckoutUrl() {
  if (typeof window === "undefined") return CHECKOUT_BASE_URL;
  const currentParams = new URLSearchParams(window.location.search);
  const target = new URL(CHECKOUT_BASE_URL);
  currentParams.forEach((value, key) => {
    if (key.startsWith("utm_") || key === "fbclid" || key === "src" || key === "sck") {
      target.searchParams.set(key, value);
    }
  });
  return target.toString();
}

export const HERO_DATA = {
  badge: "ROADMAP.SH/AI-ENGINEER • 2027",
  headline: "Domine o Roadmap de AI Engineer para 2027 em 15 guias práticos",
  subheadline:
    "Chega de tutoriais soltos. Tenha diagramas, tabelas comparativas, snippets em Python e checklists para colocar LLMs, RAG, Agentes, MCP e Evals em produção.",
  cta: "Quero meu Kit Prático",
  microcopy: "Pagamento único de R$ 37,00 • Acesso imediato na Kiwify • 15 PDFs",
};

export const WHY_AI_ENGINEER = {
  title: "De tutoriais soltos para engenharia de produção",
  subtitle:
    "Times de tech em 2027 buscam devs que sabem estruturar contexto, RAG, MCP e testes contra alucinação.",
  codeLeftTitle: "JEITO ANTIGO (CAOS)",
  codeLeft: `prompt = f"Responda sobre {pdf_inteiro}"
resp = llm.call(prompt)
# ❌ Estoura tokens e custo
# ❌ Alucina sem citar fonte`,
  codeRightTitle: "PADRÃO AI ENGINEER 2027",
  codeRight: `chunks = qdrant.search(vec, filter={"tenant": id})
resp = client.beta.chat.completions.parse(
    model="gpt-4o-mini",
    response_format=RespostaCitada,
    temperature=0
) # ✅ Contexto isolado, JSON e Eval`,
  pillars: [
    {
      title: "Baseado no Roadmap Oficial",
      desc: "100% alinhado aos tópicos do roadmap.sh/ai-engineer, sem teoria acadêmica pesada.",
    },
    {
      title: "Direto ao Ponto em PDF",
      desc: "Guias de 3 a 4 páginas para consultar ao lado do VS Code, sem 40h de vídeo.",
    },
    {
      title: "Código & JSON Prontos",
      desc: "Snippets com OpenAI SDK, OpenRouter, Ollama, Qdrant, FastMCP e Pydantic.",
    },
    {
      title: "Foco em Produção 2027",
      desc: "Inclui MCP, Evals (RAGAS/DeepEval), Guardrails e redução de custos.",
    },
  ],
};

export const BEFORE_AFTER = {
  before: [
    "Pular entre vídeos sem saber qual tema estudar primeiro",
    "Confundir RAG com Fine-Tuning e errar na escolha do Vector DB",
    "Prompts frágeis que quebram com entradas inesperadas",
    "Não saber medir alucinações em projetos ou entrevistas",
  ],
  after: [
    "Ordem exata: Modelos → Contexto → RAG/Agentes/MCP → Evals",
    "Tabelas prontas para escolher APIs, embeddings e bancos vetoriais",
    "Structured Outputs (Pydantic), retries, caching e guardrails",
    "3 projetos de portfólio e 8 perguntas reais de entrevista",
  ],
};

export const MODULES = [
  {
    code: "MÓDULO 01",
    title: "Fundamentos, Modelos & Context Engineering",
    desc: "Para aplicar no mesmo dia em um projeto real.",
    pdfs: [
      "M1-01 • Mapa Completo do AI Engineer 2027",
      "M1-02 • Como LLMs Funcionam (Tokens, Sampling, Caching)",
      "M1-03 • Comparativo de Modelos e APIs (OpenRouter & Ollama)",
      "M1-04 • Prompt & Context Engineering (CoT, ReAct, JSON)",
      "M1-05 • Checklist de Setup & Primeiro App Resiliente",
    ],
  },
  {
    code: "MÓDULO 02",
    title: "O Core: Embeddings, RAG, Agentes & MCP",
    desc: "A engenharia central cobrada em vagas de AI Engineer.",
    pdfs: [
      "M2-01 • Embeddings & Busca Semântica na Prática",
      "M2-02 • Guia Comparativo de Vector Databases",
      "M2-03 • Arquitetura RAG Passo a Passo",
      "M2-04 • AI Agents & Function Calling",
      "M2-05 • Guia Prático de MCP (Model Context Protocol)",
    ],
  },
  {
    code: "MÓDULO 03",
    title: "Produção, Segurança, Evals & Carreira 2027",
    desc: "O que leva seu código do protótipo para produção.",
    pdfs: [
      "M3-01 • Evals & Testes Contra Alucinação (RAGAS)",
      "M3-02 • Observabilidade, Custos e Latência (Langfuse)",
      "M3-03 • Segurança, Prompt Injection & Guardrails",
      "M3-04 • Checklist de Deploy, Multimodal & AI Coding",
      "M3-05 • Guia de Portfólio & Entrevistas 2027",
    ],
  },
];

export const AUDIENCE = [
  {
    title: "Devs Júnior e Pleno",
    desc: "Que já programam e querem dominar IA aplicada, RAG e Agentes.",
  },
  {
    title: "Estudantes de Tech",
    desc: "Que precisam de um mapa visual organizado para estudar sem se perder.",
  },
  {
    title: "Transição para IA",
    desc: "Profissionais de TI e Dados migrando para AI Engineering em 2027.",
  },
  {
    title: "Quem prefere prática",
    desc: "Devs que preferem diagramas e código em 10 min a aulas longas.",
  },
];

export const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Pagamento Único",
    desc: "Pix ou cartão na Kiwify por R$ 37,00, sem mensalidades.",
  },
  {
    step: "02",
    title: "Acesso Imediato",
    desc: "O link da Área de Membros chega no seu e-mail na hora.",
  },
  {
    step: "03",
    title: "Baixe os 15 PDFs",
    desc: "Consulte no PC, tablet ou celular enquanto coda.",
  },
];

export const PDF_PREVIEWS = [
  {
    code: "M1-01 • MAPA DO ROADMAP",
    title: "AI Engineer vs. ML Engineer",
    image: "/images/preview-m1-01.png",
    caption: "Tabela comparativa e as 4 camadas da stack de IA.",
  },
  {
    code: "M2-03 • ARQUITETURA RAG",
    title: "Pipeline RAG com SDK Direto",
    image: "/images/preview-m2-03.png",
    caption: "Chunking, reranking e código limpo sem caixa-preta.",
  },
  {
    code: "M2-05 • MODEL CONTEXT PROTOCOL",
    title: "Arquitetura MCP na Prática",
    image: "/images/preview-m2-05.png",
    caption: "Fluxo Host, Client, Server e servidor FastMCP.",
  },
  {
    code: "M3-01 • EVALS & QUALIDADE",
    title: "LLM-as-a-Judge & RAGAS",
    image: "/images/preview-m3-01.png",
    caption: "Testes automatizados contra alucinação com Pydantic.",
  },
];

export const FAQS = [
  {
    q: "Preciso saber matemática avançada ou Machine Learning?",
    a: "Não. O foco de AI Engineering em 2027 é integrar LLMs via APIs, Context Engineering, RAG, Agentes, MCP e Evals usando engenharia de software prática.",
  },
  {
    q: "O material é em vídeo ou 100% em PDF?",
    a: "100% em PDF (15 guias organizados em 3 módulos), pensado para consulta rápida com diagramas, tabelas, snippets de código e checklists.",
  },
  {
    q: "Qual linguagem aparece nos códigos?",
    a: "Os exemplos usam Python e JSON Schema (padrão em IA), mas os conceitos e APIs OpenAI-compatible servem diretamente para TypeScript/Node.js.",
  },
  {
    q: "Como recebo o material após comprar?",
    a: "Assim que o Pix ou cartão aprovar, a Kiwify envia o acesso à Área de Membros para o seu e-mail com os 15 PDFs liberados.",
  },
  {
    q: "Tem garantia?",
    a: "Sim, garantia incondicional de 7 dias pela própria Kiwify. Se não fizer sentido para você, basta pedir reembolso integral.",
  },
];
