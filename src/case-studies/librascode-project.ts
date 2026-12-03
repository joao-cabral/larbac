import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';

const librascode: Localized<CaseStudy> = {
  pt: {
    title: 'LibrasCode',
    eyebrow: 'Acessibilidade · Flutter',
    description: 'Aplicativo que usa QR Codes para levar vídeos em Libras a espaços culturais, ampliando a acessibilidade e a autonomia de pessoas surdas.',
    facts: [
      { label: 'Tipo', value: 'Aplicativo mobile' },
      { label: 'Papel', value: 'Liderança do desenvolvimento' },
      { label: 'Tema', value: 'Acessibilidade em espaços culturais' },
    ],
    highlightsTitle: 'Como funciona',
    highlightsLead: 'Prévias ilustrativas da experiência do app.',
    highlights: [
      {
        mock: { source: 'case', kind: 'scan' },
        eyebrow: 'Leitura de QR Code',
        title: 'Da obra ao conteúdo acessível',
        text: 'O visitante aponta o celular para o QR Code de um espaço cultural e o vídeo correspondente começa no próprio app.',
        points: ['Leitura de QR Codes no app', 'Início automático do conteúdo', 'Interface pensada para autonomia'],
      },
      {
        mock: { source: 'case', kind: 'video' },
        eyebrow: 'Conteúdo em Libras',
        title: 'Vídeos que traduzem a experiência',
        text: 'Conteúdos em Libras ampliam o acesso de pessoas surdas a museus e outros espaços culturais.',
        points: ['Reprodução de vídeos em Libras', 'Armazenamento local com SQLite', 'Navegação simples e acessível'],
      },
    ],
    foundation: {
      title: 'Da concepção à implementação',
      lead: 'Liderei o desenvolvimento do aplicativo, desde as decisões de arquitetura até a interface.',
      items: [
        { title: 'Arquitetura', text: 'Estrutura modular do app e escolha das tecnologias.' },
        { title: 'Interface', text: 'Experiência intuitiva e acessível para os usuários.' },
        { title: 'Dados locais', text: 'Persistência com SQLite.' },
        { title: 'Estado', text: 'Gerenciamento de estado com MobX e Provider.' },
      ],
    },
    stack: [
      { group: 'Mobile', items: ['Flutter', 'Dart', 'Modular', 'MobX', 'Provider'] },
      { group: 'Recursos', items: ['QR Code', 'SQLite', 'Vídeo'] },
    ],
  },
  en: {
    title: 'LibrasCode',
    eyebrow: 'Accessibility · Flutter',
    description: 'App that uses QR Codes to bring videos in Libras (Brazilian Sign Language) to cultural spaces, expanding accessibility and autonomy for deaf people.',
    facts: [
      { label: 'Type', value: 'Mobile app' },
      { label: 'Role', value: 'Development lead' },
      { label: 'Topic', value: 'Accessibility in cultural spaces' },
    ],
    highlightsTitle: 'How it works',
    highlightsLead: 'Illustrative previews of the app experience.',
    highlights: [
      {
        mock: { source: 'case', kind: 'scan' },
        eyebrow: 'QR Code scanning',
        title: 'From the artwork to accessible content',
        text: 'Visitors point their phone at a cultural space\'s QR Code and the matching video starts right in the app.',
        points: ['QR Code scanning in the app', 'Content starts automatically', 'Interface designed for autonomy'],
      },
      {
        mock: { source: 'case', kind: 'video' },
        eyebrow: 'Content in Libras',
        title: 'Videos that translate the experience',
        text: 'Content in Libras broadens deaf people\'s access to museums and other cultural spaces.',
        points: ['Playback of videos in Libras', 'Local storage with SQLite', 'Simple, accessible navigation'],
      },
    ],
    foundation: {
      title: 'From concept to implementation',
      lead: 'I led the app\'s development, from architecture decisions to the interface.',
      items: [
        { title: 'Architecture', text: 'Modular app structure and choice of technologies.' },
        { title: 'Interface', text: 'Intuitive, accessible experience for users.' },
        { title: 'Local data', text: 'Persistence with SQLite.' },
        { title: 'State', text: 'State management with MobX and Provider.' },
      ],
    },
    stack: [
      { group: 'Mobile', items: ['Flutter', 'Dart', 'Modular', 'MobX', 'Provider'] },
      { group: 'Features', items: ['QR Code', 'SQLite', 'Video'] },
    ],
  },
};

export default librascode;
