import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const directory = path.resolve('test-results/ui-review/2026-11-28/extended-fab');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const startedAt = new Date().toISOString();
const failedRequests = [];
page.on('requestfailed', (request) => failedRequests.push({ url: request.url(), reason: request.failure()?.errorText }));
const specsUrl = 'https://m3.material.io/components/extended-fab/specs';
const response = await page.goto(specsUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.waitForFunction(() => document.body.innerText.includes('Baseline extended FAB'), { timeout: 20000 });
const link = page.getByRole('tab', { name: 'Accessibility', exact: true });
await link.waitFor();
const linkHref = await link.getAttribute('href');
const requestedUrl = await link.evaluate((node) => node.href);
const navigation = [];
page.on('response', (r) => { if (r.request().isNavigationRequest()) { navigation.push({ url: r.url(), status: r.status() }); } });
await link.click();
await page.waitForURL(requestedUrl, { timeout: 20000 });
await page.waitForTimeout(2200);
let body = await page.locator('body').innerText();
for (let attempt = 0; attempt < 3; attempt += 1) {
  await page.waitForTimeout(400);
  const next = await page.locator('body').innerText();
  if (next === body) { break; }
  body = next;
}
await writeFile(path.join(directory, 'official-accessibility-2026-11-28.txt'), body);
const headings = await page.locator('h1,h2,h3,h4').evaluateAll((nodes) => nodes.map((node) => ({ text: node.textContent, y: node.getBoundingClientRect().y })));
const target = page.getByText('Label text', { exact: true }).last();
if (await target.count()) {
  await target.scrollIntoViewIfNeeded();
} else {
  await page.evaluate(() => window.scrollTo(0, 450));
}
await page.screenshot({ path: path.join(directory, 'official-accessibility-crop.png') });
const metadata = {
  startedAt, completedAt: new Date().toISOString(), engine: 'Chromium ' + browser.version(), method: 'Actual browser; followed the component Specs page Accessibility link; stable rendered DOM; no component implementation loaded.',
  navigatedFrom: { url: specsUrl, finalUrl: specsUrl, status: response?.status(), purpose: 'Read the actual link only; prior successful Specs content review is reused.' },
  requestedUrl, linkHref, httpStatus: (await page.request.get(requestedUrl)).status(), finalUrl: page.url(), title: await page.title(), navigationResponses: navigation,
  renderingStatus: body.length > 1000 && !body.trim().startsWith('This website requires JavaScript.') ? 'RENDERED' : 'UNVERIFIED',
  visibleBodyCharacters: body.length, headings, failedRequests,
};
await writeFile(path.join(directory, 'official-accessibility-access-metadata.json'), JSON.stringify(metadata, null, 2));
console.log(JSON.stringify(metadata, null, 2));
console.log(body);
await browser.close();
