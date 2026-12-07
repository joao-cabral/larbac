import { getEntry } from 'astro:content';
import { CURRICULUM_PATH, localizePath, type Locale } from '../i18n';
import { pageCopy } from '../i18n/pages';
import { frontmatter, inlineMarkdown as md } from './markdown';
import { getPersonalProjects } from './personal-projects';
import { getProfessionalProjects } from './professional-projects';
import { PROFILE_LINKS, SITE_DESCRIPTION, SITE_DESCRIPTION_EN } from './site';

const mdLink = (href: string) => (href.includes('/projects/') ? `${href.replace(/\/$/, '')}.md` : href);

const labels = {
  pt: {
    in: 'em',
    resume: 'Currículo',
    other: 'English',
    work: 'Trabalhos',
    experience: 'Experiência',
    more: 'Mais',
    allWork: 'Todos os trabalhos',
    llms: 'Índice para LLMs',
    caseStudies: 'Cada projeto tem um estudo de caso com o contexto, minha contribuição e as soluções desenvolvidas.',
  },
  en: {
    in: 'in',
    resume: 'Resume',
    other: 'Português',
    work: 'Work',
    experience: 'Experience',
    more: 'More',
    allWork: 'All work',
    llms: 'Index for LLMs',
    caseStudies: 'Each project has a case study with the context, my contribution and the solutions delivered.',
  },
} satisfies Record<Locale, unknown>;

function projectSection(locale: Locale, heading: '###' | '-') {
  const copy = pageCopy[locale].work;
  return getProfessionalProjects(locale)
    .map((p) => {
      const meta = `${p.company} · ${p.period}${p.current ? ` · ${copy.currentProject}` : ''}`;
      const site = p.website ? `\n\n${copy.website}: ${p.website}` : '';
      return heading === '###'
        ? `### [${p.title}](${mdLink(p.href)})\n\n${meta}\n\n${p.description}\n\n${copy.contribution}: ${p.contribution}${site}`
        : `- [${p.title}](${mdLink(p.href)}) (${meta}): ${p.contribution}`;
    })
    .join(heading === '###' ? '\n\n' : '\n');
}

function personalSection(locale: Locale) {
  return getPersonalProjects(locale)
    .map((p) => `- [${p.title}](${mdLink(p.href)}) (${p.category}): ${p.description}`)
    .join('\n');
}

export async function homeMarkdown(locale: Locale) {
  const copy = pageCopy[locale].home;
  const l = labels[locale];
  const other: Locale = locale === 'pt' ? 'en' : 'pt';
  const cv = (await getEntry('curriculum', locale))!.data;

  return `${frontmatter(copy.title, locale === 'en' ? SITE_DESCRIPTION_EN : SITE_DESCRIPTION)}

# João Cabral

${cv.title} ${l.in} ${cv.location}.

${copy.intro}

- ${l.resume}: [${CURRICULUM_PATH[locale]}.md](${CURRICULUM_PATH[locale]}.md) · PDF: [${CURRICULUM_PATH[locale]}.pdf](${CURRICULUM_PATH[locale]}.pdf)
- ${l.other}: [${localizePath('/', other)}](${other === 'en' ? '/en/index.md' : '/index.md'})
- E-mail: ${cv.email}
- GitHub: ${PROFILE_LINKS.github}
- LinkedIn: ${PROFILE_LINKS.linkedin}

## ${l.work}

${projectSection(locale, '###')}

## ${pageCopy[locale].work.personal}

${personalSection(locale)}

## ${l.experience}

${cv.experiences.map((e) => `- ${e.start} - ${e.end}: ${md(e.title)}`).join('\n')}

## ${l.more}

- [${l.allWork}](${localizePath('/trabalhos', locale).replace(/\/$/, '')}.md)
- [${l.llms}](/llms.txt)
`;
}

export function workMarkdown(locale: Locale) {
  const copy = pageCopy[locale].work;

  return `${frontmatter(`${copy.title} — João Cabral`, copy.description)}

# ${copy.title}

${copy.description}

## ${copy.eyebrow}

${projectSection(locale, '###')}

## ${copy.personal}

${getPersonalProjects(locale)
  .map((p) => `### [${p.title}](${mdLink(p.href)})\n\n${p.category}\n\n${p.description}`)
  .join('\n\n')}
`;
}
