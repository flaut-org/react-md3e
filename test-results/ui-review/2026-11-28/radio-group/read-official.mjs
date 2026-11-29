import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const dir = new URL('./references/', import.meta.url);
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ ignoreHTTPSErrors: true });
const results = [];
for (const section of ['overview', 'guidelines', 'specs', 'accessibility']) {
  const page = await context.newPage();
  const url = `https://m3.material.io/components/radio-button/${section}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(6500);
  const body = await page.locator('body').innerText();
  // Local consultation only; public findings will paraphrase and link the original source.
  await writeFile(new URL(`md3-${section}-local.txt`, dir), body);
  results.push({ url: page.url(), status: response?.status(), title: await page.title(), accessedAt: new Date().toISOString(), bodyLength: body.length, excerpt: body.slice(0, 250), headings: await page.locator('h1,h2,h3,h4').allTextContents() });
  await page.close();
}
await writeFile(new URL('source-access.json', dir), JSON.stringify({ browser: browser.version(), results }, null, 2));
console.log(JSON.stringify(results));
await browser.close();
