import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';

const dir = new URL('.', import.meta.url);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const metadata = [];
try {
  for (const part of ['specs', 'guidelines', 'accessibility']) {
    const url = `https://m3.material.io/components/menus/${part}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(5500);
    const body = await page.locator('body').innerText();
    await writeFile(new URL(`source-local/md3-${part}.txt`, dir), body);
    metadata.push({ url, status: response.status(), accessedAt: new Date().toISOString(), title: await page.title(), visibleBodyCharacters: body.length, mentions: body.split('\n').filter(x => /radio|check|selected|disabled|48|44|14|20|16|support|target|focus|menu item|label/i.test(x)).slice(0, 40) });
  }
} finally {
  await browser.close();
}
await writeFile(new URL('source-access-control.json', dir), JSON.stringify(metadata, null, 2));
console.log(JSON.stringify(metadata, null, 2));
