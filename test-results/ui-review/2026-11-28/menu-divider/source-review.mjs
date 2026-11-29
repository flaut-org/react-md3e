import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/menu-divider');
await mkdir(path.join(dir, 'source-local'), { recursive: true });
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const records = [];
const urls = [
  ['menus-guidelines', 'https://m3.material.io/components/menus/guidelines'],
  ['menus-specs', 'https://m3.material.io/components/menus/specs'],
  ['menus-accessibility', 'https://m3.material.io/components/menus/accessibility'],
  ['divider-specs', 'https://m3.material.io/components/divider/specs'],
  ['aria-separator', 'https://www.w3.org/TR/wai-aria-1.2/#separator'],
];
for (const [slug, url] of urls) {
  const page = await context.newPage();
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(6500);
    const body = await page.locator('body').innerText();
    const title = await page.title();
    await writeFile(path.join(dir, 'source-local', `${slug}.txt`), body);
    const lines = body.split('\n').map((s) => s.trim()).filter(Boolean);
    const matches = lines.flatMap((line, index) => /divider|separator|outline variant|thickness|non.?interactive|1 dp|inset|web|gap/i.test(line) ? [{ line: index, excerpt: line.slice(0, 200) }] : []);
    records.push({ slug, url, finalUrl: page.url(), status: response?.status(), title, characters: body.length, accessedAt: new Date().toISOString(), relevant: matches.slice(0, 20) });
  } catch (error) {
    records.push({ slug, url, accessedAt: new Date().toISOString(), error: String(error) });
  }
  await page.close();
}
const pinned = [
  ['MenuTokens.kt', 'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt'],
  ['DividerTokens.kt', 'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DividerTokens.kt'],
];
for (const [slug, url] of pinned) {
  try {
    const response = await context.request.get(url, { timeout: 45000 });
    const body = await response.text();
    await writeFile(path.join(dir, 'source-local', slug), body);
    records.push({ slug, url, status: response.status(), characters: body.length, accessedAt: new Date().toISOString(), relevant: body.split('\n').filter((s) => /Divider|Thickness|Color|Height/i.test(s)).slice(0, 12) });
  } catch (error) {
    records.push({ slug, url, accessedAt: new Date().toISOString(), error: String(error) });
  }
}
await writeFile(path.join(dir, 'source-access-control.json'), JSON.stringify({ browser: browser.version(), records }, null, 2));
console.log(JSON.stringify({ browser: browser.version(), records }, null, 2));
await browser.close();
