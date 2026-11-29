import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const out = path.resolve('test-results/ui-review/2026-11-28/dialog-title');
await mkdir(path.join(out, 'raw'), { recursive: true });
await mkdir(path.join(out, 'images'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const results = [];
for (const section of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/dialogs/${section}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(6000);
  const body = await page.locator('body').innerText();
  await writeFile(path.join(out, 'raw', `official-${section}-local-source.txt`), body);
  const interesting = body.split('\n').filter((line, index, all) => /headline|title|icon|typography|24|16|full.screen|focus/i.test(line) || (index && /headline|title|icon|typography/i.test(all[index - 1])));
  results.push({ accessedAt: new Date().toISOString(), url: page.url(), status: response.status(), title: await page.title(), bodyCharacters: body.length, relevantLines: interesting.slice(0, 90) });
  await page.screenshot({ path: path.join(out, 'images', `official-${section}.png`) });
}
await writeFile(path.join(out, 'raw', 'official-access.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
await browser.close();
const tokenUrl = 'https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DialogTokens.kt';
const response = await fetch(tokenUrl);
const text = await response.text();
await writeFile(path.join(out, 'raw', 'androidx-dialog-tokens-local-source.txt'), text);
console.log(JSON.stringify({ tokenUrl, status: response.status, accessedAt: new Date().toISOString(), tokenLines: text.split('\n').filter((line) => /Headline|Icon/.test(line)) }));
