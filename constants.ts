import { Experience, Project, Skill } from './types';

export const HERO_TEXT = "DESENVOLVEDOR DE SOFTWARE FULLSTACK.";
export const SUB_HERO_TEXT = "DESENVOLVEDOR JAVA // SPRING BOOT // POSTGRESQL // WEB DEVELOPMENT // DESIGN DE SOFTWARE";

export const NAV_LINKS: { href: string; label: string }[] = [
  { href: '#about', label: 'about' },
  { href: '#skills', label: 'skills' },
  { href: '#experience', label: 'experience' },
  { href: '#projects', label: 'projects' },
  { href: '#contact', label: 'contact' },
];

export const ABOUT_TEXT = [
  "Entrei em Sistemas para Internet no Instituto Federal em 2019 sem saber muito bem onde ia parar — mas o primeiro contato profissional, ainda cedo, veio através de HTML/CSS, e foi o suficiente pra virar paixão. Desde então sempre puxei mais pro front-end, pelo gosto de transformar interface em experiência de verdade, e ainda na graduação comecei a pegar freelas pra pequenos e médios negócios, aprendendo a tocar um projeto sozinho, do briefing até o deploy.",
  "Com o tempo, essa curiosidade foi puxando pro resto da stack. Hoje penso em software de ponta a ponta: gosto de entender o cenário e desenhar a arquitetura antes de sair codando, e é isso que guia meu trabalho — seja reconstruindo a identidade visual de sistemas internos, refatorando monólitos antigos rumo a microsserviços, ou desenhando workers, gateways e integrações com IA que sustentam operações inteiras por trás dos panos.",
  "No fim, o que não mudou desde 2019 foi o gosto por pegar um problema real e ir até o fim dele — do primeiro esboço em HTML até um sistema em produção, sozinho ou em time.",
];

