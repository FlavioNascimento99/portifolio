import type { Project } from '../types';

export type Locale = 'en' | 'pt';

export const UI_COPY = {
  pt: {
    brandHome: 'Nascimento, início',
    languageLabel: 'Idioma da página',
    pageTitle: 'Flavio Nascimento — NASCIMENTO.DEV',
    pageDescription: 'Flavio Nascimento — desenvolvedor de software fullstack. Engenharia, arquitetura e projetos.',
    nav: { home: 'início', about: 'sobre', engineering: 'engenharia', projects: 'projetos', contact: 'contato' },
    homeEyebrow: 'HOME — NASCIMENTO.DEV',
    heroLine1: 'Da interface', heroLine2: 'aos eventos que movem a operação.',
    heroDescription: 'Desenvolvedor de software fullstack.',
    artLabel: 'Representação ASCII em movimento',
    pause: 'PAUSAR MOVIMENTO', resume: 'RETOMAR MOVIMENTO', reducedMotion: 'MOVIMENTO REDUZIDO',
    homeAsideTitle: 'ENGENHARIA FULLSTACK',
    homeAsideLines: ['Java · Spring Boot', 'Arquitetura de software', 'Sistemas em produção'],
    aboutLabel: '01 / SOBRE', aboutTitle: 'O ambiente', experienceTitle: 'Experiência',
    engineeringLabel: '02 / ENGENHARIA', engineeringTitle: 'Sob a superfície',
    engineeringDescription: 'Ferramentas são escolhas a serviço do problema. Meu trabalho atravessa interfaces, serviços e infraestrutura, com atenção à arquitetura e ao que acontece depois do deploy.',
    productionTitle: 'Experiência em produção',
    productionDescription: 'Deploy, automação e manutenção fazem parte do ciclo de desenvolvimento descrito na trajetória profissional.',
    projectsLabel: '03 / PROJETOS SELECIONADOS', projectsTitle: 'Projetos',
    visitProject: 'Ver projeto ↗', source: 'Código ↗', viewCase: 'Ver estudo ↗',
    contactLabel: '04 / CONTATO', contactTitle: 'Depois do expediente',
    contactDescription: 'Uma boa conversa pode ser o começo de algo interessante.',
    primaryNavigation: 'Navegação principal', chapterNavigation: 'Navegação por seção', goTo: 'Ir para',
    figure: 'ESTUDO COMPUTACIONAL', footer: 'NASCIMENTO.DEV — ALPHA 0.1.3',
    modal: {
      fileLabel: 'ARQUIVO DO PROJETO',
      close: 'FECHAR', closeAria: 'Fechar estudo de caso', privateSystem: 'SISTEMA PRIVADO', caseStudy: 'ESTUDO DE CASO',
      architecture: 'Arquitetura do projeto', flow: 'ESTRUTURA / FLUXO',
      sections: ['Problema', 'Ideia', 'Solução'],
    },
  },
  en: {
    brandHome: 'Nascimento, home',
    languageLabel: 'Page language',
    pageTitle: 'Flavio Nascimento — NASCIMENTO.DEV',
    pageDescription: 'Flavio Nascimento — full-stack software developer. Engineering, architecture, and selected work.',
    nav: { home: 'home', about: 'about', engineering: 'engineering', projects: 'projects', contact: 'contact' },
    homeEyebrow: 'HOME — NASCIMENTO.DEV',
    heroLine1: 'From interface', heroLine2: 'to the events that move operations.',
    heroDescription: 'Full-stack software developer.',
    artLabel: 'Animated ASCII illustration',
    pause: 'PAUSE MOTION', resume: 'RESUME MOTION', reducedMotion: 'REDUCED MOTION',
    homeAsideTitle: 'FULL-STACK ENGINEERING',
    homeAsideLines: ['Java · Spring Boot', 'Software architecture', 'Systems in production'],
    aboutLabel: '01 / ABOUT', aboutTitle: 'The environment', experienceTitle: 'Experience',
    engineeringLabel: '02 / ENGINEERING', engineeringTitle: 'Beneath the surface',
    engineeringDescription: 'Tools are choices in service of a problem. My work spans interfaces, services, and infrastructure, with care for architecture and what happens after deployment.',
    productionTitle: 'Production experience',
    productionDescription: 'Deployment, automation, and maintenance are part of the development cycle reflected in my experience.',
    projectsLabel: '03 / SELECTED WORK', projectsTitle: 'Projects',
    visitProject: 'Visit project ↗', source: 'Source ↗', viewCase: 'View case ↗',
    contactLabel: '04 / CONTACT', contactTitle: 'After hours',
    contactDescription: 'A good conversation can be the start of something interesting.',
    primaryNavigation: 'Primary navigation', chapterNavigation: 'Section navigation', goTo: 'Go to',
    figure: 'COMPUTATIONAL STUDY', footer: 'NASCIMENTO.DEV — ALPHA 0.1.3',
    modal: {
      fileLabel: 'PROJECT FILE',
      close: 'CLOSE', closeAria: 'Close case study', privateSystem: 'PRIVATE SYSTEM', caseStudy: 'CASE STUDY',
      architecture: 'Project architecture', flow: 'STRUCTURE / FLOW',
      sections: ['Problem', 'Idea', 'Solution'],
    },
  },
} as const;

