import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { expect } from '@playwright/test';
import { mkdir, writeFile, appendFile } from 'node:fs/promises';

const dir = 'test-results/ui-review/2026-11-28/card-action-area';
const engine = process.argv[2] || 'chromium';
const out = `${dir}/${engine}/followup`;
await mkdir(out, { recursive: true });
await mkdir('/private/tmp/react-md3e-qa-firefox-card-action-area', { recursive: true });
const browser = await ({ chromium, firefox, webkit })[engine].launch({ headless: true, ...(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-card-action-area' } } : {}) });
const context = await browser.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 1 });
const page = await context.newPage(); page.setDefaultTimeout(8000);
const result = { engine, version: browser.version(), startedAt: new Date().toISOString(), checks: [], console: [], images: [] };
page.on('pageerror', e => result.console.push({ type: 'pageerror', text: String(e) }));
page.on('console', e => { if (['error', 'warning'].includes(e.type())) result.console.push({ type: e.type(), text: e.text() }); });
const assert = (value, message, details) => { if (!value) throw new Error(`${message}: ${JSON.stringify(details)}`); };
const check = async (name, run) => { try { result.checks.push({ name, status: 'PASS', detail: await run() }); } catch (e) { result.checks.push({ name, status: 'FAIL', error: String(e) }); } console.log(`${engine} followup ${name}: ${result.checks.at(-1).status}`); };
const load = async (query = '') => { await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-action-area/harness-v3.html${query}`); await page.locator('[data-harness-version="card-action-area-v3"]').waitFor(); await page.evaluate(() => document.fonts.ready); };
const focusId = () => page.evaluate(() => document.activeElement?.id);
const capture = async (name) => { const path = `${out}/${name}.png`; await page.screenshot({ path, animations: 'allow' }); result.images.push(path); };
const clickAt = async (id) => { const b = await page.locator(`#${id}`).boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); };
try {
  await check('v3 accessible name description and axe without exclusions', async () => {
    await load();
    await expect(page.locator('#primary')).toHaveAccessibleName('Open Mountain escape An alpine lake and a quiet weekend.');
    await expect(page.locator('#primary')).toHaveAccessibleDescription('Opens the trip details without changing this page.');
    await expect(page.locator('#link')).toHaveAccessibleName('Read Mountain escape An alpine lake and a quiet weekend.');
    const a = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    await writeFile(`${out}/axe-v3.json`, JSON.stringify(a, null, 2));
    assert(a.violations.length === 0, 'Axe violations remain', a.violations.map(v => v.id));
    return { violations: a.violations.length, snapshot: await page.locator('#action-grid').ariaSnapshot() };
  });
  await check('fresh pointer entry and complete native keyboard preference comparison', async () => {
    await load(); await page.locator('#primary').click(); await page.keyboard.press('Tab'); const pointerThenTab = await focusId();
    await page.locator('#native-button').focus(); await page.keyboard.press('Tab'); const bareOrdinaryNext = await focusId();
    await page.locator('#native-button').focus(); await page.keyboard.press('Alt+Tab'); const bareOptionNext = await focusId();
    await load(); await page.locator('#before').focus(); const key = engine === 'webkit' ? 'Alt+Tab' : 'Tab'; const reverse = engine === 'webkit' ? 'Shift+Alt+Tab' : 'Shift+Tab';
    const sequence = [];
    for (let i = 0; i < 5; i += 1) { await page.keyboard.press(key); sequence.push(await focusId()); }
    assert(sequence[0] === 'primary' && sequence[1] === 'save' && sequence[2] === 'link' && sequence[3] === 'no-ripple' && sequence[4] === 'cancel', 'Reachable order mismatch', { sequence, pointerThenTab, bareOrdinaryNext, bareOptionNext });
    await page.keyboard.press(reverse); const back = await focusId(); await page.keyboard.press(reverse); const backLink = await focusId();
    assert(back === 'no-ripple' && backLink === 'link', 'Reverse exit mismatch', { back, backLink });
    return { pointerThenTab, bareOrdinaryNext, bareOptionNext, sequence, back, backLink, platformException: engine === 'webkit' ? 'Ordinary Tab skips equivalent native button/link controls; explicit Base UI tabindex remains reachable. Option+Tab visits all controls.' : null };
  });
  await check('consumer disabled commit then five real interaction cycles', async () => {
    await load(); const cycles = [];
    for (let i = 0; i < 5; i += 1) {
      await page.evaluate(() => { window.qaEvents = []; });
      await page.locator('#toggle-disabled').click(); await page.waitForFunction(() => document.querySelector('#primary').disabled === true);
      const before = await page.locator('#primary').evaluate(n => ({ disabled: n.disabled, attr: n.getAttribute('disabled'), native: n.matches(':disabled') }));
      await clickAt('primary'); await page.locator('#save').click();
      const disabledEvents = await page.evaluate(() => window.qaEvents);
      assert(!disabledEvents.some(e => e.id === 'primary' && e.type === 'click') && disabledEvents.filter(e => e.id === 'save' && e.type === 'click').length === 1, 'Committed disabled action activated', { before, disabledEvents });
      await page.locator('#toggle-disabled').click(); await page.waitForFunction(() => document.querySelector('#primary').disabled === false); await page.locator('#primary').click();
      const enabledEvents = await page.evaluate(() => window.qaEvents);
      assert(enabledEvents.filter(e => e.id === 'primary' && e.type === 'click').length === 1, 'Enabled action count mismatch', enabledEvents);
      cycles.push({ before, disabledEvents, enabledEvents });
    }
    return cycles;
  });
  await check('light dark standard theme focused visuals and forced-color native controls', async () => {
    const themes = [];
    for (const theme of ['light', 'dark']) {
      await load(`?theme=${theme}&scheme=standard`); await page.locator('#before').focus(); await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
      const data = await page.locator('#primary').evaluate(n => ({ focused: document.activeElement === n, visible: n.matches(':focus-visible'), outline: getComputedStyle(n).outline, offset: getComputedStyle(n).outlineOffset, color: getComputedStyle(n).color, duration: getComputedStyle(n, '::before').transitionDuration }));
      assert(data.focused && data.visible && getOutlineWidth(data.outline) >= 1, 'Focus outline absent', data); themes.push({ theme, ...data }); await capture(`focus-${theme}-standard`);
    }
    await load('?theme=dark&forced=1'); await page.locator('#before').focus(); await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab'); await page.emulateMedia({ forcedColors: 'active' });
    const forced = await page.evaluate(() => ({ media: matchMedia('(forced-colors:active)').matches, supports: CSS.supports('forced-color-adjust', 'auto'), nodes: Object.fromEntries(['primary', 'native-auto', 'native-none'].map(id => { const s = getComputedStyle(document.getElementById(id)); return [id, { color: s.color, background: s.backgroundColor, outline: s.outlineColor, forcedColorAdjust: s.forcedColorAdjust }]; })) }));
    await capture('forced-colors-native-controls'); await page.emulateMedia({ forcedColors: 'none' });
    return { themes, forced, forcedAdequacy: forced.nodes['native-auto'].color !== forced.nodes['native-none'].color ? 'UA actual substitution evidenced' : 'Emulation media alone inadequate: native auto/none compute same color' };
  });
  await check('press static reduced disableRipple and inert parent', async () => {
    await load(); await page.locator('#before').focus(); const b = await page.locator('#primary').boundingBox(); await page.mouse.move(b.x + 24, b.y + 24); await page.mouse.down(); await page.waitForTimeout(130); await capture('pointer-held-normal'); const normalInk = await page.locator('#primary [data-md3-ripple-ink]').count(); await page.mouse.up(); await page.waitForTimeout(600);
    await page.emulateMedia({ reducedMotion: 'reduce' }); await page.mouse.down(); await page.waitForTimeout(100); const reduced = await page.locator('#primary').evaluate(n => ({ ink: n.querySelectorAll('[data-md3-ripple-ink]').length, opacity: getComputedStyle(n, '::before').opacity, transition: getComputedStyle(n, '::before').transitionDuration })); await capture('pointer-held-reduced'); await page.mouse.up();
    const n = await page.locator('#no-ripple').boundingBox(); await page.mouse.move(n.x + 20, n.y + 20); await page.mouse.down(); const disabledInk = await page.locator('#no-ripple [data-md3-ripple-ink]').count(); await page.mouse.up();
    await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.locator('#primary-card').evaluate(n => { n.inert = true; }); await page.evaluate(() => { window.qaEvents = []; }); await clickAt('primary'); await page.locator('#primary').evaluate(n => n.focus()); const inert = await page.evaluate(() => ({ active: document.activeElement?.id, events: window.qaEvents }));
    assert(normalInk === 1 && reduced.ink === 0 && Number(reduced.opacity) > 0 && reduced.transition === '0s' && disabledInk === 0 && !inert.events.some(e => e.id === 'primary' && e.type === 'click') && inert.active !== 'primary', 'Motion suppression/inert mismatch', { normalInk, reduced, disabledInk, inert });
    return { normalInk, reduced, disabledInk, inert };
  });
  await check('native hidden reproduced with version and stylesheet provenance', async () => {
    await load('?mode=forms');
    const data = await page.evaluate(() => ({ version: document.querySelector('[data-harness-version]').getAttribute('data-harness-version'), nodes: ['hidden-button', 'hidden-link', 'hidden-native-button', 'hidden-native-link', 'hidden-parent'].map(id => { const n = document.getElementById(id); const s = getComputedStyle(n); return { id, hidden: n.hidden, display: s.display, rects: n.getClientRects().length, className: n.className, inlineStyle: n.getAttribute('style') }; }) }));
    await page.locator('#hidden-section').scrollIntoViewIfNeeded(); await capture('hidden-v3');
    assert(data.nodes.filter(n => ['hidden-button', 'hidden-link'].includes(n.id)).every(n => n.rects === 1 && n.display === 'block' && n.inlineStyle === null) && data.nodes.filter(n => n.id.includes('native')).every(n => n.rects === 0), 'Hidden defect did not reproduce', data);
    return { disposition: 'Confirmed invariant CAA-09 violation; this diagnostic reproducer assertion expects the observed defect, not a component PASS', data };
  });
  await check('actual Next RSC response and server HTML metadata', async () => {
    const server = await page.request.get('http://127.0.0.1:3100/surfaces'); const html = await server.text();
    const rsc = await page.request.get('http://127.0.0.1:3100/surfaces', { headers: { RSC: '1' } }); const body = await rsc.text();
    await writeFile(`${out}/rsc-response.txt`, body);
    assert(server.status() === 200 && html.includes('data-md3-card-action-area') && rsc.status() === 200 && /text\/x-component/.test(rsc.headers()['content-type']), 'Next boundary transport failed', { htmlStatus: server.status(), rscStatus: rsc.status(), contentType: rsc.headers()['content-type'] });
    return { htmlStatus: server.status(), hasServerActionMarkup: true, rscStatus: rsc.status(), rscContentType: rsc.headers()['content-type'], rscBytes: body.length, hasClientReference: body.includes('surface-demo') || body.includes('SurfaceDemo') };
  });
} finally {
  result.finishedAt = new Date().toISOString(); await writeFile(`${out}/results.json`, JSON.stringify(result, null, 2)); await context.close(); await browser.close();
}
function getOutlineWidth(value) { return Math.max(...value.split(' ').filter(v => v.endsWith('px')).map(parseFloat), 0); }
console.log(JSON.stringify({ engine, pass: result.checks.filter(c => c.status === 'PASS').length, fail: result.checks.filter(c => c.status !== 'PASS') }, null, 2));
