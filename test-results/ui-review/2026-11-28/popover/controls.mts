import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir = path.dirname(new URL(import.meta.url).pathname);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/popover/harness-v2.html';
const out: any[] = []; const logs: any[] = [];
const active = (page: any) => page.evaluate(() => ({ id: document.activeElement?.id, tag: document.activeElement?.tagName, name: document.activeElement?.getAttribute('aria-label'), guard: document.activeElement?.hasAttribute('data-base-ui-focus-guard') }));
const opened = (page: any) => page.getByTestId('popup').isVisible();
const wait = (page: any, n = 450) => page.waitForTimeout(n);
const row = (r: any[], id: string, pass: unknown, data: any) => r.push({ id, status: pass ? 'PASS' : 'FAIL', data });
for (const [engine, launcher] of Object.entries({ chromium, firefox, webkit })) {
  await mkdir('/private/tmp/react-md3e-qa-firefox-popover', { recursive: true });
  const browser = await launcher.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-popover' } } : {});
  const context = await browser.newContext({ viewport: { width: 1000, height: 800 } });
  const run = async (name: string, query: string, fn: (page: any, r: any[]) => Promise<void>) => {
    const page = await context.newPage(); page.setDefaultTimeout(5000); const r: any[] = [];
    page.on('pageerror', e => logs.push({ engine, name, kind: 'pageerror', message: e.message }));
    page.on('console', m => { if (['error', 'warning'].includes(m.type())) logs.push({ engine, name, kind: m.type(), message: m.text() }); });
    try {
      await page.goto(`${base}${query}`, { waitUntil: 'networkidle' });
      row(r, 'fresh-v2-marker', await page.evaluate(() => document.documentElement.dataset.harnessVersion === 'popover-v2' && (window as any).qa.version === 'popover-v2'), await page.locator('[data-harness-version]').evaluateAll((els: HTMLElement[]) => els.map(e => ({ tag: e.tagName, version: e.dataset.harnessVersion }))));
      await fn(page, r);
    } catch (e) { r.push({ id: 'execution', status: 'ERROR', error: String(e), stack: (e as Error).stack }); }
    out.push({ engine, name, query, at: new Date().toISOString(), rows: r, events: await page.evaluate(() => (window as any).qa?.events).catch(() => null) });
    console.log(engine, name, r.every(x => x.status === 'PASS') ? 'PASS' : 'REVIEW');
    await writeFile(`${dir}/raw/controls-results.json`, JSON.stringify(out, null, 2)); await page.close();
  };
  await run('backward-exit-and-native-trigger', '?native', async (page, r) => {
    await page.locator('#options-trigger').focus(); await page.keyboard.press('Enter'); await wait(page);
    await page.keyboard.press('Shift+Tab'); await wait(page, 100); const first = await active(page);
    const firstOpen = await opened(page); await page.keyboard.press('Shift+Tab'); await wait(page); const second = await active(page);
    row(r, 'PO-I02-trigger-is-interaction', first.id === 'options-trigger' && firstOpen, { first, firstOpen });
    row(r, 'PO-I02-backward-exit', !await opened(page), { second, open: await opened(page) });
    await page.locator('#options-trigger').click(); await wait(page); await page.keyboard.press('Escape'); await wait(page);
    const ev = await page.evaluate(() => (window as any).qa.events);
    row(r, 'PO-I01-intrinsic-control', await page.locator('#options-trigger').getAttribute('type') === 'button' && !ev.some((x: any) => x.kind === 'submit') && !await opened(page), ev);
  });
  await run('direct-controlled-prop-change', '?controlled=live', async (page, r) => {
    await page.evaluate(() => (window as any).qa.setOpen(true)); await wait(page); const open = await opened(page);
    await page.evaluate(() => (window as any).qa.setOpen(false)); await wait(page); const ev = await page.evaluate(() => (window as any).qa.events);
    row(r, 'PO-S01-direct-prop-no-callback', open && !await opened(page) && !ev.some((x: any) => ['change', 'close'].includes(x.kind)), { open, ev, focus: await active(page) });
  });
  await run('modal-settled-guard-cycle', '?mode=modal', async (page, r) => {
    await page.locator('#options-trigger').click(); await wait(page); const start = await active(page);
    await page.keyboard.press('Shift+Tab'); const immediate = await active(page); await wait(page, 100); const settled = await active(page);
    await page.keyboard.press('Tab'); const immediateForward = await active(page); await wait(page, 100); const final = await active(page);
    row(r, 'PO-I03-settled-cycle', start.name === 'Native note' && settled.tag === 'BUTTON' && !settled.guard && final.name === 'Native note', { start, immediate, settled, immediateForward, final });
    await page.getByRole('button', { name: 'Dismiss options', exact: true }).focus(); await page.screenshot({ path: `${dir}/images/${engine}-modal-settled-focus.png`, animations: 'allow' });
  });
  for (const mode of ['dialog-bare', 'dialog', 'source-nested']) await run(`layer-control-${mode}`, `?mode=${mode}`, async (page, r) => {
    await page.locator('#outer-opener').focus(); const focusedOpener = await active(page); await page.locator('#outer-opener').click(); await wait(page);
    const parent = mode === 'source-nested' ? page.getByRole('dialog', { name: 'Source parent', exact: true }) : page.getByRole('dialog', { name: 'Parent dialog', exact: true });
    if (mode !== 'dialog-bare') { await page.locator('#options-trigger').click(); await wait(page); await page.keyboard.press('Escape'); await wait(page, 600); }
    const middle = { parent: await parent.isVisible(), focus: await active(page), child: await opened(page) };
    await page.keyboard.press('Escape'); await wait(page, 600);
    const end = { parent: await parent.isVisible(), focus: await active(page), ev: await page.evaluate(() => (window as any).qa.events) };
    row(r, 'PO-I03-layer-control', !end.parent && end.focus.id === 'outer-opener', { focusedOpener, middle, end });
    await page.screenshot({ path: `${dir}/images/${engine}-${mode}-after-escape.png` });
    if (end.parent) { await page.keyboard.press('Escape'); await wait(page, 500); r.push({ id: 'third-escape-observation', status: 'OBSERVATION', data: { parent: await parent.isVisible(), focus: await active(page), ev: await page.evaluate(() => (window as any).qa.events) } }); }
    if (mode === 'source-nested') {
      if (!await parent.isVisible()) { await page.locator('#outer-opener').click(); await wait(page); }
      await page.locator('#options-trigger').click(); await wait(page);
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      await writeFile(`${dir}/raw/${engine}-base-ui-control-axe.json`, JSON.stringify(axe.violations, null, 2));
      r.push({ id: 'upstream-a11y-control', status: 'OBSERVATION', data: axe.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })) });
    }
  });
  await run('production-parent-layer-control', '', async (page, r) => {
    await page.goto('http://127.0.0.1:3100/popovers');
    const opener = page.getByRole('button', { name: 'Open parent dialog', exact: true }); await opener.scrollIntoViewIfNeeded(); await opener.focus(); const before = await active(page); await opener.click(); await wait(page);
    const parent = page.getByRole('dialog', { name: 'Parent dialog', exact: true }); const trigger = parent.getByRole('button', { name: 'Dialog popover', exact: true });
    await trigger.click(); await wait(page); await page.keyboard.press('Escape'); await wait(page, 600); const middle = await active(page);
    await page.keyboard.press('Escape'); await wait(page, 600); const after = await active(page);
    row(r, 'PO-I03-production-layer', !await parent.isVisible() && await opener.evaluate((el: HTMLElement) => document.activeElement === el), { before, middle, after, parent: await parent.isVisible() });
    await page.screenshot({ path: `${dir}/images/${engine}-production-layer-control.png` });
  });
  await run('late-host-attached-control', '?mode=late', async (page, r) => {
    await page.locator('#late-host').waitFor({ state: 'attached' }); await wait(page, 150);
    await page.locator('#options-trigger').click(); await wait(page);
    const first = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ host: Boolean(el.closest('#late-host')), scheme: getComputedStyle(el).colorScheme, calls: [...(window as any).qa.containerCalls], version: (window as any).qa.version }));
    await page.screenshot({ path: `${dir}/images/${engine}-late-stable-host.png` });
    await page.keyboard.press('Escape'); await wait(page); await page.locator('#options-trigger').click(); await wait(page);
    const second = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ host: Boolean(el.closest('#late-host')), calls: [...(window as any).qa.containerCalls] }));
    await page.keyboard.press('Escape'); await wait(page); await page.getByRole('button', { name: 'Resolve new callback', exact: true }).click(); await wait(page, 150); await page.locator('#options-trigger').click(); await wait(page);
    const refreshed = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ host: Boolean(el.closest('#late-host')), scheme: getComputedStyle(el).colorScheme, calls: [...(window as any).qa.containerCalls] }));
    row(r, 'PO-N03-discriminating-control', !first.host && !second.host && refreshed.host, { first, second, refreshed });
    await page.screenshot({ path: `${dir}/images/${engine}-late-refreshed-host.png` });
  });
  await run('storybook-settled-content', '', async (page, r) => {
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-popover--passengers&viewMode=story&globals=brand:forest;colorScheme:dark');
    await page.getByRole('button', { name: /^Passengers:/ }).click(); await wait(page);
    const radio = page.getByRole('radio', { name: 'Business', exact: true }); await radio.click(); await wait(page, 600);
    row(r, 'PO-S01-composed-radio-settled', await radio.isChecked(), { checked: await radio.isChecked(), role: await radio.getAttribute('aria-checked') });
    await page.screenshot({ path: `${dir}/images/${engine}-storybook-dark-settled.png` });
  });
  await run('scroll-follow-and-theme-standard', '?motion=standard', async (page, r) => {
    await page.locator('#options-trigger').click(); await wait(page); const before = await page.getByTestId('popup').boundingBox(); const a = await page.locator('#options-trigger').boundingBox();
    await page.evaluate(() => scrollBy(0, 100)); await wait(page); const after = await page.getByTestId('popup').boundingBox(); const a2 = await page.locator('#options-trigger').boundingBox();
    row(r, 'PO-L01-scroll-follow', Math.abs((after!.y - before!.y) - (a2!.y - a!.y)) <= 1, { before, after, a, a2, motion: await page.getByTestId('popup').evaluate((el: HTMLElement) => getComputedStyle(el).getPropertyValue('--md-sys-motion-spring-fast-spatial-damping')) });
  });
  if (engine === 'webkit') await run('native-mac-tab-control', '', async (page, r) => {
    await page.locator('#before').focus(); await page.keyboard.press('Tab'); const ordinary = await active(page);
    await page.locator('#before').focus(); await page.keyboard.press('Alt+Tab'); const alt = await active(page);
    await page.locator('#bare-button').click(); const bareClick = await active(page);
    r.push({ id: 'platform-native-focus-control', status: 'OBSERVATION', data: { ordinary, alt, bareClick } });
  });

  const motionContext = await browser.newContext({ viewport: { width: 360, height: 480 }, recordVideo: { dir: `${dir}/videos`, size: { width: 360, height: 480 } } });
  const page = await motionContext.newPage();
  await page.goto(`${base}?motion=standard&edge=bottom-right`, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  const rec = await recordMotion(page, { popup: '[data-testid="popup"]', note: '[data-testid="note"]', trigger: '#options-trigger' });
  await page.locator('#options-trigger').click(); await wait(page, 600); await page.keyboard.press('Escape'); await wait(page, 450);
  const data = await rec.stop({ outputDir: `${dir}/raw`, outputPath: (f: string) => `${dir}/raw/${engine}-standard-edge-${f}`, attach: async () => {} } as any, 'motion');
  const analysis = analyzeSpatialConstraints(data, [{ id: 'PO-M01-standard-edge-viewport', kind: 'containment', target: 'popup', boundary: 'viewport' }, { id: 'PO-M01-standard-edge-input', kind: 'containment', target: 'note', boundary: 'popup' }], { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 2 });
  const poses = data.frames.filter((f: any) => f.elements.popup?.opacity > 0 && f.elements.popup?.opacity < 1).map((f: any) => ({ time: f.time, opacity: f.elements.popup.opacity, rect: f.elements.popup }));
  out.push({ engine, name: 'standard-edge-motion', analysis, intermediatePoses: poses.length });
  const video = page.video(); await page.close(); await motionContext.close(); await video!.saveAs(`${dir}/videos/${engine}-standard-edge.webm`);
  await context.close(); await browser.close();
}
await writeFile(`${dir}/raw/controls-results.json`, JSON.stringify(out, null, 2));
await writeFile(`${dir}/raw/controls-console.json`, JSON.stringify(logs, null, 2));
console.log('CONTROLS COMPLETE', logs.length, 'console entries');
