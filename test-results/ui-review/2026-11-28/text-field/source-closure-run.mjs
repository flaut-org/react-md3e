import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/text-field');
const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
const records = [];
const start = new Date().toISOString();

for (const slug of ['overview', 'specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/text-fields/${slug}`;
  const errors = [];
  let response;
  try {
    response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => {
      const title = [...document.querySelectorAll('h1')].some((node) => /Text fields/i.test(node.textContent));
      const article = document.querySelector('main');
      return title && article && article.innerText.length > 600;
    }, { timeout: 20000 });
  } catch (error) {
    errors.push(error.message);
  }
  const details = await page.evaluate(() => ({
    finalURL: location.href,
    title: document.title,
    h1: [...document.querySelectorAll('h1')].map((node) => node.textContent),
    articleChars: document.querySelector('main')?.innerText.length ?? 0,
    body: document.body.innerText,
    article: document.querySelector('main')?.innerText ?? '',
    headings: [...document.querySelectorAll('main h2, main h3, article h2, article h3')].map((node) => node.textContent),
    relevantLinks: [...document.querySelectorAll('a[href]')].filter((node) => /text-fields\/(specs|guidelines|accessibility|overview)/.test(node.href)).map((node) => ({ label: node.innerText, href: node.href })),
  }));
  await fs.writeFile(path.join(dir, `official-md3-text-fields-${slug}.txt`), details.article || details.body);
  records.push({ url, status: response?.status() ?? null, accessdate: new Date().toISOString(), ...details, body: undefined, article: undefined, errors });
}
await context.close();
await browser.close();

for (const variant of ['Outlined', 'Filled']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${variant}TextFieldTokens.kt`;
  try {
    const response = await fetch(url);
    const body = await response.text();
    await fs.writeFile(path.join(dir, `official-${variant.toLowerCase()}-text-field-tokens.kt`), body);
    records.push({ url, finalURL: response.url, status: response.status, accessdate: new Date().toISOString(), contentType: response.headers.get('content-type'), chars: body.length, sourceKind: 'versioned AndroidX token source', errors: [] });
  } catch (error) {
    records.push({ url, status: null, accessdate: new Date().toISOString(), errors: [error.message] });
  }
}
await fs.writeFile(path.join(dir, 'official-source-control-raw.json'), JSON.stringify({ start, finished: new Date().toISOString(), browser: 'Chromium', records }, null, 2));
console.log(JSON.stringify(records, null, 2));
