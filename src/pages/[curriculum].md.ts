import type { APIRoute } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { frontmatter, inlineMarkdown as md, markdownResponse } from '../lib/markdown';
import { PROFILE_LINKS } from '../lib/site';

export { getStaticPaths } from './[curriculum].astro';

export const GET: APIRoute<CollectionEntry<'curriculum'>> = ({ props: { data: cv } }) =>
  markdownResponse(`${frontmatter(`${cv.name} - ${cv.title}`, cv.description)}

# ${cv.name}

${cv.title}. ${cv.location} | ${cv.phone} | ${cv.email} | https://larbac.me | ${PROFILE_LINKS.github} | ${PROFILE_LINKS.linkedin}

## ${cv.labels.summary}

${cv.about.map(md).join('\n\n')}

## ${cv.experienceName}
${cv.experiences
  .map(
    (e) => `
### ${md(e.title)}

${e.start} - ${e.end}

${e.about.map(md).join('\n\n')}
${e.highlights.length ? `\n${e.highlights.map((h) => `- ${md(h)}`).join('\n')}\n` : ''}`
  )
  .join('')}
## ${cv.skillsName}

${cv.skills.map((s) => `- ${md(s)}`).join('\n')}

## ${cv.educationName}

${cv.education.map((e) => `- ${e.date}: ${md(e.title)}, ${e.institution}`).join('\n')}

PDF: https://larbac.me/${cv.id}.pdf

${cv.month}`);
