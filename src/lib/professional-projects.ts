import { localizePath, type Locale, type Localized } from '../i18n';

export interface ProfessionalProject {
  title: string;
  company: string;
  period: string;
  description: string;
  contribution: string;
  href: string;
  website?: string;
  flow: 'clickmax' | 'reparecar' | 'routes' | 'iot' | 'automation';
  featured?: boolean;
  current?: boolean;
}

type ProjectSource = Omit<ProfessionalProject, 'company' | 'period' | 'description' | 'contribution'> & {
  company: string | Localized;
  period: Localized;
  description: Localized;
  contribution: Localized;
};

const projects: ProjectSource[] = [
  {
    title: 'Clickmax', company: 'Bilhon',
    period: { pt: '2024 — agora', en: '2024 — now' },
    description: {
      pt: 'Plataforma all-in-one de marketing, vendas e IA, com páginas, checkouts, CRM, automações, afiliados e o assistente Max.',
      en: 'All-in-one marketing, sales and AI platform, with pages, checkouts, CRM, automations, affiliates and the Max assistant.',
    },
    contribution: {
      pt: 'Fullstack e IA aplicada: tools MCP, canvas colaborativo do Max, testes A/B com IA e componentes React para páginas e checkout.',
      en: 'Fullstack and applied AI: MCP tools, Max\'s collaborative canvas, AI-powered A/B tests and React components for pages and checkout.',
    },
    href: '/projects/clickmax-project', website: 'https://clickmax.io/',
    flow: 'clickmax', featured: true, current: true,
  },
  {
    title: 'RepareCar', company: 'Freelance',
    period: { pt: '2025 · 2026', en: '2025 · 2026' },
    description: {
      pt: 'Plataforma completa para gerenciar oficinas, do atendimento e orçamento à entrega do veículo.',
      en: 'Complete platform for running auto repair shops, from customer service and quotes to vehicle delivery.',
    },
    contribution: {
      pt: 'Interfaces e evoluções fullstack para os fluxos de operação de oficinas.',
      en: 'Interfaces and fullstack improvements for repair shop operation flows.',
    },
    href: '/projects/reparecar-project', website: 'https://www.reparecar.com.br/',
    flow: 'reparecar', featured: true,
  },
  {
    title: 'Sistema de Rotas', company: 'Grupo ICTS',
    period: { pt: '2021 — 2023', en: '2021 — 2023' },
    description: {
      pt: 'Aplicações mobile e web para acompanhar transporte corporativo, itinerários e ocorrências em tempo real.',
      en: 'Mobile and web apps to track corporate transportation, itineraries and incidents in real time.',
    },
    contribution: {
      pt: 'Aplicativo com rastreamento em tempo real e painel administrativo web.',
      en: 'App with real-time tracking and a web admin dashboard.',
    },
    href: '/projects/routes-project', flow: 'routes',
  },
  {
    title: 'Sensoriamento IoT', company: 'Grupo ICTS',
    period: { pt: '2021 — 2023', en: '2021 — 2023' },
    description: {
      pt: 'Configuração de placas industriais e monitoramento de luminosidade, temperatura, ruído e umidade.',
      en: 'Industrial board configuration and monitoring of light, temperature, noise and humidity.',
    },
    contribution: {
      pt: 'Aplicativo de configuração de dispositivos e painel de monitoramento.',
      en: 'Device configuration app and monitoring dashboard.',
    },
    href: '/projects/nimrod-project', flow: 'iot',
  },
  {
    title: 'Automação e qualidade', company: 'Sidia',
    period: { pt: '2019 — 2021', en: '2019 — 2021' },
    description: {
      pt: 'Automação de testes e desenvolvimento de ferramentas internas para reduzir etapas manuais e o tempo de submissão.',
      en: 'Test automation and internal tooling to cut manual steps and submission time.',
    },
    contribution: {
      pt: 'Testes automatizados e ferramentas internas para equipes de QA.',
      en: 'Automated tests and internal tools for QA teams.',
    },
    href: '/projects/sidia-automation-project', flow: 'automation',
  },
];

// Nomes de projeto que mudam no inglês.
const titles: Record<string, string> = {
  'Sistema de Rotas': 'Routes System',
  'Sensoriamento IoT': 'IoT Sensing',
  'Automação e qualidade': 'Automation and quality',
};

export function getProfessionalProjects(locale: Locale): ProfessionalProject[] {
  return projects.map((project) => ({
    ...project,
    title: locale === 'en' ? titles[project.title] ?? project.title : project.title,
    company: typeof project.company === 'string' ? project.company : project.company[locale],
    period: project.period[locale],
    description: project.description[locale],
    contribution: project.contribution[locale],
    href: localizePath(project.href, locale),
  }));
}

/** Versão em português, usada onde o idioma não importa. */
export const professionalProjects = getProfessionalProjects('pt');
