export const SITE_URL = 'https://larbac.me';
export const SITE_NAME = 'João Cabral';
export const SITE_DESCRIPTION =
  'Portfólio de João Cabral, engenheiro de software fullstack/mobile em Manaus: produtos web, mobile e desktop com React, TypeScript, React Native e Node.js, hoje com foco em IA aplicada a produto.';
export const SITE_DESCRIPTION_EN =
  'Portfolio of João Cabral, a fullstack/mobile software engineer in Manaus, Brazil: web, mobile and desktop products with React, TypeScript, React Native and Node.js, now focused on AI applied to product.';

export const PROFILE_LINKS = {
  github: 'https://github.com/joao-cabral',
  linkedin: 'https://www.linkedin.com/in/jo%C3%A3o-cabral-6296a8174/',
};

/** Dados estruturados (schema.org) que ligam o site ao mesmo perfil no GitHub e no LinkedIn. */
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'João da Silva Cabral',
  alternateName: 'João Cabral',
  jobTitle: 'Fullstack/Mobile Software Engineer',
  url: SITE_URL,
  image: `${SITE_URL}/images/joao-cabral.png`,
  email: 'joaocabral1232@gmail.com',
  sameAs: Object.values(PROFILE_LINKS),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Manaus',
    addressRegion: 'AM',
    addressCountry: 'BR',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'FUCAPI - Fundação Centro de Análise, Pesquisa e Inovação Tecnológica',
  },
  knowsAbout: ['React', 'Next.js', 'TypeScript', 'React Native', 'Node.js', 'Flutter', 'MCP', 'AI agents'],
};
