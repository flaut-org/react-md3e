import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = new URL('../', import.meta.url).pathname;
const rows = [];
for (const [engine, type] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await type.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-chip' } } : {});
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip/harness-v1.html?scheme=standard'); await page.locator('[data-harness-version]').waitFor(); await page.evaluate(() => document.fonts.ready);
  const entries = [];
  for (const action of ['entry','exit','interrupted','press-release']) {
    const box = await page.locator('#filter button').boundingBox();
    await page.mouse.click(box.x + 10, box.y + box.height / 2);
    if (action === 'interrupted') { await page.waitForTimeout(70); await page.mouse.click(box.x + 10, box.y + box.height / 2); }
    await page.waitForTimeout(650);
    entries.push({action,...await page.locator('#filter').evaluate(el=>({scrollY,top:el.getBoundingClientRect().top,selected:el.getAttribute('data-selected')}))});
  }
  rows.push({engine,entries});await browser.close();
}
await writeFile(dir+'raw/scroll-control-results.json',JSON.stringify(rows,null,2));console.log(JSON.stringify(rows));
