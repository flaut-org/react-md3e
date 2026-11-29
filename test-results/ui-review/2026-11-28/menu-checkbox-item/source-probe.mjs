import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const root = new URL('./', import.meta.url);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const metadata = [];
try {
  for (const part of ['overview', 'specs', 'guidelines', 'accessibility']) {
    const url = `https://m3.material.io/components/menus/${part}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(3500);
    const body = await page.locator('body').innerText();
    await writeFile(new URL(`source-local/md3-${part}.txt`, root), body);
    metadata.push({ url, accessedAt: new Date().toISOString(), status: response?.status(), title: await page.title(), bodyCharacters: body.length, relevantHeadings: body.split('\n').filter(x => /check|select|disabl|support|density|spacing|target|state|2025|20px|48|44|label/i.test(x)).slice(0, 40) });
  }
} finally { await browser.close(); }
await writeFile(new URL('source-access-control.json', root), JSON.stringify(metadata, null, 2));
console.log(JSON.stringify(metadata, null, 2));
