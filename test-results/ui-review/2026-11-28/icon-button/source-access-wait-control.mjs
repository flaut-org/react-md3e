import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
const base = path.resolve('test-results/ui-review/2026-11-28/icon-button');
const first = JSON.parse(await fs.readFile(path.join(base, 'source-access-review-local.json'), 'utf8'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
const results = [];
for (const section of ['guidelines', 'accessibility']) {
  const source = first.controls.find(item => item.source === section);
  const started = Date.now();
  const failedRequests = [];
  page.on('requestfailed', request => failedRequests.push({ url: request.url(), error: request.failure()?.errorText }));
  const response = await page.goto(source.requestedURL, { timeout: 25000, waitUntil: 'domcontentloaded' });
  let contentWaitError = null;
  try {
    await page.waitForFunction(() => document.body.innerText.includes('Icon buttons') && document.body.innerText.includes('On this page'), null, { timeout: 30000 });
  } catch (error) { contentWaitError = String(error); }
  await page.waitForTimeout(500);
  const text = await page.locator('body').innerText();
  const reference = `official-${section}-wait-control.txt`;
  await fs.writeFile(path.join(base, reference), text);
  const image = `official-${section}-wait-control.png`;
  await page.screenshot({ path: path.join(base, image), animations: 'allow' });
  results.push({ source: section, requestedURL: source.requestedURL, status: response.status(), finalURL: page.url(), accessedAt: new Date().toISOString(), elapsedMs: Date.now() - started, discoveredVia: source.discoveredVia, linkText: source.linkText, bodyCharacters: text.length, articleRendered: text.includes('Icon buttons') && text.includes('On this page'), contentWaitError, failedRequests, localReferenceArtifact: reference, localImage: image });
}
await browser.close();
await fs.writeFile(path.join(base, 'official-source-wait-control.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results));
