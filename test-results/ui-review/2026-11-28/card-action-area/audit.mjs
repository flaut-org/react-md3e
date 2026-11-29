import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = 'test-results/ui-review/2026-11-28/card-action-area';
const engine = process.argv[2] || 'chromium';
const type = { chromium, firefox, webkit }[engine];
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-action-area/harness.html';
const out = `${dir}/${engine}`;
await mkdir(out, { recursive: true });
await mkdir(`/private/tmp/react-md3e-qa-firefox-card-action-area`, { recursive: true });
const browser = await type.launch({ headless: true, ...(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-card-action-area' } } : {}) });
const context = await browser.newContext({ viewport: { width: 1000, height: 900 }, reducedMotion: 'no-preference', deviceScaleFactor: 1 });
const page = await context.newPage();
page.setDefaultTimeout(7000);
const results = { engine, version: browser.version(), platform: process.platform, arch: process.arch, startedAt: new Date().toISOString(), checks: [], console: [], pageerrors: [], images: [], motion: [], observations: {} };
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') results.console.push({ type: m.type(), text: m.text() }); });
page.on('pageerror', (e) => results.pageerrors.push(String(e)));
const check = async (name, fn) => { try { const detail = await fn(); results.checks.push({ name, status: 'PASS', detail }); } catch (error) { results.checks.push({ name, status: 'FAIL', error: String(error), stack: error.stack }); } console.log(`${engine}: ${name}: ${results.checks.at(-1).status}`); };
const assert = (condition, message, detail) => { if (!condition) throw new Error(`${message} ${detail === undefined ? '' : JSON.stringify(detail)}`); };
const resetEvents = () => page.evaluate(() => { window.qaEvents = []; });
const events = () => page.evaluate(() => window.qaEvents);
const clicks = async (id) => (await events()).filter((e) => e.id === id && e.type === 'click').length;
const focused = () => page.evaluate(() => document.activeElement?.id);
const rect = async (id) => page.locator(`#${id}`).boundingBox();
const centerClick = async (id, options = {}) => { const b = await rect(id); assert(b && b.width > 0, `No visible rectangle: ${id}`); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2, options); };
const screenshot = async (name, fullPage = false) => { const file = `${out}/${name}.png`; await page.screenshot({ path: file, fullPage, animations: 'allow' }); results.images.push(file); };
const load = async (query = '') => { await page.goto(`${base}${query}`); await page.locator('[data-harness-version="card-action-area-v1"]').waitFor(); await page.evaluate(() => document.fonts.ready); };
const meta = JSON.parse(await readFile(`${dir}/discovery-meta.json`, 'utf8'));
if (!meta.firstUiCheckAt) { meta.firstUiCheckAt = new Date().toISOString(); await writeFile(`${dir}/discovery-meta.json`, JSON.stringify(meta, null, 2)); }

try {
  await check('built Storybook primary and sibling actions', async () => {
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-card--primary-action&viewMode=story&globals=brand:forest;colorScheme:dark');
    await page.getByRole('button', { name: /^Mountain escape/ }).click();
    await page.getByRole('button', { name: 'Save trip', exact: true }).click();
    const text = await page.getByText('Opened: 1; Saved: 1', { exact: true }).innerText();
    await screenshot('storybook-primary');
    return { text, url: page.url() };
  });
  await load();
  await check('native roles names descriptions refs and default type', async () => {
    const snapshot = await page.locator('#action-grid').ariaSnapshot();
    const data = await page.evaluate(() => ({ button: { tag: window.qaRefs.primary?.tagName, type: window.qaRefs.primary?.getAttribute('type'), name: window.qaRefs.primary?.getAttribute('aria-label'), description: window.qaRefs.primary?.getAttribute('aria-describedby') }, link: { tag: window.qaRefs.link?.tagName, href: window.qaRefs.link?.getAttribute('href') } }));
    assert(data.button.tag === 'BUTTON' && data.button.type === 'button' && data.button.name === 'Open mountain escape' && data.button.description === 'primary-description' && data.link.tag === 'A', 'Native API mismatch', data);
    return { data, snapshot };
  });
  await check('button pointer and keyboard exactly once / key cancellation', async () => {
    await resetEvents(); await page.locator('#primary').click(); await page.locator('#primary').focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Space');
    assert(await clicks('primary') === 3, 'Button activation count', await events());
    assert(await focused() === 'primary', 'Unexpected focus after action', await focused());
    await page.locator('#cancel').focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Space');
    assert(await clicks('cancel') === 0, 'Canceled keys activated action', await events());
    return await events();
  });
  await check('keyboard-first entry exit with native preference control', async () => {
    await load(); await page.locator('#before').focus(); await page.keyboard.press('Tab'); const ordinaryEntry = await focused();
    const sequence = [ordinaryEntry];
    for (let i = 0; i < 10; i += 1) { await page.keyboard.press('Tab'); sequence.push(await focused()); }
    let alternative = null;
    if (ordinaryEntry !== 'primary' && engine === 'webkit') { await page.locator('#before').focus(); await page.keyboard.press('Alt+Tab'); alternative = await focused(); }
    assert(ordinaryEntry === 'primary' || alternative === 'primary', 'Action not keyboard reachable', { sequence, alternative });
    await page.locator('#primary').focus(); await page.keyboard.press(engine === 'webkit' && ordinaryEntry !== 'primary' ? 'Alt+Tab' : 'Tab'); const next = await focused();
    await page.keyboard.press(engine === 'webkit' && ordinaryEntry !== 'primary' ? 'Shift+Alt+Tab' : 'Shift+Tab'); const previous = await focused();
    assert(next === 'save' && previous === 'primary', 'Action/sibling Tab order mismatch', { next, previous });
    return { ordinaryEntry, sequence, alternative, next, previous, note: ordinaryEntry !== 'primary' ? 'WebKit ordinary Tab skipped native controls too; Option+Tab used' : undefined };
  });
  await check('link Enter vs Space and native scrolling', async () => {
    await load(); await resetEvents(); await page.locator('#link').focus(); const before = await page.evaluate(() => scrollY); await page.keyboard.press('Space'); await page.waitForTimeout(200); const after = await page.evaluate(() => scrollY);
    assert(await clicks('link') === 0 && !page.url().includes('#destination'), 'Space activated native link', await events());
    await page.locator('#link').focus(); await page.keyboard.press('Enter'); assert(page.url().endsWith('#destination'), 'Enter did not navigate', page.url()); assert(await clicks('link') === 1, 'Link Enter count', await events());
    await load(); await page.locator('#native-link').focus(); const nativeBefore = await page.evaluate(() => scrollY); await page.keyboard.press('Space'); await page.waitForTimeout(200); const nativeAfter = await page.evaluate(() => scrollY);
    return { before, after, nativeBefore, nativeAfter, events: await events() };
  });
  await check('native target modified click and download', async () => {
    await load();
    let popupPromise = context.waitForEvent('page'); await page.locator('#target-link').click(); const popup = await popupPromise; await popup.waitForLoadState('domcontentloaded'); const targetUrl = popup.url(); await popup.close();
    popupPromise = context.waitForEvent('page'); await page.locator('#link').click({ modifiers: [process.platform === 'darwin' ? 'Meta' : 'Control'] }); const modified = await popupPromise; await modified.waitForLoadState('domcontentloaded'); const modifiedUrl = modified.url(); await modified.close();
    const downloadPromise = page.waitForEvent('download'); await page.locator('#download-link').click(); const download = await downloadPromise;
    assert(targetUrl.includes('target=opened') && modifiedUrl.endsWith('#destination') && download.suggestedFilename() === 'trip-guide.txt', 'Native link behavior mismatch', { targetUrl, modifiedUrl, file: download.suggestedFilename() });
    return { targetUrl, modifiedUrl, file: download.suggestedFilename() };
  });
  await check('disabled pointer keyboard auxiliary and sibling independence', async () => {
    await load(); await resetEvents(); await centerClick('disabled-button'); await centerClick('disabled-link'); await centerClick('disabled-link', { button: 'middle' });
    const data = await page.evaluate(() => ({ buttonDisabled: document.querySelector('#disabled-button').disabled, linkHref: document.querySelector('#disabled-link').getAttribute('href'), linkDisabled: document.querySelector('#disabled-link').getAttribute('aria-disabled'), linkTab: document.querySelector('#disabled-link').tabIndex }));
    assert(await clicks('disabled-button') === 0 && await clicks('disabled-link') === 0 && data.buttonDisabled && data.linkHref === null && data.linkDisabled === 'true' && data.linkTab === -1, 'Disabled behavior mismatch', { data, events: await events() });
    await page.locator('#toggle-disabled').click(); await centerClick('primary'); assert(await clicks('primary') === 0, 'Dynamic disabled action clicked'); await page.locator('#save').click(); assert(await clicks('save') === 1, 'Disabled area blocked sibling'); await page.locator('#toggle-disabled').click(); await page.locator('#primary').click(); assert(await clicks('primary') === 1, 'Reenabled action failed');
    return { data, events: await events(), hash: new URL(page.url()).hash };
  });
  await check('pointer cancel outside and rapid lifecycle cleanup', async () => {
    await load(); await resetEvents(); const b = await rect('primary'); await page.mouse.move(b.x + 30, b.y + 30); await page.mouse.down(); await page.mouse.move(960, 20); await page.mouse.up(); assert(await clicks('primary') === 0, 'Release outside activated');
    for (let i = 0; i < 5; i += 1) await page.locator('#primary').click({ delay: 15 });
    assert(await clicks('primary') === 5, 'Rapid count mismatch', await events()); await page.waitForTimeout(1200); assert(await page.locator('[data-md3-ripple-ink]').count() === 0, 'Stale ripple remained');
    await page.locator('#toggle-mount').click(); const refCleared = await page.evaluate(() => window.qaRefs.mounted === null); assert(refCleared, 'Ref not cleared on unmount');
    return { events: await events(), refCleared };
  });
  await check('forms native default submit reset association and cancel', async () => {
    await load('?mode=forms'); await resetEvents(); await page.locator('#default-form').click(); assert(!(await events()).some(e => e.type === 'submit'), 'Default submitted');
    await page.locator('#submit-form').click(); await page.locator('#external-submit').click(); await page.locator('#cancel-submit').click(); await page.locator('#native-submit').click();
    const submissions = (await events()).filter(e => e.type === 'submit'); assert(submissions.length === 3 && submissions[0].submitter === 'submit-form' && submissions[0].data.some(([key, value]) => key === 'intent' && value === 'book') && submissions[1].submitter === 'external-submit' && submissions[2].submitter === 'native-submit', 'Submit data mismatch', submissions);
    await page.locator('#traveler').fill('Changed'); await page.locator('#reset-form').click(); assert(await page.locator('#traveler').inputValue() === 'Ada', 'Library reset failed'); await page.locator('#traveler').fill('Changed again'); await page.locator('#native-reset').click(); assert(await page.locator('#traveler').inputValue() === 'Ada', 'Native reset failed');
    return await events();
  });
  await check('fieldset disabled and first legend native comparison', async () => {
    await load('?mode=forms'); await resetEvents(); await centerClick('fieldset-library'); await centerClick('fieldset-native'); await page.locator('#legend-library').click(); await page.locator('#legend-native').click(); await page.locator('#fieldset-link').click();
    const data = await page.evaluate(() => Object.fromEntries(['fieldset-library', 'fieldset-native', 'legend-library', 'legend-native'].map(id => [id, document.getElementById(id).matches(':disabled')])));
    assert(await clicks('fieldset-library') === 0 && await clicks('fieldset-native') === 0 && await clicks('legend-library') === 1 && await clicks('legend-native') === 1 && await clicks('fieldset-link') === 1, 'Native fieldset behavior mismatch', { data, events: await events() });
    return { data, events: await events() };
  });
  await check('accepted native hidden behavior compared to bare controls', async () => {
    await load('?mode=forms'); await resetEvents();
    const data = await page.evaluate(() => Object.fromEntries(['hidden-button', 'hidden-native-button', 'hidden-link', 'hidden-native-link', 'hidden-parent'].map(id => { const n = document.getElementById(id); const s = getComputedStyle(n); n.focus(); const r = n.getBoundingClientRect(); return [id, { hidden: n.hidden, display: s.display, rects: n.getClientRects().length, width: r.width, height: r.height, focused: document.activeElement === n }]; })));
    for (const id of ['hidden-button', 'hidden-link']) { if (data[id].rects) { await page.locator(`#${id}`).scrollIntoViewIfNeeded(); await centerClick(id); } }
    await page.locator('#hidden-section').scrollIntoViewIfNeeded(); await screenshot('hidden-native-control'); results.observations.hidden = { data, events: await events() };
    assert(data['hidden-button'].rects === 0 && data['hidden-link'].rects === 0 && !data['hidden-button'].focused && !data['hidden-link'].focused, 'Native hidden ignored by library action areas', results.observations.hidden);
    return results.observations.hidden;
  });
  await check('long constrained enlarged RTL dark and live resize', async () => {
    await page.setViewportSize({ width: 320, height: 700 }); await load('?mode=layout&theme=dark&dir=rtl&scale=2');
    await page.locator('#layout-filled').focus();
    const data = await page.evaluate(() => ({ viewport: innerWidth, documentWidth: document.documentElement.scrollWidth, rows: ['filled', 'elevated', 'outlined'].map(variant => { const a = document.getElementById(`layout-${variant}`); const t = document.getElementById(`text-${variant}`); const card = document.getElementById(`layout-card-${variant}`); const r = a.getBoundingClientRect(); const c = card.getBoundingClientRect(); return { variant, action: r.toJSON(), card: c.toJSON(), clientWidth: a.clientWidth, scrollWidth: a.scrollWidth, textClientHeight: t.clientHeight, textScrollHeight: t.scrollHeight, fontSize: getComputedStyle(a).fontSize, direction: getComputedStyle(a).direction, textAlign: getComputedStyle(a).textAlign, text: t.textContent }; }) }));
    results.observations.layout = data; await screenshot('enlarged-rtl-dark', true);
    assert(data.documentWidth <= 320.5 && data.rows.every(r => r.scrollWidth <= r.clientWidth + .5 && r.textScrollHeight <= r.textClientHeight + .5 && Math.abs(r.action.width - r.card.width) <= 2.5 && r.direction === 'rtl'), 'Constrained text lost/overflowed', data);
    await page.locator('#layout-filled').click(); await page.setViewportSize({ width: 780, height: 500 }); await page.locator('#layout-outlined').click(); await page.locator('#scroll-action').scrollIntoViewIfNeeded(); await page.locator('#scroll-action').click(); assert(await clicks('scroll-action') === 1, 'Scrolling parent action unreachable');
    return { data, events: await events(), resizedViewport: await page.evaluate(() => ({ innerWidth, width: document.documentElement.clientWidth })) };
  });
  await check('normal focus light dark and automated accessibility', async () => {
    await page.setViewportSize({ width: 1000, height: 900 }); await load(); await page.locator('#before').focus(); await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab'); const data = await page.locator('#primary').evaluate(n => ({ focus: n === document.activeElement, visible: n.matches(':focus-visible'), outline: getComputedStyle(n).outline, offset: getComputedStyle(n).outlineOffset })); assert(data.focus && data.visible && !data.outline.startsWith('0px'), 'Focus indicator absent', data); await screenshot('focus-light');
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze(); await writeFile(`${out}/axe.json`, JSON.stringify(axe, null, 2)); assert(axe.violations.length === 0, 'Axe violations', axe.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })));
    await load('?theme=dark'); await page.locator('#before').focus(); await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab'); await screenshot('focus-dark');
    await page.emulateMedia({ forcedColors: 'active' }); const forced = await page.locator('#primary').evaluate(n => ({ media: matchMedia('(forced-colors: active)').matches, supportsAdjust: CSS.supports('forced-color-adjust', 'auto'), color: getComputedStyle(n).color, outline: getComputedStyle(n).outlineColor, nativeColor: getComputedStyle(document.querySelector('#native-button')).color })); await screenshot('forced-colors-focus'); await page.emulateMedia({ forcedColors: 'none' }); return { data, forced };
  });
  await check('nested Dialog Popover action integration', async () => {
    await load('?mode=overlays'); await page.locator('#open-dialog').click(); await page.locator('#dialog-action').click(); await page.locator('#open-popover').click(); await page.locator('#popover-action').click(); assert(await clicks('dialog-action') === 1 && await clicks('popover-action') === 1, 'Nested action lost', await events()); await screenshot('nested-overlay'); await page.keyboard.press('Escape'); await page.locator('#close-dialog').click(); await page.waitForTimeout(600); return { events: await events(), focusAfter: await focused() };
  });
  await check('production Next SSR hydration actions', async () => {
    const response = await page.goto('http://127.0.0.1:3100/surfaces'); const html = await response.text(); const primary = page.getByRole('button', { name: /^Mountain escape/ }); await primary.click(); await primary.focus(); await page.keyboard.press('Space'); await page.getByRole('button', { name: 'Save trip', exact: true }).click(); const counter = await page.getByTestId('surface-action-count').innerText(); assert(counter.includes('Opened: 2; Saved: 1; Submitted: 0'), 'Hydrated outcome mismatch', counter); assert(html.includes('data-md3-card-action-area'), 'No server action markup'); return { status: response.status(), serverActionMarkup: true, counter };
  });
} finally {
  results.finishedAt = new Date().toISOString(); await writeFile(`${out}/results.json`, JSON.stringify(results, null, 2)); await context.close(); await browser.close();
}
console.log(JSON.stringify({ engine, version: results.version, pass: results.checks.filter(c => c.status === 'PASS').length, failed: results.checks.filter(c => c.status === 'FAIL').map(c => c.name), pageerrors: results.pageerrors }, null, 2));
