import { chromium, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir = path.dirname(new URL(import.meta.url).pathname);
const root = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-actions/';
const out = { at: new Date().toISOString(), native: [], hiddenIsolation: [], fullscreen: [], hydration: null, videoFrames: [], sources: [] };
const adapter = (name) => ({ outputDir: dir, outputPath: (file) => path.join(dir, `${name}-${file}`), attach: async () => {} });
const box = (r) => ({ x: r.x, y: r.y, width: r.width, height: r.height });
const browser = await webkit.launch();
for (const bare of [false, true]) {
  for (const entry of ['pointer-first', 'keyboard-first']) {
    const p = await browser.newPage({ viewport: { width: 900, height: 700 } });
    await p.goto(`${root}harness.html?scenario=native`); await p.locator('[data-harness-version="dialog-actions-v1"]').waitFor();
    if (bare) { await p.locator('#event-actions').evaluate((el) => { const d = document.createElement('div'); d.id = 'bare-wrapper'; el.replaceWith(d); d.append(...el.childNodes); }); }
    const start = p.locator('#form-name');
    if (entry === 'pointer-first') { await start.click(); } else { await start.focus(); }
    const tabs = [];
    for (const key of ['Tab', 'Tab', 'Shift+Tab']) { await p.keyboard.press(key); tabs.push(await p.evaluate(() => ({ id: document.activeElement.id, tag: document.activeElement.tagName }))); }
    await start.focus(); const altTabs = [];
    for (const key of ['Alt+Tab', 'Alt+Tab', 'Alt+Shift+Tab']) { await p.keyboard.press(key); altTabs.push(await p.evaluate(() => ({ id: document.activeElement.id, tag: document.activeElement.tagName }))); }
    await p.evaluate(() => { window.qaLog = []; });
    await p.locator('#event-cancel').focus(); await p.keyboard.press('Space');
    await p.locator('#event-confirm').focus(); await p.keyboard.press('Enter');
    await p.locator('#event-confirm').click();
    const data = { bare, entry, tabs, altTabs, logs: await p.evaluate(() => window.qaLog) };
    out.native.push(data);
    await p.screenshot({ path: path.join(dir, `webkit-control-${bare ? 'bare' : 'actions'}-${entry}.png`) });
    await p.close();
  }
  const p = await browser.newPage({ viewport: { width: 900, height: 700 } });
  await p.goto(`${root}controls.html${bare ? '?bare' : ''}`); await p.locator('[data-control-version="v1"]').waitFor();
  await p.waitForTimeout(700);
  const initial = await p.evaluate(() => document.activeElement.id);
  await p.locator('#opener').click(); await p.locator('#close-child').waitFor(); await p.locator('#close-child').click(); await p.waitForTimeout(700);
  const pointer = { focus: await p.evaluate(() => document.activeElement.id), logs: await p.evaluate(() => window.controlEvents) };
  await p.locator('#opener').focus(); await p.keyboard.press('Enter'); await p.locator('#close-child').waitFor(); await p.locator('#close-child').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
  const keyboard = { focus: await p.evaluate(() => document.activeElement.id), logs: await p.evaluate(() => window.controlEvents) };
  out.native.push({ bare, nested: true, initial, pointer, keyboard });
  await p.close();
}
await browser.close();

const cb = await chromium.launch();
const context = await cb.newContext({ viewport: { width: 1000, height: 800 } });
const p = await context.newPage();
await writeFile(path.join(dir, 'addendum-results.json'), JSON.stringify(out, null, 2));
await p.goto(`${root}harness.html?scenario=native`); await p.locator('[data-harness-version="dialog-actions-v1"]').waitFor();
for (const state of ['original', 'class-removed', 'class-restored']) {
  const result = await p.locator('#hidden-actions').evaluate((el, state) => { if (state === 'class-removed') { el.classList.remove('dqkktij'); } if (state === 'class-restored') { el.classList.add('dqkktij'); } return { state, hidden: el.hidden, display: getComputedStyle(el).display, rects: el.getClientRects().length }; }, state);
  out.hiddenIsolation.push(result);
}
await p.locator('#hidden-actions').evaluate((el) => { el.style.display = 'none'; });
out.hiddenIsolation.push({ deliberateDisplayNone: await p.locator('#hidden-action').isVisible() });

await p.goto(`${root}harness.html`); await p.locator('[data-harness-version="dialog-actions-v1"]').waitFor();
await p.emulateMedia({ forcedColors: 'active' });
await p.locator('#normal-cancel').focus(); await p.keyboard.press('Tab');
await p.screenshot({ path: path.join(dir, 'forced-colors.png'), fullPage: true });
out.forcedColors = await p.locator('#normal-confirm').evaluate((el) => ({ active: document.activeElement.id, color: getComputedStyle(el).color, outline: getComputedStyle(el).outline }));
await p.emulateMedia({ forcedColors: 'none' });
for (const reducedMotion of ['no-preference', 'reduce']) {
  await p.emulateMedia({ reducedMotion }); await p.setViewportSize({ width: 360, height: 480 });
  await p.goto(`${root}harness.html?scenario=overlay&long=true&full=true`); await p.locator('[data-harness-version="dialog-actions-v1"]').waitFor();
  await p.locator('#open-dialog').click(); await p.locator('#overlay-actions').waitFor(); await p.waitForTimeout(700);
  const before = await p.locator('#overlay-actions').boundingBox();
  await p.locator('#qa-body').evaluate((el) => { el.scrollTop = el.scrollHeight; });
  const after = await p.locator('#overlay-actions').boundingBox();
  const hit = await p.locator('#overlay-confirm').evaluate((el) => { const b = el.getBoundingClientRect(); return el.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)); });
  const targets = { popup: '[data-testid="qa-popup"]', actions: '#overlay-actions', cancel: '#overlay-cancel', confirm: '#overlay-confirm' };
  const recorder = await recordMotion(p, targets);
  await p.locator('#toggle-overlay-stack').scrollIntoViewIfNeeded(); await p.locator('#toggle-overlay-stack').click(); await p.waitForTimeout(250);
  const data = await recorder.stop(adapter(`fullscreen-${reducedMotion}`), 'stack-toggle');
  const analysis = analyzeSpatialConstraints(data, [{ id: 'actions-in-popup', kind: 'containment', target: 'actions', boundary: 'popup' }, { id: 'cancel-in-actions', kind: 'containment', target: 'cancel', boundary: 'actions' }, { id: 'confirm-in-actions', kind: 'containment', target: 'confirm', boundary: 'actions' }], { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
  const axe = await new AxeBuilder({ page: p }).include('[data-testid="qa-popup"]').analyze();
  out.fullscreen.push({ reducedMotion, before, after, hit, analysis, axe: axe.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((n) => n.target) })) });
  await writeFile(path.join(dir, 'addendum-results.json'), JSON.stringify(out, null, 2));
  await p.screenshot({ path: path.join(dir, `fullscreen-${reducedMotion}.png`) });
  await p.locator('#overlay-cancel').click(); await p.waitForTimeout(500);
}

