import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/card-action-area';
const engine = process.argv[2] || 'chromium'; const out = `${dir}/${engine}/controls-v4`;
await mkdir(out, { recursive: true });
const browser = await ({ chromium, firefox, webkit })[engine].launch({ headless: true, ...(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-card-action-area' } } : {}) });
const context = await browser.newContext({ viewport: { width: 1000, height: 800 } }); const page = await context.newPage(); page.setDefaultTimeout(7000);
const report = { engine, version: browser.version(), startedAt: new Date().toISOString(), checks: [], console: [], images: [] };
page.on('pageerror', e => report.console.push(String(e))); page.on('console', e => { if (e.type() === 'error') report.console.push(e.text()); });
const assert = (v, message, d) => { if (!v) throw new Error(`${message}: ${JSON.stringify(d)}`); };
const load = async (query = '') => { await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-action-area/harness-v4.html${query}`); await page.locator('[data-harness-version="card-action-area-v4"]').waitFor(); await page.evaluate(() => document.fonts.ready); };
const focus = () => page.evaluate(() => document.activeElement?.id);
const check = async (name, run) => { try { report.checks.push({ name, status: 'PASS', detail: await run() }); } catch (e) { report.checks.push({ name, status: 'FAIL', error: String(e) }); } console.log(`${engine} v4 ${name}: ${report.checks.at(-1).status}`); };
try {
  await check('corrected consumer name description and full axe scan', async () => {
    await load(); await expect(page.locator('#primary')).toHaveAccessibleName('Open Mountain escape An alpine lake and a quiet weekend.'); await expect(page.locator('#primary')).toHaveAccessibleDescription('Opens the trip details without changing this page.');
    const a = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze(); await writeFile(`${out}/axe.json`, JSON.stringify(a, null, 2));
    assert(a.violations.length === 0, 'Unresolved violations', a.violations.map(v => v.id)); return { violations: 0, snapshot: await page.locator('#action-grid').ariaSnapshot() };
  });
  await check('actual fresh keyboard and pointer entry native-policy controls', async () => {
    await load(); await page.locator('#primary').click(); await page.keyboard.press('Tab'); const pointerThenTab = await focus();
    await page.locator('#native-button').focus(); await page.keyboard.press('Tab'); const bareTab = await focus(); await page.locator('#native-button').focus(); await page.keyboard.press('Alt+Tab'); const bareOptionTab = await focus();
    await load(); await page.locator('#before').focus(); const key = engine === 'webkit' ? 'Alt+Tab' : 'Tab'; const reverse = engine === 'webkit' ? 'Shift+Alt+Tab' : 'Shift+Tab'; const sequence = [];
    for (let i = 0; i < 5; i += 1) { await page.keyboard.press(key); sequence.push(await focus()); }
    await page.keyboard.press(reverse); const back = await focus(); await page.keyboard.press(reverse); const backLink = await focus();
    assert(sequence.join(',') === 'primary,save,link,no-ripple,cancel' && back === 'no-ripple' && backLink === 'link', 'Tab order incorrect', { sequence, back, backLink, bareTab, bareOptionTab });
    return { pointerThenTab, bareTab, bareOptionTab, sequence, back, backLink, note: engine === 'webkit' ? 'macOS ordinary Tab skips bare native buttons/anchors; Option+Tab succeeds. Base UI native buttons have tabindex0 and remain in ordinary Tab.' : null };
  });
  await check('disabled focused keys and native placeholder-link focus comparison', async () => {
    await load(); await page.evaluate(() => { window.qaEvents = []; }); await page.locator('#disabled-button').evaluate(n => n.focus()); const buttonFocus = await focus(); await page.locator('#disabled-link').evaluate(n => n.focus()); const linkFocus = await focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Space');
    const data = await page.evaluate(() => { const native = document.createElement('a'); native.id = 'native-placeholder-disabled'; native.tabIndex = -1; native.setAttribute('aria-disabled', 'true'); native.textContent = 'Native unavailable placeholder'; document.body.append(native); native.focus(); return { nativeFocus: document.activeElement?.id, events: window.qaEvents, hash: location.hash }; });
    assert(buttonFocus !== 'disabled-button' && !data.events.some(e => e.type === 'click') && data.hash === '', 'Disabled native key action occurred', { buttonFocus, linkFocus, ...data }); return { buttonFocus, linkFocus, ...data };
  });
  await check('compact enlarged RTL screenshot hit points and resize focus', async () => {
    await page.setViewportSize({ width: 320, height: 700 }); await load('?mode=layout&theme=dark&dir=rtl&scale=2'); await page.locator('#layout-filled').focus();
    const data = await page.locator('#layout-filled').evaluate(n => { const r = n.getBoundingClientRect(); const text = n.querySelector('.long'); const range = document.createRange(); range.selectNodeContents(text); const boxes = [...range.getClientRects()].map(b => b.toJSON()); const point = { x: r.x + 30, y: Math.max(10, r.y + 30) }; return { action: r.toJSON(), fontSize: getComputedStyle(n).fontSize, lineBoxes: boxes, textWidth: text.clientWidth, textScrollWidth: text.scrollWidth, point, hit: document.elementFromPoint(point.x, point.y)?.closest('[data-md3-card-action-area]')?.id, pageWidth: document.documentElement.scrollWidth, viewport: innerWidth }; });
    const path = `${out}/compact-enlarged-rtl-dark.png`; await page.screenshot({ path }); report.images.push(path);
    assert(data.fontSize === '32px' && data.lineBoxes.length > 1 && data.textScrollWidth <= data.textWidth + .5 && data.pageWidth <= 320.5, 'Text enlargement or reflow invalid', data);
    await page.setViewportSize({ width: 760, height: 500 }); const focusAfter = await focus(); assert(focusAfter === 'layout-filled', 'Resize lost focus', focusAfter); return { ...data, focusAfter };
  });
} finally { report.finishedAt = new Date().toISOString(); await writeFile(`${out}/results.json`, JSON.stringify(report, null, 2)); await context.close(); await browser.close(); }
