import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const dir = new URL('./', import.meta.url).pathname;
await mkdir(dir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const sources = [];
for (const tab of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/dialogs/${tab}`;
  const failures = [];
  page.on('requestfailed', (request) => failures.push({ url: request.url(), error: request.failure() }));
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.body.innerText.length > 2000, null, { timeout: 30000 });
  await page.waitForTimeout(2000);
  const data = await page.evaluate(() => ({
    title: document.title,
    url: location.href,
    bodyChars: document.body.innerText.length,
    headings: Array.from(document.querySelectorAll('h1,h2,h3')).map((node) => node.textContent),
    actionExcerpts: document.body.innerText.split('\n').filter((line) => /action|button|stack|wrap|dismiss|confirm|8dp|24dp|bottom/i.test(line)).slice(0, 50),
  }));
  sources.push({ accessedAt: new Date().toISOString(), requestedUrl: url, status: response.status(), ...data, failedRequests: failures });
  await page.screenshot({ path: `${dir}official-${tab}.png` });
}
await writeFile(`${dir}official-source-access.json`, JSON.stringify({ browser: browser.version(), sources }, null, 2));
await browser.close();
console.log(JSON.stringify(sources, null, 2));
