// Português na raiz (/trabalhos) e inglês com prefixo (/en/trabalhos).
// Qualquer componente descobre o idioma pela URL: getLocale(Astro.url).
export const LOCALES = ['pt', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Texto com uma versão por idioma. */
export type Localized<T = string> = Record<Locale, T>;

export const HTML_LANG: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };
export const OG_LOCALE: Record<Locale, string> = { pt: 'pt_BR', en: 'en_US' };
export const CURRICULUM_PATH: Record<Locale, string> = { pt: '/curriculo', en: '/curriculum' };

export function getLocale(url: URL): Locale {
  return url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'pt';
}

/** Caminho sem o prefixo de idioma: /en/trabalhos/ → /trabalhos/. */
export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}

/** Caminho no idioma pedido: /trabalhos → /en/trabalhos. Links externos e âncoras não mudam. */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = withTrailingSlash(stripLocale(path));
  if (locale === 'pt') return base;
  return base === '/' ? '/en/' : `/en${base}`;
}

/** Páginas terminam em barra, como o Nginx serve: /trabalhos → /trabalhos/. Evita um 301 a cada link interno. */
function withTrailingSlash(path: string): string {
  if (path.endsWith('/') || /[?#]/.test(path) || /\.[a-z0-9]+$/i.test(path)) return path;
  return `${path}/`;
}

/** Textos curtos da interface, compartilhados entre páginas. */
export const ui = {
  pt: {
    skipToContent: 'Pular para o conteúdo',
    mainNav: 'Navegação principal',
    homeLink: 'Ir para a página inicial',
    nav: { work: 'Trabalhos', posts: 'Posts', uses: 'Uses', source: 'Source' },
    // Mostra o idioma atual; o clique leva para o outro (title/hreflang).
    switchLanguage: { label: 'PT', title: 'Read in English', lang: 'en', flag: 'circle-flags:br' },
    allWork: 'Todos os trabalhos',
    phasesTitle: 'Como meu escopo evoluiu',
    highlightsTitle: 'O que desenvolvi',
    highlightsLead: 'Prévias ilustrativas, sem dados reais, das áreas em que trabalhei.',
    stackTitle: 'Tecnologias e práticas',
    now: 'agora',
    enlarge: 'Ampliar',
    seeContribution: 'Ver minha contribuição',
    seeContributionIn: (title: string) => `Ver minha contribuição em ${title}`,
    visitSite: 'Visitar site',
    visitSiteOf: (title: string) => `Visitar site do ${title} (abre em nova aba)`,
    exploreProject: 'Explorar projeto',
  },
  en: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    homeLink: 'Go to the homepage',
    nav: { work: 'Work', posts: 'Posts', uses: 'Uses', source: 'Source' },
    switchLanguage: { label: 'EN', title: 'Ler em português', lang: 'pt-BR', flag: 'circle-flags:us' },
    allWork: 'All work',
    phasesTitle: 'How my scope evolved',
    highlightsTitle: 'What I built',
    highlightsLead: 'Illustrative previews, with no real data, of the areas I worked on.',
    stackTitle: 'Technologies and practices',
    now: 'now',
    enlarge: 'Enlarge',
    seeContribution: 'See my contribution',
    seeContributionIn: (title: string) => `See my contribution to ${title}`,
    visitSite: 'Visit site',
    visitSiteOf: (title: string) => `Visit the ${title} website (opens in a new tab)`,
    exploreProject: 'Explore project',
  },
} satisfies Record<Locale, unknown>;

export function useTranslations(url: URL) {
  const locale = getLocale(url);
  return { locale, t: ui[locale] };
}
