import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const root = new URL('./', import.meta.url).pathname;
await mkdir(`${root}raw`, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const output = { startedAt: new Date().toISOString(), purpose: 'Official-source consultation before library UI observation', pages: [] };
for (const section of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/dialogs/${section}`;
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(6500);
    const text = await page.locator('body').innerText();
    const lines = text.split('\n');
    const excerpts = lines.flatMap((line, index) => /support|body|description|read|content|font|screen reader|dialog|text/i.test(line) ? [{ line: index + 1, text: line }] : []).slice(0, 95);
    output.pages.push({ url, finalUrl: page.url(), status: response.status(), title: await page.title(), chars: text.length, accessedAt: new Date().toISOString(), excerpts });
    await writeFile(`${root}raw/official-${section}-local.txt`, text);
  } catch (error) {
    output.pages.push({ url, accessedAt: new Date().toISOString(), error: String(error) });
  }
}
await browser.close();
await writeFile(`${root}raw/official-access.json`, JSON.stringify(output, null, 2));
console.log(JSON.stringify(output, null, 2));
