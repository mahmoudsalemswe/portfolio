import puppeteer from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const BASE = 'http://127.0.0.1:4173';
const OUT = '/downloads';
const args = ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'];

async function open() {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  return { browser, page };
}

// 1. reduced motion
{
  const { browser, page } = await open();
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 3000));
  const state = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return { canvas: false };
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    const px = new Uint8Array(4 * 64 * 64);
    let nonBlank = 0;
    if (gl) {
      gl.readPixels(Math.floor(canvas.width / 2) - 32, Math.floor(canvas.height / 2) - 32, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, px);
      for (let i = 0; i < px.length; i += 4) if (px[i] + px[i + 1] + px[i + 2] > 30) nonBlank++;
    }
    return { canvas: true, hasGl: Boolean(gl), nonBlankPixels: nonBlank };
  });
  await page.screenshot({ path: `${OUT}/check-reduced-motion.png` });
  console.log('reduced-motion:', JSON.stringify(state));
  await browser.close();
}

// 2. no WebGL fallback
{
  const { browser, page } = await open();
  await page.evaluateOnNewDocument(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      if (String(type).startsWith('webgl')) return null;
      return orig.call(this, type, ...rest);
    };
  });
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 2500));
  const hasSvg = await page.evaluate(() => Boolean(document.querySelector('svg[aria-label="Wireframe icosahedron"]')));
  await page.screenshot({ path: `${OUT}/check-no-webgl.png` });
  console.log('no-webgl fallback svg present:', hasSvg);
  await browser.close();
}

// 3. anchor nav + tab-through sanity
{
  const { browser, page } = await open();
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    location.hash = '#contact';
  });
  await new Promise((r) => setTimeout(r, 800));
  const anchor = await page.evaluate(() => {
    const el = document.getElementById('contact');
    const nav = document.querySelector('nav');
    return { top: Math.round(el.getBoundingClientRect().top), navBottom: Math.round(nav.getBoundingClientRect().bottom) };
  });
  console.log('anchor #contact:', JSON.stringify(anchor));
  await browser.close();
}
