import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync, mkdirSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('currículo destaca as entregas recentes da Bilhon sem alterar vínculo ou experiências anteriores', async () => {
  const cv = JSON.parse(await read('src/content/curriculum/pt.json'));
  const bilhon = cv.experiences[0];
  assert.equal(bilhon.start, 'jun. 2024');
  assert.equal(bilhon.end, 'atual');
  assert.match(bilhon.title, /Contrato PJ/);
  const text = [...bilhon.about, ...bilhon.highlights].join(' ');
  for (const term of ['canvas', 'compartilhamento', 'A/B', 'estatísticos', 'React', 'checkout', 'workers', 'notificações push']) {
    assert.ok(text.includes(term), `Entrega ausente no currículo: ${term}`);
  }
  assert.equal(cv.experiences.length, 5);
  assert.equal(cv.experiences[1].end, '2026');
});

test('portfólio apresenta canvas e experimentação com prévias próprias e mantém os resumos atualizados', async () => {
  const caseStudy = await read('src/case-studies/clickmax-project.ts');
  const mock = await read('src/components/ClickmaxMock.astro');
  for (const kind of ['canvas', 'experiments']) {
    assert.ok(caseStudy.includes(`kind: '${kind}'`), `Destaque ausente: ${kind}`);
    assert.ok(mock.includes(`kind === '${kind}'`), `Prévia ausente: ${kind}`);
  }
  for (const term of ['A/B', 'canvas', 'componentes React']) {
    for (const path of ['src/lib/professional-projects.ts', 'src/components/ExperienceTimeline.astro']) {
      assert.ok((await read(path)).includes(term), `${path}: ${term}`);
    }
  }
  assert.ok(caseStudy.includes('sem dados reais'));
});

const baseUrl = process.env.CLICKMAX_CONTENT_BASE_URL;
test('páginas atualizadas e download do PDF funcionam em desktop e celular', { skip: !baseUrl }, async () => {
  const { default: puppeteer } = await import('puppeteer');
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH ?? (existsSync(chrome) ? chrome : undefined),
  });
  try {
    const page = await browser.newPage();
    await page.setCacheEnabled(false);
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    for (const width of [1440, 768, 375]) {
      await page.setViewport({ width, height: 1000 });
      for (const route of ['/', '/trabalhos/', '/projects/clickmax-project/', '/curriculo/']) {
        const response = await page.goto(new URL(route, baseUrl).href, { waitUntil: 'networkidle0' });
        assert.equal(response.status(), 200);
        const result = await page.evaluate(() => ({
          text: document.body.innerText,
          fits: document.documentElement.scrollWidth <= innerWidth,
        }));
        assert.ok(result.text.includes('A/B'), `${route}: conteúdo recente ausente`);
        assert.ok(result.fits, `${route}: overflow em ${width}px`);
        if (route.includes('clickmax-project')) {
          assert.equal(await page.$$eval('.highlight', (items) => items.length), 8);
          const previewsFit = await page.$$eval('.canvas-preview, .experiment-preview', (items) => items.every((item) => item.scrollHeight <= item.clientHeight && item.scrollWidth <= item.clientWidth));
          assert.ok(previewsFit, `Prévias cortadas em ${width}px`);
          if (process.env.CLICKMAX_SCREENSHOT_DIR && width !== 768) {
            mkdirSync(process.env.CLICKMAX_SCREENSHOT_DIR, { recursive: true });
            await page.screenshot({ path: `${process.env.CLICKMAX_SCREENSHOT_DIR}/clickmax-${width}.png`, fullPage: true });
          }
        }
      }
    }
    const pdf = await page.$eval('a[download]', (link) => link.href);
    const response = await fetch(pdf);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /application\/pdf/);
    assert.equal(Buffer.from(await response.arrayBuffer()).subarray(0, 5).toString(), '%PDF-');
  } finally {
    await browser.close();
  }
});
