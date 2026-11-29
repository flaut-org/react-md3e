import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const dir = new URL('../', import.meta.url);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const results = [];
for (const part of ['overview', 'specs', 'guidelines']) {
  const url = `https://m3.material.io/components/chips/${part}`;
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(6000);
    const content = await page.locator('body').innerText();
    await writeFile(new URL(`source-local/md3-${part}.txt`, dir), content);
    results.push({ url, accessedAt: new Date().toISOString(), status: response.status(), title: await page.title(), characters: content.length, path: `source-local/md3-${part}.txt` });
  } catch (error) {
    results.push({ url, accessedAt: new Date().toISOString(), error: String(error) });
  }
}
await browser.close();
const revision = '4d63fdedaa182525b5db9d25976cfd638d2ec35b';
for (const name of ['AssistChipTokens', 'FilterChipTokens', 'InputChipTokens', 'SuggestionChipTokens', 'ChipsTokens']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${name}.kt`;
  try {
    const response = await fetch(url);
    const content = await response.text();
    await writeFile(new URL(`source-local/${name}.kt`, dir), content);
    results.push({ url, revision, status: response.status, accessedAt: new Date().toISOString(), path: `source-local/${name}.kt` });
  } catch (error) {
    results.push({ url, revision, accessedAt: new Date().toISOString(), error: String(error) });
  }
}
await writeFile(new URL('source-access-control.json', dir), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
