import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root = new URL('./', import.meta.url).pathname;
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-group/harness.html';
const results: any = { startedAt: new Date().toISOString(), environments: [], checks: [], images: [], console: [], motion: [] };
await mkdir(`${root}images`, { recursive: true });
await mkdir(`${root}videos`, { recursive: true });
const timing = JSON.parse(await readFile(`${root}discovery-timing.json`, 'utf8'));
async function save() { await writeFile(`${root}audit-v1.json`, JSON.stringify(results, null, 2)); }
async function step(name: string, run: () => Promise<any>) {
  try { const detail = await run(); results.checks.push({ name, status: 'PASS', detail }); console.log(`PASS ${name}`); }
  catch (error) { results.checks.push({ name, status: 'FAIL', error: String(error), stack: (error as Error).stack }); console.log(`FAIL ${name}: ${String(error).slice(0, 400)}`); }
  await save();
}
async function snap(page: any, name: string) {
  const file = `${root}images/${name}.png`;
  await page.screenshot({ path: file, animations: 'allow' });
  results.images.push(file.replace(process.cwd() + '/', ''));
  return file;
}
async function settled(page: any) {
  await expect(page.getByTestId('qa-menu')).toBeVisible();
  await page.waitForTimeout(560);
}
async function load(page: any, query = '') {
  await page.goto(`${base}?${query}`);
  await expect(page.locator('[data-harness-version="menu-radio-group-v1"]')).toBeVisible();
  await page.evaluate(async () => { await document.fonts.load('500 16px Roboto'); await document.fonts.ready; });
  return page.getByTestId('trigger');
}
async function state(page: any) {
  return page.evaluate(() => ({
    options: Array.from(document.querySelectorAll('[role="menuitemradio"]')).map((node) => ({ id: node.getAttribute('data-testid'), checked: node.getAttribute('aria-checked'), disabled: node.getAttribute('aria-disabled'), tabindex: node.getAttribute('tabindex') })),
    active: document.activeElement?.getAttribute('data-testid') || document.activeElement?.id || document.activeElement?.tagName,
    events: (window as any).__qaEvents,
    menuVisible: !!document.querySelector('[data-testid="qa-menu"]')?.getClientRects().length,
  }));
}
const checked = (s: any, id: string) => s.options.find((node: any) => node.id === id)?.checked;
const changes = (s: any) => s.events.filter((e: any) => e.group);

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const ffHome = '/private/tmp/react-md3e-qa-firefox-menu-radio-group';
  if (name === 'firefox') { await mkdir(ffHome, { recursive: true }); }
  const browser = await engine.launch(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: ffHome } } : {});
  results.environments.push({ name, version: browser.version(), platform: process.platform, arch: process.arch, node: process.version, firefoxAppDataControl: name === 'firefox' ? ffHome : null });
  const context = await browser.newContext({ viewport: { width: 1024, height: 768 }, locale: 'en-US', timezoneId: 'UTC', colorScheme: 'light', recordVideo: { dir: `${root}videos/${name}`, size: { width: 1024, height: 768 } } });
  const page = await context.newPage();
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type())) { results.console.push({ engine: name, type: message.type(), text: message.text(), url: page.url() }); } });
  page.on('pageerror', (error) => results.console.push({ engine: name, type: 'pageerror', text: error.message, url: page.url() }));
  try {
    if (!timing.firstUiCheckAt) {
      timing.firstUiCheckAt = new Date().toISOString();
      await writeFile(`${root}discovery-timing.json`, JSON.stringify(timing, null, 2));
    }
    await step(`${name}: built Storybook selection`, async () => {
      await page.goto('http://127.0.0.1:6106/iframe.html?id=components-menu--selection&viewMode=story&globals=colorScheme:light;brand:material;motionScheme:expressive');
      await page.getByRole('button', { name: 'Open menu', exact: true }).click();
      await expect(page.getByRole('group', { name: 'Sort order' })).toBeVisible();
      await expect(page.getByRole('menuitemradio', { name: 'Date', exact: true })).toHaveAttribute('aria-checked', 'true');
      await page.getByRole('menuitemradio', { name: 'Name', exact: true }).click();
      await page.getByRole('button', { name: 'Open menu', exact: true }).click();
      await expect(page.getByRole('menuitemradio', { name: 'Name', exact: true })).toHaveAttribute('aria-checked', 'true');
      await page.waitForTimeout(550);
      await snap(page, `${name}-storybook-selection`);
      return { group: await page.getByRole('group', { name: 'Sort order' }).ariaSnapshot() };
    });
    await step(`${name}: independent groups and persistent uncontrolled values`, async () => {
      const trigger = await load(page, 'stay=1');
      await trigger.click(); await settled(page);
      const before = await state(page);
      expect(checked(before, 'a')).toBe('true'); expect(checked(before, 'c')).toBe('true');
      await page.getByTestId('b').click();
      const afterA = await state(page);
      expect(checked(afterA, 'a')).toBe('false'); expect(checked(afterA, 'b')).toBe('true'); expect(checked(afterA, 'c')).toBe('true');
      await page.getByTestId('d').click();
      const afterB = await state(page);
      expect(checked(afterB, 'b')).toBe('true'); expect(checked(afterB, 'd')).toBe('true');
      expect(changes(afterB).map((e: any) => [e.group, e.value])).toEqual([['a', 'b'], ['b', 'd']]);
      await page.keyboard.press('Escape'); await trigger.click(); await settled(page);
      const reopened = await state(page);
      expect(checked(reopened, 'b')).toBe('true'); expect(checked(reopened, 'd')).toBe('true');
      await page.getByTestId('b').click();
      expect(changes(await state(page))).toHaveLength(2);
      await snap(page, `${name}-independent-selected`);
      return { before, afterA, afterB, reopened };
    });
    await step(`${name}: controlled frozen, owner update and missing value`, async () => {
      const out = [];
      for (const scenario of ['frozen', 'controlled', 'empty']) {
        await load(page, `case=${scenario}&stay=1`); await page.getByTestId('trigger').click(); await settled(page);
        const before = await state(page);
        await page.getByTestId('b').click();
        const after = await state(page);
        expect(changes(after)).toHaveLength(1);
        expect(checked(after, scenario === 'frozen' ? 'a' : 'b')).toBe('true');
        if (scenario === 'frozen') {
          await page.keyboard.press('Escape'); await page.locator('#set-value').click(); await page.getByTestId('trigger').click(); await settled(page);
          const updated = await state(page);
          expect(checked(updated, 'b')).toBe('true'); expect(changes(updated)).toHaveLength(1);
          out.push({ scenario, before, after, updated });
        } else { out.push({ scenario, before, after }); }
      }
      return out;
    });
    await step(`${name}: false and event cancellation plus item-veto control`, async () => {
      const out = [];
      for (const scenario of ['cancel-false', 'cancel-event', 'item-veto']) {
        await load(page, `case=${scenario}`); await page.getByTestId('trigger').click(); await settled(page);
        await page.getByTestId('b').click(); await page.waitForTimeout(550);
        const after = await state(page);
        if (!await page.getByTestId('qa-menu').isVisible()) { await page.getByTestId('trigger').click(); await settled(page); }
        const reopened = await state(page);
        expect(checked(reopened, 'a')).toBe('true');
        expect(changes(reopened)).toHaveLength(scenario === 'item-veto' ? 0 : 1);
        out.push({ scenario, after, reopened });
      }
      return out;
    });
    await step(`${name}: disabled group and item input isolation`, async () => {
      const out = [];
      for (const scenario of ['disabled', 'disabled-item']) {
        await load(page, `case=${scenario}&stay=1`); await page.getByTestId('trigger').click(); await settled(page);
        const target = page.getByTestId(scenario === 'disabled' ? 'b' : 'locked');
        await expect(target).toHaveAttribute('aria-disabled', 'true');
        await target.click(); await target.focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Space');
        const blocked = await state(page);
        expect(checked(blocked, 'a')).toBe('true'); expect(changes(blocked)).toHaveLength(0);
        await page.getByTestId('d').click();
        expect(checked(await state(page), 'd')).toBe('true');
        out.push({ scenario, blocked, independent: await state(page) });
      }
      return out;
    });
    await step(`${name}: fresh pointer/keyboard entry and composite exits`, async () => {
      const out = [];
      for (const input of ['pointer', 'keyboard']) {
        await load(page, 'stay=1');
        if (input === 'pointer') { await page.getByTestId('trigger').click(); }
        else { await page.getByTestId('trigger').focus(); await page.keyboard.press('ArrowDown'); }
        await settled(page);
        const entry = await state(page);
        await page.keyboard.press('Home'); const home = await state(page);
        await page.keyboard.press('ArrowDown'); const down = await state(page);
        await page.keyboard.press('ArrowDown'); const cross = await state(page);
        expect(cross.active).toBe('c'); expect(changes(cross)).toHaveLength(0);
        await page.keyboard.press('End'); expect((await state(page)).active).toBe('d');
        await page.keyboard.press('Home'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
        expect(checked(await state(page), 'b')).toBe('true');
        await page.keyboard.press('Tab'); await expect(page.getByTestId('qa-menu')).toBeHidden();
        const tab = await state(page);
        await page.getByTestId('trigger').focus(); await page.keyboard.press('ArrowDown'); await settled(page);
        await page.keyboard.press('Shift+Tab'); await expect(page.getByTestId('qa-menu')).toBeHidden();
        const backTab = await state(page);
        await page.getByTestId('trigger').click(); await settled(page); await page.keyboard.press('Escape');
        await expect(page.getByTestId('trigger')).toBeFocused();
        out.push({ input, entry, home, down, cross, tab, backTab, escape: await state(page) });
      }
      return out;
    });
    await step(`${name}: names and forwarded div contract`, async () => {
      const out = [];
      for (const scenario of ['default', 'aria', 'labelledby']) {
        await load(page, `case=${scenario}`); await page.getByTestId('trigger').click(); await settled(page);
        const expectedName = scenario === 'aria' ? 'Sort order supplied by ARIA' : scenario === 'labelledby' ? 'External sort label' : 'Sort order';
        await expect(page.getByTestId('group-a')).toHaveAccessibleName(expectedName);
        const metadata = await page.getByTestId('group-a').evaluate((node) => ({
          role: node.getAttribute('role'), id: node.id, className: node.className, title: node.getAttribute('title'),
          customStyle: getComputedStyle(node).getPropertyValue('--qa-native-prop'), refSame: (window as any).__qaRef === node,
          rect: node.getBoundingClientRect().toJSON(),
        }));
        expect(metadata.refSame).toBe(true); expect(metadata.id).toBe('native-group'); expect(metadata.className).toContain('native-class');
        expect(metadata.customStyle.trim()).toBe('accepted');
        out.push({ scenario, metadata, ax: await page.getByTestId('group-a').ariaSnapshot() });
      }
      return out;
    });
    await step(`${name}: native hidden attribute versus bare div`, async () => {
      await load(page, 'case=hidden&stay=1'); await page.getByTestId('trigger').click(); await settled(page);
      const snapshot = await page.evaluate(() => {
        const measure = (id: string) => { const node = document.querySelector(`[data-testid="${id}"]`)!; return { html: node.outerHTML, hidden: node.hasAttribute('hidden'), display: getComputedStyle(node).display, rect: node.getBoundingClientRect().toJSON() }; };
        return { group: measure('hidden-group'), bare: measure('bare-hidden') };
      });
      await page.keyboard.press('End');
      const focused = await state(page);
      const ax = await page.getByTestId('qa-menu').ariaSnapshot();
      await snap(page, `${name}-hidden-vs-native`);
      results.checks.push({ name: `${name}: hidden raw evidence`, status: 'OBSERVATION', detail: { snapshot, focused, ax } });
      expect(snapshot.group.rect.height).toBe(0);
      expect(focused.active).not.toBe('secret');
      return { snapshot, focused, ax };
    });
    await step(`${name}: axe light selection group`, async () => {
      await load(page, 'stay=1'); await page.getByTestId('trigger').click(); await settled(page);
      const report = await new AxeBuilder({ page }).include('[data-testid="qa-menu"]').analyze();
      await writeFile(`${root}axe-${name}.json`, JSON.stringify(report, null, 2));
      expect(report.violations).toEqual([]);
      return { violations: report.violations, passes: report.passes.map((p: any) => p.id) };
    });
    await step(`${name}: group parent-motion normal and reduced`, async () => {
      for (const reduced of [false, true]) {
        await page.emulateMedia({ reducedMotion: reduced ? 'reduce' : 'no-preference' });
        await load(page, 'stay=1'); await page.getByTestId('trigger').click(); await settled(page);
        const settledBoxes = await page.evaluate(() => Object.fromEntries(['group-a', 'group-b', 'caption-a', 'trigger'].map((id) => [id, document.querySelector(`[data-testid="${id}"]`)!.getBoundingClientRect().toJSON()])));
        await page.keyboard.press('Escape'); await page.waitForTimeout(550);
        const id = `${name}-${reduced ? 'reduced' : 'normal'}`;
        const recorder = await recordMotion(page, { menu: '[data-testid="qa-menu"]', a: '[data-testid="group-a"]', b: '[data-testid="group-b"]', caption: '[data-testid="caption-a"]', trigger: '[data-testid="trigger"]' });
        await page.getByTestId('trigger').click(); await page.waitForTimeout(600);
        await page.keyboard.press('Escape'); await page.waitForTimeout(600);
        const adapter: any = { outputDir: root, outputPath: (name: string) => path.join(root, name), attach: async () => {} };
        const recording = await recorder.stop(adapter, `motion-${id}`);
        const rules: any[] = [
          { id: 'MRG07-a-height', kind: 'range', target: 'a', metric: 'height', min: 0, max: settledBoxes['group-a'].height * 1.05 },
          { id: 'MRG07-b-height', kind: 'range', target: 'b', metric: 'height', min: 0, max: settledBoxes['group-b'].height * 1.05 },
          { id: 'MRG07-inline-alignment', kind: 'relative', target: 'a', other: 'b', metric: 'x', min: 0, max: 0 },
          { id: 'MRG07-width-alignment', kind: 'relative', target: 'a', other: 'b', metric: 'width', min: 0, max: 0 },
          { id: 'MRG07-scaled-gap', kind: 'gap', target: 'a', other: 'b', axis: 'y', min: 0, max: 2.1 },
          { id: 'MRG07-trigger-stable', kind: 'range', target: 'trigger', metric: 'y', min: settledBoxes.trigger.y, max: settledBoxes.trigger.y },
          { id: 'MRG07-visible-envelope-a', kind: 'containment', target: 'a', boundary: 'viewport' },
          { id: 'MRG07-visible-envelope-b', kind: 'containment', target: 'b', boundary: 'viewport' },
        ];
        const analysis = analyzeSpatialConstraints(recording, rules, { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
        const visibleFrames = recording.frames.filter((frame: any) => frame.elements.a?.rendered && frame.elements.a.visibility !== 'hidden');
        const intermediate = visibleFrames.filter((frame: any) => frame.elements.a.height > settledBoxes['group-a'].height * 0.02 && frame.elements.a.height < settledBoxes['group-a'].height * 0.98);
        const heights = [...new Set(intermediate.map((frame: any) => frame.elements.a.height.toFixed(2)))];
        const captionErrors = intermediate.map((frame: any) => ({ time: frame.time, height: frame.elements.caption?.height, error: Math.abs((frame.elements.caption?.height ?? 0) - settledBoxes['caption-a'].height) })).filter((x: any) => x.error > 1);
        const detail = { id, reduced, settledBoxes, analysis, frames: recording.frames.length, visibleFrames: visibleFrames.length, intermediateHeights: heights, runningAnimationFrames: recording.frames.filter((f: any) => f.elements.menu?.animations > 0).length, captionErrors };
        results.motion.push(detail); await save();
        expectSpatialConstraints(recording, rules, { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
        expect(captionErrors).toEqual([]);
        if (!reduced) { expect(heights.length).toBeGreaterThanOrEqual(3); }
      }
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      return results.motion.filter((item: any) => item.id.startsWith(name));
    });
    if (name === 'chromium') {
      await step('chromium: light/dark vibrant/forest/forced-colors appearance', async () => {
        const out = [];
        for (const variant of ['theme=dark&variant=vibrant', 'brand=forest&variant=vibrant', 'theme=light']) {
          await load(page, `stay=1&${variant}`); await page.getByTestId('trigger').focus(); await page.keyboard.press('ArrowDown'); await settled(page);
          await page.keyboard.press('ArrowDown');
          await snap(page, `chromium-theme-${out.length}`);
          out.push({ query: variant, group: await page.getByTestId('group-a').ariaSnapshot() });
        }
        await page.emulateMedia({ forcedColors: 'active' });
        await load(page, 'case=disabled&stay=1'); await page.getByTestId('trigger').click(); await settled(page);
        const control = await page.evaluate(() => ({ active: matchMedia('(forced-colors: active)').matches, adjustmentSupported: CSS.supports('forced-color-adjust', 'auto'), nativeColor: getComputedStyle(document.getElementById('native-button')!).color, groupColor: getComputedStyle(document.querySelector('[data-testid="group-a"]')!).color }));
        await snap(page, 'chromium-forced-colors-disabled');
        await page.emulateMedia({ forcedColors: 'none' });
        return { out, forcedColors: control };
      });
      await step('chromium: constrained parent, nested dialog and rapid interaction', async () => {
        const out = [];
        for (const scenario of ['constrained', 'nested']) {
          await load(page, `case=${scenario}&stay=1`);
          if (scenario === 'nested') { await page.getByTestId('open-dialog').click(); }
          await page.getByTestId('trigger').click(); await settled(page);
          await page.getByTestId('b').click(); expect(checked(await state(page), 'b')).toBe('true');
          await snap(page, `chromium-${scenario}`);
          await page.keyboard.press('Escape');
          if (scenario === 'nested') { await expect(page.getByRole('alertdialog', { name: 'Settings dialog' })).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.getByRole('alertdialog')).toBeHidden(); }
          out.push({ scenario, state: await state(page) });
        }
        await load(page, 'stay=1');
        const box = (await page.getByTestId('trigger').boundingBox())!;
        for (let index = 0; index < 3; index++) {
          await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(30);
          await page.keyboard.press('Escape');
        }
        await page.getByTestId('trigger').click(); await settled(page); await page.getByTestId('b').click();
        expect(changes(await state(page))).toHaveLength(1); await page.keyboard.press('Escape');
        return { out, rapid: await state(page) };
      });
      await step('chromium: RTL long text 200% and responsive resize', async () => {
        await page.setViewportSize({ width: 320, height: 480 });
        await load(page, 'case=long&dir=rtl&large=1&stay=1'); await page.getByTestId('trigger').click(); await settled(page);
        const before = await page.getByTestId('qa-menu').evaluate((node) => ({ outer: node.getBoundingClientRect().toJSON(), scrollWidth: node.scrollWidth, clientWidth: node.clientWidth, scrollHeight: node.scrollHeight, clientHeight: node.clientHeight, direction: getComputedStyle(node).direction, captionStyle: getComputedStyle(document.querySelector('[data-testid="caption-a"]')!).fontSize }));
        await snap(page, 'chromium-rtl-large-320x480');
        await page.getByTestId('b').scrollIntoViewIfNeeded(); await page.getByTestId('b').click(); expect(checked(await state(page), 'b')).toBe('true');
        await page.setViewportSize({ width: 480, height: 320 }); await page.waitForTimeout(300);
        await page.getByTestId('d').scrollIntoViewIfNeeded(); await page.getByTestId('d').click();
        await snap(page, 'chromium-rtl-large-480x320');
        const after = await state(page);
        await page.setViewportSize({ width: 1024, height: 768 });
        return { before, after };
      });
      await step('chromium: production Next hydration and menu group value', async () => {
        const response = await page.goto('http://127.0.0.1:3100/menus');
        await page.getByRole('button', { name: 'Selection menu', exact: true }).click();
        await page.getByRole('menuitemradio', { name: 'Name', exact: true }).click();
        await expect(page.getByTestId('menu-selection')).toHaveText('false:name');
        await page.getByRole('button', { name: 'Uncontrolled radio menu', exact: true }).click();
        await page.getByRole('menuitemradio', { name: 'Second', exact: true }).click();
        await page.getByRole('button', { name: 'Uncontrolled radio menu', exact: true }).click();
        await expect(page.getByRole('menuitemradio', { name: 'Second', exact: true })).toHaveAttribute('aria-checked', 'true');
        await snap(page, 'chromium-next-production');
        return { status: response?.status(), controlled: await page.getByTestId('menu-selection').innerText(), persistent: await page.getByRole('group', { name: 'Order', exact: true }).ariaSnapshot(), rscLimit: 'MenuRadioGroup appears inside client MenuDemo; route has server-authored Menu, but no server-authored MenuRadioGroup specimen.' };
      });
    }
  } finally {
    await context.close();
    await browser.close();
    await save();
  }
}
await step('chromium: emulated touch with actual CSS viewport', async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const page = await context.newPage();
  try {
    await load(page, 'dense=1&stay=1');
    const viewport = await page.evaluate(() => ({ width: innerWidth, clientWidth: document.documentElement.clientWidth, coarse: matchMedia('(pointer: coarse)').matches }));
    expect(viewport.width).toBe(390); expect(viewport.clientWidth).toBe(390);
    await page.getByTestId('trigger').tap(); await settled(page);
    const height = (await page.getByTestId('b').boundingBox())!.height;
    expect(height).toBeGreaterThanOrEqual(47.5);
    await page.getByTestId('b').tap(); expect(checked(await state(page), 'b')).toBe('true');
    await page.getByTestId('d').tap(); expect(checked(await state(page), 'd')).toBe('true');
    await snap(page, 'chromium-touch');
    return { viewport, height, state: await state(page) };
  } finally { await context.close(); await browser.close(); }
});
results.completedAt = new Date().toISOString();
await save();
console.log(JSON.stringify({ checks: results.checks.map((item: any) => ({ name: item.name, status: item.status })), browsers: results.environments, motion: results.motion }, null, 2));
