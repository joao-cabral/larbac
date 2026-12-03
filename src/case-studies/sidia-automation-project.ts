import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';

const sidiaAutomation: Localized<CaseStudy> = {
  pt: {
    title: 'Automação e qualidade',
    eyebrow: 'SIDIA · Dispositivos Samsung',
    description: 'Automação de testes para smartphones Samsung e desenvolvimento de ferramentas internas para tornar as equipes de QA mais eficientes.',
    facts: [
      { label: 'Empresa', value: 'SIDIA' },
      { label: 'Papel', value: 'Desenvolvedor de Testes' },
      { label: 'Período', value: 'mar. 2019 — jun. 2021' },
    ],
    highlightsLead: 'Prévias ilustrativas, sem dados reais, das frentes em que atuei.',
    highlights: [
      {
        mock: { source: 'case', kind: 'tests' },
        eyebrow: 'Automação de testes',
        title: 'Qualidade para releases globais',
        text: 'Planejamento, execução e desenvolvimento de testes automatizados para smartphones Samsung.',
        points: ['Testes automatizados de funcionalidades', 'Análise de falhas e documentação de cenários', 'Acompanhamento de ciclos de validação'],
      },
      {
        mock: { source: 'case', kind: 'tool' },
        eyebrow: 'Ferramentas internas',
        title: 'Menos etapas manuais',
        text: 'Ferramentas com React, Electron e Python que automatizam processos que antes eram manuais, reduzindo o tempo de submissão dos testes.',
        points: ['Aplicações desktop com React e Electron', 'Automação de processos com Python', 'Fluxo de submissão mais rápido e organizado'],
      },
    ],
    foundation: {
      title: 'Engenharia a serviço da qualidade',
      lead: 'O trabalho uniu testes e desenvolvimento de software, em contato constante com diferentes equipes técnicas.',
      items: [
        { title: 'Colaboração', text: 'Validação de funcionalidades e preparação de releases com vários times.' },
        { title: 'Diagnóstico', text: 'Investigação de falhas, documentação de problemas e apoio à correção.' },
        { title: 'Escala', text: 'Ambiente corporativo de grande porte, com demandas e ciclos bem definidos.' },
        { title: 'Produtividade', text: 'Equipes de QA com mais tempo para análise e menos tarefas repetitivas.' },
      ],
    },
    stack: [
      { group: 'Ferramentas', items: ['React', 'Electron', 'Python'] },
      { group: 'Qualidade', items: ['Testes automatizados', 'Automação de QA', 'Validação de releases'] },
    ],
  },
  en: {
    title: 'Automation and quality',
    eyebrow: 'SIDIA · Samsung devices',
    description: 'Test automation for Samsung smartphones and development of internal tools to make QA teams more efficient.',
    facts: [
      { label: 'Company', value: 'SIDIA' },
      { label: 'Role', value: 'Test Developer' },
      { label: 'Period', value: 'Mar 2019 — Jun 2021' },
    ],
    highlightsLead: 'Illustrative previews, with no real data, of the areas I worked on.',
    highlights: [
      {
        mock: { source: 'case', kind: 'tests' },
        eyebrow: 'Test automation',
        title: 'Quality for global releases',
        text: 'Planning, execution and development of automated tests for Samsung smartphones.',
        points: ['Automated feature tests', 'Failure analysis and scenario documentation', 'Tracking of validation cycles'],
      },
      {
        mock: { source: 'case', kind: 'tool' },
        eyebrow: 'Internal tools',
        title: 'Fewer manual steps',
        text: 'Tools built with React, Electron and Python that automate previously manual processes, cutting test submission time.',
        points: ['Desktop apps with React and Electron', 'Process automation with Python', 'Faster, more organized submission flow'],
      },
    ],
    foundation: {
      title: 'Engineering in service of quality',
      lead: 'The work combined testing and software development, in constant contact with different technical teams.',
      items: [
        { title: 'Collaboration', text: 'Feature validation and release preparation with multiple teams.' },
        { title: 'Diagnosis', text: 'Failure investigation, issue documentation and support for fixes.' },
        { title: 'Scale', text: 'Large corporate environment with well-defined demands and cycles.' },
        { title: 'Productivity', text: 'QA teams with more time for analysis and fewer repetitive tasks.' },
      ],
    },
    stack: [
      { group: 'Tools', items: ['React', 'Electron', 'Python'] },
      { group: 'Quality', items: ['Automated tests', 'QA automation', 'Release validation'] },
    ],
  },
};

export default sidiaAutomation;
