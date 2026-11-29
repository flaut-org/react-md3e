import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const out = resolve('test-results/ui-review/2026-11-28/skeleton');
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 2200, height: 1200 }, deviceScaleFactor: 1 });
const motionFiles = [];
for (let index = 0; index < 7; index += 1) {
  for (const browserName of ['chromium', 'firefox', 'webkit']) {
    motionFiles.push(`${browserName}-${index < 5 ? 'normal' : 'reduced'}-native-${index < 5 ? index : index - 5}.png`);
  }
}
const groups = [
  { name: 'motion-contact.png', columns: 3, files: motionFiles },
  { name: 'cross-browser-defect-contact.png', columns: 1, files: ['chromium-defect-controls.png', 'firefox-defect-controls.png', 'webkit-defect-controls.png'] },
];
for (const group of groups) {
  const tiles = await Promise.all(group.files.map(async (name) => `<figure><figcaption>${name}</figcaption><img alt="${name}" src="data:image/png;base64,${(await readFile(`${out}/images/${name}`)).toString('base64')}" /></figure>`));
  await page.setContent(`<html><head><style>body{margin:0;background:#fff;font:16px sans-serif;} main{display:grid;grid-template-columns:repeat(${group.columns},max-content);gap:12px;padding:12px;width:max-content;}figure{margin:0}figcaption{padding:8px 0;font-weight:600}img{display:block;border:1px solid #aaa}</style></head><body><main>${tiles.join('')}</main></body></html>`);
  await page.locator('main').screenshot({ path: `${out}/images/${group.name}`, animations: 'allow' });
}
await browser.close();
