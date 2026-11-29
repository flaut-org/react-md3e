import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.dirname(new URL(import.meta.url).pathname);
await mkdir(path.join(dir, 'source-local'), { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
const urls = [
  'https://m3.material.io/components/date-pickers/overview',
  'https://m3.material.io/components/date-pickers/guidelines',
  'https://m3.material.io/components/date-pickers/specs',
  'https://m3.material.io/components/date-pickers/accessibility',
  'https://developer.android.com/develop/ui/compose/components/datepickers',
  'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/',
  'https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form',
];
const metadata = [];
for (const [index,url] of urls.entries()) {
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(6500);
    const text = await page.locator('body').innerText();
    await writeFile(path.join(dir, 'source-local', `reference-${index}.txt`), text);
    const headings = await page.locator('h1,h2,h3').allTextContents();
    metadata.push({ url, actualUrl: page.url(), status: response.status(), title: await page.title(), accessedAt: new Date().toISOString(), bodyCharacters: text.length, headings });
    console.log(JSON.stringify({ index,url,status:response.status(), title:await page.title(),bodyCharacters:text.length,headings }));
  } catch(error) {
    metadata.push({ url, accessedAt:new Date().toISOString(),error:String(error) });
  }
}
const rawUrl = 'https://raw.githubusercontent.com/androidx/androidx/562af10d597c12bedfed92fa489ccaea56309999/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DatePickerModalTokens.kt';
try {
  const r = await page.request.get(rawUrl);
  const text = await r.text();
  await writeFile(path.join(dir,'source-local','DatePickerModalTokens.kt'),text);
  metadata.push({url:rawUrl,status:r.status(),accessedAt:new Date().toISOString(),revision:'562af10d597c12bedfed92fa489ccaea56309999',characters:text.length});
} catch(error) { metadata.push({url:rawUrl,error:String(error)}); }
await writeFile(path.join(dir,'source-access-control.json'),JSON.stringify(metadata,null,2));
await browser.close();
