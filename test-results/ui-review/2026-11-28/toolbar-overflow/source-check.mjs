import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const dir = path.dirname(new URL(import.meta.url).pathname);
await fs.mkdir(path.join(dir, 'source-local'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const sources = [
  ['md3-guidelines', 'https://m3.material.io/components/toolbars/guidelines'],
  ['md3-specs', 'https://m3.material.io/components/toolbars/specs'],
  ['md3-accessibility', 'https://m3.material.io/components/toolbars/accessibility'],
  ['aria-toolbar', 'https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/'],
  ['aria-menu-button', 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/'],
  ['wcag-reflow', 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html'],
];
const results = [];
for (const [id, url] of sources) {
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 });
    await page.waitForTimeout(url.includes('m3.material.io') ? 5000 : 700);
    const body = await page.locator('body').innerText();
    await fs.writeFile(path.join(dir, 'source-local', `${id}.txt`), body);
    const relevant = body.split('\n').filter((line) => /overflow|menu|limit|screen|space|keyboard|focus|tab|right|left|target|scroll|resize/i.test(line));
    const result = { id, url, accessedAt: new Date().toISOString(), status: response?.status(), title: await page.title(), bodyLength: body.length, relevant: relevant.slice(-30), revision: 'live page; no revision published', localOnlyRaw: `source-local/${id}.txt` };
    results.push(result);
    console.log(JSON.stringify(result));
  } catch (error) {
    results.push({ id, url, accessedAt: new Date().toISOString(), error: String(error) });
  }
}
await browser.close();
await fs.writeFile(path.join(dir, 'source-access-control.json'), JSON.stringify(results, null, 2));
