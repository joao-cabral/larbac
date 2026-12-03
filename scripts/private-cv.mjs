// Gera private/curriculo.pdf e private/curriculum.pdf com o telefone, só na sua máquina.
// O número fica em .env.private (fora do git) e nunca entra no build publicado.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import dotenv from "dotenv";

if (!existsSync(".env.private")) {
  console.error('Crie o arquivo .env.private com: CV_PHONE="+55 92 90000-0000"');
  process.exit(1);
}

const { parsed = {} } = dotenv.config({ path: ".env.private" });
if (!parsed.CV_PHONE) {
  console.error("CV_PHONE não definido em .env.private");
  process.exit(1);
}

const BUILD_DIR = ".private/site";
const env = { ...process.env, CV_PHONE: parsed.CV_PHONE };

const run = (command, args, extraEnv = {}) => {
  const result = spawnSync(command, args, { stdio: "inherit", env: { ...env, ...extraEnv } });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

run("pnpm", ["exec", "astro", "build"], { CV_BUILD_DIR: BUILD_DIR });
run("node", ["scripts/resume-to-pdf.mjs"], { CV_SOURCE_DIR: BUILD_DIR, CV_OUTPUT_DIR: "private", CV_CARDS: "false" });

console.log("\nPDFs com telefone em private/ (fora do git). Não publique esses arquivos.");
