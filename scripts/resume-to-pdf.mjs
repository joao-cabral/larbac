import express from "express";
import { existsSync } from "node:fs";
import path from "path";
import puppeteer from "puppeteer";

// Uma versão por idioma: /curriculo (pt-BR) e /curriculum (en).
const FILENAMES = ["curriculo", "curriculum"];

const app = express();
app.use(express.static(path.join("dist")));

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

try {
  for (const name of FILENAMES) {
    await generatePDF(`${baseUrl}/${name}/`, `dist/${name}.pdf`);
    await generateCard(`${baseUrl}/${name}.svg`, `dist/${name}.png`);
  }
} finally {
  await browser.close();
  server.close();
}
