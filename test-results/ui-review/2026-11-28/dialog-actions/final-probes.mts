import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir = path.dirname(new URL(import.meta.url).pathname);
const root = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-actions/';
const out = { at: new Date().toISOString(), interrupted: [], nativeVideos: [], hidden: null, wrapperPaddingClick: null };
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1000, height: 700 } });
const page = await context.newPage();
await page.goto(`${root}hidden-comparison.html`); await page.locator('[data-hidden-comparison="v1"]').waitFor();
await page.locator('#comparison-hidden-button').click();
out.hidden = await page.evaluate(() => ({ activation: document.getElementById('comparison-click-count').textContent, actionRect: document.getElementById('comparison-hidden').getBoundingClientRect().toJSON(), bareRect: document.getElementById('comparison-bare').getBoundingClientRect().toJSON(), hiddenValue: document.getElementById('comparison-hidden').hidden }));
await page.screenshot({ path: path.join(dir, 'hidden-equivalent-controls.png') });
await page.goto(`${root}harness.html?scenario=native`); await page.locator('[data-harness-version="dialog-actions-v1"]').waitFor();
await page.evaluate(() => { window.qaLog = []; });
const bbox = await page.locator('#event-actions').boundingBox(); await page.mouse.click(bbox.x + 5, bbox.y + 5);
out.wrapperPaddingClick = await page.evaluate(() => window.qaLog);

for (const reducedMotion of ['no-preference', 'reduce']) {
  await page.emulateMedia({ reducedMotion });
  await page.goto(`${root}harness.html?scenario=overlay&motion=standard`); await page.locator('[data-harness-version="dialog-actions-v1"]').waitFor();
  const recorder = await recordMotion(page, { popup: '[data-testid="qa-popup"]', actions: '#overlay-actions', cancel: '#overlay-cancel', confirm: '#overlay-confirm' });
  await page.locator('#open-dialog').click();
  if (reducedMotion === 'no-preference') { await page.waitForFunction(() => document.querySelector('[data-testid="qa-popup"]')?.getAnimations().some((a) => a.playState === 'running')); }
  await page.locator('#overlay-cancel').waitFor();
  const runningBeforeClick = await page.locator('[data-testid="qa-popup"]').evaluate((el) => el.getAnimations().filter((a) => a.playState === 'running').length);
  const b = await page.locator('#overlay-cancel').boundingBox();
  await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(700);
  const recording = await recorder.stop({ outputDir: dir, outputPath: (file) => path.join(dir, `interruption-${reducedMotion}-${file}`), attach: async () => {} }, 'motion');
  const analysis = analyzeSpatialConstraints(recording, [{ id: 'actions-in-popup', kind: 'containment', target: 'actions', boundary: 'popup' }, { id: 'cancel-in-actions', kind: 'containment', target: 'cancel', boundary: 'actions' }, { id: 'confirm-in-actions', kind: 'containment', target: 'confirm', boundary: 'actions' }], { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
  out.interrupted.push({ reducedMotion, runningBeforeClick, popupRemaining: await page.locator('[data-testid="qa-popup"]').count(), events: await page.evaluate(() => window.qaLog), analysis });
}
await page.goto(`${root}hydration.html`);
for (const engine of ['chromium', 'firefox', 'webkit']) {
  for (const mode of ['no-preference', 'reduce']) {
    const name = `${engine}-${mode}`;
    const meta = JSON.parse(await readFile(path.join(dir, `${name}-video.json`), 'utf8'));
    const url = root + path.relative(dir, meta.path);
    const native = await page.evaluate(async (url) => {
      const video = document.createElement('video'); video.src = url; video.muted = true; video.preload = 'auto'; document.body.append(video);
      await new Promise((resolve, reject) => { video.onloadedmetadata = resolve; video.onerror = reject; });
      const frames = [];
      for (let time = 0.001; time < 1.25 && time < video.duration; time += 0.08) {
        video.currentTime = time; await new Promise((resolve) => { video.onseeked = resolve; });
        const c = document.createElement('canvas'); c.width = video.videoWidth; c.height = video.videoHeight; c.getContext('2d').drawImage(video, 0, 0);
        frames.push({ time, png: c.toDataURL('image/png').split(',')[1] });
      }
      video.remove(); return { duration: video.duration, frames };
    }, url);
    const tiles = [];
    for (const [i, frame] of native.frames.entries()) {
      const png = Buffer.from(frame.png, 'base64');
      if (i === 4 || i === 6) { await writeFile(path.join(dir, `${name}-native-${i}.png`), png); }
      const thumbnail = await sharp(png).resize(304, 248).png().toBuffer();
      const label = Buffer.from(`<svg width="304" height="20"><rect width="304" height="20" fill="white"/><text x="4" y="15" font-size="12" fill="black">${name} t=${frame.time.toFixed(3)}s</text></svg>`);
      const tile = await sharp({ create: { width: 304, height: 268, channels: 3, background: '#fff' } }).composite([{ input: thumbnail, top: 20, left: 0 }, { input: label, top: 0, left: 0 }]).png().toBuffer();
      tiles.push({ input: tile, left: (i % 4) * 304, top: Math.floor(i / 4) * 268 });
    }
    const file = `${name}-native-contact.png`;
    await sharp({ create: { width: 1216, height: Math.ceil(tiles.length / 4) * 268, channels: 3, background: '#ddd' } }).composite(tiles).png().toFile(path.join(dir, file));
    out.nativeVideos.push({ name, original: path.relative(dir, meta.path), duration: native.duration, decodedFrames: native.frames.length, times: native.frames.map((f) => f.time), contactSheet: file });
  }
}
await context.close(); await browser.close();
await writeFile(path.join(dir, 'final-probes-results.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ hidden: out.hidden, wrapperPaddingClick: out.wrapperPaddingClick, interrupted: out.interrupted, nativeVideos: out.nativeVideos.map(({ name, decodedFrames }) => ({ name, decodedFrames })) }, null, 2));
