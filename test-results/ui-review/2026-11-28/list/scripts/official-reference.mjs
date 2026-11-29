import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const root = new URL('../raw/', import.meta.url);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const results = [];
for (const section of ['specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/lists/${section}`;
  const failures = [];
  page.on('requestfailed', request => failures.push({url: request.url(), failure: request.failure()}));
  const response = await page.goto(url, {waitUntil: 'domcontentloaded', timeout: 60000});
  await page.waitForFunction(() => document.body.innerText.length > 3000, {timeout: 30000}).catch(()=>{});
  await page.waitForTimeout(2500);
  const body = await page.locator('body').innerText();
  const relevant = body.split('\n').filter(line => /list|select|segment|keyboard|arrow|focus|padding|space|gap|56|72|88|web|readonly|disabled|container|shape|rounded/i.test(line));
  const result = { accessedAt: new Date().toISOString(), url, status: response.status(), title: await page.title(), length: body.length, relevant, failures };
  await writeFile(new URL(`official-${section}-private.txt`, root), body);
  results.push(result);
}
await writeFile(new URL('official-source-access.json', root), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
await browser.close();
