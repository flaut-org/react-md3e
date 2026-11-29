import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = new URL('../', import.meta.url).pathname;
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const rows = [];
for (const section of ['overview', 'specs', 'guidelines']) {
  const url = `https://m3.material.io/components/button-groups/${section}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(6500);
  const body = await page.locator('body').innerText();
  await writeFile(`${dir}source-local/md3-${section}.txt`, body);
  await page.screenshot({ path: `${dir}source-local/md3-${section}.png`, fullPage: true });
  const metadata = { url: page.url(), status: response?.status(), title: await page.title(), accessedAt: new Date().toISOString(), visibleBodyCharacters: body.length,
    links: await page.locator('a[href]').evaluateAll(nodes => nodes.map(n => ({ text: n.textContent?.trim(), href: n.href })).filter(r => /button|group|motion/i.test(r.text || ''))) };
  rows.push(metadata);
  console.log(JSON.stringify(metadata));
}
await writeFile(`${dir}source-access-control.json`, JSON.stringify(rows, null, 2));
await browser.close();
