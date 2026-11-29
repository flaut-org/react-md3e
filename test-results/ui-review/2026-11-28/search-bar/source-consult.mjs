import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const dir = new URL('./', import.meta.url);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
const records = [];
for (const suffix of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/search/${suffix}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(6500);
  const body = await page.locator('body').innerText();
  await writeFile(new URL(`source-local/md3-${suffix}.txt`, dir), body);
  records.push({ url, accessedAt: new Date().toISOString(), status: response?.status(), title: await page.title(), bodyCharacters: body.length, headings: await page.locator('h1,h2,h3').allTextContents(), access: body.length > 1000 ? 'rendered in real Chromium' : 'incomplete', revision: 'live undated MD3 site', localOnly: `source-local/md3-${suffix}.txt` });
}
const pinned = 'https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SearchBar.kt';
const response = await fetch(pinned);
const body = await response.text();
await writeFile(new URL('source-local/SearchBar.kt', dir), body);
records.push({ url: pinned, status: response.status, accessedAt: new Date().toISOString(), revision: '89d9aa6a5b9fc6e4847002be42f3c6891b091c9e', bytes: body.length, access: response.ok ? 'HTTPS accessed' : 'failed', localOnly: 'source-local/SearchBar.kt' });
await writeFile(new URL('source-access-control.json', dir), JSON.stringify(records, null, 2));
console.log(JSON.stringify(records, null, 2));
await browser.close();
