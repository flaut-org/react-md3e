import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const root = 'test-results/ui-review/2026-11-28/dialog-content';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const rows = [];

for (const tab of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/dialogs/${tab}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(5500);
  const body = await page.locator('body').innerText();
  await writeFile(`${root}/raw/official-${tab}-body.txt`, body);
  const relevant = body.split('\n').filter((line, index, lines) => /scroll|content|padding|divider|24|16|body|text|full.screen/i.test(line)).slice(0, 45);
  rows.push({ accessedAt: new Date().toISOString(), url: page.url(), requestedUrl: url, status: response.status(), title: await page.title(), bodyCharacters: body.length, relevant });
}

await browser.close();

const tokenUrl = 'https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DialogTokens.kt';
const tokenResponse = await fetch(tokenUrl);
const tokenText = await tokenResponse.text();
await writeFile(`${root}/raw/androidx-dialogtokens.kt`, tokenText);
rows.push({ accessedAt: new Date().toISOString(), url: tokenUrl, status: tokenResponse.status, relevant: tokenText.split('\n').filter((line) => /SupportingText|Container|Headline|version/i.test(line)) });
await writeFile(`${root}/raw/reference-access.json`, JSON.stringify(rows, null, 2));
console.log(JSON.stringify(rows, null, 2));
