import type { APIRoute } from 'astro';
import type { CollectionEntry } from 'astro:content';

export { getStaticPaths } from './[curriculum].astro';

const escapeXml = (text: string) =>
  text.replace(/[&<>"]/g, (char) => `&${{ '&': 'amp', '<': 'lt', '>': 'gt', '"': 'quot' }[char]};`);

// Origem da imagem de compartilhamento. Redes sociais não aceitam SVG em og:image,
// então scripts/resume-to-pdf.mjs tira um print disto e gera /<id>.png.
export const GET: APIRoute<CollectionEntry<'curriculum'>> = ({ props: { data: cv } }) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <style>
    @font-face {
      font-family: "Source Sans 3";
      font-weight: 200 900;
      src: url("/fonts/source-sans-3/latin.woff2") format("woff2");
    }
    text { font-family: "Source Sans 3", Arial, sans-serif; fill: #555; }
  </style>
  <defs>
    <clipPath id="portrait"><circle cx="1000" cy="300" r="170" /></clipPath>
  </defs>
  <rect width="1200" height="630" fill="#fff" />
  <rect width="16" height="630" fill="#171717" />
  <image href="/images/joao-cabral.png" x="830" y="130" width="340" height="340" clip-path="url(#portrait)" preserveAspectRatio="xMidYMid slice" />
  <circle cx="1000" cy="300" r="170" fill="none" stroke="#e5e5e5" stroke-width="2" />
  <text x="96" y="96" font-size="28">larbac.me/${escapeXml(cv.id)}</text>
  <text x="96" y="250" font-size="68" font-weight="600" letter-spacing="-1.5" style="fill: #171717">${escapeXml(cv.name)}</text>
  <text x="96" y="310" font-size="36">${escapeXml(cv.title)}</text>
  <line x1="96" y1="365" x2="700" y2="365" stroke="#e5e5e5" stroke-width="2" />
  <text x="96" y="425" font-size="28">${escapeXml(cv.email)}</text>
  <text x="96" y="467" font-size="28">github.com/joao-cabral</text>
  <text x="96" y="509" font-size="28">${escapeXml(cv.location)}</text>
  <text x="96" y="580" font-size="22" style="fill: #888">${escapeXml(cv.month)}</text>
</svg>`;

  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
