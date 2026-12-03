import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { frontmatter, inlineMarkdown as md, markdownResponse } from '../lib/markdown';
import { personalProjects } from '../lib/personal-projects';
import { professionalProjects } from '../lib/professional-projects';
import { PROFILE_LINKS, SITE_DESCRIPTION } from '../lib/site';

export const GET: APIRoute = async () => {
  const cv = (await getEntry('curriculum', 'pt')).data;

  return markdownResponse(`${frontmatter('João Cabral — Software Engineer', SITE_DESCRIPTION)}

# João Cabral

${cv.title} em ${cv.location}.

Engenheiro de Software Fullstack/Mobile com mais de 7 anos construindo produtos web, mobile e desktop. Uno arquitetura, performance e visão de produto para entregar soluções escaláveis, da concepção à produção.

- Currículo: [português](/curriculo.md) · [English](/curriculum.md) · PDF: [/curriculo.pdf](/curriculo.pdf), [/curriculum.pdf](/curriculum.pdf)
- E-mail: ${cv.email}
- GitHub: ${PROFILE_LINKS.github}
- LinkedIn: ${PROFILE_LINKS.linkedin}

## Trabalhos

${professionalProjects
  .map((p) => `### [${p.title}](${p.href}.md) · ${p.company} · ${p.period}\n\n${p.description}\n\nMinha contribuição: ${p.contribution}${p.website ? `\n\nSite: ${p.website}` : ''}`)
  .join('\n\n')}

## Projetos pessoais

${personalProjects.map((p) => `- [${p.title}](${p.href}${p.href.startsWith('/projects/') ? '.md' : ''}) (${p.category}): ${p.description}`).join('\n')}

## Experiência

${cv.experiences.map((e) => `- ${e.start} - ${e.end}: ${md(e.title)}`).join('\n')}

## Mais

- [Todos os trabalhos](/trabalhos.md)
- [Índice para LLMs](/llms.txt)
`);
};