export const PROJECTS: Project[] = [
  {
    id:           9,
    title:        "Pipeboard",
    subtitle:     "Board Kanban colaborativo que agentes de IA leem e escrevem",
    link:         "https://pipeboard.oflavionascimento.space",
    description:  "Board kanban self-hosted, alternativa ao Padlet, em que pessoas e agentes de IA trabalham nos mesmos cards via MCP e REST, com atualização em tempo real e webhooks assinados para avisar outros sistemas.",
    fullDescription: "Pipeboard nasceu para substituir o Padlet como lista de tarefas compartilhada entre mim e meus agentes. Roda inteiro em Cloudflare Workers com um único Durable Object como fonte da verdade, em SQLite, o que elimina servidor e banco para operar. Cada board tem colunas, projetos coloridos, checklist e comentários; o owner convida membros por link de uso único e controla papéis. Agentes conectam por um servidor MCP com token próprio e agem como o usuário que os criou, criando cards, movendo, comentando e até arquivando projetos. Toda mutação é transmitida por WebSocket para os clientes abertos e enfileirada como webhook assinado com HMAC, numa fila persistente processada pelo alarm do Durable Object, com reentrega em backoff e entrega at-least-once. O frontend em React, TanStack Query e dnd-kit segue uma linguagem neo-brutalista com modo escuro.",
    caseStudyPopup: {
      problem: "Pessoas e agentes de IA precisavam colaborar nos mesmos boards, com o mesmo estado e sem depender de atualizações manuais ou ferramentas separadas.",
      idea: "Tratar o board como uma fonte compartilhada da verdade e oferecer as mesmas operações para pessoas, agentes e sistemas integrados.",
      solution: "Uma aplicação Kanban em Cloudflare Workers combina Durable Objects e SQLite para manter o estado, MCP e REST para operar os cards, WebSocket para sincronizar as telas e webhooks assinados para avisar outros sistemas.",
      architecture: [
        { label: "Participantes", nodes: ["Pessoas", "Agentes de IA"] },
        { label: "Acesso", nodes: ["Aplicação web", "MCP", "API REST"] },
        { label: "Estado compartilhado", nodes: ["Cloudflare Workers", "Durable Objects + SQLite"] },
        { label: "Distribuição", nodes: ["WebSocket em tempo real", "Webhooks assinados"] },
      ],
    },
    techStack:    [
                    "TypeScript",
                    "Cloudflare Workers",
                    "Durable Objects",
                    "SQLite",
                    "Hono",
                    "MCP",
                    "React",
                    "TanStack Query",
                    "WebSocket",
                    "Vitest",
                  ],
    color:        "bg-neo-green"
  },
  {
    id:           3,
    title:        "Broadcast Application",
    subtitle:     "Plataforma Event-Driven de Tópicos e Posts com Pub/Sub em Tempo Real",
    description:  "Aplicação full-stack de publicação de tópicos e posts em tempo real. Conecta frontend React, backend Node.js e um middleware Pub/Sub distribuído em Go, com atualizações via WebSocket e latência inferior a 100ms.",
    fullDescription: "Broadcast Application é uma plataforma full-stack event-driven construída para publicação de tópicos e posts em tempo real. O frontend em React se conecta ao backend em Node.js/Express, que orquestra a persistência em PostgreSQL via Prisma. No coração da arquitetura está um middleware Pub/Sub distribuído escrito em Go (broker, publisher e subscriber), que entrega mensagens aos clientes via WebSocket com latência inferior a 100ms. O sistema foi projetado para escalar horizontalmente, contando com failover automático e arquitetura resiliente. Cada camada possui seu próprio container Docker, documentação de lifecycle e guias de conformidade de requisitos.",
    techStack:    [
                    "React",
                    "TypeScript",
                    "Node.js",
                    "Express",
                    "Go",
                    "WebSocket",
                    "Socket.IO",
                    "PostgreSQL",
                    "Prisma",
                    "Docker",
                  ],
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500',
        alt: 'Broadcast Application Architecture'
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500',
        alt: 'Broadcast Application Real-time'
      }
    ],
    color:        "bg-neo-yellow"
  },
  {
    id:           4,
    title:        "Elettra Landing Page",
    subtitle:     "Landing Page ELETTRA Engenharia & Soluções",
    link:         "https://elettraengenharia.com.br/",
    description:  "Landing page institucional desenvolvida para a ELETTRA Engenharia & Soluções (João Pessoa - PB). Apresenta serviços de engenharia elétrica, subestações, redes de distribuição, energia fotovoltaica, obras civis e segurança do trabalho.",
    fullDescription: "Elettra Landing Page é uma landing page institucional moderna, construída com React, TypeScript e Tailwind CSS. O projeto apresenta de forma elegante os serviços da empresa, incluindo engenharia elétrica (projetos residenciais e industriais, redes MT/BT, subestações), energia fotovoltaica, obras civis, testes e ensaios em equipamentos e segurança do trabalho. Utiliza Framer Motion para animações suaves, formulário de contato integrado com backend serverless para envio de e-mails e botão flutuante de WhatsApp. O deploy é feito na Vercel, com configuração de e-mails e testes documentados.",
    techStack:    [
                    "React",
                    "TypeScript",
                    "Tailwind CSS",
                    "Vite",
                    "Framer Motion",
                  ],
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=500',
        alt: 'Elettra Solar Energy'
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500',
        alt: 'Elettra Photovoltaic'
      }
    ],
    color: "bg-neo-green"
  },
  {
    id:           5,
    title:        "Plataforma de Campanhas",
    subtitle:     "Orquestracao multicanal de contato com clientes",
    description:  "Plataforma de campanhas multicanal por e-mail, RCS/SMS e WhatsApp, com jornadas ancoradas em datas contratuais, métricas de engajamento e encaminhamento de leads ao CRM.",
    fullDescription: "PROBLEMA — o contato com a base era manual e reativo: cada janela contratual exigia alguem lembrar, montar a lista e disparar. RESTRICAO — mensagem entregue nao volta atras, e nao existe ambiente de teste que fale com cliente real. DECISAO — monolito modular em arquitetura hexagonal: o dominio nao conhece provedor nenhum, cada canal e um adapter atras de uma porta, e a composicao acontece num unico ponto, o que permitiu adicionar canal sem tocar na regra de negocio. MECANISMO — dois trilhos convivem: uma sequencia de toques em datas fixas relativas ao vencimento, e uma cadencia secundaria que dispara na abertura do email e encadeia email, RCS e uma chamada com IA ao longo de sete dias. API e worker sao entrypoints separados com deploy independente, e a fila roda em pg-boss sobre o proprio Postgres. TRADE-OFF — abri mao de um broker dedicado para nao operar mais uma peca de infra; em troca, a campanha modelo fica permanentemente pausada e campanhas reais nascem de uma copia, para que nenhum disparo aconteca por acidente.",
    caseStudyPopup: {
      problem: "O contato precisa acontecer em momentos diferentes para cada cliente. A reação de cada pessoa deve mudar os próximos passos, e um descadastro precisa interromper a jornada em todos os canais.",
      idea: "Organizar a comunicação como uma jornada guiada por uma data âncora, com caminhos condicionais conforme o engajamento.",
      solution: "Um motor agenda campanhas de e-mail, RCS/SMS e WhatsApp, recebe eventos de engajamento e encaminha leads qualificados ao CRM. Voz está documentada, mas aparece como desativada no sistema original.",
      architecture: [
        { label: "Planejamento", nodes: ["Equipe", "Construtor de jornadas"] },
        { label: "Audiência", nodes: ["Listas de contatos", "Data âncora por cliente"] },
        { label: "Orquestração", nodes: ["API", "Motor de jornadas", "Workers"] },
        { label: "Canais", nodes: ["E-mail", "RCS / SMS", "WhatsApp", "Voz · desativada"] },
        { label: "Retorno", nodes: ["Engajamento + métricas", "Leads → Bitrix24"] },
      ],
    },
    techStack:    [
                    "TypeScript",
                    "Fastify",
                    "Prisma",
                    "PostgreSQL",
                    "pg-boss",
                    "Arquitetura Hexagonal",
                    "Claude API",
                    "Twilio",
                    "Docker",
                  ],
    access: {
      kind: 'private',
      note: 'sistema interno em producao',
    },
    color:        "bg-neo-yellow"
  },
  {
    id:           6,
    title:        "Gateway de Webhooks",
    subtitle:     "Fan-out de eventos de provedor para multiplos consumidores",
    description:  "Receptor unico de callbacks que reentrega o mesmo evento para varios sistemas internos, com retry proprio por destino.",
    fullDescription: "PROBLEMA — o provedor externo expoe um unico slot de callback, mas tres sistemas internos precisavam dos mesmos eventos. RESTRICAO — mudar o provedor nao era opcao, e perder callback significa perder o rastro de uma mensagem entregue. DECISAO — um receptor dedicado em Fastify, em vez de fazer um dos consumidores repassar para os outros, o que acoplaria a disponibilidade de todos a um deles. MECANISMO — o gateway responde 200 imediatamente e so entao reentrega, de forma assincrona, com backoff exponencial por destino, respeitando o retry-after do consumidor e descartando 4xx que nao seja 429. Destinos sao descobertos por convencao de variavel de ambiente, entao acrescentar consumidor e restart, nao rebuild; um prefixo opcional filtra quais eventos cada um recebe. TRADE-OFF — nao existe fila duravel: um restart no meio do retry perde a tentativa. A idempotencia fica no downstream, por deduplicacao de id de mensagem, escolha consciente por simplicidade operacional.",
    techStack:    [
                    "TypeScript",
                    "Fastify",
                    "PostgreSQL",
                    "Testcontainers",
                    "Docker",
                  ],
    access: {
      kind: 'private',
      note: 'sistema interno em producao',
    },
    color:        "bg-neo-blue"
  },
  {
    id:           7,
    title:        "Central de Voz e Mensagens",
    subtitle:     "Chamadas e conversas de WhatsApp em linhas compartilhadas",
    description:  "Plataforma para equipes comerciais com inbox de WhatsApp, chamadas de saída, gravações, transcrições, métricas e integração com CRM.",
    fullDescription: "PROBLEMA — a operacao dependia de um trunk SIP contratado para falar com o cliente, com custo fixo e uma stack de telefonia inteira para manter. RESTRICAO — o canal de destino nao oferece API de voz publica, e as credenciais de sessao sao insubstituiveis: perder o arquivo significa perder o numero. DECISAO — abandonar SIP e originar a chamada por HTTP, mantendo o audio num WebSocket separado do controle, o que deixou o motor de chamada independente de quem consome o audio do outro lado. MECANISMO — quatro entregaveis independentes (servidor, adaptador para a plataforma de agentes, painel e automacao de backup), audio fixado em PCM 16 bits mono a 16 kHz por imposicao do transporte, e schema idempotente que se aplica sozinho a cada boot sob advisory lock, dispensando ferramenta de migracao. TRADE-OFF — a dependencia de WhatsApp e vendorizada com correcoes locais e carrega um binario WASM, o que prende a imagem a uma base glibc e a um teto alto de memoria; em troca, o custo de telefonia saiu da conta.",
    caseStudyPopup: {
      problem: "As ligações e conversas ficam espalhadas pelos celulares individuais, sem histórico compartilhado, gravações, métricas ou registro organizado no CRM.",
      idea: "Transformar cada número da equipe em uma linha compartilhada e oferecer o mesmo núcleo de comunicação para vendedores, sistemas e agentes de voz.",
      solution: "Um painel e uma API coordenam o inbox de WhatsApp e chamadas de saída. O áudio trafega em tempo real; gravações, transcrições e eventos ficam disponíveis para operação e integração com o CRM.",
      architecture: [
        { label: "Operação", nodes: ["Equipe comercial", "CRM / integrações"] },
        { label: "Acesso", nodes: ["Painel web", "API REST"] },
        { label: "Central compartilhada", nodes: ["Linhas WhatsApp", "Inbox", "Motor de chamadas"] },
        { label: "Áudio e registro", nodes: ["WebSocket de áudio", "Gravações + transcrições", "Bitrix24"] },
      ],
    },
    techStack:    [
                    "TypeScript",
                    "WebSocket",
                    "WebRTC",
                    "PostgreSQL",
                    "WASM",
                    "Docker",
                  ],
    access: {
      kind: 'private',
      note: 'sistema interno em producao',
    },
    color:        "bg-neo-pink"
  }
];


