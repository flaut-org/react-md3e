import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = new URL('./', import.meta.url);
const local = new URL('./source-local/', dir);
await mkdir(local, { recursive: true });
const metadata = { accessedAt: new Date().toISOString(), sources: [] };
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  for (const section of ['overview', 'specs', 'guidelines', 'accessibility']) {
    const url = `https://m3.material.io/components/tabs/${section}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(6000);
    const body = await page.locator('body').innerText();
    await writeFile(new URL(`md3-${section}.txt`, local), body);
    metadata.sources.push({ url, status: response.status(), title: await page.title(), chars: body.length, localOnly: `source-local/md3-${section}.txt`, revision: 'living page; no immutable revision exposed' });
  }
} finally { await browser.close(); }
const rev = '009564af4f3f92df06e213711cb5327ceabc4e47';
for (const name of ['PrimaryNavigationTabTokens', 'SecondaryNavigationTabTokens']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/${rev}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${name}.kt`;
  const response = await fetch(url);
  const body = await response.text();
  await writeFile(new URL(`${name}.kt`, local), body);
  metadata.sources.push({ url, status: response.status, revision: rev, chars: body.length, localOnly: `source-local/${name}.kt` });
}
await writeFile(new URL('source-access-control.json', dir), JSON.stringify(metadata, null, 2));
console.log(JSON.stringify(metadata, null, 2));
