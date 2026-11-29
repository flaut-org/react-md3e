import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(fileURLToPath(import.meta.url));
const artifact = path.join(dir, 'artifacts');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip-set/harness-v1.html';
const results: any = { startedAt: new Date().toISOString(), engines: {}, failures: [] };
const timing = JSON.parse(await readFile(path.join(dir, 'timing.json'), 'utf8'));
await mkdir(artifact, { recursive: true });
function check(rows: any[], name: string, condition: boolean, actual: unknown) {
  rows.push({ name, status: condition ? 'PASS' : 'FAIL', actual });
}
async function active(page: any) {
  return page.evaluate(() => {
    const element = document.activeElement as HTMLElement;
    return { tag: element?.tagName, id: element?.id, text: element?.textContent?.trim(), label: element?.getAttribute('aria-label'), chip: element?.closest('[data-md3-chip]')?.id, tabIndex: element?.tabIndex };
  });
}
async function snap(page: any) {
  return page.evaluate(() => {
    const rect = (element: Element) => { const r = element.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom }; };
    const set = document.getElementById('set');
    return {
      viewport: { innerWidth, clientWidth: document.documentElement.clientWidth, innerHeight },
      marker: document.querySelector('main')?.getAttribute('data-harness-version'),
      viteOverlay: Boolean(document.querySelector('vite-error-overlay')),
      rootRef: (window as any).__rootRef,
      set: set ? { ...rect(set), role: set.getAttribute('role'), name: set.getAttribute('aria-label'), labelledby: set.getAttribute('aria-labelledby'), orientation: set.getAttribute('aria-orientation'), direction: getComputedStyle(set).direction, gap: getComputedStyle(set).gap, padding: getComputedStyle(set).padding, display: getComputedStyle(set).display, hidden: set.hidden, tabIndex: set.tabIndex, disabled: set.getAttribute('aria-disabled'), forwarded: set.getAttribute('data-harness-prop') } : null,
      chips: [...document.querySelectorAll('[data-md3-chip]')].map((chip) => ({ ...rect(chip), id: chip.id, text: chip.textContent, selected: chip.getAttribute('data-selected'), fontSize: getComputedStyle(chip).fontSize, radius: getComputedStyle(chip).borderTopLeftRadius })),
      controls: [...document.querySelectorAll('#set button')].map((button: any) => ({ ...rect(button), text: button.textContent, label: button.getAttribute('aria-label'), tabIndex: button.tabIndex, disabled: button.disabled, pressed: button.getAttribute('aria-pressed'), afterInset: getComputedStyle(button, '::after').insetBlock })),
      scroll: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
      events: (window as any).__events,
    };
  });
}
async function goto(page: any, query = '') {
  await page.goto(base + query, { waitUntil: 'networkidle' });
  await page.locator('[data-harness-version="chip-set-v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  const state = await snap(page);
  if (state.viteOverlay || state.marker !== 'chip-set-v1') throw new Error('Invalid fixture marker/overlay');
  return state;
}
async function scenario(rows: any[], label: string, action: () => Promise<void>) {
  try { await action(); } catch (error) { rows.push({ name: label, status: 'ERROR', error: String(error) }); results.failures.push({ label, error: String(error) }); }
}
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-chip-set' } } : {}) });
  const context = await browser.newContext({ viewport: { width: 1000, height: 780 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const rows: any[] = [];
  const consoleLog: any[] = [];
  page.on('console', (msg) => { if (msg.type() === 'warning' || msg.type() === 'error') consoleLog.push({ type: msg.type(), text: msg.text(), url: page.url() }); });
  page.on('pageerror', (error) => consoleLog.push({ type: 'pageerror', text: String(error), url: page.url() }));
  results.engines[name] = { version: browser.version(), rows, console: consoleLog };
  try {
    await scenario(rows, 'built-storybook', async () => {
      if (!timing.firstUiCheckAt) { timing.firstUiCheckAt = new Date().toISOString(); await writeFile(path.join(dir, 'timing.json'), JSON.stringify(timing, null, 2)); }
      await page.goto('http://127.0.0.1:6106/iframe.html?id=components-chip--all-types&viewMode=story', { waitUntil: 'networkidle' });
      const toolbar = page.getByRole('toolbar', { name: 'Chip types' });
      await toolbar.waitFor();
      const filter = toolbar.getByRole('button', { name: 'Nonstop' });
      const before = await filter.getAttribute('aria-pressed');
      await filter.click();
      check(rows, 'Storybook actual selection', await filter.getAttribute('aria-pressed') !== before, { before, after: await filter.getAttribute('aria-pressed') });
      await page.screenshot({ path: path.join(artifact, `${name}-storybook.png`) });
    });
    await scenario(rows, 'keyboard-first', async () => {
      const dom = await goto(page);
      check(rows, 'CS-01 root semantics and forwarding', dom.set.role === 'toolbar' && dom.set.name === 'Audit chips' && dom.set.forwarded === 'forwarded' && dom.rootRef === 'DIV', dom);
      await page.locator('#before').click();
      await page.keyboard.press('Tab');
      const first = await active(page);
      check(rows, 'CS-02 keyboard-first entry', first.chip === 'alpha-chip', first);
      if (first.chip !== 'alpha-chip' && name === 'webkit') {
        await page.locator('#before').click(); await page.keyboard.press('Alt+Tab');
        rows.push({ name: 'WebKit Option+Tab control', actual: await active(page) });
        await page.locator('#alpha-chip button').focus();
      }
      await page.keyboard.press('ArrowRight');
      const right = await active(page);
      check(rows, 'CS-02 skip disabled', right.chip === 'gamma-chip', right);
      await page.keyboard.press('End');
      const end = await active(page);
      await page.keyboard.press('ArrowRight');
      const loop = await active(page);
      await page.keyboard.press('Home');
      const home = await active(page);
      check(rows, 'CS-02 ends and loop', end.chip === 'delta-chip' && loop.chip === 'alpha-chip' && home.chip === 'alpha-chip', { end, loop, home });
      await page.keyboard.press('Tab');
      const exit = await active(page);
      await page.keyboard.press('Shift+Tab');
      const reentry = await active(page);
      await page.keyboard.press('Shift+Tab');
      const backExit = await active(page);
      check(rows, 'CS-02 tab and shift exit', exit.id === 'after' && backExit.id === 'before', { exit, reentry, backExit });
      rows.push({ name: 'CS-02 no selection during navigation', actual: await snap(page) });
      await page.screenshot({ path: path.join(artifact, `${name}-keyboard-focus.png`) });
    });
    await scenario(rows, 'pointer-first', async () => {
      await goto(page);
      await page.locator('#gamma-chip button').click();
      const clicked = await active(page);
      await page.keyboard.press('Tab');
      const next = await active(page);
      check(rows, 'CS-02 fresh pointer-first Tab exit', next.id === 'after', { clicked, next, dom: await snap(page) });
      await goto(page);
      await page.locator('#gamma-chip button').click();
      await page.keyboard.press('Shift+Tab');
      const previous = await active(page);
      check(rows, 'CS-02 fresh pointer-first Shift+Tab exit', previous.id === 'before', { previous, dom: await snap(page) });
    });
    await scenario(rows, 'orientation-loop', async () => {
      const cases = [
        { query: '?dir=rtl', key: 'ArrowLeft' },
        { query: '?inheritedDir=rtl', key: 'ArrowLeft' },
        { query: '?orientation=vertical&noLoop', key: 'ArrowDown' },
      ];
      for (const test of cases) {
        await goto(page, test.query);
        await page.locator('#alpha-chip button').focus();
        await page.keyboard.press(test.key);
        const second = await active(page);
        await page.keyboard.press('End');
        await page.keyboard.press(test.key);
        const last = await active(page);
        check(rows, `CS-03 direction ${test.query}`, second.chip === 'gamma-chip' && last.chip === (test.query.includes('noLoop') ? 'delta-chip' : 'alpha-chip'), { second, last, dom: await snap(page) });
      }
    });
    await scenario(rows, 'disabled', async () => {
      await goto(page, '?disabled');
      const initial = await snap(page);
      check(rows, 'CS-04 set disables buttons', initial.controls.every((control: any) => control.disabled), initial);
      await page.locator('#before').click(); await page.keyboard.press('Tab');
      check(rows, 'CS-04 disabled set skipped', (await active(page)).id === 'after', await active(page));
      const bounds = await page.locator('#alpha-chip').boundingBox();
      await page.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
      check(rows, 'CS-04 disabled pointer silent', !(await snap(page)).events.some((event: any) => ['click', 'select'].includes(event.type)), (await snap(page)).events);
      await page.locator('#toggle-disabled').click();
      await page.locator('#alpha-chip button').click();
      await page.locator('#gamma-chip button').click();
      const final = await snap(page);
      check(rows, 'CS-04 reenable independent multi-selection', final.controls[0].pressed === 'true' && final.controls[2].pressed === 'true', final);
    });
    await scenario(rows, 'removal', async () => {
      await goto(page, '?case=removal');
      await page.locator('#chip-First [data-md3-chip-delete]').click();
      await page.waitForTimeout(60);
      const next = await active(page);
      check(rows, 'CS-05 next enabled focus', next.chip === 'chip-Last', { next, dom: await snap(page) });
      await page.keyboard.press('Delete');
      await page.waitForTimeout(60);
      const emptyFallback = await active(page);
      check(rows, 'CS-05 disabled-only fallback', emptyFallback.id === 'set', { emptyFallback, dom: await snap(page) });
      await goto(page, '?case=removal&single');
      await page.getByRole('button', { name: 'Remove Only' }).click();
      await page.waitForTimeout(60);
      check(rows, 'CS-05 empty fallback', (await active(page)).id === 'set' && (await snap(page)).chips.length === 0, { focus: await active(page), dom: await snap(page) });
      await goto(page, '?case=removal&veto');
      await page.getByRole('button', { name: 'Remove First' }).click();
      const veto = await snap(page);
      check(rows, 'CS-05 veto retains focus/token no primary', veto.chips.length === 3 && (await active(page)).label === 'Remove First' && veto.events.filter((event: any) => event.type === 'delete').length === 1 && !veto.events.some((event: any) => event.type === 'click'), { focus: await active(page), dom: veto });
    });
    await scenario(rows, 'layout-themes', async () => {
      for (const query of ['?case=layout&width=260', '?case=layout&width=260&scheme=dark&brand=forest&inheritedDir=rtl', '?case=layout&width=260&large', '?case=layout&width=260&scroll']) {
        const dom = await goto(page, query);
        const group = dom.set;
        const chips = dom.chips;
        const rowYs = [...new Set(chips.map((chip: any) => chip.y))].sort((a: any, b: any) => a - b) as number[];
        const gaps = rowYs.slice(1).map((y, index) => y - rowYs[index] - 32);
        check(rows, `CS-06 wrapping ${query}`, chips.every((chip: any) => Math.abs(chip.height - 32) <= .5 && chip.x >= group.x - .5 && chip.right <= group.x + group.width + .5) && gaps.every((gap) => gap >= 15.5), { dom, gaps });
        if (!query.includes('scroll')) check(rows, `CS-07 page width ${query}`, dom.scroll.width <= dom.viewport.innerWidth + .5, dom);
        const points = await page.locator('#set').evaluate((set) => [...set.querySelectorAll('[data-md3-chip]')].map((chip) => {
          const r = chip.getBoundingClientRect();
          const x = r.x + r.width / 2;
          return { id: chip.id, topPoint: document.elementFromPoint(x, r.y - 7)?.closest('[data-md3-chip]')?.id, bottomPoint: document.elementFromPoint(x, r.bottom + 7)?.closest('[data-md3-chip]')?.id };
        }));
        rows.push({ name: `CS-06 target point probes ${query}`, actual: points });
        if (!query.includes('scroll')) await page.screenshot({ path: path.join(artifact, `${name}-layout${query.includes('dark') ? '-dark-rtl' : query.includes('large') ? '-large' : ''}.png`), fullPage: true });
      }
      await page.setViewportSize({ width: 700, height: 360 }); await goto(page, '?case=layout&width=600');
      rows.push({ name: 'CS-07 short viewport', actual: await snap(page) });
      await page.setViewportSize({ width: 1000, height: 780 });
      await goto(page, '?case=hidden');
      const hidden = await page.locator('#set').evaluate((set) => ({ rect: set.getBoundingClientRect().toJSON(), display: getComputedStyle(set).display, hidden: set.hidden, native: getComputedStyle(document.getElementById('native-hidden')!).display }));
      check(rows, 'CS-01 hidden matches bare div', hidden.rect.height === 0 && hidden.display === 'none' && hidden.native === 'none', hidden);
      await page.screenshot({ path: path.join(artifact, `${name}-hidden.png`) });
      await goto(page, '?labelledby&subpath');
      check(rows, 'CS-01 labelledby subpath', await page.getByRole('toolbar', { name: 'Flight filters' }).count() === 1, await snap(page));
    });
    await scenario(rows, 'axe', async () => {
      await goto(page);
      const axe = await new AxeBuilder({ page }).analyze();
      results.engines[name].axe = axe.violations.map((violation: any) => ({ id: violation.id, impact: violation.impact, description: violation.description, nodes: violation.nodes.map((node: any) => ({ target: node.target, failureSummary: node.failureSummary })) }));
      check(rows, 'CS-09 axe', axe.violations.length === 0, results.engines[name].axe);
      results.engines[name].aria = await page.locator('#set').ariaSnapshot();
    });
    await scenario(rows, 'forced-colors', async () => {
      await page.emulateMedia({ forcedColors: 'active' }); await goto(page);
      await page.locator('#alpha-chip button').focus();
      results.engines[name].forcedColors = await page.evaluate(() => ({ matched: matchMedia('(forced-colors: active)').matches, supported: CSS.supports('forced-color-adjust', 'auto'), controls: ['alpha-chip', 'native-button', 'native-none'].map((id) => { const n = document.getElementById(id)!; const s = getComputedStyle(n); return { id, color: s.color, background: s.backgroundColor, border: s.borderColor, outline: s.outlineColor, forced: s.forcedColorAdjust }; }) }));
      await page.screenshot({ path: path.join(artifact, `${name}-forced-colors.png`) });
      await page.emulateMedia({ forcedColors: 'none' });
    });
    await scenario(rows, 'nested-overlay', async () => {
      await goto(page, '?case=overlay&scheme=dark&brand=forest');
      await page.locator('#open-dialog').click();
      await page.locator('#open-popover').click();
      await page.locator('#set').waitFor();
      await page.waitForTimeout(400);
      await page.locator('#alpha-chip button').click();
      check(rows, 'CS-10 nested action retains overlay', await page.getByRole('dialog', { name: 'Filter panel' }).isVisible() && await page.locator('#alpha-chip button').getAttribute('aria-pressed') === 'true', { active: await active(page), dom: await snap(page) });
      await page.screenshot({ path: path.join(artifact, `${name}-nested-overlay.png`) });
      await page.keyboard.press('Escape');
      rows.push({ name: 'CS-10 nested Escape focus', actual: await active(page) });
      await page.keyboard.press('Escape');
    });
    await scenario(rows, 'production', async () => {
      await page.goto('http://127.0.0.1:3100/chips', { waitUntil: 'networkidle' });
      const toolbar = page.getByRole('toolbar', { name: 'Server chips', exact: true });
      await toolbar.waitFor();
      await toolbar.getByRole('button', { name: 'Nonstop', exact: true }).click();
      check(rows, 'CS-11 hydration action', await toolbar.getByRole('button', { name: 'Nonstop', exact: true }).getAttribute('aria-pressed') === 'false', { aria: await toolbar.ariaSnapshot() });
      await page.screenshot({ path: path.join(artifact, `${name}-production.png`), fullPage: true });
      const ssrContext = await browser.newContext({ javaScriptEnabled: false });
      const ssr = await ssrContext.newPage();
      await ssr.goto('http://127.0.0.1:3100/chips');
      results.engines[name].ssr = await ssr.getByRole('toolbar', { name: 'Server chips' }).evaluate((set) => ({ height: set.getBoundingClientRect().height, display: getComputedStyle(set).display, role: set.getAttribute('role'), buttonCount: set.querySelectorAll('button').length }));
      await ssr.goto('http://127.0.0.1:3100/chips/server');
      results.engines[name].passiveServerRoute = { heading: await ssr.locator('h1').innerText(), sets: await ssr.locator('[data-md3-chip-set]').count() };
      await ssrContext.close();
      if (name === 'chromium') {
        const response = await page.request.get('http://127.0.0.1:3100/chips', { headers: { RSC: '1' } });
        const body = await response.text();
        await writeFile(path.join(artifact, 'production-chips.rsc.txt'), body);
        results.rsc = { status: response.status(), contentType: response.headers()['content-type'], length: body.length, chipSetReference: body.includes('ChipSet'), namedServerSet: body.includes('Server chips') };
      }
    });
  } finally { await context.close(); await browser.close(); }
  await writeFile(path.join(dir, 'results-v1.json'), JSON.stringify(results, null, 2));
}

// Real emulated touch and viewport-size control, separate from desktop semantics.
{
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const dom = await goto(page, '?case=layout&width=260');
  const box = await page.locator('#layout-0').boundingBox();
  await page.touchscreen.tap(box.x + box.width / 2, box.y - 7);
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height + 7);
  results.touch = { before: dom, after: await snap(page), focus: await active(page) };
  await page.screenshot({ path: path.join(artifact, 'chromium-mobile-touch.png'), fullPage: true });
  await context.close(); await browser.close();
}

for (const reduced of [false, true]) {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1000, height: 780 }, reducedMotion: reduced ? 'reduce' : 'no-preference', recordVideo: { dir: path.join(artifact, 'videos'), size: { width: 1000, height: 780 } } });
  const page = await context.newPage();
  const adapter: any = { outputDir: artifact, outputPath: (file: string) => path.join(artifact, file), attach: async () => {} };
  const motionName = reduced ? 'reduced' : 'normal';
  const data: any = {};
  await goto(page);
  const recorder = await recordMotion(page, { parent: '#parent', set: '#set', alpha: '#alpha-chip', gamma: '#gamma-chip', delta: '#delta-chip', label: '#alpha-chip [data-md3-chip-label]' });
  await page.locator('#alpha-chip button').click();
  await page.waitForTimeout(90);
  await page.locator('#alpha-chip button').click();
  await page.waitForTimeout(70);
  await page.locator('#alpha-chip button').click();
  await page.waitForTimeout(500);
  const recording = await recorder.stop(adapter, `child-motion-${motionName}`);
  data.child = analyzeSpatialConstraints(recording, [
    { id: 'CS-08-set-in-parent', kind: 'containment', target: 'set', boundary: 'parent' },
    { id: 'CS-08-alpha-in-set', kind: 'containment', target: 'alpha', boundary: 'set' },
    { id: 'CS-08-gamma-in-set', kind: 'containment', target: 'gamma', boundary: 'set' },
    { id: 'CS-08-height', kind: 'range', target: 'alpha', metric: 'height', min: 32, max: 32 },
    { id: 'CS-08-y', kind: 'relative', target: 'alpha', other: 'gamma', metric: 'y', min: 0, max: 0 },
    { id: 'CS-08-gap', kind: 'gap', target: 'gamma', other: 'delta', axis: 'x', min: 8, max: 8 },
  ], { tolerancePx: .5, maxFrameGapMs: 50, minSamples: 8 });
  data.child.poseFrames = recording.frames.length;
  data.child.animationFrames = recording.frames.filter((frame: any) => frame.elements.alpha?.animations > 0).length;
  await goto(page, '?case=overlay');
  await page.locator('#open-dialog').click();
  await page.waitForTimeout(550);
  const overlayRecorder = await recordMotion(page, { set: '#set', alpha: '#alpha-chip', popup: '[data-md3-popover-surface]' });
  await page.locator('#open-popover').click();
  await page.waitForTimeout(550);
  const overlay = await overlayRecorder.stop(adapter, `overlay-motion-${motionName}`);
  data.overlay = analyzeSpatialConstraints(overlay, [
    { id: 'CS-10-alpha-in-set', kind: 'containment', target: 'alpha', boundary: 'set' },
    { id: 'CS-10-set-in-popup', kind: 'containment', target: 'set', boundary: 'popup' },
  ], { tolerancePx: .5, maxFrameGapMs: 50, minSamples: 8 });
  data.overlay.poseFrames = overlay.frames.length;
  data.end = await snap(page);
  const video = page.video();
  await context.close();
  data.videoPath = path.relative(dir, await video.path());
  await browser.close();
  results[`motion-${motionName}`] = data;
}
results.finishedAt = new Date().toISOString();
await writeFile(path.join(dir, 'results-v1.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify({ engines: Object.fromEntries(Object.entries(results.engines).map(([name, result]: any) => [name, { version: result.version, failures: result.rows.filter((row: any) => ['FAIL', 'ERROR'].includes(row.status)), console: result.console }])), touchEvents: results.touch.after.events, motion: { normal: results['motion-normal'], reduced: results['motion-reduced'] }, failures: results.failures }, null, 2));
