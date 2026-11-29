import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(new URL(import.meta.url).pathname);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-actions/harness.html';
const output = { startedAt: new Date().toISOString(), engines: [], checks: [], errors: [], storybook: [], motion: [], touch: null, production: null };
const note = (id, ok, details) => output.checks.push({ id, ok, details });
const adapter = (name) => ({ outputDir: dir, outputPath: (file) => path.join(dir, `${name}-${file}`), attach: async () => {} });
const save = async () => writeFile(path.join(dir, 'audit-results.json'), JSON.stringify(output, null, 2));
const setup = async (page, url) => {
  page.on('pageerror', (e) => output.errors.push({ url, type: 'pageerror', message: String(e) }));
  page.on('console', (e) => { if (e.type() === 'error' || e.type() === 'warning') { output.errors.push({ url, type: e.type(), message: e.text() }); } });
  await page.goto(url);
  await page.locator('[data-harness-version="dialog-actions-v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
};
const layout = async (page, id) => page.locator(`#${id}`).evaluate((node) => {
  const box = (el) => { const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height, right: b.right, bottom: b.bottom }; };
  const style = getComputedStyle(node);
  return { id: node.id, rect: box(node), scrollWidth: node.scrollWidth, clientWidth: node.clientWidth, padding: [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft], gap: style.gap, direction: style.direction, flexDirection: style.flexDirection, flexWrap: style.flexWrap, children: Array.from(node.children).map((el) => {
    const range = document.createRange(); range.selectNodeContents(el);
    const s = getComputedStyle(el);
    return { id: el.id, rect: box(el), text: el.textContent, textRects: Array.from(range.getClientRects()).map((r) => ({ x: r.x, y: r.y, width: r.width, height: r.height })), fontSize: s.fontSize, color: s.color, bg: s.backgroundColor, outline: s.outline, tabIndex: el.tabIndex, disabled: el.disabled };
  }) };
});

await mkdir(dir, { recursive: true });
const clock = JSON.parse(await readFile(path.join(dir, 'discovery-clock.json'), 'utf8'));
clock.firstUiCheckAt = new Date().toISOString();
await writeFile(path.join(dir, 'discovery-clock.json'), JSON.stringify(clock, null, 2));

const storyBrowser = await chromium.launch();
const storyPage = await storyBrowser.newPage({ viewport: { width: 1024, height: 768 } });
storyPage.on('pageerror', (e) => output.errors.push({ scope: 'storybook', message: String(e) }));
for (const story of ['playground', 'stacked-actions']) {
  await storyPage.goto(`http://127.0.0.1:6106/iframe.html?id=components-dialog--${story}&viewMode=story`);
  await storyPage.getByRole('button', { name: 'Open dialog', exact: true }).click();
  await storyPage.locator('[data-md3-dialog-actions]').waitFor();
  await storyPage.waitForTimeout(800);
  const data = await storyPage.locator('[data-md3-dialog-actions]').evaluate((node) => ({ html: node.outerHTML, text: node.textContent, rect: node.getBoundingClientRect().toJSON() }));
  await storyPage.screenshot({ path: path.join(dir, `storybook-${story}.png`) });
  output.storybook.push({ story, data });
}
await storyBrowser.close();
await save();

