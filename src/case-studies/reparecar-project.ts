import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';

const reparecar: Localized<CaseStudy> = {
  pt: {
    title: 'RepareCar',
    eyebrow: 'Freelance · Gestão de oficinas',
    description: 'Plataforma para oficinas automotivas organizarem a operação e o relacionamento com clientes. Atuei no frontend e em evoluções do backend, em fluxos de ordens de serviço, checklists, orçamentos, gestão de pátio e portal do cliente.',
    facts: [
      { label: 'Vínculo', value: 'Freelance · meio período' },
      { label: 'Papel', value: 'Engenheiro de Software' },
      { label: 'Período', value: '2025 — 2026' },
      { label: 'Produto', value: 'reparecar.com.br', href: 'https://www.reparecar.com.br/' },
    ],
    highlightsLead: 'Prévias ilustrativas, sem dados reais, dos fluxos em que trabalhei.',
    highlights: [
      {
        mock: { source: 'case', kind: 'yard' },
        eyebrow: 'Operação da oficina',
        title: 'Gestão de pátio e ordens de serviço',
        text: 'Telas para acompanhar os veículos dentro da oficina, da entrada à entrega, integradas ao quadro de ordens de serviço.',
        points: ['Kanban de pátio integrado à API', 'Modal de ordem de serviço com destaque dos sintomas selecionados', 'Cadastro de clientes e mecânicos com tabelas e modais reutilizáveis'],
      },
      {
        mock: { source: 'case', kind: 'checklist' },
        eyebrow: 'Configuração',
        title: 'Oficina, perfil e valor hora',
        text: 'Telas de configuração que alimentam o restante do produto: dados da oficina, orçamento, valor hora e perfil do usuário.',
        points: ['Configuração da oficina e do orçamento', 'Cálculo do valor hora', 'Perfil, troca de senha e sessões ativas'],
      },
      {
        mock: { source: 'case', kind: 'budget' },
        eyebrow: 'Cadastro e onboarding',
        title: 'Empresa preenchida pelo CNPJ',
        text: 'Onboarding com autocompletar dos dados da empresa a partir do CNPJ e campos bloqueados até a consulta.',
        points: ['Autocompletar de empresa pelo CNPJ', 'Campos travados antes do CNPJ, sem rerender ao digitar', 'Categoria "outros" no onboarding'],
      },
      {
        mock: { source: 'case', kind: 'portal' },
        eyebrow: 'Experiência do cliente',
        title: 'Portal do cliente mobile-first',
        text: 'Portal em que o dono do veículo acompanha o serviço e responde ao orçamento pelo celular.',
        points: ['Layout mobile-first', 'Ações do orçamento fixas no rodapé', 'Ajustes de leitura para nomes de veículos longos'],
      },
    ],
    foundation: {
      title: 'Como o trabalho foi conduzido',
      lead: 'Atuei principalmente no frontend, com evoluções pontuais no backend, colaborando com a equipe no planejamento e na entrega contínua.',
      items: [
        { title: 'Monorepo', text: 'Frontend, backend e portal do cliente no mesmo repositório, desde a estrutura inicial.' },
        { title: 'Contratos tipados', text: 'Cliente da API gerado a partir do OpenAPI, com validação de dados por schema.' },
        { title: 'Desempenho', text: 'Cache do endpoint do usuário logado e cuidado com rerenders em formulários.' },
        { title: 'Sustentação', text: 'Correções em estoque de peças, modais e cálculos, acompanhando o produto em produção.' },
      ],
    },
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript', 'TanStack Router', 'TanStack Query', 'Vite', 'Tailwind CSS', 'shadcn/ui'] },
      { group: 'Formulários e dados', items: ['React Hook Form', 'Zod', 'Orval', 'OpenAPI'] },
      { group: 'Backend', items: ['Node.js', 'Fastify', 'PostgreSQL', 'Supabase'] },
    ],
    cta: { text: 'Conheça o produto em', label: 'reparecar.com.br', href: 'https://www.reparecar.com.br/' },
  },
  en: {
    title: 'RepareCar',
    eyebrow: 'Freelance · Auto repair shop management',
    description: 'Platform for auto repair shops to organize their operations and customer relationships. I worked on the frontend and on backend improvements, across work orders, checklists, quotes, yard management and the customer portal.',
    facts: [
      { label: 'Engagement', value: 'Freelance · part-time' },
      { label: 'Role', value: 'Software Engineer' },
      { label: 'Period', value: '2025 — 2026' },
      { label: 'Product', value: 'reparecar.com.br', href: 'https://www.reparecar.com.br/' },
    ],
    highlightsLead: 'Illustrative previews, with no real data, of the flows I worked on.',
    highlights: [
      {
        mock: { source: 'case', kind: 'yard' },
        eyebrow: 'Shop operations',
        title: 'Yard management and work orders',
        text: 'Screens to track vehicles inside the shop, from check-in to delivery, integrated with the work order board.',
        points: ['Yard kanban integrated with the API', 'Work order modal highlighting the selected symptoms', 'Customer and mechanic records with reusable tables and modals'],
      },
      {
        mock: { source: 'case', kind: 'checklist' },
        eyebrow: 'Settings',
        title: 'Shop, profile and hourly rate',
        text: 'Settings screens that feed the rest of the product: shop details, quotes, hourly rate and user profile.',
        points: ['Shop and quote settings', 'Hourly rate calculation', 'Profile, password change and active sessions'],
      },
      {
        mock: { source: 'case', kind: 'budget' },
        eyebrow: 'Sign-up and onboarding',
        title: 'Company filled in from the CNPJ',
        text: 'Onboarding that autocompletes company details from the CNPJ (Brazilian company ID), with fields locked until the lookup.',
        points: ['Company autocomplete from the CNPJ', 'Fields locked before the CNPJ, with no re-renders while typing', '"Other" category in onboarding'],
      },
      {
        mock: { source: 'case', kind: 'portal' },
        eyebrow: 'Customer experience',
        title: 'Mobile-first customer portal',
        text: 'Portal where the vehicle owner follows the service and responds to the quote from their phone.',
        points: ['Mobile-first layout', 'Quote actions pinned to the footer', 'Readability tweaks for long vehicle names'],
      },
    ],
    foundation: {
      title: 'How the work was done',
      lead: 'I worked mainly on the frontend, with targeted backend improvements, collaborating with the team on planning and continuous delivery.',
      items: [
        { title: 'Monorepo', text: 'Frontend, backend and customer portal in the same repository, from the initial structure.' },
        { title: 'Typed contracts', text: 'API client generated from OpenAPI, with schema-based data validation.' },
        { title: 'Performance', text: 'Caching of the logged-in user endpoint and care with re-renders in forms.' },
        { title: 'Maintenance', text: 'Fixes to parts inventory, modals and calculations, supporting the product in production.' },
      ],
    },
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript', 'TanStack Router', 'TanStack Query', 'Vite', 'Tailwind CSS', 'shadcn/ui'] },
      { group: 'Forms and data', items: ['React Hook Form', 'Zod', 'Orval', 'OpenAPI'] },
      { group: 'Backend', items: ['Node.js', 'Fastify', 'PostgreSQL', 'Supabase'] },
    ],
    cta: { text: 'See the product at', label: 'reparecar.com.br', href: 'https://www.reparecar.com.br/' },
  },
};

export default reparecar;
