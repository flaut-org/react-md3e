import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';

const root = new URL('./', import.meta.url);
const browser = await chromium.launch({ headless: true });
const sources = [
  'https://m3.material.io/components/date-pickers/overview',
  'https://m3.material.io/components/date-pickers/guidelines',
  'https://m3.material.io/components/date-pickers/accessibility',
  'https://m3.material.io/components/text-fields/specs',
];
const metadata = [];
try {
  for (const url of sources) {
    const page = await browser.newPage();
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(7000);
    const body = await page.locator('body').innerText();
    const name = url.split('/').slice(-2).join('-');
    await writeFile(new URL(`source-local/${name}.txt`, root), body);
    metadata.push({ url, actualUrl: page.url(), status: response?.status(), title: await page.title(), bodyCharacters: body.length, accessedAt: new Date().toISOString(), localOnlyBody: `source-local/${name}.txt`, headings: await page.locator('h1,h2,h3').allTextContents() });
    await page.close();
  }
} finally {
  await browser.close();
}
await writeFile(new URL('source-access-control.json', root), JSON.stringify(metadata, null, 2));
console.log(JSON.stringify(metadata, null, 2));
