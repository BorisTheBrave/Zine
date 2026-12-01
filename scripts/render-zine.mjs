import { readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { preview } from 'astro';
import { chromium } from 'playwright';

const DIST = 'dist';
const base = (process.env.BASE_PATH ?? '/Zine').replace(/\/$/, '');
const zineDir = join(DIST, 'zine');

const zines = (await readdir(zineDir, { withFileTypes: true }))
  .filter((d) => d.isDirectory() && existsSync(join(zineDir, d.name, 'print', 'index.html')))
  .map((d) => d.name);

if (!zines.length) {
  console.log('no zines found in dist/zine');
  process.exit(0);
}

const server = await preview({ root: '.', logLevel: 'warn', server: { port: 4329 } });
const browser = await chromium.launch();
try {
  for (const zine of zines) {
    const page = await browser.newPage();
    const url = `http://localhost:4329${base}/zine/${zine}/print/`;
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__zineReady === true, null, { timeout: 120_000 });
    const out = join(zineDir, `${zine}.pdf`);
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
    const pages = await page.locator('.pagedjs_page').count();
    console.log(`render-zine: ${out} (${pages} pages)`);
    await page.close();
  }
} finally {
  await browser.close();
  await server.stop();
}
