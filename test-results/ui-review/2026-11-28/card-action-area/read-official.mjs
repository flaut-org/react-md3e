import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const dir = 'test-results/ui-review/2026-11-28/card-action-area';
await mkdir(`${dir}/source-local`, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const rows = [];
for (const section of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/cards/${section}`;
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(5500);
    const body = await page.locator('body').innerText();
    await writeFile(`${dir}/source-local/md3-${section}.txt`, body);
    const keywords = body.split('\n').filter((line) => /action|interact|focus|press|hover|disabled|click|touch|button|link|accessib|card/i.test(line));
    rows.push({ url, accessedAt: new Date().toISOString(), status: response?.status(), title: await page.title(), chars: body.length, relevantHeadings: keywords.slice(0, 32), revision: 'No version identifier visible; live official web page', contentPath: `${dir}/source-local/md3-${section}.txt` });
  } catch (error) {
    rows.push({ url, accessedAt: new Date().toISOString(), error: String(error) });
  }
}
await browser.close();
await writeFile(`${dir}/source-access-control.json`, JSON.stringify(rows, null, 2));
console.log(JSON.stringify(rows.map(({ contentPath, ...rest }) => rest), null, 2));
