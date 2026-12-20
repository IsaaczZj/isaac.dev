import refoundImg from "../assets/projects/refound.png";
import advinheImg from "../assets/projects/adinha.png";
import planerImg from "../assets/projects/plan.er.jpg";
import fintechImg from "../assets/projects/fintech.png";
import todoImg from "../assets/projects/todo.jpg";
import purpleCalculatorImg from "../assets/projects/purplecalculator.png";

export interface ExperienceProject {
  id: string;
  title: string;
  subtitle: string;
  highlights: string[];
  technologies: string[];
}

export interface ExperienceItem {
  role: string;
  period: string;
  current: boolean;
  organization: string;
  organizationShort: string;
  unit: string;
  location: string;
  summary: string;
  projects: ExperienceProject[];
}

export interface PersonalProject {
  title: string;
  description: string;
  img: string;
  projectLink: string;
  kind: "Repositório" | "Demo Online";
  category: string;
}

export interface TechStackCategory {
  title: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  courses: string[];
}

export interface PersonalInterest {
  title: string;
  description: string;
}

export const profile = {
  firstName: "Isaac",
  lastName: "Medeiros",
  name: "Isaac Medeiros",
  role: "Engenheiro de Software Full Stack",
  focus: ["Back-end", "Arquitetura de Sistemas", "IA", "DevOps"],
  location: "Fortaleza, CE",
  status: "TRE-CE · Laboratório de Inovação",
  about:
    "Engenheiro de Software Full Stack com foco em back-end, dedicado a criar sistemas resilientes e robustos com Java, Spring Boot, Node.js (NestJS) e práticas de DevOps. Gosto de transformar problemas complexos em soluções simples, bem arquitetadas e fáceis de manter, integrando IA quando ela agrega valor de verdade.",
  resumeUrl: "/Isaac-Medeiros-Curriculo.pdf",
  email: "joseisaac.isaac123@gmail.com",
  phoneDisplay: "(85) 99231-3042",
  whatsappUrl: "https://wa.me/5585992313042",
  githubUrl: "https://github.com/IsaaczZj",
  githubHandle: "IsaaczZj",
  linkedinUrl: "https://www.linkedin.com/in/isaac-medeiros-dev/",
  linkedinHandle: "isaac-medeiros-dev",
  portfolioUrl: "https://isaac-dev.vercel.app",
};

/** Tecnologias exibidas no letreiro do topo da página. */
export const marqueeStack: string[] = [
  "Java",
  "Spring Boot",
  "Node.js",
  "NestJS",
  "TypeScript",
  "Python",
  "React",
  "PostgreSQL",
  "Prisma ORM",
  "Docker",
  "AWS",
  "Azure OpenAI",
  "CI/CD",
  "Linux",
];

export const experiences: ExperienceItem[] = [
  {
    role: "Estagiário de Pós-Graduação em Engenharia de Software com DevOps",
    period: "dez/2025 — atual",
    current: true,
    organization: "Tribunal Regional Eleitoral do Ceará",
    organizationShort: "TRE-CE",
    unit: "Laboratório de Inovação, em parceria com a UNIFOR",
    location: "Fortaleza, CE",
    summary:
      "Atuo na equipe de desenvolvimento e gerencio os estagiários de TI e de outros cursos que participam do laboratório de inovação, distribuindo e acompanhando as tarefas dos projetos.",
    projects: [
      {
        id: "01",
        title: "Chat Corregedoria",
        subtitle: "Chat de IA para a Corregedoria Eleitoral do TRE-CE",
        highlights: [
          "Desenvolvi em Java e Spring Boot o back-end do painel administrativo, que controla a vetorização dos documentos usados pelo chat (RAG, Retrieval-Augmented Generation) para responder perguntas sobre normas eleitorais, com autenticação JWT e perfis de acesso.",
          "Desenvolvi e refatorei todo o front-end do chat em React e TypeScript, com respostas da IA exibidas em tempo real.",
          "Corrigi um travamento no serviço de vetorização ao renomear documentos e reduzi a carga da listagem de documentos, deixando o sistema mais estável.",
        ],
        technologies: [
          "Java",
          "Spring Boot",
          "Spring Data JPA",
          "Lombok",
          "Python",
          "React",
          "TypeScript",
          "Docker",
          "Azure DevOps",
        ],
      },
      {
        id: "02",
        title: "Equipes",
        subtitle: "Gestão de servidores públicos nas Eleições 2026",
        highlights: [
          "Desenvolvi como engenheiro full stack uma aplicação para gerenciar pessoas, equipes e eventos eleitorais, usada para organizar e monitorar os servidores públicos durante o período eleitoral de 2026.",
          "Construí a API em NestJS com Prisma ORM e PostgreSQL, com envio de e-mails por servidor SMTP, e a interface em React.",
        ],
        technologies: [
          "NestJS",
          "Node.js",
          "TypeScript",
          "Prisma ORM",
          "PostgreSQL",
          "SMTP",
          "React",
        ],
      },
      {
        id: "03",
        title: "Verificador Eleitoral",
        subtitle: "Checagem de fatos contra fake news",
        highlights: [
          "Participei do desenvolvimento de um verificador de fatos para o período eleitoral que usa a API da OpenAI no Azure para filtrar notícias pelas fontes de checagem confiáveis do Tribunal Superior Eleitoral (TSE), unificando a busca em um só lugar.",
          "Desenvolvi o back-end em Python que gerencia o acesso dos servidores à aplicação e toda a interface (UI) em React.",
        ],
        technologies: ["Python", "Azure OpenAI", "React"],
      },
    ],
  },
];

