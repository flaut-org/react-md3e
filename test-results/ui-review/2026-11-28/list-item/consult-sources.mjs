import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const out = 'test-results/ui-review/2026-11-28/list-item/raw/';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const result = [];
for (const section of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/lists/${section}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => document.body.innerText.includes('Lists') && document.body.innerText.length > 1800, { timeout: 30000 });
  await page.waitForTimeout(3000);
  const body = await page.locator('body').innerText();
  await writeFile(`${out}official-${section}-local.txt`, body);
  result.push({ url, status: response.status(), title: await page.title(), accessedAt: new Date().toISOString(), bodyLength: body.length, headings: await page.locator('h1,h2,h3,h4').allTextContents() });
}
const androidUrl = 'https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ListTokens.kt';
const response = await fetch(androidUrl);
const body = await response.text();
await writeFile(`${out}androidx-list-tokens-local.kt`, body);
result.push({ url: androidUrl, status: response.status, accessedAt: new Date().toISOString(), version: body.match(/VERSION: .*/)?.[0], relevantTokenLines: body.split('\n').filter((line) => /Height|Space|Width|Color|Shape/.test(line)).length });
await writeFile(`${out}source-access.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
await browser.close();
