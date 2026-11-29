import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const base = new URL('./', import.meta.url);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const sources = [];

for (const part of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/cards/${part}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(6000);
  const body = await page.locator('body').innerText();
  const headings = await page.locator('h1,h2,h3,h4').allTextContents();
  const lines = body.split('\n').map((line) => line.trim()).filter(Boolean);
  const relevant = lines.filter((line) => /media|image|contain|anatomy|aspect|16:9|1:1|video|alternative|screen reader/i.test(line));
  await writeFile(new URL(`source-local/md3-cards-${part}.txt`, base), body);
  sources.push({ url, status: response?.status(), accessedAt: new Date().toISOString(), title: await page.title(), headings, relevantExcerpts: relevant.join(' ').split(/\s+/).slice(0, 125).join(' '), localFullBody: `source-local/md3-cards-${part}.txt` });
}

await writeFile(new URL('source-access-control.json', base), JSON.stringify({ browser: browser.version(), sources }, null, 2));
await browser.close();