export const GITHUB_LINKS: Record<number, string> = {
  3: "https://github.com/FlavioNascimento99/broadcast_application",
};

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Desenvolvedor de Software Júnior",
    company: "Trads Corretora",
    type: "Tempo integral",
    period: "mar de 2026 - o momento",
    duration: "6 meses",
    location: "João Pessoa, Paraíba, Brasil · No local",
    logo: "https://tradscorretora.com/wp-content/uploads/2025/12/logo-trads.png",
    summary: "Arquitetura hexagonal, blue-green deploy e automações que sustentam a operação por trás dos panos.",
    description: "Trabalho como desenvolvedor de software com foco em pensar bem a solução antes de sair codando — entender o cenário, desenhar a arquitetura hexagonal e só depois partir para a implementação. Isso evita retrabalho e deixa o sistema mais organizado e fácil de escalar. Sustento boa parte da operação por trás dos panos: workers, gateways de dados e integrações com IA, sempre com deploy em blue-green sobre Docker e Kubernetes.",
    highlights: [
      "Manutenção de sistemas com arquitetura hexagonal e blue-green deployment sobre Docker e Kubernetes, priorizando baixo acoplamento e deploys sem downtime.",
      "Desenvolvimento de workers responsáveis por manter sistemas próprios e de terceiros atualizados, com uma API própria centralizando a consulta de dados em massa.",
      "Construção de um sistema de campanhas que orquestra contato em massa com clientes, contextualizado a partir do objetivo definido em cada campanha.",
      "Desenvolvimento de um gateway que distribui dados externos igualmente entre as plataformas que precisam deles.",
      "Criação de uma skill multi-agente que consulta dados de reuniões e transforma essas conversas em estratégias de comunicação com clientes.",
      "Gerenciamento de repositórios no GitHub — organização de branches, code review e padronização de fluxo de trabalho seguindo Git Flow.",
    ],
    techStack: [
      "Hexagonal Architecture",
      "Blue-Green Deploy",
      "Docker",
      "Kubernetes",
      "Fastify",
      "PostgreSQL",
      "Redis",
      "OpenAI & Claude APIs",
      "Git Flow",
    ],
  },
  {
    id: 2,
    role: "Desenvolvedor de Software",
    company: "Hospital Napoleão Laureano",
    type: "Meio período",
    period: "jun de 2024 - fev de 2026",
    duration: "1 ano 9 meses",
    location: "João Pessoa, Paraíba, Brasil · No local",
    logo: "https://hlaureano.org.br/wp-content/uploads/2016/04/logo_hospital.png",
    summary: "Sistemas internos e identidade visual pro hospital, migrando monólitos pra microsserviços.",
    description: "Planejo e construo soluções em software alternando entre Django e Flask conforme a necessidade de cada aplicação, com JavaScript e bibliotecas de estilização de interfaces web como Tailwind e Bootstrap, aplicando conceitos sólidos de UI e UX design e desenvolvendo soluções com uso de design patterns e estruturas de dados — trazendo resultados performáticos e uma notória melhora na experiência geral do usuário.",
    highlights: [
      "Reconstruí a identidade visual das principais aplicações de acesso administrativo do hospital.",
      "Desenvolvi sistemas pros mais variados setores, de dashboards de busca de dados a aplicações que mudavam o fluxo de trabalho de cada equipe.",
      "Refatorei monólitos antigos, migrando pra uma arquitetura baseada em microsserviços e documentando tudo pra facilitar manutenções futuras.",
      "Trabalhei na refatoração de métodos complexos com múltiplas tarefas, modularizando-os e tornando-os mais manuteníveis.",
    ],
    techStack: [
      "Python",
      "Django",
      "Flask",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "UI/UX Design",
      "Design Patterns",
      "Data Structures",
    ],
  },
  {
    id: 3,
    role: "Desenvolvedor de Software Freelancer",
    company: "Freelancer",
    type: "Autônomo",
    period: "2022 - Atual",
    duration: "4 anos",
    location: "Remoto",
    summary: "Aplicações completas do briefing ao deploy, com Java, Spring Boot e Kubernetes.",
    description: "Atuo como desenvolvedor de software freelancer, acompanhando projetos do levantamento de requisitos à entrega final. Desenvolvo aplicações web completas com Java Spring Boot e PostgreSQL, realizando deploy em servidores VPS com Nginx e containerização via Docker e Kubernetes. Além do desenvolvimento, cuido diretamente da negociação de valores e prazos com clientes, garantindo entregas alinhadas às expectativas e suporte contínuo.",
    highlights: [
      "Desenvolvimento de aplicações web completas com Java e Spring Boot, do modelo de dados à API REST, incluindo autenticação e autorização com Spring Security.",
      "Containerização e orquestração de ambientes com Docker e Kubernetes, garantindo escalabilidade, replicação e alta disponibilidade.",
      "Configuração e manutenção de servidores VPS com Nginx, gerenciando deploy, certificados SSL, proxy reverso e backups.",
      "Integração com APIs de terceiros, webhooks e sistemas de pagamento, além de otimização de performance e consultas SQL.",
      "Negociação de valores, prazos e escopo diretamente com clientes, com comunicação técnica clara e suporte pós-entrega.",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "REST APIs",
      "Docker",
      "Kubernetes",
      "Nginx",
      "VPS",
      "Node.js",
    ],
  },
];

export const SKILLS: Skill[] = [
  {
    category:   "Com o que escrevo...",
    items: ["Java 17/21", "Node", "Python", "Ruby", "Kotlin", "C#", "TypeScript"]
  },
  {
    category:   "O que acelera meus projetos...",
    items: ["Spring Boot",  "On Rails", "ExpressJS", "Django", "ASP.NET", "Angular", "React", "Tailwind CSS", "Next.js", "Fastify", "FastAPI" ]
  },
  {
    category:   "Como guardo meus dados...",
    items: ["PostgreSQL", "SQLite", "Firebase", "MySQL", "Redis", "ChromaDB", "Prisma"]
  },
  {
    category:   "Ferramentas que domino...",
    items: ["Maven", "Gradle", "Git", "NPM", "Postman", "Docker", "WSL", "Arch Linux", "Kubernetes", "Twilio", "OpenAI & Claude APIs"]
  }
];
