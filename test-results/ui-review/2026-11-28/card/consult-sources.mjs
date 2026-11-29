import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const root = 'test-results/ui-review/2026-11-28/card';
await mkdir(`${root}/source-local`, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
const access = [];
for (const section of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/cards/${section}`;
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const body = await page.locator('body').innerText();
  await writeFile(`${root}/source-local/md3-${section}.txt`, body);
  access.push({ url, status: response?.status(), title: await page.title(), accessedAt: new Date().toISOString(), chars: body.length, headings: await page.locator('h1,h2,h3').allTextContents() });
}
for (const type of ['Filled', 'Elevated', 'Outlined']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${type}CardTokens.kt`;
  const response = await fetch(url);
  const text = await response.text();
  await writeFile(`${root}/source-local/${type}CardTokens.kt`, text);
  access.push({ url, status: response.status, accessedAt: new Date().toISOString(), chars: text.length, revision: '89d9aa6a5b9fc6e4847002be42f3c6891b091c9e' });
}
await browser.close();
await writeFile(`${root}/source-access.json`, JSON.stringify(access, null, 2));
console.log(JSON.stringify(access));
