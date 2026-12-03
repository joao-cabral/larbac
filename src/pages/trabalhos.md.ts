import type { APIRoute } from 'astro';
import { frontmatter, markdownResponse } from '../lib/markdown';
import { personalProjects } from '../lib/personal-projects';
import { professionalProjects } from '../lib/professional-projects';

export const GET: APIRoute = () =>
  markdownResponse(`${frontmatter(
    'Trabalhos — João Cabral',
    'Produtos e sistemas que ajudei a construir. Explore cada projeto para conhecer o contexto, minha contribuição e as soluções desenvolvidas.'
  )}

# Trabalhos

Produtos e sistemas que ajudei a construir. Cada projeto tem um estudo de caso com o contexto, minha contribuição e as soluções desenvolvidas.

## Experiência profissional

${professionalProjects
  .map((p) => `### [${p.title}](${p.href}.md)\n\n${p.company} · ${p.period}${p.current ? ' · projeto atual' : ''}\n\n${p.description}\n\nMinha contribuição: ${p.contribution}${p.website ? `\n\nSite: ${p.website}` : ''}`)
  .join('\n\n')}

## Projetos pessoais

${personalProjects
  .map((p) => `### [${p.title}](${p.href}${p.href.startsWith('/projects/') ? '.md' : ''})\n\n${p.category}\n\n${p.description}`)
  .join('\n\n')}
`);
