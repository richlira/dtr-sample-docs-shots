import { chromium } from 'playwright';
import { readdirSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
mkdirSync('shots', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
for (const f of readdirSync('pages').filter((f) => f.endsWith('.html'))) {
  await page.goto(pathToFileURL(resolve('pages', f)).href);
  await page.screenshot({ path: `shots/${f.replace(/\.html$/, '.png')}` });
  console.log('shot', f);
}
await browser.close();
