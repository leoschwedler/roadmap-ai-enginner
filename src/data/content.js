/**
 * AI Engineer 2027 — Kit Prático de Campo (reformulação 2027)
 * Dados centralizados da landing. Preços e escopos aprovados por Leonardo
 * em 2027-01-01: Essencial R$ 19,90 / Completo R$ 37,00.
 *
 * Checkouts reais da Kiwify por plano. A amostra gratuita é hospedada no
 * próprio site, em public/amostra-gratuita-M2-03-rag.pdf.
 */
export const CHECKOUT_URLS = {
  essencial: "https://pay.kiwify.com.br/MHZYPU9",
  completo: "https://pay.kiwify.com.br/eN0zJkg",
};

export const FREE_SAMPLE_URL = "/amostra-gratuita-M2-03-rag.pdf";

export const SUPPORT_EMAIL = "developerschwedler@gmail.com";

export const PLANS = [
  {
    id: "essencial",
    contentId: "ai-engineer-2027-essencial",
    name: "Essencial",
    price: 19.9,
    priceDisplay: "R$ 19,90",
    tagline: "Os 15 guias revisados para estudar e praticar por conta própria.",
    cta: "Quero o Essencial — R$ 19,90",
    featured: false,
    includes: [
      "15 guias revisados em PDF, em 3 módulos",
      "Trilha sugerida de 30 dias, guia a guia",
      "Um exercício verificável por guia, com critério de conclusão",
      "Checklists de cada guia",
      "Glossário e referências com versões registradas",
    ],
    excludes: [
      "Repositório executável do projeto",
      "Dataset de documentos e perguntas",
      "Templates editáveis",
      "Projeto final guiado passo a passo",
      "Atualizações durante 2027",
    ],
  },
  {
    id: "completo",
    contentId: "ai-engineer-2027-completo",
    name: "Completo",
    price: 37.0,
    priceDisplay: "R$ 37,00",
    tagline: "Tudo do Essencial, com o projeto pronto para rodar, medir e adaptar.",
    cta: "Quero o Completo — R$ 37,00",
    featured: true,
    includes: [
      "Tudo do plano Essencial",
      "Repositório executável do assistente da Loja Aurora, com testes automatizados",
      "Dataset fictício de documentos e perguntas para evals",
      "Templates: prompt, checklist de go-live, planilha de custos e README de portfólio",
      "Projeto final guiado, com critérios de pronto",
      "Changelog do material",
      "Atualizações corretivas e de compatibilidade durante 2027",
    ],
    excludes: [
      "Módulos novos além dos 15 guias",
      "Mentoria, revisão individual de código ou comunidade",
      "Certificado",
    ],
  },
];

export const COMPARISON_ROWS = [
  { label: "15 guias revisados (PDF) em 3 módulos", essencial: true, completo: true },
  { label: "Trilha sugerida de 30 dias", essencial: true, completo: true },
  { label: "Exercício verificável por guia", essencial: true, completo: true },
  { label: "Checklists, glossário e referências", essencial: true, completo: true },
  { label: "Repositório executável com testes", essencial: false, completo: true },
  { label: "Dataset fictício para evals", essencial: false, completo: true },
  { label: "Templates editáveis", essencial: false, completo: true },
  { label: "Projeto final guiado com critérios de pronto", essencial: false, completo: true },
  { label: "Changelog do material", essencial: false, completo: true },
  {
    label: "Atualizações corretivas e de compatibilidade em 2027",
    essencial: false,
    completo: true,
  },
];

