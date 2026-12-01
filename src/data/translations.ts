import type { Locale } from "@/lib/i18n/LocaleContext";
import type { Project, Collaboration } from "@/data/portfolio";

export interface LocalizedProjectCopy {
  title: string;
  category: string;
  tagline: string;
  problem: string;
  solution: string;
  metrics?: string;
}

export interface LocalizedCollabCopy {
  title: string;
  role: string;
  period: string;
  summary: string;
  myContribution: string;
  projectUrlLabel?: string;
}

export const portfolioTranslations = {
  es: {
    nav: {
      projects: "Proyectos",
      collaborations: "Colaboraciones",
      methodology: "Metodología",
      stack: "Stack",
      contact: "Contacto",
      share: "Compartir",
      studio: "Studio",
      studioMobile: "PromptToProd Studio (PTP)",
    },
    hero: {
      statusLabel: "Disponible para nuevos proyectos y colaboraciones",
      location: "Argentina (Remoto)",
      pitch:
        "No provengo del desarrollo tradicional de código de memoria: mi verdadero valor está en la arquitectura de soluciones, una atención casi obsesiva al detalle y una capacidad implacable de testing para encontrar errores antes de que lleguen a producción. Orquesto IA como motor técnico, pero audito cada línea para que todo funcione a la perfección.",
      philosophyLabel: "Mi filosofía:",
      philosophyIntro:
        "Soy 100% transparente: no programo escribiendo sintaxis a mano desde cero. Mi habilidad radica en la visión de producto, la detección temprana de fallos y un testing meticuloso, a veces obsesivo. En una era donde cualquiera puede pedirle código a una IA, a mí me importa el detalle extremo: que todo funcione perfecto, seguro y sin errores. Me pueden llamar 'vibecoder' o como quieran; para mí lo prioritario es la satisfacción del cliente y mi vocación de ayudar.",
      exploreProjects: "Explorar proyectos",
      downloadCv: "Descargar CV",
      share: "Compartir",
      copied: "Copiado",
      copySuccess: "Correo copiado al portapapeles",
      copyError: "No se pudo copiar el correo",
      highlightAgents: "Orquestación de Agentes IA",
    },
    featured: {
      eyebrow: "Selección Curada",
      heading: "Proyectos Destacados",
      subtitle: "Los trabajos principales elegidos desde el panel administrativo.",
      badge: "Destacado",
      viewRepo: "Código",
      viewDemo: "Demo",
      viewVideo: "Video",
    },
    projects: {
      eyebrow: "Portafolio de Soluciones",
      heading: "Proyectos & Herramientas",
      subtitle:
        "Software construido para resolver fricciones reales en video, automatización y desarrollo digital.",
      stages: {
        Todas: {
          title: "Todas las Fases",
          description: "Ciclo completo de ingeniería: desde prototipo experimental hasta producción",
        },
        "En producción": {
          title: "En Producción",
          description: "Sistemas estables, operativos y verificados en terreno real",
        },
        "En desarrollo": {
          title: "En Desarrollo Activo",
          description: "Iteración técnica continua, refactor y nuevas características",
        },
        Prototipo: {
          title: "Laboratorio & Prototipos",
          description: "Pruebas de concepto, visión artificial e inclusión asistiva",
        },
      },
      statusLabels: {
        "En producción": "En producción",
        "En desarrollo": "En desarrollo",
        Prototipo: "Prototipo",
      },
      coDevelopedWith: "Co-desarrollado con",
      problemLabel: "Problema:",
      solutionLabel: "Solución:",
      repoComingSoon: "Repo en preparación",
      repoPrivate: "Código privado",
      viewRepo: "Ver código",
      viewDemo: "Ver demo",
    },
    collaborations: {
      eyebrow: "Impacto & Alianzas",
      heading: "Colaboraciones & Experiencia",
      subtitle:
        "Proyectos interdisciplinarios, certámenes tecnológicos y producción audiovisual real.",
      myContributionLabel: "Mi contribución",
      teamLabel: "Equipo",
      viewDetails: "Ver detalles",
      closeModal: "Cerrar modal",
    },
    workflow: {
      eyebrow: "Metodología & Filosofía",
      heading: "Cómo construyo software con IA",
      subtitle:
        "No utilizo IA para generar código genérico a ciegas. La empleo como un multiplicador de ingeniería: especificación técnica rigurosa, orquestación de agentes especializados y auditoría humana línea por línea.",
      manifestoLabel: "Manifiesto de Trabajo & Ética",
      highlight: "Testing Obsesivo · Atención al Detalle · Seguridad Real",
      quote:
        "No escribo código tradicional, pero tengo una obsesión incansable por el detalle y el testing para que nada falle. Me pueden decir vibecoder o lo que quieran: a mí lo que me importa es la seguridad, que el cliente quede satisfecho y ayudar a construir soluciones reales.",
      deliverablesLabel: "Entregables:",
      steps: [
        {
          step: "01",
          title: "Especificación Técnica & Arquitectura",
          description:
            "Desglose meticuloso del problema antes de escribir código. Definición de contratos de datos, selección de stack y arquitectura desacoplada para evitar retrabajo.",
          deliverables: ["Especificaciones funcionales", "Modelos de datos", "Diagramas de flujo"],
        },
        {
          step: "02",
          title: "Construcción con Agentes & Automatización",
          description:
            "Aceleración de desarrollo combinando agentes de IA especializados, prompts técnicos estructurados y scripts ad-hoc para generar código limpio y modular.",
          deliverables: ["Prototipos funcionales", "Pipelines de automatización", "Tests unitarios"],
        },
        {
          step: "03",
          title: "Auditoría de Código, Pulido & Despliegue",
          description:
            "Revisión humana línea por línea. Optimización de rendimiento (60fps, 0 CLS), verificación estricta de accesibilidad (WCAG AA/AAA) y despliegue continuo con CI/CD.",
          deliverables: ["Auditoría de seguridad/a11y", "CI/CD en Vercel/GitHub", "Documentación viva"],
        },
      ],
      stackEyebrow: "Capacidades Técnicas",
      stackHeading: "Stack & Herramientas",
      stackSubtitle:
        "Tecnologías de producción seleccionadas para rendimiento, fiabilidad y cero fricción operativa.",
      skillCategories: [
        {
          title: "AI & Product Building",
          description: "Diseño y ejecución de productos de software potenciados por modelos de lenguaje y visión.",
        },
        {
          title: "Automatización & Backend",
          description: "Scripts, microservicios y tuberías de datos locales y cloud para eliminar trabajo manual.",
        },
        {
          title: "Frontend & UI Engineering",
          description: "Interfaces reactivas, rápidas y accesibles con atención milimétrica a la estética y el movimiento.",
        },
        {
          title: "Audiovisual & Media",
          description: "Integración de pipelines creativos con automatización de software.",
        },
      ],
    },
    contact: {
      pill: "Hablemos de ingeniería & producto",
      heading: "¿Tienes un proyecto o desafío técnico en mente?",
      closing:
        "Mi vocación es ayudar. No busco aparentar que sé programar a la antigua: orquesto inteligencia artificial, audito cada flujo con rigor obsesivo y entrego software testeado a fondo que cumple su propósito.",
      availability:
        "Disponible para consultoría, desarrollo de plugins/automatizaciones para DaVinci Resolve, pipelines en Python o creación de productos digitales asistidos por IA.",
      copy: "Copiar",
      copied: "Copiado",
      write: "Escribir",
      openGmail: "Abrir en Gmail",
      openMailApp: "Abrir app de correo",
      copySuccess: "Correo copiado al portapapeles",
      copyError: "No se pudo copiar el correo",
    },
    footer: {
      tagline: "Diseñado con precisión técnica",
      backToTop: "Volver arriba",
      studioCta: "PromptToProd Studio",
    },
  },

  en: {
    nav: {
      projects: "Projects",
      collaborations: "Collaborations",
      methodology: "Methodology",
      stack: "Stack",
      contact: "Contact",
      share: "Share",
      studio: "Studio",
      studioMobile: "PromptToProd Studio (PTP)",
    },
    hero: {
      statusLabel: "Available for new projects & collaborations",
      location: "Argentina (Remote)",
      pitch:
        "I don't come from memorizing syntax by hand: my real edge is solution architecture, an almost obsessive attention to detail, and relentless testing to catch bugs before they ever reach production. I orchestrate AI as a technical engine, but audit every line so everything works flawlessly.",
      philosophyLabel: "My philosophy:",
      philosophyIntro:
        "I am 100% transparent: I don't write syntax from scratch by hand. My strength lies in product vision, early fault detection, and meticulous—sometimes obsessive—testing. In an era where anyone can ask an AI for code, I care about extreme detail: making sure everything works reliably, safely, and bug-free.",
      exploreProjects: "Explore projects",
      downloadCv: "Download CV",
      share: "Share",
      copied: "Copied",
      copySuccess: "Email copied to clipboard",
      copyError: "Could not copy email",
      highlightAgents: "AI Agent Orchestration",
    },
    featured: {
      eyebrow: "Curated Selection",
      heading: "Featured Projects",
      subtitle: "Top builds selected and managed directly from the admin panel.",
      badge: "Featured",
      viewRepo: "Code",
      viewDemo: "Demo",
      viewVideo: "Video",
    },
    projects: {
      eyebrow: "Solution Portfolio",
      heading: "Projects & Tools",
      subtitle:
        "Software built to eliminate real-world friction in video workflows, automation, and digital products.",
      stages: {
        Todas: {
          title: "All Stages",
          description: "Full engineering lifecycle: from experimental prototype to production",
        },
        "En producción": {
          title: "In Production",
          description: "Stable, live systems verified in real-world environments",
        },
        "En desarrollo": {
          title: "Active Development",
          description: "Continuous technical iteration, refactoring, and new features",
        },
        Prototipo: {
          title: "Lab & Prototypes",
          description: "Proofs of concept, computer vision, and assistive accessibility",
        },
      },
      statusLabels: {
        "En producción": "In Production",
        "En desarrollo": "In Development",
        Prototipo: "Prototype",
      },
      coDevelopedWith: "Co-developed with",
      problemLabel: "Problem:",
      solutionLabel: "Solution:",
      repoComingSoon: "Repo coming soon",
      repoPrivate: "Private repository",
      viewRepo: "View code",
      viewDemo: "Live demo",
    },
    collaborations: {
      eyebrow: "Impact & Partnerships",
      heading: "Collaborations & Experience",
      subtitle:
        "Cross-functional projects, tech competitions, and real-world media production.",
      myContributionLabel: "My contribution",
      teamLabel: "Team",
      viewDetails: "View details",
      closeModal: "Close modal",
    },
    workflow: {
      eyebrow: "Methodology & Philosophy",
      heading: "How I build software with AI",
      subtitle:
        "I don't use AI to blindly generate generic code. I use it as an engineering multiplier: rigorous technical specs, specialized agent orchestration, and line-by-line human auditing.",
      manifestoLabel: "Work & Ethics Manifesto",
      highlight: "Obsessive Testing · Attention to Detail · Real Security",
      quote:
        "I don't write traditional hand-typed code, but I have a relentless obsession with detail and testing so nothing breaks. Call me a vibecoder or whatever you want: what matters to me is security, client satisfaction, and building real solutions.",
      deliverablesLabel: "Deliverables:",
      steps: [
        {
          step: "01",
          title: "Technical Spec & Architecture",
          description:
            "Meticulous breakdown of the problem before writing code. Defining data contracts, stack selection, and decoupled architecture to avoid rework.",
          deliverables: ["Functional specs", "Data models", "Flow diagrams"],
        },
        {
          step: "02",
          title: "Agent-Assisted Build & Automation",
          description:
            "Accelerated development combining specialized AI agents, structured technical prompts, and ad-hoc scripts for clean, modular code.",
          deliverables: ["Working prototypes", "Automation pipelines", "Unit tests"],
        },
        {
          step: "03",
          title: "Code Audit, Polish & Deployment",
          description:
            "Line-by-line human review. Performance optimization (60fps, 0 CLS), strict accessibility verification (WCAG AA/AAA), and CI/CD deployment.",
          deliverables: ["Security & a11y audit", "Vercel/GitHub CI/CD", "Living documentation"],
        },
      ],
      stackEyebrow: "Technical Capabilities",
      stackHeading: "Stack & Tools",
      stackSubtitle:
        "Production technologies chosen for speed, reliability, and zero operational friction.",
      skillCategories: [
        {
          title: "AI & Product Building",
          description: "Design and execution of software products powered by language and vision models.",
        },
        {
          title: "Automation & Backend",
          description: "Local and cloud scripts, microservices, and data pipelines to eliminate manual work.",
        },
        {
          title: "Frontend & UI Engineering",
          description: "Fast, reactive, accessible interfaces with surgical attention to aesthetics and motion.",
        },
        {
          title: "Audiovisual & Media",
          description: "Integrating creative production pipelines with software automation.",
        },
      ],
    },
    contact: {
      pill: "Let's talk engineering & product",
      heading: "Have a project or technical challenge in mind?",
      closing:
        "My vocation is helping people build. I orchestrate AI, audit every flow with obsessive rigor, and deliver thoroughly tested software that fulfills its purpose.",
      availability:
        "Available for consulting, DaVinci Resolve plugins/automations, Python pipelines, and AI-assisted digital products.",
      copy: "Copy",
      copied: "Copied",
      write: "Write",
      openGmail: "Open in Gmail",
      openMailApp: "Open mail app",
      copySuccess: "Email copied to clipboard",
      copyError: "Could not copy email",
    },
    footer: {
      tagline: "Engineered with technical precision",
      backToTop: "Back to top",
      studioCta: "PromptToProd Studio",
    },
  },

  pt: {
    nav: {
      projects: "Projetos",
      collaborations: "Colaborações",
      methodology: "Metodologia",
      stack: "Stack",
      contact: "Contato",
      share: "Compartilhar",
      studio: "Studio",
      studioMobile: "PromptToProd Studio (PTP)",
    },
    hero: {
      statusLabel: "Disponível para novos projetos e colaborações",
      location: "Argentina (Remoto)",
      pitch:
        "Não venho do desenvolvimento tradicional decorando sintaxe: meu verdadeiro diferencial está na arquitetura de soluções, atenção quase obsessiva aos detalhes e testes implacáveis para encontrar falhas antes da produção. Orquestro IA como motor técnico, mas audito cada linha para que tudo funcione perfeitamente.",
      philosophyLabel: "Minha filosofia:",
      philosophyIntro:
        "Sou 100% transparente: não escrevo sintaxe do zero à mão. Minha força está na visão de produto, detecção precoce de falhas e testes minuciosos, às vezes obsessivos. Em uma era em que qualquer pessoa pede código para uma IA, eu me importo com o detalhe extremo: tudo funcionando com segurança e sem erros.",
      exploreProjects: "Explorar projetos",
      downloadCv: "Baixar CV",
      share: "Compartilhar",
      copied: "Copiado",
      copySuccess: "E-mail copiado para a área de transferência",
      copyError: "Não foi possível copiar o e-mail",
      highlightAgents: "Orquestração de Agentes de IA",
    },
    featured: {
      eyebrow: "Seleção Curada",
      heading: "Projetos em Destaque",
      subtitle: "Principais trabalhos selecionados diretamente pelo painel administrativo.",
      badge: "Destaque",
      viewRepo: "Código",
      viewDemo: "Demo",
      viewVideo: "Vídeo",
    },
    projects: {
      eyebrow: "Portfólio de Soluções",
      heading: "Projetos & Ferramentas",
      subtitle:
        "Software construído para resolver atritos reais em vídeo, automação e produtos digitais.",
      stages: {
        Todas: {
          title: "Todas as Fases",
          description: "Ciclo completo de engenharia: do protótipo experimental à produção",
        },
        "En producción": {
          title: "Em Produção",
          description: "Sistemas estáveis, operacionais e validados em ambiente real",
        },
        "En desarrollo": {
          title: "Em Desenvolvimento",
          description: "Iteração técnica contínua, refatoração e novos recursos",
        },
        Prototipo: {
          title: "Laboratório & Protótipos",
          description: "Provas de conceito, visão computacional e acessibilidade assistiva",
        },
      },
      statusLabels: {
        "En producción": "Em produção",
        "En desarrollo": "Em desenvolvimento",
        Prototipo: "Protótipo",
      },
      coDevelopedWith: "Co-desenvolvido com",
      problemLabel: "Problema:",
      solutionLabel: "Solução:",
      repoComingSoon: "Repo em preparação",
      repoPrivate: "Código privado",
      viewRepo: "Ver código",
      viewDemo: "Ver demo",
    },
    collaborations: {
      eyebrow: "Impacto & Parcerias",
      heading: "Colaborações & Experiência",
      subtitle:
        "Projetos interdisciplinares, competições tecnológicas e produção audiovisual real.",
      myContributionLabel: "Minha contribuição",
      teamLabel: "Equipe",
      viewDetails: "Ver detalhes",
      closeModal: "Fechar janela",
    },
    workflow: {
      eyebrow: "Metodologia & Filosofia",
      heading: "Como construo software com IA",
      subtitle:
        "Não uso IA para gerar código genérico às cegas. Uso como multiplicador de engenharia: especificação técnica rigorosa, orquestração de agentes especializados e auditoria humana linha por linha.",
      manifestoLabel: "Manifesto de Trabalho & Ética",
      highlight: "Testes Obsessivos · Atenção aos Detalhes · Segurança Real",
      quote:
        "Não escrevo código tradicional à mão, mas tenho uma obsessão incansável pelos detalhes e testes para que nada falhe. Podem chamar de vibecoder ou o que quiserem: o que importa para mim é segurança, satisfação do cliente e soluções reais.",
      deliverablesLabel: "Entregáveis:",
      steps: [
        {
          step: "01",
          title: "Especificação Técnica & Arquitetura",
          description:
            "Decomposição minuciosa do problema antes de escrever código. Contratos de dados, escolha de stack e arquitetura desacoplada para evitar retrabalho.",
          deliverables: ["Especificações funcionais", "Modelos de dados", "Diagramas de fluxo"],
        },
        {
          step: "02",
          title: "Construção com Agentes & Automação",
          description:
            "Aceleração de desenvolvimento combinando agentes de IA especializados, prompts técnicos estruturados e scripts para código limpo e modular.",
          deliverables: ["Protótipos funcionais", "Pipelines de automação", "Testes unitários"],
        },
        {
          step: "03",
          title: "Auditoria, Polimento & Deploy",
          description:
            "Revisão humana linha por linha. Otimização de desempenho (60fps, 0 CLS), verificação rigorosa de acessibilidade (WCAG AA/AAA) e CI/CD.",
          deliverables: ["Auditoria de segurança/a11y", "CI/CD na Vercel/GitHub", "Documentação viva"],
        },
      ],
      stackEyebrow: "Capacidades Técnicas",
      stackHeading: "Stack & Ferramentas",
      stackSubtitle:
        "Tecnologias de produção selecionadas para desempenho, confiabilidade e zero atrito operacional.",
      skillCategories: [
        {
          title: "AI & Product Building",
          description: "Design e execução de produtos de software potencializados por modelos de linguagem e visão.",
        },
        {
          title: "Automação & Backend",
          description: "Scripts, microsserviços e pipelines de dados locais e em nuvem para eliminar trabalho manual.",
        },
        {
          title: "Frontend & UI Engineering",
          description: "Interfaces rápidas, reativas e acessíveis com atenção milimétrica à estética e ao movimento.",
        },
        {
          title: "Audiovisual & Mídia",
          description: "Integração de fluxos criativos com automação de software.",
        },
      ],
    },
    contact: {
      pill: "Vamos falar de engenharia & produto",
      heading: "Tem um projeto ou desafio técnico em mente?",
      closing:
        "Minha vocação é ajudar. Orquestro inteligência artificial, audito cada fluxo com rigor obsessivo e entrego software amplamente testado que cumpre seu propósito.",
      availability:
        "Disponível para consultoria, plugins/automações para DaVinci Resolve, pipelines em Python e produtos digitais com IA.",
      copy: "Copiar",
      copied: "Copiado",
      write: "Escrever",
      openGmail: "Abrir no Gmail",
      openMailApp: "Abrir app de e-mail",
      copySuccess: "E-mail copiado para a área de transferência",
      copyError: "Não foi possível copiar o e-mail",
    },
    footer: {
      tagline: "Projetado com precisão técnica",
      backToTop: "Voltar ao topo",
      studioCta: "PromptToProd Studio",
    },
  },
} as const;