for (const [name, engine] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
  const env = { ...process.env };
  if (name === 'firefox') { env.CFFIXED_USER_HOME = '/private/tmp/react-md3e-qa-firefox-dialog-actions'; await mkdir(env.CFFIXED_USER_HOME, { recursive: true }); }
  const browser = await engine.launch({ env });
  output.engines.push({ name, version: browser.version(), os: process.platform, arch: process.arch });
  const context = await browser.newContext({ viewport: { width: 1180, height: 1000 } });
  const page = await context.newPage();
  await setup(page, base);
  const layouts = [];
  for (const id of ['normal', 'stacked', 'wrap240', 'wrap320', 'rtl', 'enlarged', 'native-medium', 'single', 'empty']) {
    const data = await layout(page, id); layouts.push(data);
    const { rect, children } = data;
    note(`${name}:DA-02:${id}:containment`, children.every(({ rect: b }) => b.x >= rect.x - 0.5 && b.right <= rect.right + 0.5 && b.y >= rect.y - 0.5 && b.bottom <= rect.bottom + 0.5), data);
    if (children.length === 2) {
      const [cancel, confirm] = children.map((c) => c.rect);
      const row = Math.abs(cancel.y - confirm.y) < 0.5;
      const gap = row ? (data.direction === 'rtl' ? cancel.x - confirm.right : confirm.x - cancel.right) : cancel.y - confirm.bottom;
      note(`${name}:DA-01:${id}:gap8`, Math.abs(gap - 8) <= 0.5, { gap, row });
      note(`${name}:DA-02:${id}:confirmation-order`, row ? (data.direction === 'rtl' ? confirm.x < cancel.x : confirm.x > cancel.x) : confirm.y < cancel.y, { row, cancel, confirm });
      if (id === 'normal' || id === 'rtl') { note(`${name}:DA-01:${id}:trailing-inset`, Math.abs((data.direction === 'rtl' ? confirm.x - rect.x : rect.right - confirm.right) - 24) <= 0.5, data); }
    }
  }
  await writeFile(path.join(dir, `${name}-layouts.json`), JSON.stringify(layouts, null, 2));
  await page.screenshot({ path: path.join(dir, `${name}-layouts-light.png`), fullPage: true });
  const axe = await new AxeBuilder({ page }).include('main').analyze();
  await writeFile(path.join(dir, `${name}-axe-static.json`), JSON.stringify(axe, null, 2));
  note(`${name}:DA-03:axe-static`, axe.violations.length === 0, axe.violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map((n) => n.target) })));
  await setup(page, `${base}?color=dark&brand=forest`);
  await page.screenshot({ path: path.join(dir, `${name}-layouts-dark-forest.png`), fullPage: true });
  await page.setViewportSize({ width: 360, height: 800 });
  await setup(page, `${base}?dir=rtl&brand=expressive`);
  await page.screenshot({ path: path.join(dir, `${name}-mobile-rtl.png`), fullPage: true });
  note(`${name}:DA-03:viewport`, await page.evaluate(() => innerWidth === 360 && document.documentElement.clientWidth === 360), await page.evaluate(() => ({ innerWidth, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth })));

  await page.setViewportSize({ width: 1000, height: 900 });
  await setup(page, `${base}?scenario=native`);
  const native = await page.evaluate(() => {
    const measure = (id) => { const n = document.getElementById(id), s = getComputedStyle(n); return { id, tag: n.tagName, hidden: n.hidden, inert: n.inert, display: s.display, rect: n.getBoundingClientRect().toJSON(), renderedRects: n.getClientRects().length, outerHTML: n.outerHTML }; };
    return { ref: window.qaRef, component: measure('hidden-actions'), control: measure('hidden-bare'), inertComponent: measure('inert-actions'), inertControl: measure('inert-bare') };
  });
  note(`${name}:DA-04:hidden-native`, native.component.renderedRects === native.control.renderedRects && native.component.renderedRects === 0, native);
  note(`${name}:DA-04:ref-props`, native.ref?.tag === 'DIV' && native.component.outerHTML.includes('data-probe="forwarded"') && native.component.outerHTML.includes('native-title') && native.component.outerHTML.includes('custom-probe'), native);
  await page.locator('#before').focus();
  const tabs = [];
  for (let i = 0; i < 5; i++) { await page.keyboard.press('Tab'); tabs.push(await page.evaluate(() => document.activeElement.id)); }
  note(`${name}:DA-04:hidden-inert-tab`, !tabs.includes('hidden-action') && !tabs.includes('inert-action') && !tabs.includes('inert-control'), tabs);
  await page.screenshot({ path: path.join(dir, `${name}-native-hidden.png`), fullPage: true });
  const isVisible = await page.locator('#hidden-action').isVisible();
  if (isVisible) { await page.locator('#hidden-action').click(); }
  const hiddenLog = await page.evaluate(() => window.qaLog);
  note(`${name}:DA-04:hidden-activation`, !hiddenLog.some((e) => e.type === 'hidden-activation'), hiddenLog);
  await page.locator('#toggle-hidden').click();
  await page.locator('#toggle-stacked').click();
  await page.locator('#form-name').focus();
  await page.keyboard.press('Tab'); const focus1 = await page.evaluate(() => document.activeElement.id);
  await page.keyboard.press('Tab'); const focus2 = await page.evaluate(() => document.activeElement.id);
  await page.keyboard.press('Shift+Tab'); const focusBack = await page.evaluate(() => document.activeElement.id);
  note(`${name}:DA-05:tab-order`, focus1 === 'event-cancel' && focus2 === 'event-confirm' && focusBack === 'event-cancel', { focus1, focus2, focusBack });
  await page.evaluate(() => { window.qaLog = []; });
  await page.keyboard.press('Space');
  await page.locator('#event-confirm').focus(); await page.keyboard.press('Enter');
  await page.locator('#event-confirm').click();
  const disabled = await page.locator('#event-disabled').boundingBox(); await page.mouse.click(disabled.x + disabled.width / 2, disabled.y + disabled.height / 2);
  await page.locator('#bare-confirm').click();
  const logs = await page.evaluate(() => window.qaLog);
  note(`${name}:DA-05:native-event-form`, logs.filter((e) => e.type === 'cancel').length === 1 && logs.filter((e) => e.type === 'confirm').length === 2 && logs.filter((e) => e.type === 'submit').length === 2 && logs.filter((e) => e.type === 'disabled').length === 0 && logs.filter((e) => e.type === 'bare-submit').length === 1 && logs.filter((e) => e.type === 'submit').every((e) => e.payload === 'journey'), logs);
  const stackData = await layout(page, 'event-actions');
  await page.locator('#event-cancel').focus(); await page.keyboard.press('Tab');
  await page.screenshot({ path: path.join(dir, `${name}-native-focus.png`), fullPage: true });
  await writeFile(path.join(dir, `${name}-native.json`), JSON.stringify({ native, tabs, logs, stackData }, null, 2));

  for (const reducedMotion of ['no-preference', 'reduce']) {
    const motionContext = await browser.newContext({ viewport: { width: 760, height: 620 }, reducedMotion, recordVideo: { dir: path.join(dir, 'videos'), size: { width: 760, height: 620 } } });
    const mp = await motionContext.newPage();
    await setup(mp, `${base}?scenario=overlay&long=true`);
    const targets = { popup: '[data-testid="qa-popup"]', actions: '#overlay-actions', cancel: '#overlay-cancel', confirm: '#overlay-confirm' };
    const recorder = await recordMotion(mp, targets);
    await mp.locator('#open-dialog').click();
    await mp.locator('#overlay-actions').waitFor();
    await mp.waitForTimeout(900);
    const recName = `${name}-${reducedMotion}`;
    const recording = await recorder.stop(adapter(recName), 'entry');
    const rules = [
      { id: 'actions-in-popup', kind: 'containment', target: 'actions', boundary: 'popup' },
      { id: 'cancel-in-actions', kind: 'containment', target: 'cancel', boundary: 'actions' },
      { id: 'confirm-in-actions', kind: 'containment', target: 'confirm', boundary: 'actions' },
    ];
    const analysis = analyzeSpatialConstraints(recording, rules, { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
    const poses = [...new Set(recording.frames.filter((f) => f.elements.actions?.rendered).map((f) => f.elements.actions.y.toFixed(2)))];
    output.motion.push({ name: recName, analysis, frames: recording.frames.length, actionDistinctY: poses.length, poses, runningFrames: recording.frames.filter((f) => (f.elements.popup?.animations ?? 0) > 0).length });
    await mp.screenshot({ path: path.join(dir, `${recName}-overlay.png`) });
    const beforeScroll = await mp.locator('#overlay-actions').boundingBox();
    await mp.locator('#qa-body').evaluate((el) => { el.scrollTop = el.scrollHeight; });
    await mp.waitForTimeout(100);
    const afterScroll = await mp.locator('#overlay-actions').boundingBox();
    note(`${recName}:DA-07:pinned-scroll`, Math.abs(beforeScroll.y - afterScroll.y) <= 0.5, { beforeScroll, afterScroll });
    await mp.locator('#overlay-confirm').click(); await mp.locator('#nested-confirm').click();
    await mp.waitForTimeout(600);
    const restored = await mp.evaluate(() => document.activeElement.id);
    note(`${recName}:DA-07:nested-row-usable`, restored === 'overlay-confirm' && await mp.locator('#overlay-confirm').isVisible(), { restored, logs: await mp.evaluate(() => window.qaLog) });
    const resize = await recordMotion(mp, targets);
    await mp.setViewportSize({ width: 360, height: 480 });
    await mp.waitForTimeout(250);
    const resizeData = await resize.stop(adapter(recName), 'resize');
    const resizeAnalysis = analyzeSpatialConstraints(resizeData, rules, { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
    output.motion.push({ name: `${recName}-resize`, analysis: resizeAnalysis, frames: resizeData.frames.length });
    await mp.screenshot({ path: path.join(dir, `${recName}-resize.png`) });
    await mp.locator('#overlay-cancel').click(); await mp.waitForTimeout(600);
    for (let i = 0; i < 3; i++) { await mp.locator('#open-dialog').click(); await mp.locator('#overlay-cancel').click(); await mp.waitForTimeout(500); }
    note(`${recName}:DA-05:repeat`, (await mp.evaluate(() => window.qaLog.filter((e) => e.type === 'overlay-cancel').length)) === 4, await mp.evaluate(() => window.qaLog));
    await mp.close();
    const video = await mp.video().path();
    await writeFile(path.join(dir, `${recName}-video.json`), JSON.stringify({ path: video, name: recName }, null, 2));
    await motionContext.close();
    await save();
  }
  await context.close(); await browser.close(); await save();
  console.log(`${name} completed`);
}

const touchBrowser = await chromium.launch();
const touchContext = await touchBrowser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true });
const tp = await touchContext.newPage();
await setup(tp, `${base}?scenario=native`);
const viewport = await tp.evaluate(() => ({ innerWidth, clientWidth: document.documentElement.clientWidth }));
await tp.locator('#event-cancel').tap(); await tp.locator('#event-confirm').tap();
output.touch = { viewport, logs: await tp.evaluate(() => window.qaLog) };
note('chromium:DA-05:touch', viewport.innerWidth === 360 && output.touch.logs.filter((e) => e.type === 'cancel').length === 1 && output.touch.logs.filter((e) => e.type === 'confirm').length === 1 && output.touch.logs.filter((e) => e.type === 'submit').length === 1, output.touch);
await tp.screenshot({ path: path.join(dir, 'touch-native.png'), fullPage: true });
await touchContext.close(); await touchBrowser.close();

const productionBrowser = await chromium.launch();
const pp = await productionBrowser.newPage({ viewport: { width: 1000, height: 800 } });
const productionErrors = [];
pp.on('pageerror', (e) => productionErrors.push(String(e)));
pp.on('console', (e) => { if (e.type() === 'error') { productionErrors.push(e.text()); } });
const response = await pp.goto('http://127.0.0.1:3100/dialog');
await pp.getByRole('button', { name: 'Open basic dialog', exact: true }).click();
await pp.locator('[data-testid="fixture-dialog"] [data-md3-dialog-actions]').waitFor();
await pp.waitForTimeout(700);
const production = await pp.locator('[data-testid="fixture-dialog"] [data-md3-dialog-actions]').evaluate((n) => ({ html: n.outerHTML, rect: n.getBoundingClientRect().toJSON(), children: Array.from(n.children).map((c) => ({ text: c.textContent, rect: c.getBoundingClientRect().toJSON() })) }));
await pp.getByRole('button', { name: 'Cancel dialog', exact: true }).click();
await pp.getByRole('button', { name: 'Open form dialog', exact: true }).click();
await pp.getByLabel('Collection name').fill('Independent QA');
await pp.getByRole('button', { name: 'Save dialog form' }).click();
const submitted = await pp.locator('[data-testid="dialog-submitted"]').innerText();
output.production = { status: response.status(), errors: productionErrors, production, submitted };
note('chromium:DA-08:production-hydration', response.status() === 200 && productionErrors.length === 0 && submitted === 'Independent QA', output.production);
await pp.screenshot({ path: path.join(dir, 'production-next.png') });
await productionBrowser.close();
output.finishedAt = new Date().toISOString(); await save();
console.log(JSON.stringify({ engines: output.engines, checks: output.checks.length, failed: output.checks.filter((c) => !c.ok).map((c) => c.id), errors: output.errors }, null, 2));
