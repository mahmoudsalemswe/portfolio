import puppeteer from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const BASE = process.env.BASE || 'http://127.0.0.1:4173';
const OUT = '/downloads';

const args = [
  '--no-sandbox',
  '--disable-dev-shm-usage',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--enable-unsafe-swiftshader',
  '--use-gl=angle',
  '--use-angle=swiftshader',
  '--font-render-hinting=none',
];

async function shoot(name, width, height) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args });
  const page = await browser.newPage();
  const logs = [];
  page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
  page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));

  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });

  const canvasInfo = await page
    .waitForFunction(
      () => {
        const c = document.querySelector('canvas');
        if (!c) return false;
        const gl = c.getContext('webgl2') || c.getContext('webgl');
        return { hasCanvas: true, hasGl: Boolean(gl), w: c.width, h: c.height };
      },
      { timeout: 20000, polling: 200 },
    )
    .then((h) => h.jsonValue())
    .catch(() => ({ hasCanvas: false, hasGl: false }));

  await new Promise((r) => setTimeout(r, 2500));

  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    const step = Math.round(window.innerHeight * 0.6);
    const max = document.body.scrollHeight;
    for (let y = 0; y < max; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 220));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 900));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  await new Promise((r) => setTimeout(r, 1600));

  await page.screenshot({ path: `${OUT}/${name}-hero.png` });

  await page.evaluate(() => {
    const nav = document.querySelector('nav');
    if (nav) nav.style.visibility = 'hidden';
  });

  for (const [sel, label] of [
    ['#work', 'projects'],
    ['#experience', 'experience'],
    ['#stack', 'stack'],
    ['#contact', 'contact'],
  ]) {
    const el = await page.$(sel);
    if (!el) continue;
    await el.evaluate((node) => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 900));
    await el.screenshot({ path: `${OUT}/${name}-${label}.png` });
  }

  await page.evaluate(() => {
    const nav = document.querySelector('nav');
    if (nav) nav.style.visibility = '';
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });

  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    height: document.body.scrollHeight,
  }));

  await browser.close();
  return { name, canvasInfo, metrics, logs };
}

const results = [];
results.push(await shoot('desktop', 1440, 900));
results.push(await shoot('mobile', 390, 844));

for (const r of results) {
  console.log(JSON.stringify({ name: r.name, canvas: r.canvasInfo, metrics: r.metrics }));
  const bad = r.logs.filter((l) => /error|warn/i.test(l));
  if (bad.length) console.log(`  logs(${r.name}):`, bad.slice(0, 8).join(' | '));
}
