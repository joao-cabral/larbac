import { defineConfig } from "astro/config";

import icon from "astro-icon";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// Protótipos e páginas sem conteúdo ficam fora do sitemap.
const SITEMAP_EXCLUDE = ["/instituto-fc-v1", "/instituto-fc-v2", "/instituto-fc-v3", "/posts", "/en/posts", "/en/404"];

export default defineConfig({
  site: "https://larbac.me",
  // O `pnpm cv:privado` gera um build separado, fora de dist/, só para os PDFs com telefone.
  outDir: process.env.CV_BUILD_DIR ?? "./dist",
  build: {
    inlineStylesheets: "always",
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !SITEMAP_EXCLUDE.some((path) => new URL(page).pathname.startsWith(path)),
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
