import { chromium } from 'playwright';
import { mkdir, writeFile, appendFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/card-action-area'; const out = `${dir}/chromium/touch-feedback`; await mkdir(out, { recursive: true });
await appendFile(`${dir}/amendments.md`, `\n## ${new Date().toISOString()} — after image review, anomaly A06 planned control\nReduced-touch held screenshot appears to lack static press shading whereas normal touch has ink. CAA-08 already requires usable static feedback under suppression. Do not infer from image alone: compare actual :active/pseudo opacity before/after native touch with an equivalent bare button using a diagnostic-only active overlay and manipulation touch action; inspect real input logs and screenshot. No criterion or product CSS change.\n`);
const browser = await chromium.launch({ headless: true }); const results = [];
for (const reducedMotion of ['no-preference', 'reduce']) {
  const context = await browser.newContext({ viewport: { width: 390, height: 700 }, isMobile: true, hasTouch: true, reducedMotion }); const page = await context.newPage(); const cdp = await context.newCDPSession(page);
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-action-area/harness-v5.html'); await page.locator('[data-harness-version="card-action-area-v5"]').waitFor(); await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: '#native-button{position:relative;touch-action:manipulation}#native-button::before{content:"";position:absolute;inset:0;pointer-events:none;background:currentColor;opacity:0}#native-button:active::before{opacity:.1}' });
  const rows = [];
  for (const id of ['primary', 'native-button', 'no-ripple']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded(); const b = await page.locator(`#${id}`).boundingBox(); const x = b.x + Math.min(30, b.width / 2); const y = b.y + Math.min(30, b.height / 2);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1, radiusX: 3, radiusY: 3, force: 1 }] });
    const samples = [];
    for (const delay of [30, 190, 300]) { await page.waitForTimeout(delay); samples.push(await page.locator(`#${id}`).evaluate(n => ({ time: performance.now(), active: n.matches(':active'), beforeOpacity: getComputedStyle(n, '::before').opacity, ink: n.querySelectorAll('[data-md3-ripple-ink]').length, touchAction: getComputedStyle(n).touchAction, focus: document.activeElement?.id, media: matchMedia('(prefers-reduced-motion:reduce)').matches }))); }
    const path = `${out}/${reducedMotion}-${id}.png`; await page.screenshot({ path, animations: 'allow' }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] }); await page.waitForTimeout(600); rows.push({ id, samples, image: path });
  }
  results.push({ reducedMotion, rows, events: await page.evaluate(() => window.qaEvents) }); await context.close();
}
await browser.close(); await writeFile(`${out}/results.json`, JSON.stringify({ savedAt: new Date().toISOString(), results }, null, 2)); console.log(JSON.stringify(results.map(({reducedMotion,rows})=>({reducedMotion,rows})),null,2));