export const MODULES = [
  {
    code: "Módulo 1",
    title: "Fundamentos e modelos",
    desc: "Entender o terreno, escolher modelo com critério e subir o primeiro cliente que não quebra na primeira falha de rede.",
    guides: [
      {
        code: "M1-01",
        title: "Mapa do AI Engineer: o que construir e em que ordem",
        delivery: "Mapa de camadas do assistente e plano de estudo com entregas por guia",
      },
      {
        code: "M1-02",
        title: "Como LLMs funcionam na prática: tokens, contexto e sampling",
        delivery: "Estimativa de tokens e custo de uma conversa, com premissas explícitas",
      },
      {
        code: "M1-03",
        title: "Escolha e roteamento de modelos e APIs",
        delivery: "Matriz de decisão preenchida e configuração por ambiente, sem modelo fixo no código",
      },
      {
        code: "M1-04",
        title: "Prompt e context engineering para devs",
        delivery: "Prompt de triagem versionado e saída estruturada validada por schema",
      },
      {
        code: "M1-05",
        title: "Setup e primeiro app com LLM",
        delivery: "Cliente resiliente executável, com retry, timeout e log de uso e custo estimado",
      },
    ],
  },
  {
    code: "Módulo 2",
    title: "RAG, agentes e MCP",
    desc: "O núcleo do assistente: responder a partir dos documentos da loja, consultar pedidos com autorização e expor ferramentas via MCP.",
    guides: [
      {
        code: "M2-01",
        title: "Embeddings e busca semântica",
        delivery: "Ranking top-k sobre os documentos da Loja Aurora, com scores interpretados",
      },
      {
        code: "M2-02",
        title: "Bancos vetoriais: como escolher sem cair em hype",
        delivery: "Decisão registrada (baseline local × serviço), com critérios e filtro por tenant",
      },
      {
        code: "M2-03",
        title: "Arquitetura RAG passo a passo",
        delivery: "Pipeline ingestão → busca → resposta com citações e recusa sem evidência",
        sample: true,
      },
      {
        code: "M2-04",
        title: "Agentes e function calling com limites",
        delivery: "Consulta de pedido via ferramenta, com autorização, idempotência e escalonamento",
      },
      {
        code: "M2-05",
        title: "MCP na prática: servidor local de ferramentas",
        delivery: "Servidor MCP local expondo a consulta de pedidos, testável por JSON-RPC",
      },
    ],
  },
  {
    code: "Módulo 3",
    title: "Produção, segurança e carreira",
    desc: "Medir antes de acreditar, enxergar custo e latência, fechar as brechas óbvias e operar com rollback ensaiado.",
    guides: [
      {
        code: "M3-01",
        title: "Evals: medir antes de acreditar",
        delivery: "Runner de evals sobre dataset versionado, com relatório e métricas definidas",
      },
      {
        code: "M3-02",
        title: "Observabilidade, custos e latência",
        delivery: "Tracing estruturado por requisição e planilha de custo por conversa",
      },
      {
        code: "M3-03",
        title: "Segurança, prompt injection e guardrails",
        delivery: "Mascaramento de PII antes de serviços externos e guardrails de entrada/saída testados",
      },
      {
        code: "M3-04",
        title: "Deploy e operação (com apêndice multimodal/coding tools)",
        delivery: "Healthcheck, configuração de deploy e plano de rollback documentados e testados localmente",
      },
      {
        code: "M3-05",
        title: "Portfólio e entrevistas a partir do projeto",
        delivery: "README de portfólio com arquitetura, métricas com método, limitações e roteiro de entrevista",
      },
    ],
  },
];

export const PROJECT_STEPS = [
  { label: "Cliente resiliente", detail: "retry, timeout e custo estimado", guide: "M1-05" },
  { label: "RAG com citações", detail: "responde das políticas ou recusa", guide: "M2-03" },
  { label: "Ferramenta de pedidos", detail: "autorização e escalonamento", guide: "M2-04" },
  { label: "Servidor MCP local", detail: "ferramentas testáveis por JSON-RPC", guide: "M2-05" },
  { label: "Evals e guardrails", detail: "medir, mascarar PII, conter injection", guide: "M3-01 · M3-03" },
  { label: "Deploy com rollback", detail: "healthcheck e plano ensaiado", guide: "M3-04" },
];

