export type Lang = "pt" | "en";

export interface CaseSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    label: string;
    value: string;
  };
}

export interface ProjectItem {
  slug: string;
  index: string;
  category: Record<Lang, string>;
  title: string;
  summary: Record<Lang, string>;
  year: string;
  role: Record<Lang, string>;
  repoUrl?: string;
  liveUrl?: string;
  lead: Record<Lang, string>;
  metrics: { label: Record<Lang, string>; value: string }[];
  sections: Record<Lang, CaseSection[]>;
}

export const SITE_CONTENT = {
  pt: {
    roleTop: "ENGENHARIA DE SOFTWARE & IA APLICADA",
    profileTag: "PERFIL / 2026",
    intro:
      "Gustavo Antonio é engenheiro de software em formação pela UnB e pesquisador de IA no CIIA-DF / NIAUnDF. Projeta sistemas de orquestração de agentes, pipelines de machine learning e aplicações web em produção.",
    aboutIndex: "01 / SOBRE",
    aboutTitle: "Engenharia, pesquisa & sistemas em produção.",
    aboutCol1:
      "Graduando em Engenharia de Software na Universidade de Brasília (UnB — FCTE), atua no Centro Integrado de Inteligência Artificial do Distrito Federal (CIIA-DF) e no NIAUnDF desenvolvendo arquitetura de agentes autônomos e automação para governo digital.",
    aboutCol2:
      "Além da pesquisa aplicada, constrói produtos full-stack, bots operacionais e conteúdo técnico sobre arquitetura de computadores e sistemas inteligentes, unindo rigor de engenharia com entrega rápida.",
    projectsIndex: "02 / SISTEMAS & PRODUTOS",
    projectsTitle: "Projetos Ativos.",
    presenceIndex: "03 / PRESENÇA",
    presenceTitle: "Workshops, pesquisa & boas perguntas.",
    eventsLabel: "WORKSHOPS & WEBINARS",
    eventsText:
      "Conduz capacitações práticas sobre agentes autônomos e engenharia reversa com IA, como o Projeto Hermes e o CIIA LAB: Reverse Engineer Anything.",
    talksLabel: "COMUNIDADE & ENSINO",
    talksText:
      "Monitor voluntário em Métodos de Desenvolvimento de Software na UnB, criador de conteúdo técnico e participante ativo em hackathons de impacto social.",
    contactHeadline: "Tem um problema complexo ou projeto para construir?",
    contactAction: "GITHUB.COM/GUS-ANT",
    backToTop: "TOPO ↑",
    backToHome: "← VOLTAR",
    roleLabel: "PAPEL",
    yearLabel: "ANO",
    sourceLabel: "CÓDIGO / REPOSITÓRIO",
  },
  en: {
    roleTop: "SOFTWARE ENGINEER & APPLIED AI",
    profileTag: "PROFILE / 2026",
    intro:
      "Gustavo Antonio is a Software Engineering undergraduate at UnB and AI researcher at CIIA-DF / NIAUnDF. He builds agent orchestration systems, machine learning pipelines, and production web software.",
    aboutIndex: "01 / ABOUT",
    aboutTitle: "Engineering, research & production systems.",
    aboutCol1:
      "Studying Software Engineering at the University of Brasília (UnB — FCTE), he works at CIIA-DF and NIAUnDF architecting autonomous AI agents and process automation for digital government.",
    aboutCol2:
      "Alongside applied AI research, he builds full-stack SaaS products, operational bots, and educational content on computer architecture and intelligent systems.",
    projectsIndex: "02 / SYSTEMS & PRODUCTS",
    projectsTitle: "Active Projects.",
    presenceIndex: "03 / PRESENCE",
    presenceTitle: "Workshops, research & good questions.",
    eventsLabel: "WORKSHOPS & WEBINARS",
    eventsText:
      "Leads hands-on technical sessions on autonomous agents and AI reverse engineering, including Projeto Hermes and CIIA LAB: Reverse Engineer Anything.",
    talksLabel: "COMMUNITY & TEACHING",
    talksText:
      "Volunteer peer mentor for Software Development Methods at UnB, technical content creator, and active builder in social-impact hackathons.",
    contactHeadline: "Have a complex problem or system worth building?",
    contactAction: "GITHUB.COM/GUS-ANT",
    backToTop: "BACK TO TOP ↑",
    backToHome: "← INDEX",
    roleLabel: "ROLE",
    yearLabel: "TIME",
    sourceLabel: "SOURCE / REPOSITORY",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sei-agent-orchestration",
    index: "01 / ORCHESTRATION",
    category: { pt: "01 / ORQUESTRAÇÃO", en: "01 / ORCHESTRATION" },
    title: "Benchmark SEI: Hermes vs. LangGraph",
    summary: {
      pt: "Portal de orquestração e avaliação comparativa de agentes autônomos para automação de processos no Sistema Eletrônico de Informações.",
      en: "Orchestration portal and comparative benchmark of autonomous agents for automating workflows in Brazil's SEI government platform.",
    },
    year: "2026",
    role: {
      pt: "Pesquisador de IA & Arquiteto do Componente Hermes",
      en: "AI Researcher & Hermes Component Lead",
    },
    liveUrl: "https://niaundf.cloud",
    lead: {
      pt: "Automatizar trâmites administrativos no setor público exige previsibilidade, auditabilidade e controle estrito sobre falhas de execução — algo que agentes puramente reativos costumam comprometer.",
      en: "Automating administrative workflows in the public sector demands predictability, auditability, and strict failure control—qualities that purely reactive agents often struggle to guarantee.",
    },
    metrics: [
      { label: { pt: "AMBIENTE", en: "ENVIRONMENT" }, value: "niaundf.cloud (Ubuntu VPS / Docker)" },
      { label: { pt: "ARQUITETURAS", en: "FRAMEWORKS" }, value: "Hermes Agent vs. LangGraph" },
      { label: { pt: "STACK", en: "STACK" }, value: "Next.js 14, Python, Nginx, PM2" },
    ],
    sections: {
      pt: [
        {
          heading: "O Problema Original",
          paragraphs: [
            "Processos no Sistema Eletrônico de Informações (SEI) envolvem múltiplas etapas repetitivas de leitura, classificação, despacho e conferência documental. Embora modelos de linguagem consigam interpretar o conteúdo dos autos, delegar a execução ponta a ponta sem uma camada clara de orquestração gera comportamentos não determinísticos.",
            "O desafio no CIIA-DF / NIAUnDF foi estruturar um ambiente controlado para medir, sob as mesmas tarefas e restrições, como diferentes paradigmas de orquestração se comportam em cenários reais de governo digital.",
          ],
        },
        {
          heading: "Decisões de Arquitetura & Trade-offs",
          paragraphs: [
            "Separamos a comparação em duas frentes principais: o componente baseado em Hermes Agent, focado em autonomia e execução orientada a ferramentas, e fluxos baseados em LangGraph, estruturados como máquinas de estado explícitas com transições verificáveis.",
            "Para sustentar os experimentos e tornar os resultados inspecionáveis pela equipe, implantamos o Portal de Orquestração em VPS dedicada com proxy reverso Nginx, SSL automatizado, gerência de processos via PM2 e containers isolados.",
          ],
          callout: {
            label: "LIÇÃO DE ENGENHARIA",
            value:
              "Em fluxos administrativos críticos, observabilidade por etapa e recuperação determinística importam mais do que autonomia irrestrita.",
          },
        },
      ],
      en: [
        {
          heading: "The Problem",
          paragraphs: [
            "Administrative procedures in SEI involve repetitive multi-step document reading, classification, routing, and verification. While LLMs can parse case files, end-to-end execution without strict orchestration introduces non-deterministic failure modes.",
            "Our goal at CIIA-DF / NIAUnDF was to build a controlled benchmark environment to measure how different agent orchestration paradigms perform under identical constraints.",
          ],
        },
        {
          heading: "Architecture Decisions & Trade-offs",
          paragraphs: [
            "We structured the evaluation around two distinct approaches: the Hermes Agent component, emphasizing tool-driven autonomy, versus LangGraph pipelines modeled as explicit state machines with verifiable transitions.",
            "To support reproducible runs and team inspection, we deployed the Orchestration Portal on a dedicated Ubuntu VPS behind Nginx reverse proxy, SSL, PM2, and isolated Docker containers.",
          ],
          callout: {
            label: "ENGINEERING TAKEAWAY",
            value:
              "In critical public-sector workflows, step-level observability and deterministic recovery outweigh unconstrained agent autonomy.",
          },
        },
      ],
    },
  },
  {
    slug: "smartflow-iris",
    index: "02 / CONVERSATIONAL AI",
    category: { pt: "02 / AGENTES & CRM", en: "02 / AGENTS & CRM" },
    title: "SmartFlow CRM & Íris",
    summary: {
      pt: "Assistente virtual autônoma no WhatsApp construída com Python LangGraph e Meta API para qualificação e agendamento sem intervenção humana.",
      en: "Autonomous WhatsApp virtual assistant built with Python LangGraph and Meta API for zero-handoff lead qualification and scheduling.",
    },
    year: "2026",
    role: {
      pt: "Engenheiro de Software & Arquitetura de Agentes",
      en: "Software Engineer & Agent Architect",
    },
    repoUrl: "https://github.com/gus-ant",
    lead: {
      pt: "Reduzir o atrito entre o primeiro contato no WhatsApp e a confirmação na agenda exige gerenciar estado conversacional, janelas de horário e lembretes sem depender de transbordo humano.",
      en: "Eliminating friction between a first WhatsApp message and a confirmed booking requires stateful conversation handling, slot validation, and automated reminders without human handoff.",
    },
    metrics: [
      { label: { pt: "ORQUESTRAÇÃO", en: "ORCHESTRATION" }, value: "Python + LangGraph" },
      { label: { pt: "CANAL", en: "CHANNEL" }, value: "Meta WhatsApp Cloud API" },
      { label: { pt: "INFERÊNCIA", en: "INFERENCE" }, value: "DeepSeek API (Low-Latency / Low-Cost)" },
    ],
    sections: {
      pt: [
        {
          heading: "Contexto e Restrições",
          paragraphs: [
            "Pequenas e médias operações perdem oportunidades quando o atendimento inicial demora minutos ou exige que um atendente copie informações manualmente para a agenda. Ao mesmo tempo, usar modelos frontier caros para cada turno curto de conversa inviabiliza a margem operacional.",
            "Projetamos a Íris dentro do ecossistema SmartFlow CRM com uma restrição clara: resolver triagem, negociação de horários, confirmação e lembretes com 4 horas de antecedência de ponta a ponta no fluxo conversacional.",
          ],
        },
        {
          heading: "Grafo de Estados e Eficiência de Custo",
          paragraphs: [
            "Em vez de um único prompt monolítico, a conversa foi modelada em nós especializados com LangGraph (identificação de intenção, coleta de dados mínimos, consulta de disponibilidade e confirmação). Isso impede que o modelo invente horários ou pule validações obrigatórias.",
            "A escolha pelo DeepSeek combinada a contextos enxutos por nó manteve a latência baixa no WhatsApp e reduziu drasticamente o custo por agendamento concluído.",
          ],
          callout: {
            label: "DECISÃO DE PRODUTO",
            value:
              "Restringir o escopo a texto estruturado e confirmação de agenda eliminou falhas de parsing de mídia e manteve o fluxo previsível.",
          },
        },
      ],
      en: [
        {
          heading: "Context & Constraints",
          paragraphs: [
            "Service businesses lose leads when initial WhatsApp responses lag or require manual calendar entry. At the same time, routing every short conversational turn to expensive frontier models erodes unit economics.",
            "We designed Íris inside SmartFlow CRM around a clear constraint: complete triage, slot negotiation, booking confirmation, and 4-hour pre-appointment reminders autonomously.",
          ],
        },
        {
          heading: "State Graph & Cost Efficiency",
          paragraphs: [
            "Instead of a monolithic prompt, the assistant runs as a LangGraph state machine separating intent routing, slot lookup, validation, and confirmation—preventing hallucinated availability.",
            "Pairing DeepSeek with compact per-node context kept response latency low on WhatsApp while drastically lowering cost per completed booking.",
          ],
          callout: {
            label: "PRODUCT DECISION",
            value:
              "Scoping interactions to structured text and deterministic calendar checks avoided media-parsing edge cases and kept conversion reliable.",
          },
        },
      ],
    },
  },
  {
    slug: "bertimbau-sensacionalismo",
    index: "03 / APPLIED ML",
    category: { pt: "03 / MACHINE LEARNING", en: "03 / MACHINE LEARNING" },
    title: "Inimigos do Prompt (BERTimbau)",
    summary: {
      pt: "Modelo de classificação em português publicado no Hugging Face (98% de acurácia) integrado a uma extensão Manifest V3 para filtrar sensacionalismo.",
      en: "Fine-tuned Portuguese classifier on Hugging Face (98% accuracy) paired with a Manifest V3 browser extension to detect clickbait in tech newsletters.",
    },
    year: "2026",
    role: {
      pt: "Engenheiro de Machine Learning & Extensão Browser",
      en: "Machine Learning & Browser Extension Engineer",
    },
    repoUrl: "https://huggingface.co/gustant1/bertimbau-sensacionalismo",
    lead: {
      pt: "Newsletters de tecnologia frequentemente inflam lançamentos triviais com manchetes alarmistas. Treinamos um classificador especializado e o levamos diretamente para a leitura diária no navegador.",
      en: "Tech newsletters frequently inflate routine releases with alarmist headlines. We fine-tuned a domain classifier and embedded it directly into the browser reading flow.",
    },
    metrics: [
      { label: { pt: "F0.5-SCORE", en: "F0.5-SCORE" }, value: "0.9885 (98% Accuracy)" },
      { label: { pt: "MODELO BASE", en: "BASE MODEL" }, value: "BERTimbau (PT-BR)" },
      { label: { pt: "ENTREGA", en: "DELIVERY" }, value: "Hugging Face + Gradio + Extension MV3" },
    ],
    sections: {
      pt: [
        {
          heading: "Por que F0.5-Score e BERTimbau",
          paragraphs: [
            "Em filtragem de conteúdo editorial, falsos positivos irritam mais do que falsos negativos: marcar uma notícia técnica legítima como sensacionalista destrói a confiança na ferramenta. Por isso, otimizamos a avaliação para F0.5-score, dando peso maior à precisão.",
            "O fine-tuning sobre o BERTimbau capturou nuances léxicas e hipérboles típicas do jornalismo e de newsletters de tecnologia em português brasileiro.",
          ],
        },
        {
          heading: "Do Checkpoint à Extensão de Navegador",
          paragraphs: [
            "Para que o modelo não ficasse restrito a um notebook acadêmico, publicamos os pesos no Hugging Face Hub, criamos um Space interativo em Gradio para inspeção e desenvolvemos uma extensão Manifest V3 que analisa manchetes diretamente na página.",
          ],
        },
      ],
      en: [
        {
          heading: "Why F0.5-Score & BERTimbau",
          paragraphs: [
            "In editorial filtering, false positives hurt user trust far more than false negatives: flagging a legitimate engineering report as clickbait undermines credibility. We optimized evaluation around F0.5-score to prioritize precision.",
            "Fine-tuning BERTimbau captured lexical exaggeration patterns specific to Brazilian Portuguese tech coverage.",
          ],
        },
        {
          heading: "From Model Checkpoint to Browser Extension",
          paragraphs: [
            "Rather than leaving the classifier inside an academic notebook, we published the weights on Hugging Face Hub, deployed a Gradio inspection Space, and built a Manifest V3 extension that evaluates headlines inline.",
          ],
        },
      ],
    },
  },
  {
    slug: "ciia-bot-ops",
    index: "04 / INTERNAL TOOLS",
    category: { pt: "04 / FERRAMENTAS INTERNAS", en: "04 / INTERNAL TOOLS" },
    title: "CIIA Bot & Infraestrutura de Pesquisa",
    summary: {
      pt: "Bot em Node.js com slash commands, painel web Express e persistência híbrida para acompanhamento diário de bolsistas e operações do laboratório.",
      en: "Node.js Discord operations bot with slash commands, Express dashboard, and hybrid persistence for daily research standups.",
    },
    year: "2026",
    role: {
      pt: "Desenvolvedor Full-Stack & Infraestrutura",
      en: "Full-Stack & Infrastructure Developer",
    },
    repoUrl: "https://github.com/gus-ant",
    lead: {
      pt: "Coordenar dezenas de pesquisadores distribuídos exige visibilidade diária sem criar burocracia. Construímos a automação direto onde a equipe já colabora.",
      en: "Coordinating distributed researchers requires daily visibility without heavy process. We built lightweight automation right inside the team's communication hub.",
    },
    metrics: [
      { label: { pt: "RUNTIME", en: "RUNTIME" }, value: "Node.js + Discord.js + Express" },
      { label: { pt: "PERSISTÊNCIA", en: "STORAGE" }, value: "SQLite + Google Sheets Sync" },
      { label: { pt: "DEPLOY", en: "DEPLOY" }, value: "Linux VPS + PM2" },
    ],
    sections: {
      pt: [
        {
          heading: "Engenharia Pragmática",
          paragraphs: [
            "O time técnico já operava no Discord, enquanto a gestão administrativa acompanhava indicadores em planilhas. Em vez de forçar uma nova ferramenta de gestão, criamos comandos slash nativos para registro de daily standups e métricas de engajamento.",
            "A persistência local em SQLite garantiu respostas instantâneas e resiliência offline, sincronizando relatórios consolidados automaticamente com Google Sheets e exibindo status em um dashboard Express leve.",
          ],
        },
      ],
      en: [
        {
          heading: "Pragmatic Engineering",
          paragraphs: [
            "Researchers already collaborated in Discord while administrative coordinators tracked reporting in spreadsheets. Instead of introducing another project management tool, we built native slash commands for daily standups and activity tracking.",
            "Local SQLite storage ensured fast responses and fault tolerance while automatically syncing consolidated logs to Google Sheets and a lightweight Express dashboard.",
          ],
        },
      ],
    },
  },
];