export const ABOUT_COPY: Record<Locale, string[]> = {
  pt: [
    'Entrei em Sistemas para Internet no Instituto Federal em 2019 sem saber muito bem onde ia parar — mas o primeiro contato profissional, ainda cedo, veio através de HTML/CSS, e foi o suficiente pra virar paixão. Desde então sempre puxei mais pro front-end, pelo gosto de transformar interface em experiência de verdade, e ainda na graduação comecei a pegar freelas pra pequenos e médios negócios, aprendendo a tocar um projeto sozinho, do briefing até o deploy.',
    'Com o tempo, essa curiosidade foi puxando pro resto da stack. Hoje penso em software de ponta a ponta: gosto de entender o cenário e desenhar a arquitetura antes de sair codando, e é isso que guia meu trabalho — seja reconstruindo a identidade visual de sistemas internos, refatorando monólitos antigos rumo a microsserviços, ou desenhando workers, gateways e integrações com IA que sustentam operações inteiras por trás dos panos.',
    'No fim, o que não mudou desde 2019 foi o gosto por pegar um problema real e ir até o fim dele — do primeiro esboço em HTML até um sistema em produção, sozinho ou em time.',
  ],
  en: [
    'I started studying Internet Systems at the Federal Institute in 2019 without knowing exactly where it would lead. My first professional experience came early through HTML and CSS, and it was enough to turn curiosity into a passion. I gravitated toward front-end work because I enjoy turning interfaces into real experiences. While still in school, I began taking freelance work for small and midsize businesses, learning to carry a project from the brief all the way to deployment.',
    'That curiosity gradually expanded across the stack. Today I think about software end to end: I like understanding the problem and shaping the architecture before writing code. That guides my work, whether I am rebuilding the visual identity of internal systems, moving legacy monoliths toward microservices, or designing workers, gateways, and AI integrations that support entire operations behind the scenes.',
    'What has stayed the same since 2019 is the satisfaction of taking a real problem all the way through — from the first HTML sketch to a production system, working independently or with a team.',
  ],
};

export const EXPERIENCE_COPY: Record<Locale, Record<number, { role: string; period: string; summary: string }>> = {
  pt: {
    1: { role: 'Desenvolvedor de Software Júnior', period: 'mar de 2026 - o momento', summary: 'Arquitetura hexagonal, blue-green deploy e automações que sustentam a operação por trás dos panos.' },
    2: { role: 'Desenvolvedor de Software', period: 'jun de 2024 - fev de 2026', summary: 'Sistemas internos e identidade visual pro hospital, migrando monólitos pra microsserviços.' },
    3: { role: 'Desenvolvedor de Software Freelancer', period: '2022 - Atual', summary: 'Aplicações completas do briefing ao deploy, com Java, Spring Boot e Kubernetes.' },
  },
  en: {
    1: { role: 'Junior Software Developer', period: 'Mar 2026 - Present', summary: 'Hexagonal architecture, blue-green deployments, and automation supporting business operations.' },
    2: { role: 'Software Developer', period: 'Jun 2024 - Feb 2026', summary: 'Internal hospital systems and visual identity, including monolith-to-microservice migrations.' },
    3: { role: 'Freelance Software Developer', period: '2022 - Present', summary: 'End-to-end applications, from project brief to deployment, using Java, Spring Boot, and Kubernetes.' },
  },
};

export const SKILL_CATEGORY_COPY: Record<Locale, string[]> = {
  pt: ['Com o que escrevo', 'O que acelera meus projetos', 'Como guardo meus dados', 'Ferramentas que domino'],
  en: ['Languages I write in', 'Frameworks I build with', 'How I store data', 'Tools I work with'],
};

type LocalizedProjectCopy = {
  title: string;
  subtitle?: string;
  description: string;
  techStack?: string[];
  accessNote?: string;
  caseStudyPopup?: NonNullable<Project['caseStudyPopup']>;
};