export const projectItemTranslations: Record<
  string,
  Partial<Record<"en" | "pt", LocalizedProjectCopy>>
> = {
  "just-breathe": {
    en: {
      title: "Just Breathe — Habits, Wellness & Sleep",
      category: "Apps & Web",
      tagline: "Unified habit tracking, sleep cycles, and guided breathwork",
      problem:
        "Fragmentation between habit apps and sleep trackers forces users into multiple interfaces and scattered subscriptions.",
      solution:
        "Cross-platform iOS & Android app built with Santiago Román unifying daily habit tracking, sleep analysis, and guided meditation in one calm interface.",
      metrics: "Unified mobile architecture focused on mental clarity",
    },
    pt: {
      title: "Just Breathe — Hábitos, Bem-estar & Sono",
      category: "Apps & Web",
      tagline: "Rastreamento unificado de hábitos, ciclos de sono e respiração consciente",
      problem:
        "A fragmentação entre apps de hábitos e de sono obriga o uso de múltiplas interfaces e assinaturas dispersas.",
      solution:
        "Aplicativo iOS e Android desenvolvido com Santiago Román que unifica hábitos diários, análise de descanso e meditação guiada em uma só experiência.",
      metrics: "Arquitetura móvel unificada focada em clareza mental",
    },
  },
  "davinci-autocut": {
    en: {
      title: "DaVinci Resolve Auto-Cut & Auto-Sub Plugin",
      category: "Video & Plugins",
      tagline: "Automated silence removal and local AI subtitle generation",
      problem:
        "Manual editing of long recordings wastes hours removing dead air and transcribing word by word.",
      solution:
        "Open-source plugin integrated into the native DaVinci Resolve API using local faster-whisper to detect silences, cut timelines, and export synced captions at $0 cost.",
      metrics: "70% faster rough-cut turnaround · 100% offline privacy",
    },
    pt: {
      title: "Plugin Auto-Cut & Auto-Sub para DaVinci Resolve",
      category: "Vídeo & Plugins",
      tagline: "Corte automático de silêncios e legendagem com IA local",
      problem:
        "A edição manual de gravações longas exige horas removendo pausas mortas e legendando palavra por palavra.",
      solution:
        "Plugin open-source integrado à API nativa do DaVinci Resolve com faster-whisper local para detectar silêncios, cortar a timeline e exportar legendas sincronizadas a custo $0.",
      metrics: "70% menos tempo de primeiro corte · 100% privacidade offline",
    },
  },
  "focusguard-app": {
    en: {
      title: "FocusGuard — Vision-Verified Anti-Doomscrolling",
      category: "Apps & Web",
      tagline: "Social media access unlocked by camera-verified physical exercise",
      problem:
        "Conventional screen-time blockers are too easy to bypass during compulsive social media scrolling.",
      solution:
        "After 15 minutes of screen time, the app locks access and requires push-ups or squats verified in real time via front camera computer vision.",
      metrics: "30 FPS on-device posture & rep tracking",
    },
    pt: {
      title: "FocusGuard — Bloqueio Anti-Doomscrolling com Visão",
      category: "Apps & Web",
      tagline: "Uso de redes condicionado a exercício físico verificado por câmera",
      problem:
        "Bloqueadores convencionais são fáceis de ignorar ou desativar durante o consumo compulsivo de redes sociais.",
      solution:
        "Ao ultrapassar 15 minutos de tela, o app bloqueia o acesso e exige flexões ou agachamentos verificados em tempo real pela câmera frontal com visão computacional.",
      metrics: "Rastreamento de postura e repetições a 30 FPS no dispositivo",
    },
  },
  "video-automation-backups": {
    en: {
      title: "Automated Video Ingest & Redundant Backup",
      category: "Automation & AI",
      tagline: "Age-based media archiving (>30 days) and cloud redundancy",
      problem:
        "Accumulating gigabytes of raw recordings fills disks and creates constant risk of losing footage.",
      solution:
        "Unattended script that detects clips older than 30 days, moves them to structured archive directories, and syncs redundant cloud backups.",
      metrics: "Unattended classification & zero footage loss",
    },
    pt: {
      title: "Automação de Ingestão & Backup de Vídeo",
      category: "Automação & IA",
      tagline: "Classificação automática por antiguidade (>30 dias) e redundância",
      problem:
        "O acúmulo de gigabytes de gravações lota os discos e gera risco constante de perda de material bruto.",
      solution:
        "Script autônomo que detecta clipes com mais de um mês, move para diretórios de arquivo e gerencia cópias redundantes na nuvem.",
      metrics: "Classificação autônoma e tolerância zero à perda de mídia",
    },
  },
  "san-agustin-remaster": {
    en: {
      title: "Web Remaster — Instituto San Agustín",
      category: "Apps & Web",
      tagline: "Modernization proposal for the school's institutional platform",
      problem:
        "Legacy institutional sites suffer from slow loads, dated UI, and poor mobile usability for students and teachers.",
      solution:
        "Full Next.js redesign architecture with accessible responsive UI and fast navigation for academic updates.",
      metrics: "100/100 Lighthouse performance & strict WCAG AA",
    },
    pt: {
      title: "Remasterização Web — Instituto San Agustín",
      category: "Apps & Web",
      tagline: "Proposta de modernização da plataforma institucional do colégio",
      problem:
        "Plataformas institucionais antigas têm carregamento lento e má experiência móvel para alunos e professores.",
      solution:
        "Proposta técnica de redesign completo com Next.js, layout responsivo acessível e navegação fluida para informações acadêmicas.",
      metrics: "100/100 no Lighthouse e conformidade estrita WCAG AA",
    },
  },
  "accesibilidad-acv": {
    en: {
      title: "Adaptive Communication Assistant & Stroke Aid",
      category: "Automation & AI",
      tagline: "Sensory-compensated communication for speech/hearing impairments",
      problem:
        "Stroke survivors and people with speech or hearing disabilities face severe daily communication barriers.",
      solution:
        "Adaptive interface combining contextual touch iconography, assisted text, and simplified speech synthesis.",
      metrics: "Inclusive design focused on cognitive & motor accessibility",
    },
    pt: {
      title: "Assistente de Comunicação Adaptada & AVC",
      category: "Automação & IA",
      tagline: "Compensação sensorial assistida para sequelas comunicativas",
      problem:
        "Pessoas que sofreram AVC ou têm deficiência auditiva/de fala enfrentam barreiras severas na comunicação diária.",
      solution:
        "Interface adaptativa com iconografia tátil contextual, texto assistido e síntese de voz simplificada.",
      metrics: "Design inclusivo focado em acessibilidade cognitiva e motora",
    },
  },
  "ironbot-ecovida": {
    en: {
      title: "IronBot 2026 & EcoVida Manager",
      category: "Automation & AI",
      tagline: "Event platform with SQLite ACID persistence & eco-classification",
      problem:
        "Fragmented robotics tournament management and need for automated recyclable waste sorting.",
      solution:
        "Dual architecture pairing a low-latency SQLite tournament dashboard with a computer-vision recyclable classifier prototype.",
      metrics: "< 5ms query latency & resilient local-first architecture",
    },
    pt: {
      title: "Gestor IronBot 2026 & EcoVida",
      category: "Automação & IA",
      tagline: "Plataforma de eventos com persistência SQLite e classificação ecológica",
      problem:
        "Gestão fragmentada de participantes em torneios de robótica e necessidade de triagem automatizada de recicláveis.",
      solution:
        "Arquitetura dupla: painel de controle com banco SQLite ACID para torneios e protótipo de visão computacional para reciclagem.",
      metrics: "Latência de consulta < 5ms e arquitetura local resiliente",
    },
  },
};

