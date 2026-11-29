import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(new URL(import.meta.url).pathname);
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/popover/harness.html';
await mkdir(`${dir}/images`, { recursive: true });
await mkdir(`${dir}/raw`, { recursive: true });
const timing = JSON.parse(await readFile(`${dir}/discovery-timing.json`, 'utf8'));
timing.firstUiCheckAt = new Date().toISOString();
await writeFile(`${dir}/discovery-timing.json`, JSON.stringify(timing, null, 2));
const results: any[] = [];
const consoleLog: any[] = [];
const versions: any[] = [];
const check = (rows: any[], id: string, ok: unknown, detail: unknown) => rows.push({ id, status: ok ? 'PASS' : 'FAIL', detail });
const pause = (page: any, ms = 450) => page.waitForTimeout(ms);
const box = (page: any, selector: string) => page.locator(selector).boundingBox();
const events = (page: any) => page.evaluate(() => (window as any).qa.events);
const active = (page: any) => page.evaluate(() => ({ id: document.activeElement?.id, tag: document.activeElement?.tagName, name: document.activeElement?.getAttribute('aria-label') }));
const isOpen = (page: any) => page.locator('[data-testid="popup"]').isVisible();
const open = async (page: any) => { await page.locator('#options-trigger').click(); await pause(page); };