const ENGLISH_PROJECTS: Record<number, LocalizedProjectCopy> = {
  9: {
    title: 'Pipeboard',
    subtitle: 'A collaborative kanban board that people and AI agents can use together',
    description: 'A self-hosted kanban board and Padlet alternative where people and AI agents work on the same cards through MCP and REST, with real-time updates and signed webhooks for connected systems.',
    caseStudyPopup: {
      problem: 'People and AI agents needed to work on the same boards, sharing one source of truth without manual updates or separate tools.',
      idea: 'Make the board a shared source of truth and expose the same operations to people, agents, and integrated systems.',
      solution: 'A kanban app on Cloudflare Workers combines Durable Objects and SQLite for state, MCP and REST for card operations, WebSockets for real-time sync, and signed webhooks for connected systems.',
      architecture: [
        { label: 'Participants', nodes: ['People', 'AI agents'] },
        { label: 'Access', nodes: ['Web app', 'MCP', 'REST API'] },
        { label: 'Shared state', nodes: ['Cloudflare Workers', 'Durable Objects + SQLite'] },
        { label: 'Distribution', nodes: ['Real-time WebSocket', 'Signed webhooks'] },
      ],
    },
  },
  3: {
    title: 'Broadcast Application',
    subtitle: 'Event-driven topics and posts with real-time Pub/Sub',
    description: 'A full-stack platform for publishing topics and posts in real time. It connects a React frontend, Node.js backend, and distributed Go Pub/Sub middleware, with WebSocket updates and sub-100 ms latency.',
  },
  4: {
    title: 'Elettra Landing Page',
    subtitle: 'ELETTRA Engineering & Solutions website',
    description: 'A company website for ELETTRA Engineering & Solutions in João Pessoa, Brazil. It presents services in electrical engineering, substations, distribution networks, solar energy, civil works, and workplace safety.',
  },
  5: {
    title: 'Campaign Platform',
    subtitle: 'Multichannel customer engagement orchestration',
    description: 'A multichannel campaign platform for email, RCS/SMS, and WhatsApp, with journeys anchored to contract dates, engagement metrics, and lead routing to the CRM.',
    techStack: ['TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'pg-boss', 'Hexagonal Architecture', 'Claude API', 'Twilio', 'Docker'],
    accessNote: 'internal system in production',
    caseStudyPopup: {
      problem: 'Each customer needs to be contacted at different points in time. Their responses must shape the next steps, and opting out must stop the journey across every channel.',
      idea: 'Organize communication as a journey anchored to a customer-specific date, with conditional paths based on engagement.',
      solution: 'A journey engine schedules email, RCS/SMS, and WhatsApp campaigns, processes engagement events, and routes qualified leads to the CRM. Voice is documented but disabled in the original system.',
      architecture: [
        { label: 'Planning', nodes: ['Team', 'Journey builder'] },
        { label: 'Audience', nodes: ['Contact lists', 'Customer anchor date'] },
        { label: 'Orchestration', nodes: ['API', 'Journey engine', 'Workers'] },
        { label: 'Channels', nodes: ['Email', 'RCS / SMS', 'WhatsApp', 'Voice · disabled'] },
        { label: 'Feedback', nodes: ['Engagement + metrics', 'Leads → Bitrix24'] },
      ],
    },
  },
  6: {
    title: 'Webhook Gateway',
    subtitle: 'Fan-out of provider events to multiple consumers',
    description: 'A single callback receiver that forwards the same event to multiple internal systems, with independent retries for each destination.',
    accessNote: 'internal system in production',
  },
  7: {
    title: 'Shared Voice & Messaging Hub',
    subtitle: 'Outbound calls and WhatsApp conversations on shared lines',
    description: 'A platform for sales teams with a shared WhatsApp inbox, outbound calls, recordings, transcripts, metrics, and CRM integration.',
    accessNote: 'internal system in production',
    caseStudyPopup: {
      problem: 'Calls and conversations were scattered across individual phones, with no shared history, recordings, metrics, or organized CRM records.',
      idea: 'Turn each team number into a shared line and provide the same communication core to salespeople, systems, and voice agents.',
      solution: 'A dashboard and API coordinate the WhatsApp inbox and outbound calls. Audio streams in real time; recordings, transcripts, and events are available for operations and CRM integration.',
      architecture: [
        { label: 'Operations', nodes: ['Sales team', 'CRM / integrations'] },
        { label: 'Access', nodes: ['Web dashboard', 'REST API'] },
        { label: 'Shared hub', nodes: ['WhatsApp lines', 'Inbox', 'Calling engine'] },
        { label: 'Audio and records', nodes: ['Audio WebSocket', 'Recordings + transcripts', 'Bitrix24'] },
      ],
    },
  },
};

export function localizeProject(project: Project, locale: Locale): Project {
  if (locale === 'pt') return project;
  const translated = ENGLISH_PROJECTS[project.id];
  if (!translated) return project;
  return {
    ...project,
    ...translated,
    access: project.access ? { ...project.access, note: translated.accessNote ?? project.access.note } : undefined,
  };
}
