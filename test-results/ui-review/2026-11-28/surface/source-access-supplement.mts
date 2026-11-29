import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = dirname(fileURLToPath(import.meta.url));
const localDir = join(base, 'source-access-local-only');
await mkdir(localDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const entries: any[] = [];

for (const [id, exactURL, heading] of [
  ['elevation-tokens', 'https://m3.material.io/styles/elevation/tokens', null],
  ['applying-elevation', 'https://m3.material.io/styles/elevation/applying-elevation', null],
  ['corner-radius-section', 'https://m3.material.io/styles/shape/corner-radius-scale', 'Corner radius scale'],
  ['surface-color-section', 'https://m3.material.io/styles/color/roles', 'Surface'],
] as const) {
  const entry: any = { id, exactURL, consultedAt: new Date().toISOString(), browser: browser.version() };
  try {
    const response = await page.goto(exactURL, { waitUntil: 'domcontentloaded', timeout: 30000 });
    entry.status = response?.status() ?? null;
    await page.waitForFunction(() => {
      const article = document.querySelector('article');

      return Boolean(article && (article as HTMLElement).innerText.length > 400);
    }, undefined, { timeout: 20000 });
    await page.waitForTimeout(500);
    entry.finalURL = page.url();
    entry.title = await page.title();
    entry.articleCharacters = await page.locator('article').innerText().then((text) => text.length);
    entry.headings = await page.locator('h1,h2,h3').allTextContents();
    entry.access = 'rendered-guideline-content';
    await writeFile(join(localDir, `${id}.body.txt`), await page.locator('body').innerText());
    if (heading) {
      await page.getByRole('heading', { name: heading, exact: true }).scrollIntoViewIfNeeded();
    }
    await page.screenshot({ path: join(localDir, `${id}.png`) });
  } catch (error) {
    entry.access = 'incomplete-attempt';
    entry.error = String(error);
    entry.finalURL = page.url();
    await writeFile(join(localDir, `${id}.attempt.txt`), await page.locator('body').innerText().catch(() => ''));
  }
  entries.push(entry);
  console.log(JSON.stringify(entry));
  await writeFile(join(localDir, 'supplement-access-metadata.json'), JSON.stringify({ entries }, null, 2));
}

await browser.close();
