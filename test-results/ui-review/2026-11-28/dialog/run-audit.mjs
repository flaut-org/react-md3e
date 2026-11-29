import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
import { waitForOverlayEntry } from '../../../../packages/react-md3e/tests/browser/ui-quality/assertions.ts';

const out = resolve('test-results/ui-review/2026-11-28/dialog/rerun');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog/harness.html';
await mkdir(out, { recursive: true });
const result = { startedAt: new Date().toISOString(), platform: process.platform, arch: process.arch, browsers: [], checks: [], errors: [], images: [], motion: [] };
await writeFile(resolve(out, 'first-ui-check.json'), JSON.stringify({ firstUiCheckAt: result.startedAt }));
const adapter = { outputDir: out, outputPath: (name) => resolve(out, name), attach: async () => {} };
const pause = (page, ms) => page.waitForTimeout(ms);
async function stable(page) {
  await waitForOverlayEntry(page.getByTestId('popup'));
}
async function shot(page, name) {
  await page.screenshot({ path: resolve(out, `${name}.png`), animations: 'allow' });
  result.images.push(`${name}.png`);
}
async function check(name, callback) {
  try {
    const data = await callback();
    result.checks.push({ name, status: 'PASS', data });
  } catch (error) {
    result.checks.push({ name, status: 'FAIL', error: String(error) });
  }
  await writeFile(resolve(out, 'raw-results.json'), JSON.stringify(result, null, 2));
}
async function go(page, query = '') {
  await page.goto(`${base}${query}`);
  await page.getByTestId('opener').waitFor();
  await page.evaluate(async () => { await document.fonts.ready; });
}
async function open(page, input = 'click') {
  if (input === 'keyboard') {
    await page.getByTestId('opener').focus();
    await page.keyboard.press('Enter');
  } else if (input === 'tap') {
    await page.getByTestId('opener').tap();
  } else {
    await page.getByTestId('opener').click();
  }
  await expect(page.getByTestId('popup')).toBeVisible();
}
async function surface(page) {
  return page.getByTestId('popup').evaluate((node) => {
    const box = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    const active = document.activeElement;
    return { x: box.x, y: box.y, width: box.width, height: box.height, right: box.right, bottom: box.bottom, scrollWidth: node.scrollWidth, clientWidth: node.clientWidth, role: node.getAttribute('role'), modal: node.getAttribute('aria-modal'), label: node.getAttribute('aria-labelledby'), description: node.getAttribute('aria-describedby'), focusInside: node.contains(active), focused: active?.getAttribute('data-testid') || active?.tagName, background: style.backgroundColor, direction: style.direction, radius: style.borderRadius, finiteAnimations: node.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations !== Infinity).length };
  });
}

