import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';

const clickmax: Localized<CaseStudy> = {
  pt: {
    title: 'Clickmax',
    eyebrow: 'Bilhon · Projeto atual',
    description: 'Plataforma all-in-one de marketing, vendas e IA. Comecei pelo frontend e pelo Design System; hoje atuo de ponta a ponta, do banco de dados à interface, com foco no Max, o assistente de IA do produto.',
    facts: [
      { label: 'Empresa', value: 'Bilhon' },
      { label: 'Papel', value: 'Engenheiro de Software Fullstack · IA aplicada' },
      { label: 'Período', value: 'jun. 2024 — atual' },
      { label: 'Produto', value: 'clickmax.io', href: 'https://clickmax.io/' },
    ],
    phases: [
      {
        period: '2024 — 2025',
        title: 'Frontend e Design System',
        text: 'Migração de micro frontends para um monorepo, componentes compartilhados no Design System e modernização gradual de interfaces legadas.',
      },
      {
        period: '2026 — atual',
        title: 'Fullstack e IA aplicada',
        text: 'Max, o assistente de IA do Clickmax: tools MCP, motor de sugestões e memória da conta. Também APIs, banco de dados, mensageria e produtos completos, do banco à interface.',
        current: true,
      },
    ],
    highlightsLead: 'Prévias ilustrativas, sem dados reais, das áreas do produto em que trabalhei.',
    highlights: [
      {
        mock: { source: 'clickmax', kind: 'max' },
        eyebrow: 'IA aplicada',
        title: 'Max, o assistente que executa',
        text: 'Interface de chat do Max e as tools que ele usa para operar a plataforma: consultar dados, criar páginas, montar automações e levar o usuário para a tela certa.',
        points: ['Tools MCP com contratos tipados, paginação e validação', 'Etapas de execução visíveis no chat e ações sujeitas a aprovação', 'Memória da conta, sessões e onboarding guiado pelo Max', 'Experiência mobile em formato de app de chat'],
      },
      {
        mock: { source: 'clickmax', kind: 'suggestions' },
        eyebrow: 'Backend e produto',
        title: 'Motor de sugestões',
        text: 'Detectores de oportunidade que transformam dados da conta em próximos passos acionáveis, exibidos na home do Max.',
        points: ['Leads quentes sem contato, recompra e recuperação de vendas', 'Trilhas de primeiros passos por objetivo do usuário', 'Mapa de capacidades por rota para orientar o assistente'],
      },
      {
        mock: { source: 'clickmax', kind: 'pages' },
        eyebrow: 'Geração com IA',
        title: 'Páginas e funis criados por IA',
        text: 'Pipeline que gera páginas a partir de receitas, valida o resultado e conecta checkout e ofertas antes da publicação.',
        points: ['Receitas por tipo de página e validação da geração', 'Importação de HTML com estilos, undo/redo e guias de estilo', 'Revisão dos dados na primeira publicação de páginas feitas pela IA'],
      },
      {
        mock: { source: 'clickmax', kind: 'email' },
        eyebrow: 'Editor visual',
        title: 'Editor de e-mail',
        text: 'Migração do editor de e-mail para GrapesJS, com blocos, importação de HTML e edição direta no fluxo de automações.',
        points: ['Seletor de links para checkout, páginas e redirecionamentos', 'Cabeçalho, rodapé e bloco de descadastro', 'Edição de imagens e alças de preenchimento e margem'],
      },
      {
        mock: { source: 'clickmax', kind: 'segments' },
        eyebrow: 'CRM e automações',
        title: 'Segmentos, contatos e engajamento',
        text: 'Regras de segmentação, confirmação de inscrição e temperatura dos contatos a partir do engajamento real.',
        points: ['Segmentos por engajamento em campanhas de e-mail', 'Confirmação de inscrição com token assinado', 'Cliques em e-mail recalculando a temperatura do contato'],
      },
      {
        mock: { source: 'clickmax', kind: 'marketplace' },
        eyebrow: 'Afiliados',
        title: 'Mercado de afiliação',
        text: 'Perfil público do produtor, vitrine de produtos e moderação no back-office, do modelo de dados à interface.',
        points: ['Vitrine, prova social e top revendedores com dados reais', 'Solicitações de afiliação com busca e paginação no servidor', 'Moderação de produtos e lançamento por feature flag'],
      },
    ],
    foundation: {
      title: 'Base que sustenta as entregas',
      lead: 'A fase inicial continua presente no dia a dia: o monorepo, os componentes compartilhados e as práticas de qualidade são a base para as entregas de IA.',
      items: [
        { title: 'Monorepo', text: 'Aplicações, bibliotecas e contratos compartilhados num só lugar, após a migração dos micro frontends.' },
        { title: 'Design System', text: 'Componentes reutilizáveis, como cards de resultado e checklists de onboarding, documentados e testados.' },
        { title: 'Qualidade', text: 'Tipagem estrita, testes unitários e E2E, revisão de código e diagnóstico de erros em produção.' },
        { title: 'Produção', text: 'CI/CD, rollout por feature flag, observabilidade e sustentação.' },
      ],
    },
    stack: [
      { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'TanStack', 'Vite', 'GrapesJS', 'Design System'] },
      { group: 'Backend', items: ['Node.js', 'APIs REST', 'OpenAPI', 'Prisma', 'Kysely', 'PostgreSQL', 'AMQP'] },
      { group: 'IA', items: ['Agentes', 'MCP', 'Tool calling', 'Skills e base de conhecimento'] },
      { group: 'Qualidade', items: ['Testes unitários', 'E2E', 'Code review', 'Sentry', 'CI/CD', 'Feature flags'] },
    ],
    cta: { text: 'Conheça o produto em', label: 'clickmax.io', href: 'https://clickmax.io/' },
  },
  en: {
    title: 'Clickmax',
    eyebrow: 'Bilhon · Current project',
    description: 'All-in-one marketing, sales and AI platform. I started on the frontend and the Design System; today I work end to end, from the database to the interface, focused on Max, the product\'s AI assistant.',
    facts: [
      { label: 'Company', value: 'Bilhon' },
      { label: 'Role', value: 'Fullstack Software Engineer · Applied AI' },
      { label: 'Period', value: 'Jun 2024 — present' },
      { label: 'Product', value: 'clickmax.io', href: 'https://clickmax.io/' },
    ],
    phases: [
      {
        period: '2024 — 2025',
        title: 'Frontend and Design System',
        text: 'Migration from micro frontends to a monorepo, shared Design System components and gradual modernization of legacy interfaces.',
      },
      {
        period: '2026 — present',
        title: 'Fullstack and applied AI',
        text: 'Max, the Clickmax AI assistant: MCP tools, suggestion engine and account memory. Also APIs, databases, messaging and complete products, from the database to the interface.',
        current: true,
      },
    ],
    highlightsLead: 'Illustrative previews, with no real data, of the product areas I worked on.',
    highlights: [
      {
        mock: { source: 'clickmax', kind: 'max' },
        eyebrow: 'Applied AI',
        title: 'Max, the assistant that gets things done',
        text: 'Max\'s chat interface and the tools it uses to operate the platform: query data, create pages, set up automations and take the user to the right screen.',
        points: ['MCP tools with typed contracts, pagination and validation', 'Execution steps visible in the chat and approval-gated actions', 'Account memory, sessions and onboarding guided by Max', 'Mobile experience shaped like a chat app'],
      },
      {
        mock: { source: 'clickmax', kind: 'suggestions' },
        eyebrow: 'Backend and product',
        title: 'Suggestion engine',
        text: 'Opportunity detectors that turn account data into actionable next steps, shown on the Max home screen.',
        points: ['Hot leads without contact, repurchase and sales recovery', 'Getting-started tracks based on the user\'s goal', 'Capability map per route to guide the assistant'],
      },
      {
        mock: { source: 'clickmax', kind: 'pages' },
        eyebrow: 'AI generation',
        title: 'Pages and funnels built by AI',
        text: 'Pipeline that generates pages from recipes, validates the output and connects checkout and offers before publishing.',
        points: ['Recipes per page type and generation validation', 'HTML import with styles, undo/redo and style guides', 'Data review on the first publish of AI-made pages'],
      },
      {
        mock: { source: 'clickmax', kind: 'email' },
        eyebrow: 'Visual editor',
        title: 'Email editor',
        text: 'Migration of the email editor to GrapesJS, with blocks, HTML import and editing right inside the automation flow.',
        points: ['Link picker for checkout, pages and redirects', 'Header, footer and unsubscribe block', 'Image editing and padding and margin handles'],
      },
      {
        mock: { source: 'clickmax', kind: 'segments' },
        eyebrow: 'CRM and automations',
        title: 'Segments, contacts and engagement',
        text: 'Segmentation rules, double opt-in and contact temperature based on real engagement.',
        points: ['Engagement-based segments in email campaigns', 'Double opt-in with signed tokens', 'Email clicks recalculating contact temperature'],
      },
      {
        mock: { source: 'clickmax', kind: 'marketplace' },
        eyebrow: 'Affiliates',
        title: 'Affiliate marketplace',
        text: 'Public producer profile, product storefront and back-office moderation, from the data model to the interface.',
        points: ['Storefront, social proof and top resellers with real data', 'Affiliation requests with server-side search and pagination', 'Product moderation and feature-flagged rollout'],
      },
    ],
    foundation: {
      title: 'The foundation behind the deliveries',
      lead: 'The early phase is still part of the day to day: the monorepo, shared components and quality practices are the base for the AI work.',
      items: [
        { title: 'Monorepo', text: 'Apps, libraries and shared contracts in one place, after the micro frontend migration.' },
        { title: 'Design System', text: 'Reusable components, such as result cards and onboarding checklists, documented and tested.' },
        { title: 'Quality', text: 'Strict typing, unit and E2E tests, code review and production error diagnosis.' },
        { title: 'Production', text: 'CI/CD, feature-flag rollout, observability and support.' },
      ],
    },
    stack: [
      { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'TanStack', 'Vite', 'GrapesJS', 'Design System'] },
      { group: 'Backend', items: ['Node.js', 'REST APIs', 'OpenAPI', 'Prisma', 'Kysely', 'PostgreSQL', 'AMQP'] },
      { group: 'AI', items: ['Agents', 'MCP', 'Tool calling', 'Skills and knowledge base'] },
      { group: 'Quality', items: ['Unit tests', 'E2E', 'Code review', 'Sentry', 'CI/CD', 'Feature flags'] },
    ],
    cta: { text: 'See the product at', label: 'clickmax.io', href: 'https://clickmax.io/' },
  },
};

export default clickmax;