for (const [engine, launcher] of Object.entries({ chromium, firefox, webkit })) {
  const envDir = `/private/tmp/react-md3e-qa-firefox-popover`;
  await mkdir(envDir, { recursive: true });
  const browser = await launcher.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: envDir } } : {});
  versions.push({ engine, version: browser.version(), os: process.platform, arch: process.arch });
  const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, locale: 'en-US', timezoneId: 'UTC', reducedMotion: 'no-preference' });
  const run = async (name: string, fn: (page: any, rows: any[]) => Promise<void>, query = '') => {
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => consoleLog.push({ engine, name, kind: 'pageerror', message: error.message }));
    page.on('console', msg => { if (['error', 'warning'].includes(msg.type())) consoleLog.push({ engine, name, kind: msg.type(), message: msg.text() }); });
    const rows: any[] = [];
    try {
      await page.goto(`${url}${query}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      check(rows, 'fixture-version', await page.locator('[data-harness-version="popover-v1"]').count() === 1, await page.evaluate(() => ({ version: document.documentElement.dataset.harnessVersion, viewport: innerWidth })));
      await fn(page, rows);
    } catch (error) { rows.push({ id: 'execution', status: 'ERROR', error: String(error), stack: (error as Error).stack }); }
    results.push({ engine, name, query, executedAt: new Date().toISOString(), rows, events: await page.evaluate(() => (window as any).qa?.events).catch(() => null) });
    console.log(engine, name, rows.map(r => r.status).every(v => v === 'PASS') ? 'PASS' : 'REVIEW');
    await writeFile(`${dir}/raw/results.json`, JSON.stringify(results, null, 2));
    await page.close();
  };

  await run('built-storybook', async (page, rows) => {
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-popover--passengers&viewMode=story&globals=brand:forest;colorScheme:dark;motionScheme:expressive', { waitUntil: 'networkidle' });
    const trigger = page.getByRole('button', { name: /^Passengers:/ });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Passengers and cabin', exact: true });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Increase adults', exact: true }).click();
    await dialog.getByRole('radio', { name: 'Business', exact: true }).click();
    await page.screenshot({ path: `${dir}/images/${engine}-storybook-dark.png`, animations: 'allow' });
    await dialog.getByRole('button', { name: 'Done', exact: true }).click();
    check(rows, 'PO-S01-storybook', await trigger.innerText() === 'Passengers: 2 · Business', await trigger.innerText());
  });
  await run('pointer-native-forwarding-and-events', async (page, rows) => {
    const triggerBefore = await box(page, '#options-trigger');
    await open(page);
    const popup = page.locator('[data-testid="popup"]');
    const props = await popup.evaluate((el: HTMLElement) => ({ role: el.getAttribute('role'), id: el.id, direction: getComputedStyle(el).direction, ref: (window as any).qa.refs(), type: (document.querySelector('#options-trigger') as HTMLButtonElement).type, expanded: document.querySelector('#options-trigger')?.getAttribute('aria-expanded'), controls: document.querySelector('#options-trigger')?.getAttribute('aria-controls'), haspopup: document.querySelector('#options-trigger')?.getAttribute('aria-haspopup') }));
    check(rows, 'PO-I01-forwarded-native-trigger', props.type === 'button' && props.ref.trigger === 'BUTTON' && props.ref.popup === 'DIV', props);
    check(rows, 'PO-I02-semantics', props.role === 'dialog' && props.expanded === 'true' && props.controls === props.id && props.haspopup === 'dialog', props);
    check(rows, 'PO-I02-pointer-focus', (await active(page)).name === 'Native note', await active(page));
    await page.getByLabel('Native note', { exact: true }).fill('Edited');
    await page.getByTestId('increment').click();
    check(rows, 'PO-S01-inside-edit', await isOpen(page) && await page.getByTestId('count').innerText() === '1', { count: await page.getByTestId('count').innerText(), open: await isOpen(page) });
    const rect = await box(page, '[data-testid="popup"]');
    const triggerAfter = await box(page, '#options-trigger');
    const style = await popup.evaluate((el: HTMLElement) => { const s = getComputedStyle(el); return { width: s.width, padding: s.padding, radius: s.borderRadius, background: s.backgroundColor, color: s.color, font: s.fontFamily, size: s.fontSize, duration: s.transitionDuration, surface: s.getPropertyValue('--md-sys-color-surface-container-high'), foreground: s.getPropertyValue('--md-sys-color-on-surface') }; });
    check(rows, 'PO-G01-default', Math.abs(rect!.width - 320) <= 1 && Math.abs(rect!.y - (triggerAfter!.y + triggerAfter!.height + 8)) <= 1 && Math.abs(rect!.x - triggerAfter!.x) <= 1 && style.padding === '16px', { rect, triggerBefore, triggerAfter, style });
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    await writeFile(`${dir}/raw/${engine}-axe-open.json`, JSON.stringify(axe.violations, null, 2));
    check(rows, 'PO-I02-axe-open', axe.violations.length === 0, axe.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })));
    await page.keyboard.press('Tab');
    await page.screenshot({ path: `${dir}/images/${engine}-basic-focus.png`, animations: 'allow' });
    await page.keyboard.press('Escape'); await pause(page);
    const log = await events(page); const closeIndex = log.findIndex((e: any) => e.kind === 'close');
    check(rows, 'PO-S02-close-order', closeIndex >= 0 && log[closeIndex + 1]?.kind === 'change' && log[closeIndex + 1]?.next === false && log[closeIndex]?.reason === 'escapeKeyDown' && log.filter((e: any) => e.kind === 'triggerClick').length === 1 && !log.some((e: any) => e.kind === 'submit'), log);
    check(rows, 'PO-I02-escape-focus', !await isOpen(page) && (await active(page)).id === 'options-trigger', await active(page));
  });
  await run('keyboard-first-tab-exit', async (page, rows) => {
    await page.locator('#before').focus();
    const tabTrail = [];
    for (let i = 0; i < 7; i++) { await page.keyboard.press('Tab'); tabTrail.push(await active(page)); if ((await active(page)).id === 'options-trigger') break; }
    const naturalReachedTrigger = (await active(page)).id === 'options-trigger';
    if (!naturalReachedTrigger) { await page.locator('#options-trigger').focus(); }
    await page.keyboard.press('Enter'); await pause(page);
    check(rows, 'PO-I01-enter', await isOpen(page), { tabTrail, naturalReachedTrigger, focus: await active(page) });
    await page.getByTestId('done').focus(); await page.keyboard.press('Tab'); await pause(page);
    check(rows, 'PO-I02-tab-exit', !await isOpen(page), { focus: await active(page), tabTrail, naturalReachedTrigger });
    await page.locator('#options-trigger').focus(); await page.keyboard.press('Space'); await pause(page);
    check(rows, 'PO-I01-space', await isOpen(page), await active(page));
    await page.getByLabel('Native note', { exact: true }).focus(); await page.keyboard.press('Shift+Tab'); await pause(page);
    check(rows, 'PO-I02-shift-tab-exit', !await isOpen(page), await active(page));
  });
  for (const query of ['?disabled', '?triggerDisabled']) await run(`disabled${query}`, async (page, rows) => {
    const b = await box(page, '#options-trigger'); await page.mouse.click(b!.x + 10, b!.y + 10); await pause(page, 100);
    check(rows, 'PO-S03-disabled', !await isOpen(page) && await page.locator('#options-trigger').isDisabled() && !(await events(page)).some((e: any) => e.kind === 'change'), await events(page));
  }, query);
  for (const state of ['stickyclosed', 'stickyopen', 'live']) await run(`controlled-${state}`, async (page, rows) => {
    if (state === 'live') {
      await page.locator('#code-open').click(); await pause(page);
      check(rows, 'PO-S01-prop-open', await isOpen(page), await events(page));
      await page.evaluate(() => (document.querySelector('#code-close') as HTMLButtonElement).click()); await pause(page);
      check(rows, 'PO-S01-prop-close-no-synthetic-event', !await isOpen(page) && !(await events(page)).some((e: any) => e.kind === 'change'), await events(page));
      await open(page); await page.keyboard.press('Escape'); await pause(page);
      check(rows, 'PO-S01-controlled-updating', !await isOpen(page), await events(page));
    } else if (state === 'stickyclosed') {
      await page.locator('#options-trigger').click(); await pause(page);
      check(rows, 'PO-S01-controlled-closed', !await isOpen(page) && (await events(page)).filter((e: any) => e.kind === 'change' && e.next).length === 1, await events(page));
    } else {
      await pause(page); await page.keyboard.press('Escape'); await pause(page);
      check(rows, 'PO-S01-controlled-open-veto', await isOpen(page) && (await events(page)).some((e: any) => e.kind === 'close'), await events(page));
    }
  }, `?controlled=${state}`);
  for (const veto of ['close-false', 'change-false', 'close-prevent', 'change-prevent', 'outside-false']) await run(`veto-${veto}`, async (page, rows) => {
    await open(page);
    if (veto === 'outside-false') { await page.locator('#outside').click(); } else { await page.keyboard.press('Escape'); }
    await pause(page);
    check(rows, 'PO-S02-veto', await isOpen(page), { events: await events(page), focus: await active(page) });
  }, `?veto=${veto}`);
  await run('disable-escape-close-action', async (page, rows) => {
    await open(page); await page.keyboard.press('Escape'); await pause(page, 150);
    check(rows, 'PO-S02-escape-suppressed', await isOpen(page) && !(await events(page)).some((e: any) => e.kind === 'close'), await events(page));
    await page.getByTestId('done').click(); await pause(page);
    check(rows, 'PO-S02-close-action-allowed', !await isOpen(page) && (await events(page)).some((e: any) => e.kind === 'close' && e.reason === 'closeButtonClick'), await events(page));
  }, '?disableEscape');
  await run('retained-and-focus-refs', async (page, rows) => {
    await open(page); await page.getByLabel('Native note', { exact: true }).fill('Retained value'); await page.keyboard.press('Escape'); await pause(page);
    check(rows, 'PO-S03-hidden-retained', !await isOpen(page) && await page.getByTestId('popup').count() === 1 && (await active(page)).id === 'final', { focus: await active(page), htmlHidden: await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ hidden: el.hidden, display: getComputedStyle(el).display, width: el.getBoundingClientRect().width })) });
    await open(page); check(rows, 'PO-S03-retained-value', await page.getByLabel('Native note', { exact: true }).inputValue() === 'Retained value', await active(page));
  }, '?keep&focus');
  await run('focus-false', async (page, rows) => {
    await page.locator('#options-trigger').focus(); await page.keyboard.press('Enter'); await pause(page);
    check(rows, 'PO-I02-initial-false', (await active(page)).id === 'options-trigger', await active(page));
    await page.getByLabel('Native note', { exact: true }).focus(); await page.keyboard.press('Escape'); await pause(page);
    check(rows, 'PO-I02-final-false', (await active(page)).id !== 'options-trigger', await active(page));
  }, '?initial=false&final=false');
  for (const placement of ['top-start', 'bottom-end', 'left', 'right']) await run(`placement-${placement}`, async (page, rows) => {
    await open(page); const a = await box(page, '#options-trigger'); const b = await box(page, '[data-testid="popup"]');
    const side = await page.getByTestId('popup').getAttribute('data-side');
    const gap = side === 'top' ? a!.y - b!.y - b!.height : side === 'bottom' ? b!.y - a!.y - a!.height : side === 'left' ? a!.x - b!.x - b!.width : b!.x - a!.x - a!.width;
    check(rows, 'PO-G01-placement', Math.abs(gap - 8) <= 1, { a, b, side, gap });
  }, `?placement=${placement}`);
  for (const edge of ['top-left', 'top-right', 'bottom-left', 'bottom-right']) await run(`edge-${edge}`, async (page, rows) => {
    await open(page); const b = await box(page, '[data-testid="popup"]');
    check(rows, 'PO-G02-edge', b!.x >= 7 && b!.y >= 7 && b!.x + b!.width <= 993 && b!.y + b!.height <= 793, { b, side: await page.getByTestId('popup').getAttribute('data-side') });
  }, `?edge=${edge}`);
  await run('rtl-start-theme-dark', async (page, rows) => {
    await open(page); const a = await box(page, '#options-trigger'); const b = await box(page, '[data-testid="popup"]');
    const s = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ direction: getComputedStyle(el).direction, background: getComputedStyle(el).backgroundColor, color: getComputedStyle(el).color, font: getComputedStyle(el).fontFamily, theme: el.closest('[data-md3-theme]')?.getAttribute('style') }));
    check(rows, 'PO-G01-rtl-start', s.direction === 'rtl' && Math.abs(a!.x + a!.width - b!.x - b!.width) <= 1, { a, b, s });
    await page.screenshot({ path: `${dir}/images/${engine}-rtl-dark.png`, animations: 'allow' });
  }, '?dir=ltr&explicitDir=rtl&scheme=dark&brand=forest&edge=top-right');
  await run('separate-anchor-match-and-widthcap', async (page, rows) => {
    await open(page); const a = await box(page, '[data-testid="separate-anchor"]'); const b = await box(page, '[data-testid="popup"]');
    check(rows, 'PO-G01-match-separate-anchor', Math.abs(a!.width - b!.width) <= 1 && Math.abs(a!.x - b!.x) <= 1 && Math.abs(b!.y - a!.y - a!.height - 8) <= 1, { a, b });
  }, '?mode=anchor&match');
  await run('widthcap-disablepadding', async (page, rows) => {
    await open(page); const b = await box(page, '[data-testid="popup"]'); const padding = await page.getByTestId('popup').evaluate((el: HTMLElement) => getComputedStyle(el).padding);
    check(rows, 'PO-G01-width-cap-padding', Math.abs(b!.width - 560) <= 1 && padding === '0px', { b, padding });
  }, '?width=900&noPadding');
  await run('long-small-resize-enlarged', async (page, rows) => {
    await page.setViewportSize({ width: 240, height: 240 }); await open(page);
    const pre = await box(page, '[data-testid="popup"]');
    await page.getByTestId('popup').evaluate((el: HTMLElement) => { el.scrollTop = el.scrollHeight; });
    await pause(page, 100);
    const done = await page.getByTestId('done').boundingBox();
    const usable = await page.getByTestId('done').evaluate((el: HTMLElement) => { const b = el.getBoundingClientRect(); return document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)?.closest('[data-testid="done"]') === el; });
    check(rows, 'PO-G02-constrained-long', pre!.x >= 7 && pre!.y >= 7 && pre!.x + pre!.width <= 233 && pre!.y + pre!.height <= 233 && usable, { pre, done, usable, viewport: await page.evaluate(() => ({ innerWidth, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth })) });
    await page.screenshot({ path: `${dir}/images/${engine}-small-enlarged-long.png`, animations: 'allow' });
    await page.setViewportSize({ width: 600, height: 380 }); await pause(page);
    const post = await box(page, '[data-testid="popup"]');
    check(rows, 'PO-G02-resize-open', post!.x >= 7 && post!.y >= 7 && post!.x + post!.width <= 593 && post!.y + post!.height <= 373, { post });
    await page.getByTestId('done').click(); await pause(page);
    check(rows, 'PO-L01-last-action', !await isOpen(page), await events(page));
  }, '?mode=long&large&edge=bottom-left&strategy=shift');
  await run('dynamic-content', async (page, rows) => {
    await open(page); const before = await box(page, '[data-testid="popup"]'); const sentinel = await box(page, '#sentinel');
    await page.getByRole('button', { name: 'Grow content', exact: true }).click(); await pause(page);
    const after = await box(page, '[data-testid="popup"]'); const s2 = await box(page, '#sentinel');
    check(rows, 'PO-L01-dynamic', after!.height > before!.height && after!.y >= 7 && after!.y + after!.height <= 793 && Math.abs(sentinel!.y - s2!.y) <= 1, { before, after, sentinel, s2 });
    await page.getByTestId('done').click(); await pause(page);
    check(rows, 'PO-L01-grown-action', !await isOpen(page), await events(page));
  });
  await run('modal', async (page, rows) => {
    await open(page); const before = await active(page); await page.keyboard.press('Shift+Tab'); const fallback = await active(page);
    await page.screenshot({ path: `${dir}/images/${engine}-modal-focus-close.png`, animations: 'allow' });
    await page.keyboard.press('Tab'); const after = await active(page);
    check(rows, 'PO-I03-modal-cycle', before.name === 'Native note' && fallback.tag === 'BUTTON' && after.name === 'Native note' && await page.getByTestId('popup').getAttribute('aria-modal') === 'true', { before, fallback, after, fallbackName: await page.getByRole('button', { name: 'Dismiss options', exact: true }).textContent() });
    const scrollBefore = await page.evaluate(() => scrollY); await page.mouse.wheel(0, 400); await pause(page, 150);
    const scrollAfter = await page.evaluate(() => scrollY);
    check(rows, 'PO-I03-modal-desktop-scroll', scrollBefore === scrollAfter, { scrollBefore, scrollAfter, overflow: await page.evaluate(() => [getComputedStyle(document.body).overflowY, getComputedStyle(document.documentElement).overflowY]) });
    const outside = await box(page, '#outside'); await page.mouse.click(outside!.x + 5, outside!.y + 5); await pause(page);
    check(rows, 'PO-I03-background-blocked', !(await events(page)).some((e: any) => e.kind === 'outsideClick'), await events(page));
  }, '?mode=modal');
  await run('nested-popover', async (page, rows) => {
    await open(page); await page.locator('#inner-trigger').click(); await pause(page);
    await page.getByLabel('Inner note', { exact: true }).fill('Child edit'); await page.keyboard.press('Escape'); await pause(page);
    check(rows, 'PO-I03-child-first', await isOpen(page) && await page.getByRole('dialog', { name: 'Inner panel', exact: true }).count() === 0 && (await active(page)).id === 'inner-trigger', await active(page));
    await page.keyboard.press('Escape'); await pause(page);
    check(rows, 'PO-I03-parent-second', !await isOpen(page) && (await active(page)).id === 'options-trigger', await active(page));
  }, '?mode=nested');
  await run('dialog-parent-settled-and-rapid', async (page, rows) => {
    for (const rapid of [false, true, false]) {
      await page.locator('#outer-opener').focus(); await page.locator('#outer-opener').click(); await pause(page); await open(page);
      await page.keyboard.press('Escape'); await pause(page, rapid ? 20 : 450);
      const middle = { focus: await active(page), child: await isOpen(page), parent: await page.getByRole('dialog', { name: 'Parent dialog', exact: true }).isVisible() };
      await page.keyboard.press('Escape'); await pause(page);
      check(rows, `PO-I03-dialog-order-${rapid}`, !await page.getByRole('dialog', { name: 'Parent dialog', exact: true }).isVisible() && (await active(page)).id === 'outer-opener', { rapid, middle, endFocus: await active(page), parentOpen: await page.getByRole('dialog', { name: 'Parent dialog', exact: true }).isVisible() });
    }
  }, '?mode=dialog');
  await run('custom-container-theme', async (page, rows) => {
    await open(page);
    const scope = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ inHost: Boolean(el.closest('#custom-host')), background: getComputedStyle(el).backgroundColor, colorScheme: getComputedStyle(el).colorScheme, hostScheme: getComputedStyle(document.querySelector('#custom-host')!).colorScheme }));
    check(rows, 'PO-N01-custom-host', scope.inHost && scope.colorScheme === scope.hostScheme && scope.colorScheme === 'dark', scope);
    await page.screenshot({ path: `${dir}/images/${engine}-custom-dark-host.png`, animations: 'allow' });
  }, '?mode=custom');
  await run('transformed-absolute-custom-host', async (page, rows) => {
    await open(page); const b = await box(page, '[data-testid="popup"]'); const a = await box(page, '#options-trigger');
    const before = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ host: Boolean(el.closest('#custom-host')), parent: getComputedStyle(el.parentElement!).position, hit: document.elementFromPoint(el.getBoundingClientRect().x + 20, el.getBoundingClientRect().y + 20)?.tagName }));
    await page.getByLabel('Native note', { exact: true }).fill('Contained edit');
    await page.locator('#custom-box').evaluate((el: HTMLElement) => { el.scrollTop = 50; }); await pause(page);
    const b2 = await box(page, '[data-testid="popup"]'); const a2 = await box(page, '#options-trigger');
    check(rows, 'PO-N01-transformed-absolute', before.host && await page.getByLabel('Native note', { exact: true }).inputValue() === 'Contained edit' && Math.abs((b2!.y - b!.y) - (a2!.y - a!.y)) <= 1, { before, a, b, a2, b2 });
    await page.screenshot({ path: `${dir}/images/${engine}-absolute-scrolled.png`, animations: 'allow' });
  }, '?mode=absolute');
  await run('late-stable-container-control', async (page, rows) => {
    await page.locator('#late-host').waitFor(); await pause(page, 100); await open(page);
    const before = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ inLateHost: Boolean(el.closest('#late-host')), parentTheme: getComputedStyle(el).colorScheme, calls: (window as any).qa.containerCalls }));
    rows.push({ id: 'PO-N03-hypothesis', status: 'OBSERVATION', detail: before });
    await page.keyboard.press('Escape'); await pause(page); await page.getByRole('button', { name: 'Resolve new callback', exact: true }).click(); await open(page);
    const after = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ inLateHost: Boolean(el.closest('#late-host')), parentTheme: getComputedStyle(el).colorScheme, calls: (window as any).qa.containerCalls }));
    check(rows, 'PO-N03-refreshed-callback-control', after.inLateHost, { before, after });
    await page.screenshot({ path: `${dir}/images/${engine}-late-host-control.png`, animations: 'allow' });
  }, '?mode=late');
  await run('native-hidden', async (page, rows) => {
    await pause(page); const raw = await page.getByTestId('popup').evaluate((el: HTMLElement) => ({ hidden: el.hidden, display: getComputedStyle(el).display, rects: el.getClientRects().length }));
    const bare = await page.locator('#bare-hidden').evaluate((el: HTMLElement) => ({ hidden: el.hidden, display: getComputedStyle(el).display, rects: el.getClientRects().length }));
    check(rows, 'PO-N01-native-hidden', raw.hidden && raw.display === 'none' && bare.display === 'none' && raw.rects === 0, { raw, bare, focus: await active(page) });
  }, '?defaultOpen&hidden');
  await run('forced-colors-native-control', async (page, rows) => {
    await page.emulateMedia({ forcedColors: 'active' }); await open(page);
    const s = await page.getByTestId('popup').evaluate((el: HTMLElement) => { const cs = (x: Element) => ({ color: getComputedStyle(x).color, background: getComputedStyle(x).backgroundColor, border: getComputedStyle(x).borderTopWidth }); return { popup: cs(el), auto: cs(document.querySelector('#forced-auto')!), none: cs(document.querySelector('#forced-none')!), supports: CSS.supports('forced-color-adjust', 'none'), media: matchMedia('(forced-colors:active)').matches }; });
    check(rows, 'PO-V01-forced-boundary', s.popup.border === '1px', s);
    await page.screenshot({ path: `${dir}/images/${engine}-forced-colors.png`, animations: 'allow' });
  });
  await run('production-SSR-hydration-streaming', async (page, rows) => {
    const html = await (await page.request.get('http://127.0.0.1:3100/popovers')).text();
    await writeFile(`${dir}/raw/${engine}-ssr-metadata.json`, JSON.stringify({ length: html.length, trigger: html.includes('Server popover'), portalMarkup: /data-md3-popover[=\s>]/.test(html), receivedAt: new Date().toISOString() }, null, 2));
    check(rows, 'PO-N02-server-markup', html.includes('Server popover') && !/data-md3-popover[=\s>]/.test(html), { length: html.length });
    const disabledContext = await browser.newContext({ javaScriptEnabled: false }); const disabledPage = await disabledContext.newPage();
    await disabledPage.goto('http://127.0.0.1:3100/popovers');
    check(rows, 'PO-N02-noJS-trigger', await disabledPage.getByRole('button', { name: 'Server popover', exact: true }).isVisible() && await disabledPage.locator('[data-md3-popover]').count() === 0, { button: await disabledPage.getByRole('button', { name: 'Server popover', exact: true }).count() });
    await disabledContext.close();
    await page.goto('http://127.0.0.1:3100/popovers'); await page.getByRole('button', { name: 'Server popover', exact: true }).click();
    await expect(page.getByRole('dialog', { name: 'Server options', exact: true })).toBeVisible();
    check(rows, 'PO-N02-hydrated', await page.getByLabel('Server note', { exact: true }).inputValue() === 'Server-created content', await active(page));
    await page.goto('http://127.0.0.1:3100/streaming'); await page.getByRole('button', { name: 'Streamed popover', exact: true }).click();
    check(rows, 'PO-N02-streaming', await page.getByRole('dialog', { name: 'Streamed options', exact: true }).isVisible(), await active(page));
    await page.screenshot({ path: `${dir}/images/${engine}-production-streamed.png`, animations: 'allow' });
  });

  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    const name = `${engine}-${reducedMotion}`;
    const videoContext = await browser.newContext({ viewport: { width: 1000, height: 800 }, reducedMotion, recordVideo: { dir: `${dir}/videos`, size: { width: 1000, height: 800 } } });
    const page = await videoContext.newPage(); page.setDefaultTimeout(5000);
    page.on('pageerror', error => consoleLog.push({ engine, name: `motion-${reducedMotion}`, kind: 'pageerror', message: error.message }));
    await page.goto(url, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await pause(page, 100);
    const sentinel = await box(page, '#sentinel');
    const rec = await recordMotion(page, { popup: '[data-testid="popup"]', note: '[data-testid="note"]', trigger: '#options-trigger', sentinel: '#sentinel' });
    await page.locator('#options-trigger').click(); await pause(page, 600); await page.keyboard.press('Escape'); await pause(page, 500);
    const data = await rec.stop({ outputDir: `${dir}/raw`, outputPath: (file: string) => `${dir}/raw/${name}-${file}`, attach: async () => {} } as any, 'entry-exit');
    const rules: any[] = [
      { id: 'PO-M01-popup-viewport', kind: 'containment', target: 'popup', boundary: 'viewport' },
      { id: 'PO-M01-note-popup', kind: 'containment', target: 'note', boundary: 'popup' },
      { id: 'PO-M01-sentinel-y', kind: 'range', target: 'sentinel', metric: 'y', min: sentinel!.y - 1, max: sentinel!.y + 1 },
      { id: 'PO-M01-sentinel-x', kind: 'range', target: 'sentinel', metric: 'x', min: sentinel!.x - 1, max: sentinel!.x + 1 },
    ];
    const analysis = analyzeSpatialConstraints(data, rules, { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 2 });
    const poses = data.frames.filter((f: any) => f.elements.popup?.opacity > 0 && f.elements.popup?.opacity < 1).map((f: any) => ({ time: f.time, opacity: f.elements.popup.opacity, rect: [f.elements.popup.x, f.elements.popup.y, f.elements.popup.width, f.elements.popup.height], animations: f.elements.popup.animations }));
    const motionRow: any = { engine, name: `motion-${reducedMotion}`, analysis, intermediatePoses: poses, uniqueIntermediatePoses: new Set(poses.map((x: any) => JSON.stringify([x.opacity, ...x.rect]))).size, frameCount: data.frames.length, runningAnimationFrames: data.frames.filter((f: any) => f.elements.popup?.animations > 0).length };
    await writeFile(`${dir}/raw/${name}-spatial.json`, JSON.stringify(motionRow, null, 2));
    await page.screenshot({ path: `${dir}/images/${name}-motion-end.png` });
    const rapid = await recordMotion(page, { popup: '[data-testid="popup"]', note: '[data-testid="note"]', trigger: '#options-trigger', sentinel: '#sentinel' });
    await page.locator('#options-trigger').click(); await pause(page, 35); await page.locator('#options-trigger').click(); await pause(page, 35); await page.locator('#options-trigger').click(); await pause(page, 35); await page.keyboard.press('Escape'); await pause(page, 500);
    const rapidData = await rapid.stop({ outputDir: `${dir}/raw`, outputPath: (file: string) => `${dir}/raw/${name}-${file}`, attach: async () => {} } as any, 'rapid');
    const rapidAnalysis = analyzeSpatialConstraints(rapidData, rules, { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 2 });
    motionRow.rapid = { analysis: rapidAnalysis, finalOpen: await isOpen(page), events: await events(page) };
    await writeFile(`${dir}/raw/${name}-spatial.json`, JSON.stringify(motionRow, null, 2));
    results.push(motionRow); console.log(engine, `motion-${reducedMotion}`, analysis.samplingAdequate && analysis.violations.length === 0 ? 'SAMPLED' : 'REVIEW');
    const video = page.video(); await page.close(); await videoContext.close(); await video!.saveAs(`${dir}/videos/${name}.webm`);
  }
  if (engine === 'chromium') {
    const touch = await browser.newContext({ viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); const page = await touch.newPage();
    await page.goto(`${url}?edge=bottom-left&dir=rtl`, { waitUntil: 'networkidle' });
    const touchRows: any[] = [];
    check(touchRows, 'fixture-mobile-viewport', await page.evaluate(() => innerWidth === 320 && document.documentElement.clientWidth === 320), await page.evaluate(() => ({ innerWidth, clientWidth: document.documentElement.clientWidth })));
    await page.locator('#options-trigger').tap(); await pause(page);
    check(touchRows, 'PO-I02-touch-focus', await isOpen(page) && (await active(page)).id === 'options-panel', await active(page));
    await page.getByTestId('increment').tap(); check(touchRows, 'PO-S01-touch-edit', await page.getByTestId('count').innerText() === '1', await events(page));
    await page.screenshot({ path: `${dir}/images/chromium-touch-rtl.png`, animations: 'allow' });
    await page.setViewportSize({ width: 640, height: 320 }); await pause(page); const b = await box(page, '[data-testid="popup"]');
    check(touchRows, 'PO-G02-touch-orientation', b!.x >= 7 && b!.y >= 7 && b!.x + b!.width <= 633 && b!.y + b!.height <= 313, b);
    await page.getByTestId('done').tap(); await pause(page); check(touchRows, 'PO-S01-touch-close', !await isOpen(page), await events(page));
    results.push({ engine, name: 'emulated-touch', rows: touchRows }); await touch.close();
  }
  await context.close(); await browser.close();
}
await writeFile(`${dir}/raw/results.json`, JSON.stringify(results, null, 2));
await writeFile(`${dir}/raw/console.json`, JSON.stringify(consoleLog, null, 2));
await writeFile(`${dir}/raw/browsers.json`, JSON.stringify(versions, null, 2));
console.log('COMPLETE', versions, 'console entries', consoleLog.length);
