import { chromium } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = dirname(fileURLToPath(import.meta.url));
const localDir = join(base, 'source-access-local-only');
await mkdir(localDir, { recursive: true });
const initialHash = createHash('sha256').update(await readFile(join(base, 'initial-inventory.md'))).digest('hex');
const plan = {
  startedAt: new Date().toISOString(),
  scope: 'Bounded official-source access closure; no product rerun unless newly accessed source justifies a changed criterion.',
  priorExposure: 'Existing complete Surface audit and findings already observed. This is a post-observation source-access amendment, not a new blind audit.',
  initialInventorySha256: initialHash,
  referenceConsultationIsNotFirstLibraryUiCheck: true,
  originalFirstLibraryUiCheckAt: '2026-11-28T21:05:58.329Z',
  productSourceTestsBaselinesWillNotChange: true,
};
await writeFile(join(base, 'source-closure-plan.json'), JSON.stringify(plan, null, 2));

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const entries: any[] = [];
const urls = [
  ['corner-radius-scale', 'https://m3.material.io/styles/shape/corner-radius-scale'],
  ['shape-principles', 'https://m3.material.io/styles/shape/overview-principles'],
  ['elevation-overview', 'https://m3.material.io/styles/elevation/overview'],
  ['color-roles', 'https://m3.material.io/styles/color/roles'],
];

for (const [id, url] of urls) {
  const failed: string[] = [];
  const listener = (request: any) => failed.push(`${request.method()} ${request.url()} ${request.failure()?.errorText ?? ''}`);
  page.on('requestfailed', listener);
  const entry: any = { id, exactURL: url, consultedAt: new Date().toISOString(), browser: browser.version() };
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    entry.status = response?.status() ?? null;
    // The reference site's navigation shell is not an article-ready signal.
    await page.waitForFunction(() => {
      const main = document.querySelector('article, main, [role="main"]');
      const body = document.body.innerText;
      const paragraphs = Array.from(document.querySelectorAll('p')).filter((p) => p.innerText.trim().length > 40);

      return Boolean(main && paragraphs.length >= 2 && body.length > 1800);
    }, { timeout: 20000 });
    await page.waitForTimeout(800);
    entry.finalURL = page.url();
    entry.title = await page.title();
    entry.articleReady = await page.evaluate(() => ({
      bodyCharacters: document.body.innerText.length,
      articleCount: document.querySelectorAll('article').length,
      mainCount: document.querySelectorAll('main, [role="main"]').length,
      headings: Array.from(document.querySelectorAll('h1,h2,h3')).map((n) => (n as HTMLElement).innerText).filter(Boolean),
      substantiveParagraphCount: Array.from(document.querySelectorAll('p')).filter((p) => p.innerText.trim().length > 40).length,
    }));
    entry.links = await page.evaluate(() => Array.from(document.querySelectorAll('a[href]')).map((a) => ({ text: (a as HTMLElement).innerText.trim(), href: (a as HTMLAnchorElement).href })).filter((a) => a.text && /elevation|surface|token|color role|radius|corner/i.test(`${a.text} ${a.href}`)));
    const textPath = join(localDir, `${id}.body.txt`);
    const screenshotPath = join(localDir, `${id}.png`);
    await writeFile(textPath, await page.locator('body').innerText());
    await page.screenshot({ path: screenshotPath });
    entry.localOnlyText = textPath.slice(base.length + 1);
    entry.localOnlyImage = screenshotPath.slice(base.length + 1);
    entry.access = 'rendered-guideline-content';
  } catch (error) {
    entry.finalURL = page.url();
    entry.access = 'incomplete-attempt';
    entry.error = String(error);
    entry.bodyLength = await page.locator('body').innerText().then((t) => t.length).catch(() => 0);
    await writeFile(join(localDir, `${id}.attempt-body.txt`), await page.locator('body').innerText().catch(() => ''));
    await page.screenshot({ path: join(localDir, `${id}.attempt.png`) }).catch(() => {});
  }
  entry.failedRequests = failed;
  page.off('requestfailed', listener);
  entries.push(entry);
  console.log(JSON.stringify(entry));
  await writeFile(join(localDir, 'browser-access-metadata.json'), JSON.stringify({ plan, entries }, null, 2));
}

const revision = '89d9aa6a5b9fc6e4847002be42f3c6891b091c9e';
const path = 'compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ShapeTokens.kt';
const exactURL = `https://raw.githubusercontent.com/androidx/androidx/${revision}/${path}`;
const pinned: any = { id: 'pinned-shape-tokens', exactURL, revision, consultedAt: new Date().toISOString(), transport: 'direct authorized HTTPS fetch' };
try {
  const response = await fetch(exactURL, { signal: AbortSignal.timeout(20000) });
  pinned.status = response.status;
  pinned.finalURL = response.url;
  const content = await response.text();
  pinned.bytes = Buffer.byteLength(content);
  pinned.access = response.ok && content.includes('object ShapeTokens') ? 'source-readable' : 'incomplete-attempt';
  pinned.sha256 = createHash('sha256').update(content).digest('hex');
  pinned.tokenVersion = content.match(/VERSION:\s*(\S+)/)?.[1] ?? null;
  await writeFile(join(localDir, 'ShapeTokens.kt'), content);
} catch (error) {
  pinned.access = 'incomplete-attempt';
  pinned.error = String(error);
}
entries.push(pinned);
console.log(JSON.stringify(pinned));
await browser.close();
const finalHash = createHash('sha256').update(await readFile(join(base, 'initial-inventory.md'))).digest('hex');
await writeFile(join(localDir, 'browser-access-metadata.json'), JSON.stringify({ plan, entries, completedAt: new Date().toISOString(), originalInventoryUnchanged: initialHash === finalHash }, null, 2));
