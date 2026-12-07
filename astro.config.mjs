import { existsSync, readdirSync, readFileSync } from "node:fs";
import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";

import icon from "astro-icon";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// Protótipos e páginas sem conteúdo ficam fora do sitemap.
const SITEMAP_EXCLUDE = ["/instituto-fc-v1", "/instituto-fc-v2", "/instituto-fc-v3", "/en/404"];

// A lista de posts de um idioma só entra no sitemap quando tem ao menos um post publicado.
function hasPublishedPost(lang) {
  const dir = "./src/content/posts";
  if (!existsSync(dir)) return false;
  return readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith("_"))
    .some((file) => {
      const front = readFileSync(`${dir}/${file}`, "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
      const postLang = front.match(/^lang:\s*["']?(\w+)/m)?.[1] ?? "pt";
      return postLang === lang && !/^draft:\s*true\b/m.test(front);
    });
}
const EMPTY_POST_LISTS = [
  ...(hasPublishedPost("pt") ? [] : ["/posts/"]),
  ...(hasPublishedPost("en") ? [] : ["/en/posts/"]),
];

export default defineConfig({
  site: "https://larbac.me",
  // O `pnpm cv:privado` gera um build separado, fora de dist/, só para os PDFs com telefone.
  outDir: process.env.CV_BUILD_DIR ?? "./dist",
  build: {
    inlineStylesheets: "always",
  },
  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return !SITEMAP_EXCLUDE.some((path) => pathname.startsWith(path)) && !EMPTY_POST_LISTS.includes(pathname);
      },
    }),
    icon({
      include: {
        mdi: ["github", "account-file-outline", "linkedin", "arrow-left", "file-download", "facebook", "instagram", "whatsapp", "web", "source-branch", "credit-card", "car-wrench", "cog", "check-decagram", "map-marker", "cellphone", "access-point", "cloud-outline", "chart-line", "test-tube", "weather-windy", "database", "printer-3d-nozzle", "cart", "open-in-new"],
        "simple-icons": ["react", "typescript", "flutter", "angular", "nodedotjs", "postgresql"],
        "circle-flags": ["us", "br"],
      },
    }),
  ],
});
