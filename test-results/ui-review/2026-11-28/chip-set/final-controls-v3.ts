import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const artifact = path.join(dir, 'artifacts');
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip-set/harness-v2.html';
const results: any = { startedAt: new Date().toISOString(), engines: {} };
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-chip-set' } } : {}) });
  const page = await browser.newPage({ viewport: { width: 1000, height: 780 } });
  const rows: any[] = [];
  try {
    async function load(query: string) {
      await page.goto(url + query, { waitUntil: 'networkidle' });
      await page.locator('[data-harness-version="chip-set-v2"]').waitFor();
      if (await page.locator('vite-error-overlay').count()) throw Error('Fixture overlay');
    }
    await load('');
    await page.locator('#delta-chip button').click();
    await page.keyboard.press('Enter'); await page.keyboard.press('Space');
    rows.push({ scenario: 'CS-02 native actions inside set', events: await page.evaluate(() => (window as any).__events), active: await page.locator('#delta-chip button').evaluate((button) => button === document.activeElement) });
    await load('?case=removal');
    await page.locator('#chip-Last [data-md3-chip-delete]').click();
    await page.waitForTimeout(70);
    rows.push({ scenario: 'CS-05 previous enabled fallback', focus: await page.evaluate(() => ({ chip: document.activeElement?.closest('[data-md3-chip]')?.id, text: document.activeElement?.textContent })), events: await page.evaluate(() => (window as any).__events) });
    for (const test of ['empty', 'passive']) {
      await load(`?case=${test}`);
      await page.locator('#before').click(); await page.keyboard.press('Tab');
      rows.push({ scenario: `CS-02 ${test} tab behavior`, focus: await page.evaluate(() => ({ id: document.activeElement?.id, tag: document.activeElement?.tagName })), aria: await page.locator('#set').ariaSnapshot() });
    }
    await load('?case=layout&width=260&scroll');
    await page.locator('#layout-5 button').scrollIntoViewIfNeeded();
    await page.locator('#layout-5 button').click();
    rows.push({ scenario: 'CS-10 scroll parent bottom action', state: await page.evaluate(() => ({ parentScroll: document.getElementById('parent')!.scrollTop, pageScroll: scrollY, events: (window as any).__events, selected: document.getElementById('layout-5')!.getAttribute('data-selected') })) });
    await load('?case=overlay');
    await page.locator('#open-dialog').click(); await page.locator('#open-popover').click();
    await page.waitForTimeout(400);
    await page.setViewportSize({ width: 700, height: 360 });
    await page.waitForTimeout(200);
    await page.locator('#gamma-chip button').click();
    rows.push({ scenario: 'CS-10 resize while nested popup open', state: await page.evaluate(() => ({ innerWidth, clientWidth: document.documentElement.clientWidth, selected: document.getElementById('gamma-chip')!.getAttribute('data-selected'), set: document.getElementById('set')!.getBoundingClientRect().toJSON(), popup: document.querySelector('[data-md3-popover]')!.getBoundingClientRect().toJSON(), focus: document.activeElement?.closest('[data-md3-chip]')?.id })) });
    await page.screenshot({ path: path.join(artifact, `${name}-nested-resize.png`) });
    await page.keyboard.press('Escape'); await page.waitForTimeout(400);
    rows.push({ scenario: 'CS-10 first Escape', active: await page.evaluate(() => ({ id: document.activeElement?.id, text: document.activeElement?.textContent })), popups: await page.locator('[data-md3-popover]').count() });
    await page.keyboard.press('Escape'); await page.waitForTimeout(400);
    rows.push({ scenario: 'CS-10 second Escape', active: await page.evaluate(() => ({ id: document.activeElement?.id, text: document.activeElement?.textContent })) });
    await page.setViewportSize({ width: 1000, height: 780 });
    await load('?motion=standard');
    await page.locator('#alpha-chip button').click();
    await page.waitForTimeout(400);
    rows.push({ scenario: 'CS-09 standard motion theme control', state: await page.evaluate(() => ({ selected: document.getElementById('alpha-chip')!.getAttribute('data-selected'), inheritedMotion: getComputedStyle(document.getElementById('alpha-chip')!).getPropertyValue('--md-sys-motion-spring-fast-spatial-easing'), rect: document.getElementById('set')!.getBoundingClientRect().toJSON() })) });
  } finally { await browser.close(); }
  results.engines[name] = { rows };
}
results.finishedAt = new Date().toISOString();
await writeFile(path.join(dir, 'results-v3.json'), JSON.stringify(results, null, 2));

// Contact composition is derived from retained unaltered screenshot/frame files.
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1500, height: 1260 }, deviceScaleFactor: 1 });
const sourceNames = ['chromium-storybook.png', 'firefox-storybook.png', 'webkit-storybook.png', 'chromium-keyboard-focus.png', 'firefox-keyboard-focus.png', 'webkit-keyboard-focus.png', 'chromium-layout.png', 'firefox-layout-dark-rtl.png', 'webkit-layout-dark-rtl.png'];
const cards = await Promise.all(sourceNames.map(async (name) => `<figure><figcaption>${name}</figcaption><img src="data:image/png;base64,${(await readFile(path.join(artifact, name))).toString('base64')}" /></figure>`));
await page.setContent(`<style>body{margin:0;background:#ddd;display:grid;grid-template-columns:repeat(3,500px);font:14px Arial}figure{margin:0;height:420px;overflow:hidden}figcaption{height:24px;padding:4px;box-sizing:border-box}img{width:500px;height:390px;object-fit:contain;object-position:left top}</style>${cards.join('')}`);
await page.locator('img').last().waitFor();
await page.screenshot({ path: path.join(artifact, 'cross-browser-contact-sheet.png') });
await browser.close();
