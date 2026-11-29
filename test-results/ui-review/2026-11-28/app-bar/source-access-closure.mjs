import { chromium } from '@playwright/test';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const dir = path.resolve('test-results/ui-review/2026-11-28/app-bar');
const local = path.join(dir, 'raw/source-closure');
await mkdir(local, { recursive: true });
const result = { component: 'AppBar', startedAt: new Date().toISOString(), scope: 'Official reference consultation only', browser: {}, articles: [], pinned: [], errors: [] };
const save = () => writeFile(path.join(local, 'access-probe.json'), JSON.stringify(result, null, 2));
const revision = '89d9aa6a5b9fc6e4847002be42f3c6891b091c9e';
const sourceBase = `https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/`;
const pinnedPaths = ['tokens/AppBarTokens.kt', 'tokens/AppBarSmallTokens.kt', 'tokens/AppBarMediumFlexibleTokens.kt', 'tokens/AppBarLargeFlexibleTokens.kt', 'AppBar.kt'];
const sourcePromise = Promise.allSettled(pinnedPaths.map(async (file) => {
  const url = sourceBase + file;
  const startedAt = new Date().toISOString();
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
    const body = await response.text();
    const target = path.join(local, path.basename(file));
    await writeFile(target, body);
    const tokenLines = file.startsWith('tokens/') ? body.split('\n').filter(line => /val (?:Container|Title|Headline|Subtitle|Leading|Trailing|Search|Flat|OnScroll|Standard|WithSubtitle|WithoutSubtitle)/.test(line)).map(line => line.trim()) : [];
    result.pinned.push({ url, finalURL: response.url, status: response.status, accessedAt: new Date().toISOString(), requestStartedAt: startedAt, revision, bytes: Buffer.byteLength(body), contentType: response.headers.get('content-type'), sha256: createHash('sha256').update(body).digest('hex'), localDownload: path.relative(path.resolve('.'), target), tokenLines, access: response.ok ? 'accessible-direct-https' : 'http-error' });
  } catch (error) { result.pinned.push({ url, finalURL: null, status: null, accessedAt: new Date().toISOString(), requestStartedAt: startedAt, revision, access: 'request-error', error: error.message }); }
}));

let browser;
try {
  browser = await chromium.launch();
  result.browser = { engine: 'Chromium', version: browser.version() };
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US' });
  for (const slug of ['specs', 'guidelines', 'accessibility']) {
    const page = await context.newPage();
    const url = `https://m3.material.io/components/app-bars/${slug}`;
    const failures = [];
    page.on('requestfailed', request => failures.push({ url: request.url().split('?')[0], failure: request.failure()?.errorText }));
    try {
      const startedAt = new Date().toISOString();
      const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
      await page.waitForFunction(() => document.body.innerText.includes('App bars'), { timeout: 15000 });
      await page.waitForTimeout(6000);
      const text = await page.locator('body').innerText();
      const headings = await page.getByRole('heading').allTextContents();
      const tabs = await page.locator('a[href*="/components/app-bars/"]').evaluateAll(nodes => nodes.map(node => ({ label: (node.textContent || '').trim(), url: node.href })).filter(item => item.label));
      const imagesBefore = await page.locator('img').evaluateAll(nodes => nodes.map(node => ({ alt: node.alt, src: node.currentSrc || node.src, loading: node.loading, complete: node.complete, width: node.naturalWidth, height: node.naturalHeight })));
      const candidates = page.locator('img[alt]:not([alt=""])');
      const limit = Math.min(await candidates.count(), 3);
      for (let index = 0; index < limit; index += 1) {
        const img = candidates.nth(index);
        try {
          await img.scrollIntoViewIfNeeded({ timeout: 3000 });
          await page.waitForTimeout(1000);
        } catch {}
      }
      const imagesAfter = await page.locator('img').evaluateAll(nodes => nodes.map(node => ({ alt: node.alt, src: node.currentSrc || node.src, loading: node.loading, complete: node.complete, width: node.naturalWidth, height: node.naturalHeight })));
      await writeFile(path.join(local, `${slug}-body.txt`), text);
      await writeFile(path.join(local, `${slug}-images.json`), JSON.stringify({ before: imagesBefore, after: imagesAfter }, null, 2));
      const relevantHeading = page.getByRole('heading', { name: slug === 'guidelines' ? 'Scrolling' : slug === 'accessibility' ? /keyboard|focus|interaction|accessibility/i : /measurement|small|spec|token|height/i }).last();
      if (await relevantHeading.count()) {
        try { await relevantHeading.scrollIntoViewIfNeeded({ timeout: 3000 }); } catch {}
      }
      const screenshot = path.join(local, `${slug}-reference.png`);
      await page.screenshot({ path: screenshot });
      result.articles.push({ url, finalURL: page.url(), status: response?.status() ?? null, accessedAt: new Date().toISOString(), requestStartedAt: startedAt, title: await page.title(), revision: null, revisionNote: 'No authoritative design revision identified by this probe; current live article access date is recorded.', bodyCharacters: text.length, headings, tabs, imageCount: imagesAfter.length, loadedImageCountBeforeScroll: imagesBefore.filter(x => x.width > 0).length, loadedImageCountAfterScroll: imagesAfter.filter(x => x.width > 0).length, requestFailures: failures, localText: path.relative(path.resolve('.'), path.join(local, `${slug}-body.txt`)), referenceImage: path.relative(path.resolve('.'), screenshot), access: response?.ok() && text.length > 1000 ? 'rendered-article-accessible' : 'needs-review' });
      console.log(JSON.stringify({ article: slug, status: response?.status(), characters: text.length, headings, imageCount: imagesAfter.length, loadedImages: imagesAfter.filter(x => x.width > 0).length }));
    } catch (error) { result.articles.push({ url, finalURL: page.url(), status: null, accessedAt: new Date().toISOString(), revision: null, access: 'request-or-render-error', error: error.message }); }
    await page.close();
    await save();
  }
  await context.close();
} catch (error) { result.errors.push(error.stack); }
finally { if (browser) { await browser.close(); } }
await sourcePromise;
result.finishedAt = new Date().toISOString();
await save();
console.log(JSON.stringify({ pinned: result.pinned.map(x => ({ url: x.url, status: x.status, access: x.access, bytes: x.bytes })), errors: result.errors }));
