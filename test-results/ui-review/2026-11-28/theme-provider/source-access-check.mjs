import { chromium } from '@playwright/test';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const dir = path.dirname(new URL(import.meta.url).pathname);
const local = path.join(dir, 'source-local');
await mkdir(local, { recursive: true });
const browser = await chromium.launch({ headless: true });
const output = { accessStartedAt: new Date().toISOString(), browser: browser.version(), pages: [], pinnedReferences: [] };
const urls = [
  ['roles', 'https://m3.material.io/styles/color/roles'],
  ['color-overview', 'https://m3.material.io/styles/color/overview'],
  ['theme-builder', 'https://m3.material.io/blog/material-theme-builder'],
];
for (const [key, exactURL] of urls) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const row = { key, exactURL, accessStartedAt: new Date().toISOString(), failedRequests: [], consoleErrors: [] };
  page.on('requestfailed', (request) => { row.failedRequests.push({ url: request.url().split('?')[0], error: request.failure()?.errorText }); });
  page.on('pageerror', (error) => row.consoleErrors.push(String(error)));
  try {
    const response = await page.goto(exactURL, { waitUntil: 'domcontentloaded', timeout: 45000 });
    row.status = response?.status() ?? null;
    await page.waitForFunction(() => {
      const body = document.body?.innerText || '';
      const main = document.querySelector('main')?.textContent || '';
      return body.length > 1700 && main.length > 600 && !/This website requires JavaScript\./.test(body);
    }, { timeout: 20000 });
    row.articleReadyAt = new Date().toISOString();
    row.title = await page.title();
    row.finalURL = page.url();
    const documentInfo = await page.evaluate(() => {
      const main = document.querySelector('main') || document.body;
      const article = main.querySelector('article') || main;
      const body = document.body.innerText;
      return {
        body,
        articleText: article.innerText,
        headings: Array.from(main.querySelectorAll('h1,h2,h3')).map((node) => node.textContent.trim()),
        tabs: Array.from(document.querySelectorAll('[role="tab"]')).map((node) => ({ text: node.textContent.trim(), selected: node.getAttribute('aria-selected') })),
        links: Array.from(main.querySelectorAll('a[href]')).map((node) => ({ text: node.textContent.trim(), href: node.href })).filter((link) => link.text && /color|scheme|theme|role|token/i.test(link.text)),
        dates: Array.from(document.querySelectorAll('time,[datetime]')).map((node) => ({ text: node.textContent, date: node.getAttribute('datetime') })),
      };
    });
    row.bodyCharacters = documentInfo.body.length;
    row.articleCharacters = documentInfo.articleText.length;
    row.headings = documentInfo.headings;
    row.tabs = documentInfo.tabs;
    row.links = documentInfo.links;
    row.dates = documentInfo.dates;
    row.contentSha256 = createHash('sha256').update(documentInfo.articleText).digest('hex');
    row.revision = null;
    row.revisionNote = 'Live official page; no commit or revision exposed by rendered article metadata.';
    row.access = 'rendered guideline article available in real Chromium';
    await writeFile(path.join(local, `${key}.txt`), documentInfo.articleText);
    row.localFullText = `source-local/${key}.txt`;
  } catch (error) {
    row.error = String(error);
    row.finalURL = page.url();
    row.access = 'not confirmed; see error';
  }
  row.accessCompletedAt = new Date().toISOString();
  output.pages.push(row);
  await page.close();
}
const pins = [
  ['expressive-motion', 'https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ExpressiveMotionTokens.kt', '009564af4f3f92df06e213711cb5327ceabc4e47'],
  ['standard-motion', 'https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/StandardMotionTokens.kt', '009564af4f3f92df06e213711cb5327ceabc4e47'],
  ['web-theme-adaptation', 'https://raw.githubusercontent.com/matraic/m3e/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/theme/ThemeElement.ts', '7520f333699ceeaaf9eb7704a54fe28e14cf08af'],
];
for (const [key, exactURL, revision] of pins) {
  const row = { key, exactURL, revision, accessStartedAt: new Date().toISOString() };
  try {
    const response = await fetch(exactURL);
    row.status = response.status; row.finalURL = response.url;
    const text = await response.text();
    row.bytes = Buffer.byteLength(text);
    row.sha256 = createHash('sha256').update(text).digest('hex');
    row.access = response.ok ? 'source read via direct authorized HTTPS' : 'HTTP failure';
    if (response.ok) { await writeFile(path.join(local, `${key}.txt`), text); row.localFullText = `source-local/${key}.txt`; }
  } catch (error) { row.error = String(error); row.access = 'not confirmed'; }
  row.accessCompletedAt = new Date().toISOString();
  output.pinnedReferences.push(row);
}
await browser.close();
output.accessCompletedAt = new Date().toISOString();
await writeFile(path.join(dir, 'source-access-raw-metadata.json'), JSON.stringify(output, null, 2));
console.log(JSON.stringify(output, null, 2));