export const FOR_YOU = [
  "Você já escreve Python (funções, classes simples, ambiente virtual, JSON) e quer construir aplicações com LLM além da demo.",
  "Você quer uma ordem de estudo com entregas pequenas e verificáveis, em vez de tutoriais soltos.",
  "Você prefere ler, rodar código e conferir critérios de pronto a assistir horas de vídeo.",
];

export const NOT_FOR_YOU = [
  "Quem ainda não programa: o kit pressupõe Python 3.11+ e terminal básico, e não ensina a linguagem do zero.",
  "Quem procura curso de machine learning, matemática ou treino de modelos — não é o escopo.",
  "Quem espera mentoria, comunidade, certificado ou garantia de emprego — nada disso faz parte do produto.",
];

export const FAQS = [
  {
    q: "Preciso saber o quê antes de começar?",
    a: "Python 3.11 ou superior instalado, terminal básico e Git básico (clonar e commitar). O kit pressupõe que você já escreve funções e classes simples e lê JSON. Não exige matemática avançada nem treino de modelos.",
  },
  {
    q: "Qual é o formato do material?",
    a: "15 guias em PDF, organizados em 3 módulos e conectados a um único projeto: o assistente de suporte da Loja Aurora, uma empresa fictícia. Cada guia termina com uma entrega verificável e um exercício com critério de conclusão. Não é um curso em vídeo.",
  },
  {
    q: "Qual a diferença entre Essencial e Completo?",
    a: "O Essencial (R$ 19,90) traz os 15 guias, a trilha sugerida de 30 dias, os exercícios, checklists, glossário e referências. O Completo (R$ 37,00) inclui tudo isso e mais o repositório executável do projeto com testes, o dataset fictício, os templates, o projeto final guiado, o changelog e atualizações corretivas e de compatibilidade durante 2027.",
  },
  {
    q: "Preciso pagar alguma API para estudar?",
    a: "Não é exigida nenhuma chave paga: o projeto do plano Completo roda com provedor mock/local determinístico. Se você optar por conectar um provedor real de LLM ou nuvem, os custos dessa escolha são seus e não estão incluídos no preço do kit.",
  },
  {
    q: "A trilha de 30 dias garante que vou aprender tudo em 30 dias?",
    a: "Não. É um roteiro sugerido, com carga de referência de 45 a 90 minutos por dia. Quem tem menos tempo estica o calendário: o critério de avanço são as entregas de cada guia, não os dias no calendário.",
  },
  {
    q: "Já comprei a versão anterior por R$ 37,00. E agora?",
    a: "Compradores atuais que pagaram R$ 37,00 recebem o plano Completo revisado, sem retirada de conteúdo já vendido. Se o acesso não aparecer na sua área de membros da Kiwify após o relançamento, fale com o suporte pelo e-mail desta página.",
  },
  {
    q: "Como recebo o material depois de comprar?",
    a: "A compra e a entrega são feitas pela Kiwify: após a confirmação do pagamento, o acesso ao material do plano escolhido fica disponível na sua área de membros, no e-mail usado na compra.",
  },
  {
    q: "Como funciona a garantia de 7 dias?",
    a: "Você tem 7 dias de garantia a partir da compra. Se o kit não fizer sentido para você, peça o reembolso pela Kiwify ou pelo suporte, conforme a configuração final do checkout.",
  },
  {
    q: "As atualizações de 2027 incluem módulos novos?",
    a: "Não. No plano Completo, as atualizações durante 2027 são corretivas e de compatibilidade do material existente, registradas em changelog. Módulos novos, mentoria, suporte individual e comunidade não fazem parte da oferta.",
  },
  {
    q: "O repositório é um produto pronto para clientes reais?",
    a: "Não. É um projeto didático de referência: faltam, por exemplo, autenticação real de usuários, filas e integrações com sistemas de verdade. Cada guia aponta onde o exemplo simplifica, para você saber o que precisaria endurecer antes de produção.",
  },
];
