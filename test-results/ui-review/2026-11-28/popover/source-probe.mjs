import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = new URL('./', import.meta.url).pathname;
await mkdir(dir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
const entries = [];
for (const url of [
  'https://m3.material.io/foundations/design-tokens/overview',
  'https://m3.material.io/styles/color/roles',
  'https://m3.material.io/styles/shape/corner-radius-scale',
  'https://m3.material.io/styles/motion/overview',
]) {
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(5000);
    const body = await page.locator('body').innerText();
    entries.push({ url, finalUrl: page.url(), status: response?.status(), title: await page.title(),
      accessedAt: new Date().toISOString(), visibleCharacters: body.length,
      relevantTerms: ['surface', 'container', 'corner', 'motion', 'token'].filter(t => body.toLowerCase().includes(t)),
      headingExcerpts: await page.locator('h1,h2,h3').allTextContents(), revision: 'live official web page; no immutable revision exposed' });
  } catch (error) { entries.push({url, accessedAt:new Date().toISOString(), error:String(error)}); }
}
await writeFile(`${dir}source-access-control.json`,JSON.stringify(entries,null,2));
await browser.close();
