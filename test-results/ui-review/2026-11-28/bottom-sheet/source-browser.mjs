import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const root = new URL('./', import.meta.url).pathname;
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const result = [];
try {
  for (const section of ['overview', 'specs', 'guidelines']) {
    const url = `https://m3.material.io/components/bottom-sheets/${section}`;
    const accessedAt = new Date().toISOString();
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(6500);
    const body = await page.locator('body').innerText();
    await writeFile(`${root}source-local/md3-${section}.txt`, body);
    result.push({ url, finalUrl: page.url(), accessedAt, status: response?.status(), title: await page.title(), characters: body.length, relevant: body.split('\n').filter(l => /sheet|handle|corner|width|margin|height|drag|dismiss|modal|standard|scrim|scroll/i.test(l)).slice(0, 100) });
  }
  await writeFile(`${root}source-local/md3-access-raw.json`, JSON.stringify(result, null, 2));
  const metadata = result.map(({ relevant, ...item }) => ({ ...item, renderedGuidelineContent: true, revision: 'live unversioned', note: 'Consulted dimensions, anatomy and behavior; full extraction is local only.' }));
  await writeFile(`${root}source-access-control.json`, JSON.stringify(metadata, null, 2));
  console.log(JSON.stringify(metadata));
} finally { await browser.close(); }
