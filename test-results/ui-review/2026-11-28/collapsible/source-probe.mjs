import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/collapsible');
await mkdir(path.join(dir, 'source-local'), { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const urls = [
  ['md-motion', 'https://m3.material.io/styles/motion/overview/how-it-works'],
  ['md-motion-specs', 'https://m3.material.io/styles/motion/overview/specs'],
  ['md-components', 'https://m3.material.io/components'],
  ['wai-disclosure', 'https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/'],
  ['base-collapsible', 'https://base-ui.com/react/components/collapsible'],
];
const data = [];
for (const [name, url] of urls) {
  const accessedAt = new Date().toISOString();
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 });
    await page.waitForTimeout(6000);
    const body = await page.locator('body').innerText();
    await writeFile(path.join(dir, 'source-local', `${name}.txt`), body);
    const headings = await page.locator('h1,h2,h3').allTextContents();
    const related = body.split('\n').filter((x) => /spring|spatial|effects|overshoot|height|reduc|scheme|button|Enter|Space|disabled|keepMounted/i.test(x));
    data.push({ name, url, finalUrl: page.url(), status: response?.status(), title: await page.title(), bodyCharacters: body.length, headings, relevantTermsCount: related.length, accessedAt, fullBodyLocalOnly: `source-local/${name}.txt` });
    console.log(JSON.stringify({ name, status: response?.status(), title: await page.title(), bodyCharacters: body.length, headings, excerpts: related.slice(0, 12).map((x) => x.slice(0, 280)) }));
  } catch (error) {
    data.push({ name, url, accessedAt, error: String(error) });
  }
}
await writeFile(path.join(dir, 'source-access-control.json'), JSON.stringify(data, null, 2));
await browser.close();