export const collabItemTranslations: Record<
  string,
  Partial<Record<"en" | "pt", LocalizedCollabCopy>>
> = {
  "saver-ucc-aguas-cordobesas": {
    en: {
      title: "Saver — Drinking Water Waste Prevention Platform",
      role: "Technical Support & Feasibility Analysis",
      period: "August 2026 - October 2026",
      summary:
        "Tech solution aimed at preventing and mitigating drinking water waste in the Aguas Cordobesas public network, built during TechCamp UCC.",
      myContribution:
        "Technical analysis, architecture support, and prototyping feasibility for the interdisciplinary team.",
      projectUrlLabel: "View Saver prototype",
    },
    pt: {
      title: "Saver — Plataforma contra o Desperdício de Água Potável",
      role: "Suporte Técnico & Análise de Viabilidade",
      period: "Agosto 2026 - Outubro 2026",
      summary:
        "Solução tecnológica voltada a prevenir e mitigar o desperdício de água na rede pública da Aguas Cordobesas, desenvolvida no TechCamp UCC.",
      myContribution:
        "Análise técnica, suporte em arquitetura e viabilidade de prototipagem para a equipe interdisciplinar.",
      projectUrlLabel: "Ver protótipo Saver",
    },
  },
  "fc-construcciones-audiovisual": {
    en: {
      title: "FC Construcciones — Content & Digital Presence",
      role: "Audiovisual Editor & Media (Part-time)",
      period: "2024 - Present",
      summary:
        "Short-form audiovisual content production for commercial social channels in construction and remodeling.",
      myContribution:
        "Editing Reels and Shorts in DaVinci Resolve, basic color grading, audio sync, and dynamic subtitles.",
      projectUrlLabel: "View @fcconstruccionesokk on Instagram",
    },
    pt: {
      title: "FC Construcciones — Conteúdo & Presença Digital",
      role: "Editor Audiovisual & Mídia (Meio Período)",
      period: "2024 - Presente",
      summary:
        "Produção de conteúdo audiovisual para redes comerciais no setor de construção e reformas.",
      myContribution:
        "Edição de Reels e Shorts no DaVinci Resolve, correção básica de cor, sincronização de áudio e legendas dinâmicas.",
      projectUrlLabel: "Ver @fcconstruccionesokk no Instagram",
    },
  },
};

