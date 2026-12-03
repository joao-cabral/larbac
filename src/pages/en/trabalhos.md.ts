import type { APIRoute } from 'astro';
import { markdownResponse } from '../../lib/markdown';
import { workMarkdown } from '../../lib/page-markdown';

export const GET: APIRoute = async () => markdownResponse(await workMarkdown('en'));
