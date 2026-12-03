// Pós-build: gera a versão .md das páginas e os índices /llms.txt e /llms-full.txt.
//
// Cada página declara sua versão Markdown com <link rel="alternate" type="text/markdown">.
// Se um endpoint .md.ts já gerou o arquivo (home e currículo), ele é mantido; nas demais,
// o conteúdo do <main> é convertido de HTML para Markdown.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parseHTML } from 'linkedom';
import TurndownService from 'turndown';
import { SITE_DESCRIPTION, SITE_DESCRIPTION_EN, SITE_NAME } from '../src/lib/site.ts';

const DIST = 'dist';

// Ordem das seções no /llms.txt; o que não estiver aqui vai para o fim, em ordem alfabética.
const PRIORITY = ['/index.md', '/curriculo.md', '/curriculum.md', '/trabalhos.md'];

// Ilustrações, mocks de interface e controles não fazem sentido em texto.
const SKIP = '[data-md-skip], [aria-hidden="true"], script, style, svg, iframe, video, noscript, button, template, img:not([alt]), img[alt=""]';

const turndown = new TurndownService({
  headingStyle: 'atx',
  bulletListMarker: '-',
  codeBlockStyle: 'fenced',
  emDelimiter: '_',
});

// Pares de <dl> (os "fatos" dos estudos de caso) viram uma lista "- **Rótulo:** valor".
turndown.addRule('definitionTerm', {
  filter: 'dt',
  replacement: (content) => `\n- **${content.trim()}:** `,
});
turndown.addRule('definitionDescription', {
  filter: 'dd',
  replacement: (content) => content.trim(),
});
turndown.addRule('definitionList', {
  filter: 'dl',
  replacement: (content) => `\n\n${content.trim()}\n\n`,
});

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(file);
    return entry.name.endsWith('.html') ? [file] : [];
  });
}

function parseFrontmatter(markdown) {
  const block = markdown.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!block) return { body: markdown };
  const read = (key) => {
    const value = block[1].match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1];
    return value?.startsWith('"') ? JSON.parse(value) : value;
  };
  return { title: read('title'), description: read('description'), body: markdown.slice(block[0].length) };
}

function convert(document) {
  const main = document.querySelector('main');
  if (!main) return undefined;
  main.querySelectorAll(SKIP).forEach((node) => node.remove());

  return turndown
    .turndown(main.innerHTML)
    .replace(/^(\s*)-   /gm, '$1- ')
    .replace(/^(\s*)(\d+)\.  /gm, '$1$2. ')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const pages = new Map();

for (const file of htmlFiles(DIST)) {
  const { document } = parseHTML(readFileSync(file, 'utf8'));
  const href = document.querySelector('link[rel="alternate"][type="text/markdown"]')?.getAttribute('href');
  if (!href || pages.has(href)) continue;

  const target = path.join(DIST, href);
  const title = document.querySelector('title')?.textContent?.trim() ?? SITE_NAME;
  const description = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';

  if (!existsSync(target)) {
    const body = convert(document);
    if (!body) throw new Error(`${file}: página sem <main> para converter em Markdown`);

    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(
      target,
      `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\n---\n\n${body}\n`
    );
    console.log(`Markdown gerado: ${href}`);
  }

  pages.set(href, parseFrontmatter(readFileSync(target, 'utf8')));
}

// Cada idioma com sua própria ordem: home, currículo e trabalhos primeiro.
const PRIORITY_EN = PRIORITY.map((href) => (href === '/curriculo.md' ? '/curriculum.md' : `/en${href}`));
const isEnglish = (href) => href.startsWith('/en/') || href === '/curriculum.md';
const sortPages = (entries, priority) => {
  const rank = (href) => (priority.includes(href) ? priority.indexOf(href) : priority.length);
  return entries.sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b));
};
const portuguese = sortPages([...pages].filter(([href]) => !isEnglish(href)), PRIORITY.filter((href) => href !== '/curriculum.md'));
const english = sortPages([...pages].filter(([href]) => isEnglish(href)), PRIORITY_EN);
const ordered = [...portuguese, ...english];

const list = (entries) =>
  entries.map(([href, page]) => `- [${page.title}](${href})${page.description ? `: ${page.description}` : ''}`).join('\n');

const header = `# ${SITE_NAME}\n\n> ${SITE_DESCRIPTION}\n\n> ${SITE_DESCRIPTION_EN}\n`;

writeFileSync(
  path.join(DIST, 'llms.txt'),
  `${header}
Versões em Markdown de cada página ficam ao lado do HTML (por exemplo, /trabalhos.md). O site também existe em inglês, em /en/. O conteúdo completo está em /llms-full.txt.

Markdown versions of every page live next to the HTML (for example, /en/trabalhos.md). The full content is at /llms-full.txt.

## Português

${list(portuguese)}

## English

${list(english)}
`
);

writeFileSync(
  path.join(DIST, 'llms-full.txt'),
  `${header}\n${ordered.map(([href, page]) => `---\n\nFonte: ${href}\n\n${page.body.trim()}\n`).join('\n')}`
);

console.log(`llms.txt e llms-full.txt gerados com ${ordered.length} páginas (${portuguese.length} pt, ${english.length} en)`);
