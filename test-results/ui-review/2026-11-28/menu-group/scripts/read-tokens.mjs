import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url).pathname;
const browser = await chromium.launch();
try {
 const page = await browser.newPage();
 await page.goto('https://m3.material.io/components/menus/specs', { waitUntil: 'networkidle' });
 await page.waitForTimeout(1200);
 await page.getByRole('button', { name: 'expand_all', exact: true }).first().click();
 await page.waitForTimeout(700);
 const text = await page.locator('body').innerText();
 await writeFile(`${root}source-local/md3-specs-expanded.txt`, text);
 console.log(text.slice(text.indexOf('Menus - Common'), text.indexOf('Anatomy', text.indexOf('Menus - Common'))));
 console.log(JSON.stringify({ accessedAt: new Date().toISOString(), url: page.url(), expanded: true, chars: text.length }));
} finally { await browser.close(); }
