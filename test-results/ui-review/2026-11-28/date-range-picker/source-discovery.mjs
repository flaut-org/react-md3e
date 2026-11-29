import { chromium } from 'playwright';
import fs from 'node:fs/promises';

const dir = 'test-results/ui-review/2026-11-28/date-range-picker';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const output = [];
for (const suffix of ['overview', 'guidelines', 'specs', 'accessibility']) {
  const url = `https://m3.material.io/components/date-pickers/${suffix}`;
  const failures = [];
  page.on('requestfailed', (r) => failures.push({ url: r.url(), error: r.failure() }));
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(6000);
    const text = await page.locator('body').innerText();
    await fs.writeFile(`${dir}/source-local/official-${suffix}.txt`, text);
    output.push({ url, accessedAt: new Date().toISOString(), status: response?.status(), finalUrl: page.url(), title: await page.title(), characters: text.length, headings: await page.locator('h1,h2,h3').allTextContents(), failures });
  } catch (e) {
    output.push({ url, accessedAt: new Date().toISOString(), error: String(e), failures });
  }
}
await fs.writeFile(`${dir}/source-access-control.json`, JSON.stringify({ browser: browser.version(), references: output }, null, 2));
await browser.close();
