import express from "express";
import { existsSync, mkdirSync } from "node:fs";
import path from "path";
import puppeteer from "puppeteer";

// Uma versão por idioma: /curriculo (pt-BR) e /curriculum (en).
const FILENAMES = ["curriculo", "curriculum"];

// Por padrão gera os PDFs e as imagens públicas em dist/. O `pnpm cv:privado`
// troca a origem e o destino e pula as imagens de compartilhamento.
const SOURCE_DIR = process.env.CV_SOURCE_DIR ?? "dist";
const OUTPUT_DIR = process.env.CV_OUTPUT_DIR ?? SOURCE_DIR;
const WITH_CARDS = process.env.CV_CARDS !== "false";

const app = express();
app.use(express.static(path.join(SOURCE_DIR)));

const server = app.listen(18347);
const baseUrl = "http://localhost:18347";
const macOSChrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const executablePath = process.platform === "darwin" && existsSync(macOSChrome)
  ? macOSChrome
  : undefined;

const browser = await puppeteer.launch({
  headless: "new",
  executablePath,
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
  ],
});

async function generatePDF(url, outputPath) {
  const page = await browser.newPage();
  await page.emulateMediaType("print");
  await page.goto(url, { waitUntil: "networkidle0" });
  // O PDF precisa esperar a mesma fonte local usada no layout.
  await page.evaluate(() => document.fonts.ready);
  // Tamanho e margens vêm do @page em src/styles/curriculum.css.
  await page.pdf({ path: outputPath, preferCSSPageSize: true, tagged: true, printBackground: true });
  await page.close();
  console.log(`PDF gerado: ${outputPath}`);
}

// og:image precisa ser imagem rasterizada, então o SVG do endpoint vira PNG aqui.
async function generateCard(url, outputPath) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: outputPath, type: "png" });
  await page.close();
  console.log(`Imagem gerada: ${outputPath}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  for (const name of FILENAMES) {
    await generatePDF(`${baseUrl}/${name}/`, path.join(OUTPUT_DIR, `${name}.pdf`));
    if (WITH_CARDS) await generateCard(`${baseUrl}/${name}.svg`, path.join(OUTPUT_DIR, `${name}.png`));
  }
} finally {
  await browser.close();
  server.close();
}
