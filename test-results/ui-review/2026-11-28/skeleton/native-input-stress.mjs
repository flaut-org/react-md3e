import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const results = [];
for (const [name, engine] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
  const options = { headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-skeleton' } } : {}) };
  const browser = await engine.launch(options);
  const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } });
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/skeleton/harness-v2.html');
  await page.locator('[data-harness-version="skeleton-v2"]').waitFor();
  const row = { browser: name, clicks: [], animations: [] };
  for (let i = 0; i < 10; i += 1) {
    await page.locator('#toggle').click();
    row.clicks.push({ index: i, loaded: await page.locator('#loaded').count(), placeholder: await page.locator('#replacement').count(), busy: await page.locator('#replacement-zone').getAttribute('aria-busy'), active: await page.evaluate(() => document.activeElement?.id) });
  }
  for (let i = 0; i < 3; i += 1) {
    await page.locator('#change-animation').click();
    row.animations.push(await page.locator('#replacement').getAttribute('data-animation'));
  }
  row.events = await page.evaluate(() => [...window.qa.events]);
  await page.locator('#before').focus();
  await page.keyboard.press('Enter');
  row.eventsAfterEnter = await page.evaluate(() => [...window.qa.events]);
  results.push(row);
  await browser.close();
}
await writeFile('test-results/ui-review/2026-11-28/skeleton/raw/native-input-stress.json', JSON.stringify(results, null, 2));
