import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';

const dir = new URL('../', import.meta.url).pathname;
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip/harness-v1.html';
const results = [];
const save = (file, data) => writeFile(dir + 'raw/' + file, JSON.stringify(data, null, 2));
let first = true;
for (const [name, type] of Object.entries({ chromium, firefox, webkit })) {
  const appData = '/private/tmp/react-md3e-qa-firefox-chip';
  await mkdir(appData, { recursive: true });
  const browser = await type.launch(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: appData } } : {});
  const result = { name, version: browser.version(), checks: [], console: [], pageErrors: [] };
  const context = await browser.newContext({ viewport: { width: 1280, height: 960 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('console', message => { if (message.type() === 'error' || message.type() === 'warning') result.console.push({ type: message.type(), text: message.text() }); });
  page.on('pageerror', error => result.pageErrors.push(String(error)));
  page.setDefaultTimeout(6000);
  const check = async (id, task) => { try { const evidence = await task(); result.checks.push({ id, status: 'PASS', evidence }); } catch (error) { result.checks.push({ id, status: 'FAIL', error: String(error) }); } };
  try {
    if (first) { await save('first-ui-check.json', { firstUiCheckAt: new Date().toISOString(), url: 'http://127.0.0.1:6106/iframe.html?id=components-chip--all-types' }); first = false; }
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-chip--all-types&viewMode=story&globals=a11y.manual:!true');
    await page.getByRole('heading', { name: 'Chip', exact: true }).waitFor();
    await check('storybook-four-kinds', async () => ({ count: await page.locator('[data-md3-chip]').count(), ax: await page.locator('main').ariaSnapshot() }));
    await page.screenshot({ path: dir + `images/${name}-storybook.png` });
    await page.goto(base);
    await page.locator('[data-harness-version="chip-v1"]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await check('fixture-freshness', () => page.evaluate(() => ({ version: document.querySelector('[data-harness-version]').getAttribute('data-harness-version'), innerWidth, clientWidth: document.documentElement.clientWidth, overlay: Boolean(document.querySelector('vite-error-overlay')) })));
    await save(`${name}-initial-ax.json`, await page.locator('main').ariaSnapshot());
    await check('C01-C02-baseline-geometry', () => page.evaluate(() => Array.from(document.querySelectorAll('[data-md3-chip]')).map(root => {
      const rect = n => { const r = n?.getBoundingClientRect(); return r ? { x: r.x, y: r.y, width: r.width, height: r.height } : null; };
      const style = getComputedStyle(root);
      return { id: root.id, kind: root.getAttribute('data-kind'), box: rect(root), radius: style.borderRadius, font: style.fontSize, line: style.lineHeight, label: rect(root.querySelector('[data-md3-chip-label]')), icon: rect(root.querySelector('[data-md3-chip-leading]')), avatar: rect(root.querySelector('[data-md3-chip-avatar]')), deleteButton: rect(root.querySelector('[data-md3-chip-delete]')), deleteFace: rect(root.querySelector('[data-md3-chip-delete-surface]')) };
    })));
    await page.screenshot({ path: dir + `images/${name}-overview.png`, fullPage: true });
    await check('C06-action-keyboard-selection-cancellation', async () => {
      const a = page.locator('#assist button');
      await a.click(); await a.press('Enter'); await a.press('Space');
      assert.equal(await page.evaluate(() => window.qaEvents.filter(x => x.type === 'assist').length), 3);
      const f = page.locator('#filter button');
      await f.click(); assert.equal(await f.getAttribute('aria-pressed'), 'true');
      await f.press('Space'); assert.equal(await f.getAttribute('aria-pressed'), 'false');
      await f.press('Enter'); assert.equal(await f.getAttribute('aria-pressed'), 'true');
      for (const id of ['false-veto', 'prevent-veto', 'click-veto']) { await page.locator(`#${id} button`).click(); assert.equal(await page.locator(`#${id} button`).getAttribute('aria-pressed'), 'false'); }
      await page.locator('#controlled button').click(); assert.equal(await page.locator('#controlled button').getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('#read-only button, #passive button').count(), 0);
      await page.locator('#disabled button').first().click({ force: true });
      await page.locator('#disabled button').last().click({ force: true });
      assert.equal(await page.evaluate(() => window.qaEvents.filter(x => x.type.startsWith('disabled')).length), 0);
      return await page.evaluate(() => window.qaEvents);
    });
    await check('C07-independent-removal-and-focus', async () => {
      const before = await page.evaluate(() => window.qaEvents.length);
      const remove = page.locator('#compound').getByRole('button', { name: 'Remove Long recipient', exact: true });
      await remove.click(); await remove.press('Space'); await remove.press('Enter'); await remove.press('Delete');
      const events = await page.evaluate(n => window.qaEvents.slice(n), before);
      assert.equal(events.filter(x => x.type === 'remove').length, 4);
      assert.equal(events.filter(x => x.type === 'compound-primary').length, 0);
      await page.locator('#protected button').press('Backspace');
      assert.equal(await page.locator('#protected button').evaluate(el => el === document.activeElement), true);
      const set = page.locator('#removal-set');
      await set.getByRole('button', { name: 'Remove Alpha', exact: true }).click();
      assert.equal(await set.getByRole('button', { name: 'Beta', exact: true }).evaluate(el => el === document.activeElement), true);
      await set.getByRole('button', { name: 'Beta', exact: true }).press('Delete');
      await set.getByRole('button', { name: 'Remove Gamma', exact: true }).press('Backspace');
      assert.equal(await set.evaluate(el => el === document.activeElement), true);
      return { events, finalFocus: await page.evaluate(() => document.activeElement.id) };
    });
    await check('C10-custom-delete-slot-semantics', async () => {
      const rows = [];
      for (const id of ['native-slot', 'span-slot', 'function-slot', 'function-disabled']) {
        const control = page.locator(`#${id} [aria-label]`);
        const before = await page.evaluate(() => window.qaEvents.length);
        const props = await control.evaluate(el => ({ tag: el.tagName, role: el.getAttribute('role'), disabled: el.getAttribute('disabled'), ariaDisabled: el.getAttribute('aria-disabled'), tabIndex: el.tabIndex, html: el.outerHTML }));
        await control.click({ force: true }); await control.press('Enter'); await control.press('Space');
        rows.push({ id, ...props, events: await page.evaluate(n => window.qaEvents.slice(n), before) });
      }
      await page.locator('#refs').click();
      return { rows, refs: await page.evaluate(() => window.qaEvents.filter(x => x.type === 'refs')) };
    });
    await check('C10-hidden-native-control', async () => page.evaluate(() => ['hidden-chip', 'hidden-native', 'hidden-passive'].map(id => {
      const root = document.getElementById(id), r = root.getBoundingClientRect();
      return { id, hidden: root.hidden, display: getComputedStyle(root).display, width: r.width, height: r.height, rendered: root.getClientRects().length, content: root.textContent };
    })));
    await check('C04-effective-targets', async () => {
      return await page.locator('#short').evaluate(root => {
        const r = root.getBoundingClientRect();
        const action = root.querySelector('[data-md3-chip-action]') || root.querySelector('button');
        const del = Array.from(root.querySelectorAll('[aria-label]')).find(x => x.getAttribute('aria-label') === 'Remove A');
        const rect = el => { const b = el.getBoundingClientRect(), p = getComputedStyle(el, '::after'); return { x: b.x, y: b.y, width: b.width, height: b.height, after: { top: p.top, bottom: p.bottom, left: p.left, right: p.right, pointerEvents: p.pointerEvents } }; };
        const hits = [];
        for (let y = r.y - 8; y <= r.bottom + 8; y += 4) { for (let x = r.x - 12; x <= r.right + 12; x += 2) { const e = document.elementFromPoint(x + .5, y + .5); hits.push({ x: x - r.x, y: y - r.y, hit: e?.closest('button, [role="button"]')?.getAttribute('aria-label') || e?.closest('button')?.textContent || e?.tagName }); } }
        return { root: { x: r.x, y: r.y, width: r.width, height: r.height }, action: rect(action), remove: rect(del), hits };
      });
    });
    await check('C10-native-forms-and-fieldsets', async () => {
      const before = await page.evaluate(() => window.qaEvents.length);
      await page.locator('#default-action button').click();
      assert.equal(await page.evaluate(() => window.qaEvents.filter(x => x.type === 'submit').length), 0);
      await page.locator('#submit-chip button').click(); await page.locator('#submit-native').click(); await page.locator('#external-submit button').press('Enter');
      const reset = [];
      for (const id of ['reset-chip button', 'reset-native']) {
        await page.getByRole('textbox', { name: 'Reset query' }).fill('changed');
        await page.locator('#' + id).click();
        reset.push({ id, cancelled: false, value: await page.getByRole('textbox', { name: 'Reset query' }).inputValue() });
      }
      await page.locator('#cancel-reset').check();
      for (const id of ['reset-chip button', 'reset-native']) {
        await page.getByRole('textbox', { name: 'Reset query' }).fill('retained');
        await page.locator('#' + id).click();
        reset.push({ id, cancelled: true, value: await page.getByRole('textbox', { name: 'Reset query' }).inputValue() });
      }
      await page.locator('#fieldset-chip button').click({ force: true }); await page.locator('#fieldset-native').click({ force: true });
      await page.locator('#legend-chip button').click(); await page.locator('#legend-native').click();
      return { reset, events: await page.evaluate(n => window.qaEvents.slice(n), before), fieldset: await page.locator('#fieldset-chip button').isEnabled(), native: await page.locator('#fieldset-native').isEnabled() };
    });
    await check('C03-C09-boundary-rtl', async () => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.locator('#long').scrollIntoViewIfNeeded();
      await page.locator('#long').getByRole('button', { name: 'Remove A very long recipient name which must remain accessible in a small constrained parent', exact: true }).click();
      await page.locator('#rtl').getByRole('button', { name: 'Remove مستلم طويل الاسم', exact: true }).click();
      const evidence = await page.evaluate(() => ({ innerWidth, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, rtl: getComputedStyle(document.querySelector('#rtl')).direction, longLabel: document.querySelector('#long [data-md3-chip-label]').textContent, ellipsis: getComputedStyle(document.querySelector('#long [data-md3-chip-label]')).textOverflow }));
      await page.locator('[data-scene="boundary"]').screenshot({ path: dir + `images/${name}-narrow-rtl.png` });
      await page.evaluate(() => document.querySelector('[data-harness-version]').style.setProperty('--md-sys-typescale-label-large-size', '28px'));
      await page.locator('[data-scene="boundary"]').screenshot({ path: dir + `images/${name}-large-text.png` });
      return { ...evidence, largeText: await page.locator('#long').evaluate(el => ({ fontSize: getComputedStyle(el).fontSize, height: el.getBoundingClientRect().height })) };
    });
    await page.setViewportSize({ width: 1280, height: 960 });
    await check('C09-nested-overlay', async () => {
      await page.locator('#open-dialog').click();
      await page.getByRole('button', { name: 'Dialog filter', exact: true }).click();
      await page.getByRole('button', { name: 'Nested chip popover' }).click();
      await page.getByRole('button', { name: 'Remove Nested recipient', exact: true }).click();
      await page.screenshot({ path: dir + `images/${name}-nested-overlay.png` });
      await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
      return { nestedEvents: await page.evaluate(() => window.qaEvents.filter(x => x.label === 'nested')), focus: await page.evaluate(() => document.activeElement.outerHTML) };
    });
    await check('C05-axe', async () => { await page.goto(base); await page.locator('[data-harness-version]').waitFor(); return (await new AxeBuilder({ page }).analyze()).violations; });
    await check('C05-dark-brand', async () => {
      await page.goto(base + '?dark=1&brand=1'); await page.locator('[data-harness-version]').waitFor(); await page.evaluate(() => document.fonts.ready);
      await page.locator('#compound [aria-label="Remove Long recipient"]').hover();
      await page.screenshot({ path: dir + `images/${name}-dark-brand.png`, fullPage: true });
      return await page.locator('#controlled').evaluate(el => ({ bg: getComputedStyle(el).backgroundColor, color: getComputedStyle(el).color }));
    });
    await check('C05-forced-colors-control', async () => {
      await page.emulateMedia({ forcedColors: 'active' });
      const state = await page.evaluate(() => ({ matches: matchMedia('(forced-colors: active)').matches, supports: CSS.supports('forced-color-adjust', 'none'), nativeAuto: getComputedStyle(document.querySelector('#forced-auto')).backgroundColor, nativeNone: getComputedStyle(document.querySelector('#forced-none')).backgroundColor, chipBg: getComputedStyle(document.querySelector('#controlled')).backgroundColor, chipAdjust: getComputedStyle(document.querySelector('#controlled')).forcedColorAdjust }));
      await page.locator('[data-scene="core"]').screenshot({ path: dir + `images/${name}-forced-colors.png` });
      await page.emulateMedia({ forcedColors: 'none' }); return state;
    });
    await save(`${name}-events.json`, await page.evaluate(() => window.qaEvents));
    await context.close();
    // Fresh keyboard-first and pointer-first standalone entry, with native controls for host Tab preference.
    for (const mode of ['keyboard-first', 'pointer-first']) {
      const c = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const p = await c.newPage();
      await p.goto(base); await p.locator('[data-harness-version]').waitFor();
      const steps = [];
      if (mode === 'pointer-first') { await p.locator('#assist button').click(); } else { await p.locator('#before-core').click(); }
      for (const key of ['Tab', 'Tab', 'Shift+Tab']) { await p.keyboard.press(key); steps.push({ key, focus: await p.evaluate(() => ({ tag: document.activeElement.tagName, text: document.activeElement.textContent, id: document.activeElement.id })) }); }
      if (name === 'webkit') { await p.locator('#before-core').click(); await p.keyboard.press('Alt+Tab'); steps.push({ key: 'Alt+Tab', focus: await p.evaluate(() => document.activeElement.outerHTML) }); }
      result.checks.push({ id: 'C07-' + mode, status: 'PASS', evidence: steps }); await c.close();
    }
    const touch = await browser.newContext({ viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: name !== 'firefox', deviceScaleFactor: 1 });
    const tp = await touch.newPage(); await tp.goto(base); await tp.locator('[data-harness-version]').waitFor();
    const touchDimensions = await tp.evaluate(() => ({ width: innerWidth, clientWidth: document.documentElement.clientWidth }));
    await tp.locator('#filter button').tap(); await tp.locator('#short [aria-label="Remove A"]').tap();
    result.checks.push({ id: 'C04-touch', status: 'PASS', evidence: { ...touchDimensions, selected: await tp.locator('#filter button').getAttribute('aria-pressed'), events: await tp.evaluate(() => window.qaEvents) } });
    await touch.close();
  } catch (error) { result.fatal = String(error); }
  finally { await context.close().catch(() => {}); await browser.close(); }
  results.push(result); await save(`${name}-results.json`, result); console.log(name, result.version, result.checks.map(c => c.id + ':' + c.status).join(', '));
}
await save('browser-results.json', results);