export function localizeProject(project: Project, locale: Locale): Project {
  if (locale === "es") return project;
  const dbCopy = project.translations?.[locale];
  const staticCopy = projectItemTranslations[project.id]?.[locale];
  if (!dbCopy && !staticCopy) return project;
  return {
    ...project,
    title: dbCopy?.title?.trim() || staticCopy?.title || project.title,
    tagline: dbCopy?.tagline?.trim() || staticCopy?.tagline || project.tagline,
    problem: dbCopy?.problem?.trim() || staticCopy?.problem || project.problem,
    solution: dbCopy?.solution?.trim() || staticCopy?.solution || project.solution,
    metrics: dbCopy?.metrics?.trim() || staticCopy?.metrics || project.metrics,
  };
}

export function localizeCollaboration(
  collab: Collaboration,
  locale: Locale
): Collaboration {
  if (locale === "es") return collab;
  const copy = collabItemTranslations[collab.id]?.[locale];
  if (!copy) return collab;
  return {
    ...collab,
    title: copy.title,
    role: copy.role,
    period: copy.period,
    summary: copy.summary,
    myContribution: copy.myContribution,
    projectUrlLabel: copy.projectUrlLabel ?? collab.projectUrlLabel,
  };
}

export const studioTranslations = {
  en: {
    nav: {
      services: "Services",
      proof: "Proof",
      process: "Process",
      contact: "Contact",
      home: "Home",
      cta: "Book / Scope",
    },
    hero: {
      pill: "PromptToProd (PTP) · Accepting Q4/Q1 Projects",
      headlineStart: "From AI prompt to ",
      headlineAccent: "production software.",
      subtitle:
        "We engineer high-performance websites, deterministic AI automations, and custom MVPs. Built with AI velocity, audited line by line for security, speed, and zero-slop craft.",
      primaryCta: "Start a Project",
      secondaryCta: "Watch @Promptoprod",
      highlights: [
        "100/100 Lighthouse Targets",
        "WCAG AA/AAA Accessible",
        "Fixed Scope & Timeline",
      ],
    },
    services: {
      eyebrow: "01 / Services",
      heading: "Built for speed, shipped for production.",
      subtitle:
        "Three focused engineering engagements designed to move from idea or bottleneck to live, auditable software.",
      items: [
        {
          id: "websites-redesigns",
          title: "High-Performance Websites & Redesigns",
          badge: "Web Engineering",
          description:
            "Editorial, conversion-focused Next.js sites and complete UI/UX overhauls engineered for sub-second loads, 60fps motion, and strict WCAG accessibility.",
          deliverables: [
            "Next.js App Router + Tailwind v4",
            "Core Web Vitals & SEO architecture",
            "WCAG AA/AAA contrast & keyboard audit",
          ],
        },
        {
          id: "ai-automations",
          title: "AI Automations & Workflows",
          badge: "Pipelines & Agents",
          description:
            "End-to-end Python, API, and local/cloud AI pipelines that eliminate repetitive manual work—from media processing to structured data ingestion.",
          deliverables: [
            "Deterministic LLM & vision pipelines",
            "REST webhooks & CLI/cron workers",
            "Zero-bloat local or cloud execution",
          ],
        },
        {
          id: "custom-mvps",
          title: "Custom Web Apps & MVPs",
          badge: "0 → 1 Product",
          description:
            "Full-stack TypeScript & Python applications taken from raw concept to deployed product—with clean data models, auth, and battle-tested edge cases.",
          deliverables: [
            "Scoped architecture & data contracts",
            "Production-ready UI & API layer",
            "CI/CD deployment & living docs",
          ],
        },
      ],
    },
    proof: {
      eyebrow: "02 / Featured Proof",
      heading: "Shipped systems & measurable outcomes.",
      subtitle:
        "Real case studies across web performance, local AI automation, and custom product builds.",
      videoBtn: "Video",
      liveBtn: "Live",
      repoBtn: "Repo",
      statusMap: {
        "In Production": "In Production",
        "In Development": "In Development",
        Prototype: "Prototype",
      },
    },
    process: {
      eyebrow: "03 / Process",
      heading: "Predictable execution in three steps.",
      subtitle:
        "No vague timelines or endless discovery calls. Clear scope, fixed milestones, and audited delivery.",
      steps: [
        {
          step: "01",
          title: "Scope & Audit",
          duration: "Days 1–2",
          description:
            "We dissect your bottleneck, existing codebase, or product idea before writing a single line. Every edge case, data contract, and performance constraint is mapped upfront.",
          deliverables: ["Technical & UX audit", "Architecture spec", "Success metrics"],
        },
        {
          step: "02",
          title: "Fixed Plan & Timeline",
          duration: "Day 3",
          description:
            "You get a clear, fixed-scope roadmap with concrete milestones, stack decisions, and transparent pricing—no open-ended retainers or surprise scope creep.",
          deliverables: ["Fixed-price proposal", "Milestone calendar", "Deliverable checklist"],
        },
        {
          step: "03",
          title: "Build & Ship",
          duration: "1–3 Weeks",
          description:
            "Rapid AI-accelerated implementation paired with obsessive human QA, security checks, WCAG accessibility verification, and zero-downtime deployment.",
          deliverables: ["Production code & CI/CD", "QA & a11y sign-off", "Handover docs"],
        },
      ],
    },
    contact: {
      eyebrow: "04 / Contact",
      heading: "Ready to ship your next build?",
      subtitle:
        "Tell us what you are building or automating. You will get a direct technical response within 24 hours—no sales fluff.",
      bookCall: "Book a 15-min Intro Call",
      copy: "Copy",
      copied: "Copied",
      nameLabel: "Name",
      namePlaceholder: "Alex Rivera",
      emailLabel: "Email",
      emailPlaceholder: "alex@company.com",
      serviceLabel: "Service",
      briefLabel: "Project brief",
      briefPlaceholder: "Share your goals, current bottlenecks, target timeline, and any links...",
      submitBtn: "Send via Gmail (Browser)",
      submitMailAppBtn: "Open Mail App",
      serviceOptions: [
        "High-Performance Websites & Redesigns",
        "AI Automations & Workflows",
        "Custom Web Apps & MVPs",
        "Other — Let's talk",
      ],
      errors: {
        name: "Please enter your name (at least 2 characters).",
        email: "Please enter a valid email address.",
        service: "Please select a service.",
        brief: "Please share at least 15 characters about your project.",
        toastTitle: "Please fix the highlighted fields",
        toastDesc: "All four fields are required to scope your project.",
      },
      successToast: "Project brief ready!",
      successDesc: "Opening your email client to send directly to",
      copySuccess: "Email copied to clipboard",
      copyError: "Could not copy email address",
    },
    footer: {
      personalPortfolio: "Personal Portfolio",
      backToTop: "Back to top",
    },
  },

  es: {
    nav: {
      services: "Servicios",
      proof: "Casos",
      process: "Proceso",
      contact: "Contacto",
      home: "Inicio",
      cta: "Cotizar",
    },
    hero: {
      pill: "PromptToProd (PTP) · Agenda abierta Q4/Q1",
      headlineStart: "Del prompt de IA a ",
      headlineAccent: "software en producción.",
      subtitle:
        "Diseñamos y construimos sitios web de alto rendimiento, automatizaciones con IA deterministas y MVPs a medida. Velocidad con IA, auditado línea por línea para seguridad, rendimiento y cero código genérico.",
      primaryCta: "Iniciar Proyecto",
      secondaryCta: "Ver @Promptoprod",
      highlights: [
        "Objetivos 100/100 Lighthouse",
        "Accesibilidad WCAG AA/AAA",
        "Alcance y Plazo Fijo",
      ],
    },
    services: {
      eyebrow: "01 / Servicios",
      heading: "Velocidad de desarrollo, rigor de producción.",
      subtitle:
        "Tres formatos de ingeniería enfocados en pasar de una idea o cuello de botella a software real y auditable.",
      items: [
        {
          id: "websites-redesigns",
          title: "Webs de Alto Rendimiento & Rediseños",
          badge: "Ingeniería Web",
          description:
            "Sitios en Next.js con estética editorial y foco en conversión, carga sub-segundo, animaciones a 60fps y cumplimiento estricto de accesibilidad WCAG.",
          deliverables: [
            "Next.js App Router + Tailwind v4",
            "Arquitectura Core Web Vitals & SEO",
            "Auditoría de contraste y teclado WCAG AA/AAA",
          ],
        },
        {
          id: "ai-automations",
          title: "Automatizaciones & Flujos con IA",
          badge: "Pipelines & Agentes",
          description:
            "Pipelines de punta a punta en Python, APIs e IA local/cloud que eliminan trabajo manual repetitivo: desde procesamiento multimedia hasta ingesta de datos.",
          deliverables: [
            "Pipelines deterministas con LLMs y visión",
            "Webhooks REST y workers CLI/cron",
            "Ejecución local o cloud sin bloat",
          ],
        },
        {
          id: "custom-mvps",
          title: "Web Apps a Medida & MVPs",
          badge: "Producto 0 → 1",
          description:
            "Aplicaciones full-stack en TypeScript y Python llevadas del concepto a producción, con modelos de datos limpios, autenticación y casos borde testeados.",
          deliverables: [
            "Arquitectura acotada y contratos de datos",
            "UI y capa API listas para producción",
            "Despliegue CI/CD y documentación viva",
          ],
        },
      ],
    },
    proof: {
      eyebrow: "02 / Casos Destacados",
      heading: "Sistemas en producción y resultados medibles.",
      subtitle:
        "Casos reales en rendimiento web, automatización con IA local y desarrollo de productos a medida.",
      videoBtn: "Video",
      liveBtn: "Demo",
      repoBtn: "Repo",
      statusMap: {
        "In Production": "En Producción",
        "In Development": "En Desarrollo",
        Prototype: "Prototipo",
      },
    },
    process: {
      eyebrow: "03 / Proceso",
      heading: "Ejecución predecible en tres pasos.",
      subtitle:
        "Sin plazos vagos ni llamadas interminables. Alcance claro, hitos fijos y entrega auditada.",
      steps: [
        {
          step: "01",
          title: "Scope & Audit",
          duration: "Días 1–2",
          description:
            "Desglosamos tu cuello de botella, código actual o idea de producto antes de escribir una línea. Mapeamos casos borde, contratos de datos y rendimiento desde el inicio.",
          deliverables: ["Auditoría técnica y UX", "Especificación de arquitectura", "Métricas de éxito"],
        },
        {
          step: "02",
          title: "Fixed Plan & Timeline",
          duration: "Día 3",
          description:
            "Recibís una hoja de ruta con alcance fijo, hitos concretos, stack definido y presupuesto transparente—sin sorpresas ni retainers abiertos.",
          deliverables: ["Propuesta a precio fijo", "Calendario de hitos", "Checklist de entregables"],
        },
        {
          step: "03",
          title: "Build & Ship",
          duration: "1–3 Semanas",
          description:
            "Implementación acelerada con IA combinada con QA humano obsesivo, controles de seguridad, verificación WCAG y despliegue sin caídas.",
          deliverables: ["Código en producción & CI/CD", "Aprobación QA & a11y", "Documentación de entrega"],
        },
      ],
    },
    contact: {
      eyebrow: "04 / Contacto",
      heading: "¿Listo para lanzar tu próximo proyecto?",
      subtitle:
        "Contanos qué querés construir o automatizar. Recibís una respuesta técnica directa en menos de 24 horas—sin vueltas comerciales.",
      bookCall: "Agendar llamada de 15 min",
      copy: "Copiar",
      copied: "Copiado",
      nameLabel: "Nombre",
      namePlaceholder: "Alex Rivera",
      emailLabel: "Email",
      emailPlaceholder: "alex@empresa.com",
      serviceLabel: "Servicio",
      briefLabel: "Resumen del proyecto",
      briefPlaceholder: "Contanos objetivos, cuellos de botella actuales, plazo ideal y enlaces...",
      submitBtn: "Enviar por Gmail (Navegador)",
      submitMailAppBtn: "Abrir app de correo",
      serviceOptions: [
        "Webs de Alto Rendimiento & Rediseños",
        "Automatizaciones & Flujos con IA",
        "Web Apps a Medida & MVPs",
        "Otro — Hablemos",
      ],
      errors: {
        name: "Ingresá tu nombre (al menos 2 caracteres).",
        email: "Ingresá un correo electrónico válido.",
        service: "Seleccioná un servicio.",
        brief: "Contanos al menos 15 caracteres sobre tu proyecto.",
        toastTitle: "Revisá los campos marcados",
        toastDesc: "Los cuatro campos son obligatorios para evaluar tu proyecto.",
      },
      successToast: "¡Brief listo para enviar!",
      successDesc: "Abriendo tu cliente de correo hacia",
      copySuccess: "Correo copiado al portapapeles",
      copyError: "No se pudo copiar el correo",
    },
    footer: {
      personalPortfolio: "Portfolio Personal",
      backToTop: "Volver arriba",
    },
  },

  pt: {
    nav: {
      services: "Serviços",
      proof: "Casos",
      process: "Processo",
      contact: "Contato",
      home: "Início",
      cta: "Orçar",
    },
    hero: {
      pill: "PromptToProd (PTP) · Agenda aberta Q4/Q1",
      headlineStart: "Do prompt de IA ao ",
      headlineAccent: "software em produção.",
      subtitle:
        "Desenvolvemos sites de alto desempenho, automações de IA determinísticas e MVPs sob medida. Velocidade com IA, auditado linha por linha para segurança, velocidade e zero código genérico.",
      primaryCta: "Iniciar Projeto",
      secondaryCta: "Ver @Promptoprod",
      highlights: [
        "Metas 100/100 no Lighthouse",
        "Acessibilidade WCAG AA/AAA",
        "Escopo e Prazo Fixos",
      ],
    },
    services: {
      eyebrow: "01 / Serviços",
      heading: "Feito com velocidade, entregue para produção.",
      subtitle:
        "Três formatos de engenharia focados em transformar uma ideia ou gargalo em software real e auditável.",
      items: [
        {
          id: "websites-redesigns",
          title: "Sites de Alto Desempenho & Redesigns",
          badge: "Engenharia Web",
          description:
            "Sites em Next.js com estética editorial e foco em conversão, carregamento sub-segundo, animações a 60fps e acessibilidade WCAG rigorosa.",
          deliverables: [
            "Next.js App Router + Tailwind v4",
            "Arquitetura Core Web Vitals & SEO",
            "Auditoria de contraste e teclado WCAG AA/AAA",
          ],
        },
        {
          id: "ai-automations",
          title: "Automações & Fluxos com IA",
          badge: "Pipelines & Agentes",
          description:
            "Pipelines completos em Python, APIs e IA local/nuvem que eliminam trabalho manual repetitivo—do processamento de mídia à ingestão de dados.",
          deliverables: [
            "Pipelines determinísticos com LLMs e visão",
            "Webhooks REST e workers CLI/cron",
            "Execução local ou em nuvem sem excessos",
          ],
        },
        {
          id: "custom-mvps",
          title: "Web Apps Sob Medida & MVPs",
          badge: "Produto 0 → 1",
          description:
            "Aplicações full-stack em TypeScript e Python levadas do conceito ao deploy, com modelos de dados limpos, autenticação e casos extremos testados.",
          deliverables: [
            "Arquitetura definida e contratos de dados",
            "UI e camada de API prontas para produção",
            "Deploy CI/CD e documentação viva",
          ],
        },
      ],
    },
    proof: {
      eyebrow: "02 / Casos em Destaque",
      heading: "Sistemas entregues e resultados mensuráveis.",
      subtitle:
        "Estudos de caso reais em desempenho web, automação com IA local e criação de produtos sob medida.",
      videoBtn: "Vídeo",
      liveBtn: "Demo",
      repoBtn: "Repo",
      statusMap: {
        "In Production": "Em Produção",
        "In Development": "Em Desenvolvimento",
        Prototype: "Protótipo",
      },
    },
    process: {
      eyebrow: "03 / Processo",
      heading: "Execução previsível em três etapas.",
      subtitle:
        "Sem prazos vagos ou reuniões intermináveis. Escopo claro, marcos fixos e entrega auditada.",
      steps: [
        {
          step: "01",
          title: "Scope & Audit",
          duration: "Dias 1–2",
          description:
            "Analisamos seu gargalo, código atual ou ideia de produto antes de escrever uma linha. Casos extremos, contratos de dados e metas de desempenho são mapeados no início.",
          deliverables: ["Auditoria técnica e UX", "Especificação de arquitetura", "Métricas de sucesso"],
        },
        {
          step: "02",
          title: "Fixed Plan & Timeline",
          duration: "Dia 3",
          description:
            "Você recebe um roadmap com escopo fechado, marcos concretos, decisões de stack e preço transparente—sem surpresas.",
          deliverables: ["Proposta com preço fixo", "Calendário de marcos", "Checklist de entregáveis"],
        },
        {
          step: "03",
          title: "Build & Ship",
          duration: "1–3 Semanas",
          description:
            "Implementação acelerada por IA combinada com QA humano obsessivo, checagens de segurança, verificação WCAG e deploy contínuo.",
          deliverables: ["Código em produção & CI/CD", "Aprovação QA & a11y", "Documentação de entrega"],
        },
      ],
    },
    contact: {
      eyebrow: "04 / Contato",
      heading: "Pronto para lançar sua próxima construção?",
      subtitle:
        "Conte o que você está construindo ou automatizando. Você receberá uma resposta técnica direta em até 24 horas—sem enrolação.",
      bookCall: "Agendar chamada de 15 min",
      copy: "Copiar",
      copied: "Copiado",
      nameLabel: "Nome",
      namePlaceholder: "Alex Rivera",
      emailLabel: "E-mail",
      emailPlaceholder: "alex@empresa.com",
      serviceLabel: "Serviço",
      briefLabel: "Resumo do projeto",
      briefPlaceholder: "Compartilhe objetivos, gargalos atuais, prazo desejado e links...",
      submitBtn: "Enviar pelo Gmail (Navegador)",
      submitMailAppBtn: "Abrir app de e-mail",
      serviceOptions: [
        "Sites de Alto Desempenho & Redesigns",
        "Automações & Fluxos com IA",
        "Web Apps Sob Medida & MVPs",
        "Outro — Vamos conversar",
      ],
      errors: {
        name: "Digite seu nome (pelo menos 2 caracteres).",
        email: "Digite um endereço de e-mail válido.",
        service: "Selecione um serviço.",
        brief: "Compartilhe pelo menos 15 caracteres sobre seu projeto.",
        toastTitle: "Verifique os campos destacados",
        toastDesc: "Todos os quatro campos são obrigatórios para avaliar seu projeto.",
      },
      successToast: "Resumo do projeto pronto!",
      successDesc: "Abrindo seu cliente de e-mail para enviar para",
      copySuccess: "E-mail copiado para a área de transferência",
      copyError: "Não foi possível copiar o e-mail",
    },
    footer: {
      personalPortfolio: "Portfólio Pessoal",
      backToTop: "Voltar ao topo",
    },
  },
} as const;
