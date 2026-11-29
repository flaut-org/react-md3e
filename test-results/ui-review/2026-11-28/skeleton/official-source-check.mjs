import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const root = 'test-results/ui-review/2026-11-28/skeleton';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
const rows = [];
for (const url of ['https://m3.material.io/components', 'https://m3.material.io/components/progress-indicators/guidelines']) {
  const failures = [];
  const onFailure = (request) => failures.push({ url: request.url(), failure: request.failure()?.errorText });
  page.on('requestfailed', onFailure);
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1800);
  const body = await page.locator('body').innerText();
  const row = { url, finalUrl: page.url(), status: response.status(), accessedAt: new Date().toISOString(), title: await page.title(), bodyCharacters: body.length, skeletonMentions: body.match(/.{0,90}skeleton.{0,160}/gi) ?? [], loadingMentions: body.match(/.{0,80}(placeholder|loading).{0,160}/gi) ?? [], headings: await page.locator('h1,h2,h3').allInnerTexts(), failures };
  rows.push(row);
  if (url.endsWith('/components')) {
    await page.screenshot({ path: `${root}/images/official-md3-catalog.png`, fullPage: true });
  }
  page.off('requestfailed', onFailure);
}
await writeFile(`${root}/raw/official-source-check.json`, JSON.stringify(rows, null, 2));
await browser.close();
console.log(JSON.stringify(rows, null, 2));
