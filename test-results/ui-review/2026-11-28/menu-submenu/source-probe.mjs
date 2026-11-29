import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const dir = new URL('./', import.meta.url);
const browser = await chromium.launch({ headless: true });
const rows = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  for (const tab of ['overview', 'specs', 'guidelines', 'accessibility']) {
    const url = `https://m3.material.io/components/menus/${tab}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(6000);
    const body = await page.locator('body').innerText();
    await writeFile(new URL(`source-local/md3-${tab}.txt`, dir), body);
    rows.push({ url, status: response?.status(), title: await page.title(), bodyLength: body.length,
      accessedAt: new Date().toISOString(), headings: await page.locator('h1,h2,h3').allTextContents(),
      relevant: body.split('\n').filter(x => /submenu|cascad|keyboard|arrow|48|44|112|280|gap|November|2025/i.test(x)).slice(0, 22) });
  }
  const url = 'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt';
  const response = await page.request.get(url);
  const source = await response.text();
  await writeFile(new URL('source-local/AndroidX-Menu.kt', dir), source);
  rows.push({ url, status: response.status(), bytes: source.length, accessedAt: new Date().toISOString(),
    note: 'Pinned AndroidX platform reference; public library vertical unfold is an explicit web adaptation.' });
  await writeFile(new URL('source-access-control.json', dir), JSON.stringify(rows, null, 2));
  console.log(JSON.stringify(rows, null, 2));
} finally { await browser.close(); }
