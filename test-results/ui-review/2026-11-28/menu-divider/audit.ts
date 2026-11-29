import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.resolve('test-results/ui-review/2026-11-28/menu-divider');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-divider/harness-v1.html';
await mkdir(path.join(dir, 'images'), { recursive: true });
await mkdir(path.join(dir, 'videos'), { recursive: true });
await mkdir('/private/tmp/react-md3e-qa-firefox-menu-divider', { recursive: true });
const results: any = { startedAt: new Date().toISOString(), browsers: {}, checks: [], console: [], observations: [], motion: [] };
const save = async () => writeFile(path.join(dir, 'raw-results.json'), JSON.stringify(results, null, 2));
const check = async (name: string, fn: () => Promise<any>) => {
  try {
    const evidence = await fn();
    results.checks.push({ name, status: 'PASS', at: new Date().toISOString(), evidence });
    console.log(`PASS ${name}`);
  } catch (error) {
    results.checks.push({ name, status: 'FAIL', at: new Date().toISOString(), error: String(error), stack: (error as Error).stack });
    console.log(`FAIL ${name}: ${String(error)}`);
  }
  await save();
};
const listen = (page: any, scope: string) => {
  page.on('console', (message: any) => { if (message.type() === 'error' || message.type() === 'warning') results.console.push({ scope, type: message.type(), text: message.text() }); });
  page.on('pageerror', (error: any) => results.console.push({ scope, type: 'pageerror', text: String(error) }));
};
const screenshot = async (page: any, name: string) => {
  const file = path.join(dir, 'images', `${name}.png`);
  await page.screenshot({ path: file, animations: 'allow' });
  return path.relative(process.cwd(), file);
};
const load = async (page: any, query = '') => {
  await page.goto(`${base}${query}`, { waitUntil: 'networkidle' });
  await page.locator('[data-harness-version="mdv1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  return page.evaluate(() => ({ version: document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'), width: innerWidth, clientWidth: document.documentElement.clientWidth }));
};
const settled = async (page: any, id = 'main-popup') => {
  await page.getByTestId(id).waitFor({ state: 'visible' });
  await page.waitForTimeout(700);
};
const metrics = async (page: any, prefix = 'main') => page.evaluate((p: string) => {
  const query = (s: string) => document.querySelector<HTMLElement>(s);
  const box = (node: HTMLElement | null) => {
    if (!node) return null;
    const r = node.getBoundingClientRect(), s = getComputedStyle(node);
    return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom, display: s.display, color: s.color, background: s.backgroundColor, fontSize: s.fontSize, margin: s.margin, tabIndex: node.tabIndex, role: node.getAttribute('role'), ariaOrientation: node.getAttribute('aria-orientation'), clientRects: node.getClientRects().length, hidden: node.hidden, css: node.className };
  };
  const line = query(`[data-testid="${p}-divider"]`);
  const popup = query(`[data-testid="${p}-popup"]`);
  const before = query(`[data-testid="${p === 'main' ? 'before-row' : 'nested-before'}"]`);
  const after = query(`[data-testid="${p === 'main' ? 'after-row' : 'nested-after'}"]`);
  const r = line?.getBoundingClientRect();
  const hit = r ? document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) : null;
  const swatch = document.createElement('i');
  swatch.style.color = 'var(--md-sys-color-outline-variant)';
  popup?.append(swatch);
  const outlineVariant = getComputedStyle(swatch).color;
  swatch.remove();
  return { line: box(line), popup: box(popup), before: box(before), after: box(after), hit: hit?.getAttribute('data-testid') || hit?.tagName, active: document.activeElement?.id || document.activeElement?.getAttribute('data-testid'), outlineVariant, pageOverflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth, popupOverflowX: popup ? popup.scrollWidth - popup.clientWidth : null, ref: (window as any).qaRefs?.main, events: (window as any).qaEvents || [] };
}, prefix);
const geometry = (m: any, height = true) => {
  assert(m.line && m.popup && m.before && m.after);
  assert(m.line.width > 0);
  assert(m.line.x >= m.popup.x - 0.5 && m.line.right <= m.popup.right + 0.5, 'line x containment');
  assert(m.line.y >= m.before.bottom - 0.5 && m.line.bottom <= m.after.y + 0.5, 'line row ordering');
  if (height) assert(Math.abs(m.line.height - 1) <= 0.5, '1 CSS px settled thickness');
};