const hydrationErrors = [];
p.on('pageerror', (e) => hydrationErrors.push(String(e)));
await p.goto(`${root}hydration.html`); await p.locator('body[data-hydrated="yes"]').waitFor();
out.hydration = await p.evaluate(() => ({ recoverable: window.qaRecoverableErrors, markup: document.getElementById('root').innerHTML, display: getComputedStyle(document.getElementById('ssr-actions')).display, stacked: document.getElementById('ssr-actions').dataset.stacked }));
out.hydration.pageErrors = hydrationErrors;
await p.screenshot({ path: path.join(dir, 'standalone-hydrated.png') });

// Decode the original native WebM with the browser's video pipeline, preserving representative frames.
const videoMeta = JSON.parse(await readFile(path.join(dir, 'chromium-no-preference-video.json'), 'utf8'));
const relativeVideo = path.relative(dir, videoMeta.path);
await p.goto(`${root}hydration.html`);
const nativeFrames = await p.evaluate(async (src) => {
  const video = document.createElement('video'); video.src = src; video.muted = true; video.preload = 'auto'; document.body.append(video);
  await new Promise((resolve, reject) => { video.onloadedmetadata = resolve; video.onerror = reject; });
  const frames = [];
  for (let time = 0.001; time < Math.min(video.duration, 2.4); time += 0.12) {
    video.currentTime = time;
    await new Promise((resolve) => { video.onseeked = resolve; });
    const canvas = document.createElement('canvas'); canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    frames.push({ time, png: canvas.toDataURL('image/png').split(',')[1] });
  }
  return { duration: video.duration, frames };
}, `${root}${relativeVideo}`);
const tiles = [];
for (const [index, frame] of nativeFrames.frames.entries()) {
  const filename = `native-video-${String(index).padStart(2, '0')}.png`;
  await writeFile(path.join(dir, filename), Buffer.from(frame.png, 'base64'));
  tiles.push({ input: await sharp(Buffer.from(frame.png, 'base64')).resize(304, 248).png().toBuffer(), left: (index % 5) * 304, top: Math.floor(index / 5) * 248 });
  out.videoFrames.push({ time: frame.time, file: filename });
}
await sharp({ create: { width: 1520, height: Math.ceil(tiles.length / 5) * 248, channels: 3, background: '#ddd' } }).composite(tiles).png().toFile(path.join(dir, 'native-video-contact-sheet.png'));
out.videoDuration = nativeFrames.duration;

for (const [tab, heading] of [['guidelines', 'Buttons'], ['specs', 'Basic dialog measurements'], ['accessibility', '200% text size']]) {
  await p.goto(`https://m3.material.io/components/dialogs/${tab}`);
  await p.waitForFunction(() => document.body.innerText.length > 2000);
  await p.getByRole('heading', { name: heading, exact: true }).first().scrollIntoViewIfNeeded();
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(dir, `official-${tab}-detail.png`) });
  out.sources.push({ tab, at: new Date().toISOString(), title: await p.title(), heading, bodyChars: await p.locator('body').innerText().then((t) => t.length) });
}
await cb.close();
await writeFile(path.join(dir, 'addendum-results.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ native: out.native, hiddenIsolation: out.hiddenIsolation, fullscreen: out.fullscreen, hydration: out.hydration, videoDuration: out.videoDuration, videoFrames: out.videoFrames.length }, null, 2));
