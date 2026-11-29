import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const dir = new URL('./', import.meta.url).pathname;
await mkdir(`${dir}source-local`, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
const entries = [];
try {
  for (const section of ['overview', 'specs', 'guidelines', 'accessibility']) {
    const url = `https://m3.material.io/components/menus/${section}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForFunction(() => document.body.innerText.length > 1200, { timeout: 30000 });
    await page.waitForTimeout(1400);
    const body = await page.locator('body').innerText();
    await writeFile(`${dir}source-local/m3-${section}.txt`, body);
    const lines = body.split('\n').map((line) => line.trim()).filter(Boolean);
    const relevant = lines.filter((line) => /select|radio|group|label|disabled|keyboard|gap|check|contrast|menu item|expressive|2025/i.test(line));
    const item = { url, status: response.status(), accessedAt: new Date().toISOString(), title: await page.title(), chars: body.length };
    entries.push(item);
    console.log(JSON.stringify({ ...item, relevant: relevant.slice(0, 55) }));
  }
  const url = 'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt';
  const r = await fetch(url);
  const body = await r.text();
  await writeFile(`${dir}source-local/MenuTokens.kt`, body);
  entries.push({ url, status: r.status, accessedAt: new Date().toISOString(), revision: '33b3d2d28722bf91670634ab0e707192330de497', note: 'Android Compose baseline menu tokens; group web semantics derive separately.' });
  await writeFile(`${dir}source-access-control.json`, JSON.stringify(entries, null, 2));
} finally {
  await browser.close();
}
