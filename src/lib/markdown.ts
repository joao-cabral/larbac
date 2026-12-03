/** Converte o HTML inline dos JSONs (<b>, <a>, <small>) em Markdown. */
export function inlineMarkdown(html: string) {
  return html
    .replace(/<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/g, '[$2]($1)')
    .replace(/<\/?(b|strong)>/g, '**')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&');
}

/** Resposta de um endpoint .md.ts, servida como text/markdown. */
export function markdownResponse(body: string) {
  return new Response(`${body.trim()}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}

/** Frontmatter com título e descrição, lido pelo pós-build para montar o /llms.txt. */
export function frontmatter(title: string, description: string) {
  return `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\n---`;
}
