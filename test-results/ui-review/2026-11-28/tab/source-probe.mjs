import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/tab');
await mkdir(path.join(dir, 'source-local'), { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  for (const section of ['specs', 'guidelines', 'accessibility']) {
    const url = `https://m3.material.io/components/tabs/${section}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForFunction(() => document.body.innerText.length > 1800, { timeout: 30000 });
    await page.waitForTimeout(1800);
    const content = await page.locator('body').innerText();
    await writeFile(path.join(dir, 'source-local', `md3-${section}.txt`), content);
    results.push({ url, actualUrl: page.url(), status: response.status(), title: await page.title(), accessedAt: new Date().toISOString(), revision: 'living page; no immutable revision exposed', visibleCharacters: content.length });
  }
} finally {
  await browser.close();
}
const revision = '009564af4f3f92df06e213711cb5327ceabc4e47';
for (const file of ['PrimaryNavigationTabTokens.kt', 'SecondaryNavigationTabTokens.kt']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${file}`;
  const response = await fetch(url);
  await writeFile(path.join(dir, 'source-local', file), await response.text());
  results.push({ url, status: response.status, revision, accessedAt: new Date().toISOString(), source: file });
}
await writeFile(path.join(dir, 'source-access-control.json'), JSON.stringify(results, null, 2));
process.stdout.write(JSON.stringify(results, null, 2));