export const personalProjects: PersonalProject[] = [
  {
    title: "Refound",
    description: "Sistema de solicitação e gerenciamento de reembolsos.",
    img: refoundImg,
    projectLink: "https://github.com/IsaaczZj/Refound",
    kind: "Repositório",
    category: "Full Stack",
  },
  {
    title: "Plan.er",
    description: "Sistema full stack para organizar viagens, com envio de e-mails.",
    img: planerImg,
    projectLink: "https://github.com/IsaaczZj/trip-planner-front-end",
    kind: "Repositório",
    category: "Full Stack",
  },
  {
    title: "My Tasks",
    description:
      "Sistema full stack de gerenciamento de tarefas com filtros e progresso.",
    img: todoImg,
    projectLink: "https://github.com/IsaaczZj/full-stack-todo",
    kind: "Repositório",
    category: "Full Stack",
  },
  {
    title: "Fintech",
    description:
      "Dashboard financeiro com métricas de vendas, gráficos e filtros por período.",
    img: fintechImg,
    projectLink: "https://fintech-liard-two.vercel.app",
    kind: "Demo Online",
    category: "Dashboard",
  },
  {
    title: "Adivinhe",
    description:
      "Jogo de adivinhação de palavras com dicas e contagem de tentativas.",
    img: advinheImg,
    projectLink: "https://adivinha-o-gamma.vercel.app",
    kind: "Demo Online",
    category: "Web App",
  },
  {
    title: "Purple Calculator",
    description: "Calculadora completa e modular com histórico de operações.",
    img: purpleCalculatorImg,
    projectLink: "https://purple-calculator-tnl1-2lbbfa9a6.vercel.app",
    kind: "Demo Online",
    category: "Front-end",
  },
];

export const techStack: TechStackCategory[] = [
  {
    title: "Back-end",
    items: ["Java", "Spring Boot", "Python", "TypeScript", "Node.js"],
  },
  {
    title: "Banco de Dados",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    title: "Ferramentas",
    items: ["Git", "GitHub", "Docker", "Linux"],
  },
  {
    title: "Arquitetura e DevOps",
    items: [
      "AWS",
      "APIs REST",
      "Práticas DevOps",
      "CI/CD",
      "GitHub Actions",
      "GitLab",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "Universidade de Fortaleza — UNIFOR",
    courses: [
      "Graduação em Análise e Desenvolvimento de Sistemas",
      "Pós-Graduação em Engenharia de Software com DevOps",
    ],
  },
  {
    institution: "Digital College",
    courses: ["Desenvolvedor Full Stack JavaScript/TypeScript"],
  },
];

export const personalInterests: PersonalInterest[] = [
  {
    title: "Leitura",
    description:
      "Sou entusiasta da leitura, valorizando a oportunidade de crescimento pessoal e profissional que cada livro proporciona.",
  },
  {
    title: "Exercícios físicos",
    description:
      "Tenho uma paixão por exercícios físicos, especialmente musculação, pois acredito que um corpo saudável é fundamental para uma mente sã.",
  },
];