for (const engine of [chromium, firefox, webkit]) {
  let browser;
  try {
    if (engine.name() === 'firefox') {
      await mkdir('/private/tmp/react-md3e-qa-firefox-dialog', { recursive: true });
    }
    browser = await engine.launch(engine.name() === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-dialog' } } : {});
  } catch (error) {
    result.errors.push({ engine: engine.name(), launch: String(error) });
    continue;
  }
  result.browsers.push({ name: engine.name(), version: browser.version() });
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const prefix = `${engine.name()}-${reducedMotion}`;
    const context = await browser.newContext({ viewport: { width: 1000, height: 720 }, reducedMotion, locale: 'en-US', timezoneId: 'UTC', recordVideo: { dir: resolve(out, 'videos'), size: { width: 1000, height: 720 } } });
    const page = await context.newPage();
    page.on('pageerror', (error) => result.errors.push({ prefix, pageerror: String(error) }));
    page.on('console', (message) => { if (message.type() === 'error') result.errors.push({ prefix, console: message.text() }); });
    page.setDefaultTimeout(5000);

    await check(`${prefix}: open/focus/name/geometry/motion`, async () => {
      await go(page);
      const recorder = await recordMotion(page, { popup: '[data-testid="popup"]', backdrop: '[data-md3-dialog-backdrop]' });
      await open(page, 'keyboard');
      for (let index = 0; index < 5; index += 1) {
        await shot(page, `${prefix}-entry-${index}`);
      }
      await stable(page);
      const data = await recorder.stop(adapter, `${prefix}-entry-motion`);
      const spatial = analyzeSpatialConstraints(data, [{ id: 'DLG-06-popup', kind: 'containment', target: 'popup', boundary: 'viewport' }, { id: 'DLG-06-scrim', kind: 'attachment', target: 'backdrop', boundary: 'viewport', edge: 'left' }, { id: 'DLG-06-scrim-right', kind: 'attachment', target: 'backdrop', boundary: 'viewport', edge: 'right' }, { id: 'DLG-06-scrim-bottom', kind: 'attachment', target: 'backdrop', boundary: 'viewport', edge: 'bottom' }], { tolerancePx: 0.5, minSamples: 2, maxFrameGapMs: 100 });
      result.motion.push({ prefix, phase: 'entry', spatial, poses: [...new Set(data.frames.filter((f) => f.elements.popup).map((f) => `${f.elements.popup.x},${f.elements.popup.y},${f.elements.popup.width},${f.elements.popup.opacity}`))].length });
      const box = await surface(page);
      expect(box.focusInside).toBe(true);
      expect(box.width).toBeLessThanOrEqual(561);
      expect(box.width).toBeGreaterThanOrEqual(279);
      expect(box.modal).toBe('true');
      expect(box.label).toBeTruthy();
      expect(spatial.violations).toEqual([]);
      await shot(page, `${prefix}-basic`);
      return box;
    });

    await check(`${prefix}: Tab containment and native form`, async () => {
      await openIfNeeded(page);
      const focused = [];
      for (let index = 0; index < 12; index += 1) {
        await page.keyboard.press(index < 8 ? 'Tab' : 'Shift+Tab');
        await expect.poll(async () => (await surface(page)).focusInside).toBe(true);
        const observation = await surface(page);
        focused.push(observation.focused);
        expect(observation.focusInside).toBe(true);
      }
      await page.getByTestId('field').fill('Typed collection');
      await page.getByTestId('field').press('Enter');
      const submits = await page.evaluate(() => window.qaEvents.filter((e) => e.type === 'submit').length);
      expect(submits).toBe(1);
      return { focused, submits };
    });

    await check(`${prefix}: axe/manual semantics`, async () => {
      await openIfNeeded(page);
      await stable(page);
      const axe = await new AxeBuilder({ page }).analyze();
      await writeFile(resolve(out, `${prefix}-axe.json`), JSON.stringify(axe, null, 2));
      const popup = page.getByTestId('popup');
      expect(await popup.getAttribute('aria-modal')).toBe('true');
      expect(await popup.evaluate((n) => !!n.closest('[inert], [aria-hidden="true"]'))).toBe(false);
      expect(axe.violations).toEqual([]);
      return { violations: axe.violations };
    });

    await check(`${prefix}: escape/focus restoration/exit motion`, async () => {
      await openIfNeeded(page);
      const recorder = await recordMotion(page, { popup: '[data-testid="popup"]', backdrop: '[data-md3-dialog-backdrop]' });
      await page.keyboard.press('Escape');
      await expect(page.getByTestId('popup')).toBeHidden();
      const data = await recorder.stop(adapter, `${prefix}-exit-motion`);
      const spatial = analyzeSpatialConstraints(data, [{ id: 'DLG-06-exit-popup', kind: 'containment', target: 'popup', boundary: 'viewport' }], { tolerancePx: 0.5, minSamples: 2, maxFrameGapMs: 100 });
      result.motion.push({ prefix, phase: 'exit', spatial });
      await expect(page.getByTestId('opener')).toBeFocused();
      const events = await page.evaluate(() => window.qaEvents);
      expect(events.filter((e) => e.type === 'close-request')).toEqual([{ type: 'close-request', reason: 'escapeKeyDown', eventType: 'keydown', native: true }]);
      return events;
    });

    await check(`${prefix}: controlled veto/Escape disabled`, async () => {
      await go(page, '?veto=true');
      await open(page);
      await stable(page);
      await page.keyboard.press('Escape');
      await page.mouse.click(5, 5);
      await expect(page.getByTestId('popup')).toBeVisible();
      const events = await page.evaluate(() => window.qaEvents);
      expect(events.map((e) => e.reason)).toEqual(['escapeKeyDown', 'backdropClick']);
      expect((await surface(page)).focusInside).toBe(true);
      await go(page, '?disable=true');
      await open(page);
      await page.keyboard.press('Escape');
      await expect(page.getByTestId('popup')).toBeVisible();
      expect(await page.evaluate(() => window.qaEvents)).toEqual([]);
      await page.getByTestId('cancel').click();
      await expect(page.getByTestId('popup')).toBeHidden();
      return events;
    });

    await check(`${prefix}: nested confirmation/focus`, async () => {
      await go(page);
      await open(page);
      await page.getByTestId('child-opener').click();
      await expect(page.getByTestId('child-popup')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByTestId('child-popup')).toBeHidden();
      await expect(page.getByTestId('popup')).toBeVisible();
      await expect(page.getByTestId('child-opener')).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(page.getByTestId('popup')).toBeHidden();
      return await page.evaluate(() => window.qaEvents);
    });

    await check(`${prefix}: compact dark RTL constrained parent`, async () => {
      await page.setViewportSize({ width: 320, height: 480 });
      await go(page, '?constrained=true&rtl=true&theme=dark&wide=true');
      await open(page);
      await stable(page);
      const box = await surface(page);
      await shot(page, `${prefix}-dark-rtl-320`);
      expect(box.x).toBeGreaterThanOrEqual(23);
      expect(box.right).toBeLessThanOrEqual(297);
      expect(box.direction).toBe('rtl');
      await page.getByTestId('cancel').click();
      await expect(page.getByTestId('popup')).toBeHidden();
      return box;
    });
    await context.close();
  }

  if (engine.name() === 'chromium') {
    const context = await browser.newContext({ viewport: { width: 1000, height: 720 }, locale: 'en-US', timezoneId: 'UTC', recordVideo: { dir: resolve(out, 'videos'), size: { width: 1000, height: 720 } } });
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    page.on('pageerror', (error) => result.errors.push({ prefix: 'chromium-exploratory', pageerror: String(error) }));
    await check('Chromium: keepMounted hidden + preserves value', async () => {
      await go(page, '?keep=true');
      await open(page);
      await page.getByTestId('field').fill('Persisted input');
      await page.getByTestId('cancel').click();
      await expect(page.getByTestId('popup')).toBeHidden();
      expect(await page.getByTestId('popup').count()).toBe(1);
      await page.keyboard.press('Tab');
      expect(await page.getByTestId('popup').evaluate((n) => n.contains(document.activeElement))).toBe(false);
      await open(page);
      await expect(page.getByTestId('field')).toHaveValue('Persisted input');
      return await surface(page);
    });
    await check('Chromium: initial/final focus refs', async () => {
      await go(page, '?initial=title&final=target');
      await open(page);
      await expect(page.getByTestId('title')).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(page.getByTestId('popup')).toBeHidden();
      await expect(page.getByTestId('final-target')).toBeFocused();
    });
    await check('Chromium: inside-to-outside pointer drag', async () => {
      await go(page);
      await open(page);
      await stable(page);
      const box = await page.getByTestId('title').boundingBox();
      await page.mouse.move(box.x + 20, box.y + 10);
      await page.mouse.down();
      await page.mouse.move(5, 5);
      await page.mouse.up();
      await expect(page.getByTestId('popup')).toBeVisible();
      expect(await page.evaluate(() => window.qaEvents)).toEqual([]);
      await page.mouse.click(5, 5);
      await expect(page.getByTestId('popup')).toBeHidden();
    });
    for (const scroll of ['paper', 'body']) {
      for (const height of [480, 220]) {
        await check(`Chromium: long ${scroll} 320x${height}`, async () => {
          await page.setViewportSize({ width: 320, height });
          await go(page, `?long=true&scroll=${scroll}`);
          await open(page);
          await stable(page);
          const before = await surface(page);
          await shot(page, `chromium-long-${scroll}-${height}-before`);
          await page.getByTestId('confirm').scrollIntoViewIfNeeded();
          const action = await page.getByTestId('confirm').boundingBox();
          await shot(page, `chromium-long-${scroll}-${height}-actions`);
          expect(action.y).toBeGreaterThanOrEqual(-0.5);
          expect(action.y + action.height).toBeLessThanOrEqual(height + 0.5);
          await page.getByTestId('confirm').click();
          await expect(page.getByTestId('popup')).toBeHidden();
          return { before, action };
        });
      }
    }
    await check('Chromium: 320x220 larger text paper accessibility', async () => {
      await page.setViewportSize({ width: 320, height: 220 });
      await go(page, '?long=true&large=true');
      await open(page);
      await stable(page);
      await shot(page, 'chromium-large-short-paper');
      const before = await surface(page);
      await page.getByTestId('confirm').scrollIntoViewIfNeeded();
      await page.getByTestId('confirm').click();
      await expect(page.getByTestId('popup')).toBeHidden();
      return before;
    });
    await check('Chromium: full-screen resize + long body', async () => {
      await page.setViewportSize({ width: 320, height: 480 });
      await go(page, '?full=true&long=true&scroll=body');
      await open(page);
      await stable(page);
      const first = await surface(page);
      await shot(page, 'chromium-full-screen-320');
      expect(first.x).toBeCloseTo(0, 0);
      expect(first.y).toBeCloseTo(0, 0);
      expect(first.width).toBeCloseTo(320, 0);
      expect(first.height).toBeCloseTo(480, 0);
      expect(first.radius).toBe('0px');
      await page.setViewportSize({ width: 700, height: 320 });
      const second = await surface(page);
      await shot(page, 'chromium-full-screen-landscape');
      expect(second.width).toBeCloseTo(700, 0);
      expect(second.height).toBeCloseTo(320, 0);
      await page.getByTestId('cancel').click();
      await expect(page.getByTestId('popup')).toBeHidden();
      return { first, second };
    });
    await check('Chromium: named width caps and false', async () => {
      await page.setViewportSize({ width: 1000, height: 720 });
      const boxes = [];
      for (const max of ['', 'xs', 'sm', 'md', 'false']) {
        await go(page, `?wide=true${max ? `&max=${max}` : ''}`);
        await open(page);
        await stable(page);
        const box = await surface(page);
        boxes.push({ max: max || 'default', ...box });
        expect(box.x).toBeGreaterThanOrEqual(55);
        expect(box.right).toBeLessThanOrEqual(945);
      }
      return boxes;
    });
    await check('Chromium: interrupted open-close and unlocked root', async () => {
      await go(page);
      for (let index = 0; index < 4; index += 1) {
        await open(page);
        await page.keyboard.press('Escape');
        await expect(page.getByTestId('popup')).toBeHidden();
      }
      await page.mouse.move(900, 650);
      await page.mouse.wheel(0, 400);
      await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
      return await page.evaluate(() => ({ scrollY, events: window.qaEvents, popups: document.querySelectorAll('[data-testid="popup"]').length }));
    });
    await check('Chromium: built Storybook basic real input', async () => {
      await page.setViewportSize({ width: 1000, height: 720 });
      await page.goto('http://127.0.0.1:6106/iframe.html?id=components-dialog--playground&viewMode=story&globals=colorScheme:light;brand:material;motionScheme:expressive;a11y.manual:!true');
      await page.getByRole('button', { name: 'Open dialog', exact: true }).click();
      await expect(page.getByRole('alertdialog')).toBeVisible();
      await shot(page, 'storybook-basic-dialog');
      await page.keyboard.press('Escape');
      await expect(page.getByRole('alertdialog')).toBeHidden();
    });
    await check('Chromium: production Next SSR/hydration', async () => {
      const html = await (await page.request.get('http://127.0.0.1:3100/dialog')).text();
      await writeFile(resolve(out, 'production-next-dialog.html'), html);
      await page.goto('http://127.0.0.1:3100/dialog');
      const buttons = await page.getByRole('button').allTextContents();
      await shot(page, 'next-dialog-page');
      return { serverPopup: html.includes('data-md3-dialog=""'), serverAnchor: html.includes('data-md3-dialog-anchor'), buttons };
    });
    await context.close();
    const touch = await browser.newContext({ viewport: { width: 390, height: 700 }, hasTouch: true, isMobile: true });
    const touchPage = await touch.newPage();
    await check('Chromium: emulated touch open/cancel', async () => {
      await go(touchPage);
      await open(touchPage, 'tap');
      await stable(touchPage);
      await shot(touchPage, 'chromium-touch-open');
      const state = await surface(touchPage);
      await touchPage.getByTestId('cancel').tap();
      await expect(touchPage.getByTestId('popup')).toBeHidden();
      return state;
    });
    await touch.close();
  }
  await browser.close();
}
result.finishedAt = new Date().toISOString();
await writeFile(resolve(out, 'raw-results.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify({ browsers: result.browsers, checks: result.checks.map(({ name, status, error }) => ({ name, status, error })), errors: result.errors, motion: result.motion }, null, 2));

async function openIfNeeded(page) {
  if (!(await page.getByTestId('popup').isVisible())) {
    await open(page);
  }
}
