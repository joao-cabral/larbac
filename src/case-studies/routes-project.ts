import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';

const routes: Localized<CaseStudy> = {
  pt: {
    title: 'Sistema de Rotas',
    eyebrow: 'Grupo ICTS · Transporte corporativo',
    description: 'Aplicativo e painel web para gerenciar rotas de transporte de colaboradores, com navegação e acompanhamento em tempo real, no estilo de um app de mobilidade.',
    facts: [
      { label: 'Empresa', value: 'Grupo ICTS' },
      { label: 'Papel', value: 'Desenvolvedor Web/Mobile' },
      { label: 'Período', value: '2021 — 2023' },
    ],
    highlightsLead: 'Prévias ilustrativas, sem dados reais, das principais telas do produto.',
    highlights: [
      {
        mock: { source: 'case', kind: 'driver' },
        eyebrow: 'App do motorista',
        title: 'Navegação com o itinerário designado',
        text: 'O motorista acessa a rota do dia e navega em tempo real, com o trajeto atualizado conforme os colaboradores são coletados.',
        points: ['Visualização do itinerário designado', 'Navegação em tempo real com Mapbox', 'Rota atualizada a cada coleta'],
      },
      {
        mock: { source: 'case', kind: 'attendance' },
        eyebrow: 'Paradas e presença',
        title: 'Presença e ocorrências na rota',
        text: 'Registro de presença ou ausência em cada parada e de incidentes durante o trajeto.',
        points: ['Registro de presença por parada', 'Registro de sinistros pelo motorista', 'Relato de incidentes pelos colaboradores'],
      },
      {
        mock: { source: 'case', kind: 'admin' },
        eyebrow: 'Painel administrativo',
        title: 'Monitoramento de todas as rotas',
        text: 'Painel web em React e TypeScript para acompanhar o progresso das rotas e as ocorrências registradas.',
        points: ['Progresso das rotas em tempo real', 'Detalhes de cada rota', 'Histórico de incidentes'],
      },
    ],
    foundation: {
      title: 'Para cada perfil, uma experiência',
      lead: 'O produto atendia motoristas, colaboradores e administradores, cada um com fluxos próprios a partir do mesmo dado em tempo real.',
      items: [
        { title: 'Colaboradores', text: 'Localização da rota ao vivo, confirmação de participação e aviso de início de rota.' },
        { title: 'Motoristas', text: 'Itinerário, navegação, presença e sinistros.' },
        { title: 'Administradores', text: 'Monitoramento, detalhes de rota e incidentes.' },
        { title: 'Tempo real', text: 'Localização sincronizada por Socket.IO e verificação de conexão no dispositivo.' },
      ],
    },
    stack: [
      { group: 'Mobile', items: ['Flutter', 'Modular', 'Mapbox', 'flutter_map', 'Geolocalização', 'Bússola'] },
      { group: 'Web', items: ['React', 'TypeScript'] },
      { group: 'Tempo real', items: ['Socket.IO', 'Notificações', 'Verificação de conexão'] },
    ],
  },
  en: {
    title: 'Routes System',
    eyebrow: 'Grupo ICTS · Corporate transportation',
    description: 'App and web dashboard to manage employee transportation routes, with real-time navigation and tracking, in the style of a ride-hailing app.',
    facts: [
      { label: 'Company', value: 'Grupo ICTS' },
      { label: 'Role', value: 'Web/Mobile Developer' },
      { label: 'Period', value: '2021 — 2023' },
    ],
    highlightsLead: 'Illustrative previews, with no real data, of the product\'s main screens.',
    highlights: [
      {
        mock: { source: 'case', kind: 'driver' },
        eyebrow: 'Driver app',
        title: 'Navigation along the assigned itinerary',
        text: 'Drivers open the day\'s route and navigate in real time, with the route updated as employees are picked up.',
        points: ['View of the assigned itinerary', 'Real-time navigation with Mapbox', 'Route updated after each pickup'],
      },
      {
        mock: { source: 'case', kind: 'attendance' },
        eyebrow: 'Stops and attendance',
        title: 'Attendance and incidents on the route',
        text: 'Logging of attendance or absence at each stop and of incidents along the way.',
        points: ['Attendance logging per stop', 'Accident reports by the driver', 'Incident reports by employees'],
      },
      {
        mock: { source: 'case', kind: 'admin' },
        eyebrow: 'Admin dashboard',
        title: 'Monitoring every route',
        text: 'React and TypeScript web dashboard to track route progress and reported incidents.',
        points: ['Real-time route progress', 'Details for each route', 'Incident history'],
      },
    ],
    foundation: {
      title: 'One experience for each profile',
      lead: 'The product served drivers, employees and administrators, each with their own flows built on the same real-time data.',
      items: [
        { title: 'Employees', text: 'Live route location, ride confirmation and route start notification.' },
        { title: 'Drivers', text: 'Itinerary, navigation, attendance and accident reports.' },
        { title: 'Administrators', text: 'Monitoring, route details and incidents.' },
        { title: 'Real time', text: 'Location synced via Socket.IO and on-device connectivity checks.' },
      ],
    },
    stack: [
      { group: 'Mobile', items: ['Flutter', 'Modular', 'Mapbox', 'flutter_map', 'Geolocation', 'Compass'] },
      { group: 'Web', items: ['React', 'TypeScript'] },
      { group: 'Real time', items: ['Socket.IO', 'Notifications', 'Connectivity checks'] },
    ],
  },
};

export default routes;
