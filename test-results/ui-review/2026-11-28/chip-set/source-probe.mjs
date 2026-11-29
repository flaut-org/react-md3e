import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const dir = new URL('./', import.meta.url);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const sources = [];
try {
  for (const tab of ['overview', 'specs', 'guidelines']) {
    const url = `https://m3.material.io/components/chips/${tab}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(5000);
    const body = await page.locator('body').innerText();
    await writeFile(new URL(`source-local/md3-${tab}.txt`, dir), body);
    sources.push({ url, accessedAt: new Date().toISOString(), status: response.status(), title: await page.title(), bodyLength: body.length, hasChipText: body.includes('chip'), localOnly: `source-local/md3-${tab}.txt` });
  }
  for (const [file, url] of [
    ['material-web-chip.md', 'https://raw.githubusercontent.com/material-components/material-web/875a8b6b8827de2efdd51fc0c387c90b9954404a/docs/components/chip.md'],
    ['androidx-Chip.kt', 'https://raw.githubusercontent.com/androidx/androidx/4d63fdedaa182525b5db9d25976cfd638d2ec35b/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Chip.kt'],
  ]) {
    const response = await page.request.get(url);
    const body = await response.text();
    await writeFile(new URL(`source-local/${file}`, dir), body);
    sources.push({ url, accessedAt: new Date().toISOString(), status: response.status(), bodyLength: body.length, localOnly: `source-local/${file}` });
  }
  await writeFile(new URL('source-access-control.json', dir), JSON.stringify({ recordedAt: new Date().toISOString(), browser: browser.version(), sources }, null, 2));
} finally {
  await browser.close();
}
