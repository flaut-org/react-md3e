import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const out = resolve('test-results/ui-review/2026-11-28/checkbox');
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const data = { accessedAt: new Date().toISOString(), browser: browser.version(), sources: [] };
for (const url of [
  'https://m3.material.io/components/checkbox/overview',
  'https://m3.material.io/components/checkbox/specs',
  'https://m3.material.io/components/checkbox/guidelines',
  'https://m3.material.io/components/checkbox/accessibility',
]) {
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(4000);
  const text = await page.locator('body').innerText();
  const links = await page.locator('a').evaluateAll((elements) => elements.map((el) => ({ text: el.textContent, href: el.href })).filter((x) => /checkbox|spec|accessib|state|guideline/i.test(`${x.text} ${x.href}`)));
  const headings = await page.locator('h1,h2,h3,h4').allTextContents();
  data.sources.push({ url, status: response?.status(), finalUrl: page.url(), title: await page.title(), bodyChars: text.length, headings, links, relevantExcerpts: text.split('\n').filter((line) => /checkbox|select|indeterminate|target|container|state|48|40|18|label|touch|keyboard|focus|error|disabled/i.test(line)).slice(0, 65) });
}
await writeFile(resolve(out, 'source-access.json'), JSON.stringify(data, null, 2));
await browser.close();
console.log(JSON.stringify(data, null, 2));
