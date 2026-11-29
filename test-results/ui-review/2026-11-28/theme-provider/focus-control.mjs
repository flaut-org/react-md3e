import { webkit } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const browser = await webkit.launch({ headless: true });
const page = await browser.newPage();
const results = { browser: browser.version(), cases: [] };
await page.setContent('<button id="bare-one">Bare first</button><button id="bare-two">Bare second</button><input id="bare-field" aria-label="Bare field"><select id="bare-select" aria-label="Bare select"><option>Value</option></select>');
for (const key of ['Tab', 'Alt+Tab']) {
  await page.locator('#bare-one').focus(); await page.keyboard.press(key);
  results.cases.push({ container: 'native-unscoped', key, active: await page.evaluate(() => document.activeElement.id) });
}
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/theme-provider/harness.html', { waitUntil: 'networkidle' });
for (const key of ['Tab', 'Alt+Tab']) {
  await page.locator('#child-button').focus(); await page.keyboard.press(key);
  results.cases.push({ container: 'theme-scoped-library-button-to-native', key, active: await page.evaluate(() => document.activeElement.id) });
}
for (const key of ['Tab', 'Alt+Tab']) {
  await page.locator('#native-child').focus(); await page.keyboard.press(key);
  results.cases.push({ container: 'theme-scoped-native-to-native', key, active: await page.evaluate(() => document.activeElement.id) });
}
await writeFile(path.join(dir, 'webkit-focus-control.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2)); await browser.close();
