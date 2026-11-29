import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const browser = await chromium.launch(); const page = await browser.newPage();
const out = { start: new Date().toISOString(), method: 'Real official in-site component article link clicks after loaded overview, then article-specific heading/content waits.', records: [] };
const response = await page.goto('https://m3.material.io/components/text-fields/overview', { waitUntil: 'domcontentloaded' });
await page.locator('main h2').first().waitFor();
out.initialStatus = response.status();
for (const [slug, phrase] of [['specs', 'Filled text field measurements'], ['guidelines', 'Supporting text & character counter'], ['accessibility', 'Keyboard navigation']]) {
  const link = page.locator(`a[href*="/components/text-fields/${slug}"]`).first();
  const clickedHref = await link.getAttribute('href'); await link.click();
  await page.waitForURL(`**/components/text-fields/${slug}`);
  await page.waitForFunction((phrase) => document.querySelector('main')?.innerText.includes(phrase), phrase);
  out.records.push({ url: `https://m3.material.io/components/text-fields/${slug}`, clickedHref, finalURL: page.url(), accessdate: new Date().toISOString(), articleReady: true, requiredSection: phrase, chars: await page.locator('main').innerText().then((text) => text.length) });
}
await browser.close(); out.finished = new Date().toISOString();
await writeFile(path.resolve('test-results/ui-review/2026-11-28/text-field/official-link-control.json'), JSON.stringify(out, null, 2)); console.log(JSON.stringify(out, null, 2));
