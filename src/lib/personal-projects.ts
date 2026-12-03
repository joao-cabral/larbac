import { localizePath, type Locale, type Localized } from '../i18n';

const projects = [
  {
    title: { pt: 'Ar Manaus', en: 'Ar Manaus' },
    category: { pt: 'Dados abertos · Meio ambiente', en: 'Open data · Environment' },
    description: {
      pt: 'Qualidade do ar em Manaus em um mapa: sensores, previsão de fumaça e dados ambientais para entender o que estamos respirando.',
      en: 'Air quality in Manaus on a map: sensors, smoke forecasts and environmental data to understand what we are breathing.',
    },
    href: '/projects/ar-manaus-project', flow: 'air', theme: 'air',
  },
  {
    title: { pt: 'Cabral 3D Lab', en: 'Cabral 3D Lab' },
    category: { pt: 'Impressão 3D · E-commerce', en: '3D printing · E-commerce' },
    description: {
      pt: 'Da ideia ao objeto: uma loja de criações em impressão 3D, com brinquedos sensoriais, peças decorativas e novas formas de explorar.',
      en: 'From idea to object: a shop of 3D-printed creations, with sensory toys, decorative pieces and new ways to explore.',
    },
    href: '/projects/cabral3dlab-project', flow: 'print', theme: 'print',
  },
  {
    title: { pt: 'Tabela de Schulte', en: 'Schulte Table' },
    category: { pt: 'Jogo de atenção', en: 'Attention game' },
    description: {
      pt: 'Um exercício de concentração, percepção periférica e velocidade mental. Encontre os números em ordem crescente.',
      en: 'An exercise in focus, peripheral perception and mental speed. Find the numbers in ascending order.',
    },
    href: '/games/schulte-table', flow: 'schulte', theme: 'game',
  },
  {
    title: { pt: 'LibrasCode', en: 'LibrasCode' },
    category: { pt: 'Acessibilidade · Flutter', en: 'Accessibility · Flutter' },
    description: {
      pt: 'QR Codes conectam espaços culturais a vídeos em Libras, ampliando a acessibilidade e a autonomia de pessoas surdas.',
      en: 'QR codes connect cultural spaces to videos in Libras (Brazilian Sign Language), improving accessibility and autonomy for deaf people.',
    },
    href: '/projects/librascode-project', flow: 'libras', theme: 'libras',
  },
] as const satisfies readonly {
  title: Localized;
  category: Localized;
  description: Localized;
  href: string;
  flow: 'air' | 'print' | 'schulte' | 'libras';
  theme: string;
}[];

export function getPersonalProjects(locale: Locale) {
  return projects.map((project) => ({
    ...project,
    title: project.title[locale],
    category: project.category[locale],
    description: project.description[locale],
    href: localizePath(project.href, locale),
  }));
}
