import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const root = 'test-results/ui-review/2026-11-28/button-group-button';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const results = [];
for (const path of ['specs', 'guidelines', 'overview']) {
  const url = `https://m3.material.io/components/button-groups/${path}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(6000);
  const body = await page.locator('body').innerText();
  await writeFile(`${root}/source-local/md3-${path}.txt`, body);
  results.push({ url, status: response?.status(), title: await page.title(), accessedAt: new Date().toISOString(), bodyCharacters: body.length, headings: await page.locator('h1,h2,h3').allTextContents(), textSavedLocalOnly: `${root}/source-local/md3-${path}.txt` });
}
await writeFile(`${root}/source-access-control.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results));
await browser.close();
