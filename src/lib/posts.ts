import { getCollection, type z } from 'astro:content';
import type { MarkdownHeading, MarkdownInstance } from 'astro';
import { HTML_LANG, type Locale } from '../i18n';
import type { postSchema } from '../content/config';

// Tipado pelo schema: enquanto a pasta não tem post, o Astro gera a coleção como `unknown`.
export type Post = {
  id: string;
  slug: string;
  body: string;
  collection: 'posts';
  data: z.infer<typeof postSchema>;
  render(): Promise<{ Content: MarkdownInstance<{}>['Content']; headings: MarkdownHeading[] }>;
};

/** Posts publicados (sem draft) de um idioma, do mais novo para o mais antigo. */
export async function getPublishedPosts(locale: Locale): Promise<Post[]> {
  // Sem nenhum post (só o _modelo.md), o Astro 4.1 devolve undefined.
  const posts = ((await getCollection('posts')) ?? []) as Post[];
  return posts
    .filter(({ data }) => !data.draft && data.lang === locale)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function formatPostDate(date: Date, locale: Locale) {
  return date.toLocaleDateString(HTML_LANG[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