const order = JSON.parse(await readFile(path.join(dir, 'discovery-order.json'), 'utf8'));
order.firstUiCheckAt = new Date().toISOString();
await writeFile(path.join(dir, 'discovery-order.json'), JSON.stringify(order, null, 2));
results.firstUiCheckAt = order.firstUiCheckAt;

for (const [name, engine] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]] as const) {
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-menu-divider' } } : {}) });
  results.browsers[name] = browser.version();
  const context = await browser.newContext({ viewport: { width: 1000, height: 760 }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  listen(page, name);
  if (name === 'chromium') {
    await check('built-storybook-menu-divider', async () => {
      await page.goto('http://127.0.0.1:6106/iframe.html?id=components-menu--playground&viewMode=story', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Open menu', exact: true }).click();
      await page.getByRole('separator').waitFor({ state: 'visible' });
      await page.waitForTimeout(700);
      const snapshot = await page.locator('body').ariaSnapshot();
      const image = await screenshot(page, 'storybook-playground');
      return { separators: await page.getByRole('separator').count(), snapshot, image };
    });
  }
  await check(`${name}-native-hidden-and-subpath`, async () => {
    const viewport = await load(page);
    const read = () => page.evaluate(() => Object.fromEntries(['hidden-divider', 'bare-hidden', 'subpath-divider'].map((id) => { const n = document.querySelector<HTMLElement>(`[data-testid="${id}"]`)!; return [id, { hidden: n.hidden, display: getComputedStyle(n).display, rects: n.getClientRects().length, role: n.getAttribute('role'), ariaHidden: n.getAttribute('aria-hidden') }]; })));
    const hidden = await read();
    assert.equal(hidden['hidden-divider'].rects, 0);
    assert.equal(hidden['bare-hidden'].rects, 0);
    assert.equal(hidden['subpath-divider'].ariaHidden, 'true');
    await page.locator('#hidden-toggle').click();
    const shown = await read();
    assert(shown['hidden-divider'].rects > 0 && shown['bare-hidden'].rects > 0);
    await page.locator('#hidden-toggle').click();
    const rehidden = await read();
    assert.equal(rehidden['hidden-divider'].rects, 0);
    return { viewport, hidden, shown, rehidden };
  });
  await check(`${name}-pointer-static-semantics-native-props`, async () => {
    await page.locator('#main-opener').click();
    await settled(page);
    const before = await metrics(page);
    geometry(before);
    assert.equal(before.line.role, 'separator');
    assert(before.line.tabIndex < 0);
    assert.equal(before.ref, 'main-separator');
    assert.equal(before.hit, 'main-divider');
    assert.equal(before.line.background, before.outlineVariant);
    const attrs = await page.getByTestId('main-divider').evaluate((node: HTMLElement) => ({ title: node.title, owner: node.dataset.owner, cls: node.classList.contains('consumer-divider-marker'), orientation: node.getAttribute('aria-orientation'), now: node.getAttribute('aria-valuenow') }));
    assert.equal(attrs.title, 'Command group boundary');
    assert.equal(attrs.owner, 'MenuDivider');
    assert(attrs.cls);
    assert.equal(attrs.now, null);
    const prior = await page.evaluate(() => (window as any).qaEvents.filter((e: any) => e.event === 'divider-click').length);
    await page.getByTestId('main-divider').click();
    assert(await page.getByTestId('main-popup').isVisible());
    const after = await metrics(page);
    assert.equal(after.events.filter((e: any) => e.event === 'divider-click').length, prior + 1);
    assert(!after.events.some((e: any) => /^(before|after)-action$/.test(e.event)));
    await page.getByTestId('main-divider').evaluate((node: HTMLElement) => node.focus());
    assert.notEqual(await page.evaluate(() => document.activeElement?.id), 'main-separator');
    const image = await screenshot(page, `${name}-light-standard`);
    const snapshot = await page.getByTestId('main-popup').ariaSnapshot();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(700);
    return { before, after, attrs, snapshot, image };
  });
  await check(`${name}-fresh-keyboard-skip-lifecycle`, async () => {
    await load(page);
    await page.locator('#sentinel-before').click();
    await page.keyboard.press('Tab');
    const ordinaryTabTarget = await page.evaluate(() => document.activeElement?.id);
    let route = 'Tab';
    if (ordinaryTabTarget !== 'main-opener') {
      await page.locator('#sentinel-before').click();
      await page.keyboard.press('Alt+Tab');
      route = 'Alt+Tab';
    }
    const keyboardOpenerTarget = await page.evaluate(() => document.activeElement?.id);
    assert.equal(keyboardOpenerTarget, 'main-opener', 'actual keyboard focus on native opener');
    await page.keyboard.press('Enter');
    await settled(page);
    await page.keyboard.press('Home');
    const home = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
    await page.keyboard.press('ArrowDown');
    const down = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
    await page.keyboard.press('ArrowUp');
    const up = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
    await page.keyboard.press('End');
    const end = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
    assert.equal(home, 'before-row'); assert.equal(down, 'after-row'); assert.equal(up, 'before-row'); assert.equal(end, 'after-row');
    const openSnapshot = await page.getByTestId('main-popup').ariaSnapshot();
    await page.keyboard.press('Tab');
    await page.waitForTimeout(700);
    const visibleAfterTab = await page.getByTestId('main-popup').isVisible();
    assert(!visibleAfterTab);
    const closedSnapshot = await page.locator('body').ariaSnapshot();
    assert(!closedSnapshot.includes('Before separator'));
    await page.locator('#main-opener').click();
    await settled(page);
    assert.equal(await page.getByTestId('main-popup').getByRole('separator').count(), 1);
    await page.getByTestId('after-row').click();
    await page.waitForTimeout(700);
    const events = await page.evaluate(() => (window as any).qaEvents);
    assert.equal(events.filter((e: any) => e.event === 'after-action').length, 1);
    assert(!events.some((e: any) => e.event === 'focus:main-separator'));
    return { ordinaryTabTarget, keyboardOpenerTarget, route, home, down, up, end, visibleAfterTab, openSnapshot, closedSnapshot, events };
  });
  await check(`${name}-boundary-dark-vibrant-rtl-large-resize`, async () => {
    await page.setViewportSize({ width: 320, height: 568 });
    const viewport = await load(page, '?width=160&long&large&rtl&dark&vibrant&scroll');
    assert.equal(viewport.width, 320);
    await page.locator('#main-opener').click();
    await settled(page);
    const narrow = await metrics(page);
    geometry(narrow);
    assert(narrow.pageOverflowX <= 1 && narrow.popupOverflowX <= 1, 'no own horizontal overflow');
    const enlarged = await page.getByTestId('before-row').evaluate((node: HTMLElement) => { const body = node.querySelector<HTMLElement>('span') || node; return { root: getComputedStyle(node).fontSize, body: getComputedStyle(body).fontSize, direction: getComputedStyle(node).direction }; });
    assert(enlarged.root === '28px' || enlarged.body === '28px', 'actual enlarged type');
    const image = await screenshot(page, `${name}-narrow-dark-vibrant-rtl-large`);
    await page.setViewportSize({ width: 768, height: 420 });
    await page.waitForTimeout(700);
    await page.getByTestId('main-divider').scrollIntoViewIfNeeded();
    const resized = await metrics(page);
    geometry(resized);
    const resizedImage = await screenshot(page, `${name}-resized-short`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(700);
    return { viewport, enlarged, narrow, resized, image, resizedImage };
  });
  await check(`${name}-axe-and-forced-colors-control`, async () => {
    await page.setViewportSize({ width: 1000, height: 760 });
    await load(page, '?dark');
    await page.locator('#main-opener').click();
    await settled(page);
    const axe = await new AxeBuilder({ page }).analyze();
    await page.emulateMedia({ forcedColors: 'active' });
    const forced = await page.evaluate(() => ({ matches: matchMedia('(forced-colors: active)').matches, supports: CSS.supports('forced-color-adjust', 'none'), auto: getComputedStyle(document.querySelector('#forced-auto')!).backgroundColor, none: getComputedStyle(document.querySelector('#forced-none')!).backgroundColor, line: getComputedStyle(document.querySelector('[data-testid="main-divider"]')!).backgroundColor }));
    const image = await screenshot(page, `${name}-forced-colors`);
    await page.emulateMedia({ forcedColors: 'none' });
    await page.keyboard.press('Escape');
    assert.equal(axe.violations.length, 0, `axe: ${axe.violations.map((v) => v.id).join(',')}`);
    return { axe: { violations: axe.violations, passes: axe.passes.length, incomplete: axe.incomplete.map(({ id, nodes }) => ({ id, nodes: nodes.length })) }, forced, uaColorSubstitution: forced.auto !== forced.none, image };
  });
  if (name === 'chromium') {
    await check('chromium-bounded-dialog-menu-integration', async () => {
      await load(page);
      await page.locator('#dialog-opener').click();
      await page.getByTestId('bounded-dialog').waitFor({ state: 'visible' });
      await page.waitForTimeout(700);
      await page.locator('#nested-opener').click();
      await settled(page, 'nested-popup');
      const nested = await metrics(page, 'nested');
      geometry(nested);
      const image = await screenshot(page, 'bounded-dialog-menu');
      await page.getByTestId('nested-divider').click();
      assert(await page.getByTestId('nested-popup').isVisible());
      await page.getByTestId('nested-after').click();
      await page.waitForTimeout(700);
      assert(await page.getByTestId('bounded-dialog').isVisible());
      const events = await page.evaluate(() => (window as any).qaEvents);
      assert.equal(events.filter((e: any) => e.event === 'nested-after-action').length, 1);
      await page.locator('#dialog-close').click();
      return { nested, events, image };
    });
    await check('production-next-server-composition-and-hydration', async () => {
      const response = await page.goto('http://127.0.0.1:3100/menus', { waitUntil: 'networkidle' });
      const html = await response!.text();
      const rsc = await context.request.get('http://127.0.0.1:3100/menus', { headers: { RSC: '1' } });
      const payload = await rsc.text();
      await writeFile(path.join(dir, 'production-rsc.txt'), payload);
      const sourceServerComposition = { route: 'apps/next-fixture/app/menus/page.tsx', serverAuthored: true, MenuDividerInServerChildren: true, moduleExportIsClientReference: payload.includes('MenuDivider') };
      await page.getByRole('button', { name: 'Server menu', exact: true }).click();
      await page.getByTestId('server-menu').getByRole('separator').waitFor({ state: 'visible' });
      await page.waitForTimeout(700);
      const image = await screenshot(page, 'production-next-server-menu');
      const snapshot = await page.getByTestId('server-menu').ariaSnapshot();
      assert.equal(await page.getByTestId('server-menu').getByRole('separator').count(), 1);
      await page.keyboard.press('Home');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      const focused = await page.evaluate(() => document.activeElement?.textContent);
      assert(focused?.includes('Go to destination'));
      await page.keyboard.press('Escape');
      return { httpStatus: response!.status(), htmlHasServerTrigger: html.includes('Server menu'), htmlHasPortalSeparator: html.includes('role="separator"'), rsc: { status: rsc.status(), contentType: rsc.headers()['content-type'], hasMenuDividerReference: payload.includes('MenuDivider'), file: 'production-rsc.txt' }, sourceServerComposition, snapshot, focused, image };
    });
  }
  await context.close();
  await browser.close();
}

await check('chromium-emulated-touch-separator', async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 720 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  listen(page, 'touch');
  const viewport = await load(page, '?width=180');
  assert.equal(viewport.width, 390);
  await page.locator('#main-opener').tap();
  await settled(page);
  await page.getByTestId('main-divider').tap();
  assert(await page.getByTestId('main-popup').isVisible());
  const m = await metrics(page);
  geometry(m);
  const image = await screenshot(page, 'chromium-emulated-touch');
  await page.getByTestId('after-row').tap();
  await page.waitForTimeout(700);
  const events = await page.evaluate(() => (window as any).qaEvents);
  assert.equal(events.filter((e: any) => e.event === 'divider-click').length, 1);
  assert.equal(events.filter((e: any) => e.event === 'after-action').length, 1);
  await context.close();
  await browser.close();
  return { viewport, m, events, image, physicalDevice: false };
});

for (const motionCase of [{ name: 'expressive-normal', query: '', reducedMotion: 'no-preference' }, { name: 'standard-normal', query: '?standard', reducedMotion: 'no-preference' }, { name: 'expressive-reduced', query: '', reducedMotion: 'reduce' }] as const) {
  await check(`spatial-${motionCase.name}`, async () => {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1, reducedMotion: motionCase.reducedMotion, recordVideo: { dir: path.join(dir, 'videos'), size: { width: 800, height: 600 } } });
    const page = await context.newPage();
    listen(page, motionCase.name);
    const video = page.video();
    const started = Date.now();
    await load(page, motionCase.query);
    await page.waitForTimeout(120);
    const adapter: any = { outputDir: dir, outputPath: (name: string) => path.join(dir, name), attach: async () => {} };
    const targets = { surface: '[data-testid="main-popup"]', line: '[data-testid="main-divider"]', before: '[data-testid="before-row"]', after: '[data-testid="after-row"]' };
    const rules: any = [
      { id: 'MDIV-08-contained', kind: 'containment', target: 'line', boundary: 'surface' },
      { id: 'MDIV-08-prev-order', kind: 'gap', target: 'before', other: 'line', axis: 'y', min: 0, max: 1000 },
      { id: 'MDIV-08-next-order', kind: 'gap', target: 'line', other: 'after', axis: 'y', min: 0, max: 1000 },
    ];
    const recorder = await recordMotion(page, targets);
    const actionAtMs = Date.now() - started;
    await page.locator('#main-opener').click();
    await page.waitForTimeout(800);
    const opened = await metrics(page);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(650);
    await page.locator('#main-opener').click();
    await page.waitForTimeout(motionCase.reducedMotion === 'reduce' ? 30 : 45);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(30);
    await page.locator('#main-opener').click();
    await page.waitForTimeout(700);
    const recording = await recorder.stop(adapter, `motion-${motionCase.name}`);
    const spatial = analyzeSpatialConstraints(recording, rules, { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 5 });
    const actualPoses = recording.frames.filter((frame: any) => frame.elements.surface?.rendered && frame.elements.line?.rendered).map((frame: any) => ({ time: frame.time, surfaceHeight: frame.elements.surface.height, lineY: frame.elements.line.y, lineHeight: frame.elements.line.height, animations: frame.elements.surface.animations }));
    const intermediatePoses = actualPoses.filter((pose: any) => pose.surfaceHeight > 1 && pose.surfaceHeight < opened.popup.height - 0.5);
    const distinctIntermediate = new Set(intermediatePoses.map((pose: any) => pose.surfaceHeight.toFixed(2))).size;
    const nativeAnimationObserved = actualPoses.some((pose: any) => pose.animations > 0);
    const videoPath = path.join(dir, 'videos', `${motionCase.name}.webm`);
    await page.close();
    await video!.saveAs(videoPath);
    await context.close();
    await browser.close();
    const summary = { name: motionCase.name, query: motionCase.query, reducedMotion: motionCase.reducedMotion, actionAtMs, spatial, opened, frames: recording.frames.length, nativeAnimationObserved, distinctIntermediate, actualPoses, video: path.relative(process.cwd(), videoPath), realClock: true };
    results.motion.push(summary);
    assert.equal(spatial.truncated, false);
    assert.equal(spatial.violations.length, 0, 'actual paired spatial relationship');
    assert.equal(spatial.samplingAdequate, true, 'cadence and coverage');
    if (motionCase.reducedMotion !== 'reduce') assert(nativeAnimationObserved && distinctIntermediate >= 2, 'normal motion has actual intermediate poses');
    return { name: motionCase.name, spatial, frames: recording.frames.length, nativeAnimationObserved, distinctIntermediate, video: summary.video, actionAtMs, nativeFramesReviewPending: true };
  });
}
results.finishedAt = new Date().toISOString();
await save();
console.log(JSON.stringify({ checks: results.checks.map(({ name, status }: any) => ({ name, status })), browsers: results.browsers, console: results.console }, null, 2));
