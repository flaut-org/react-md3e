import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';

const dir = new URL('./', import.meta.url);
const results = [];
const browser = await chromium.launch();
const page = await browser.newPage();

for (const route of ['specs', 'guidelines', 'accessibility']) {
  try {
    const url = `https://m3.material.io/components/fab-menu/${route}`;
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    await page.waitForTimeout(1600);
    results.push({ url, text: await page.locator('body').innerText() });
  } catch (error) {
    results.push({ route, error: String(error) });
  }
}

try {
  const url = 'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButtonMenu.kt';
  const response = await page.request.get(url, { timeout: 15000 });
  results.push({ url, status: response.status(), text: await response.text() });
} catch (error) {
  results.push({ source: 'AndroidX', error: String(error) });
}

await writeFile(new URL('sources.json', dir), JSON.stringify(results, null, 2));
console.log(results.map((x) => ({ url: x.url || x.route || x.source, status: x.status, length: x.text?.length, error: x.error })));
await browser.close();
