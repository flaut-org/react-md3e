import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = 'test-results/ui-review/2026-11-28/card-action-area';
const engine = process.argv[2] || 'chromium';
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-action-area/harness-v3.html';
const out = `${dir}/${engine}/motion`;
await mkdir(out, { recursive: true }); await mkdir('/private/tmp/react-md3e-qa-firefox-card-action-area', { recursive: true });
const browser = await ({ chromium, firefox, webkit })[engine].launch({ headless: true, ...(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-card-action-area' } } : {}) });
const report = { engine, version: browser.version(), startedAt: new Date().toISOString(), records: [], errors: [] };
const info = (folder) => ({ outputDir: folder, outputPath: name => `${folder}/${name}`, attach: async () => {} });
const pause = (page, ms) => page.waitForTimeout(ms);
const load = async (page, query = '') => { await page.goto(`${base}${query}`); await page.locator('[data-harness-version="card-action-area-v3"]').waitFor(); await page.evaluate(() => document.fonts.ready); };
try {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const schemes = engine === 'chromium' && reducedMotion === 'no-preference' ? ['expressive', 'standard'] : ['expressive'];
    for (const scheme of schemes) {
      const label = `${scheme}-${reducedMotion}`;
      const folder = `${out}/${label}`; await mkdir(folder, { recursive: true });
      const context = await browser.newContext({ viewport: { width: 1000, height: 720 }, deviceScaleFactor: 1, reducedMotion, recordVideo: { dir: folder, size: { width: 1000, height: 720 } } });
      const started = Date.now(); const page = await context.newPage(); const errors = []; page.on('pageerror', e => errors.push(String(e)));
      try {
        await load(page, scheme === 'standard' ? '?scheme=standard' : '');
        const selectors = { card: '#primary-card', action: '#primary', content: '#primary > .body', sibling: '#primary-actions', ink: '#primary [data-md3-ripple-ink]' };
        const initial = await page.evaluate(selectors => Object.fromEntries(Object.entries(selectors).filter(([key]) => key !== 'ink').map(([key, selector]) => { const r = document.querySelector(selector).getBoundingClientRect(); return [key, { x: r.x, y: r.y, width: r.width, height: r.height }]; })), selectors);
        const rules = Object.entries(initial).flatMap(([target, box]) => Object.entries(box).map(([metric, value]) => ({ id: `${target}-${metric}-stable`, kind: 'range', target, metric, min: value, max: value })));
        rules.push({ id: 'action-contained-card', kind: 'containment', target: 'action', boundary: 'card' }, { id: 'sibling-no-overlap', kind: 'gap', target: 'action', other: 'sibling', axis: 'y', min: 0, max: 0 });
        const options = { tolerancePx: .5, maxFrameGapMs: 100, minSamples: 2 };
        const recorder = await recordMotion(page, selectors, 360);
        const timeline = [];
        const mark = async event => timeline.push({ event, wallVideoApproxMs: Date.now() - started, performanceMs: await page.evaluate(() => performance.now()) });
        await pause(page, 80); await page.mouse.move(initial.action.x + 22, initial.action.y + 22); await mark('pointerdown'); await page.mouse.down(); await pause(page, 650); await mark('pointerup'); await page.mouse.up(); await pause(page, 450);
        await mark('rapid clicks'); await page.mouse.click(initial.action.x + 22, initial.action.y + 22, { delay: 20 }); await page.mouse.click(initial.action.x + 22, initial.action.y + 22, { delay: 20 }); await pause(page, 430);
        await page.locator('#primary').focus(); await mark('Space keydown'); await page.keyboard.down('Space'); await pause(page, 150); await mark('Space keyup'); await page.keyboard.up('Space'); await pause(page, 430);
        await page.mouse.move(initial.action.x + 30, initial.action.y + 30); await mark('cancel down'); await page.mouse.down(); await pause(page, 100); await page.mouse.move(970, 20); await page.mouse.up(); await pause(page, 500);
        const recording = await recorder.stop(info(folder), 'paired-motion');
        const spatial = analyzeSpatialConstraints(recording, rules, options);
        const inkFrames = recording.frames.filter(f => f.elements.ink?.rendered && f.elements.ink?.width > 0);
        const widths = inkFrames.map(f => f.elements.ink.width); const min = Math.min(...widths); const max = Math.max(...widths);
        const intermediate = inkFrames.filter(f => f.elements.ink.width > min + .5 && f.elements.ink.width < max - .5);
        const rectVariation = [...new Set(widths.map(w => w.toFixed(2)))];
        const current = await page.evaluate(() => ({ events: window.qaEvents, inks: document.querySelectorAll('[data-md3-ripple-ink]').length, hit: document.elementFromPoint(60, 170)?.closest('[data-md3-card-action-area]')?.id, media: matchMedia('(prefers-reduced-motion:reduce)').matches }));
        const row = { label, reducedMotion, scheme, initial, options, rules, timeline, spatial, frameCount: recording.frames.length, truncated: recording.truncated, inkFrames: inkFrames.length, minInkWidth: Number.isFinite(min) ? min : null, maxInkWidth: Number.isFinite(max) ? max : null, actualIntermediateFrames: intermediate.length, distinctActualWidths: rectVariation.length, firstInkFrames: inkFrames.slice(0, 12).map(f => ({ time: f.time, width: f.elements.ink.width, opacity: f.elements.ink.opacity })), current, pageerrors: errors, status: spatial.samplingAdequate && spatial.violations.length === 0 && (reducedMotion === 'reduce' ? inkFrames.length === 0 : intermediate.length > 0) && current.inks === 0 ? 'PASS_GEOMETRY_PENDING_NATIVE_VIEW' : 'UNVERIFIED_OR_FAIL_REVIEW' };
        const video = page.video(); await context.close(); await video.saveAs(`${folder}/native.webm`); row.video = `${folder}/native.webm`; await writeFile(`${folder}/analysis.json`, JSON.stringify(row, null, 2)); report.records.push(row);
        console.log(`${engine} ${label}: ${row.status}; paired ${row.frameCount}, gap ${spatial.maxFrameGapMs}, intermediate ${intermediate.length}`);
      } catch (e) { report.errors.push({ label, error: String(e) }); await context.close(); }
    }
  }
  if (engine === 'chromium') {
    const folder = `${out}/touch`; await mkdir(folder, { recursive: true });
    const context = await browser.newContext({ viewport: { width: 390, height: 700 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    const page = await context.newPage(); const cdp = await context.newCDPSession(page); const touches = [];
    const send = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x, y, radiusX: 3, radiusY: 3, force: 1, id: 1 }] });
    for (const reducedMotion of ['no-preference', 'reduce']) {
      await page.emulateMedia({ reducedMotion }); await load(page); const viewport = await page.evaluate(() => ({ innerWidth, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth }));
      await page.locator('#primary').tap(); await page.locator('#disabled-button').tap({ force: true }); await page.locator('#disabled-link').tap({ force: true });
      const taps = await page.evaluate(() => window.qaEvents); await page.locator('#link').tap(); const linkHash = new URL(page.url()).hash;
      await load(page); const b = await page.locator('#primary').boundingBox();
      const recorder = await recordMotion(page, { card: '#primary-card', action: '#primary', ink: '#primary [data-md3-ripple-ink]' });
      await send('touchStart', b.x + 30, b.y + 30); await pause(page, 210); const heldInk = await page.locator('#primary [data-md3-ripple-ink]').count(); await page.screenshot({ path: `${folder}/held-${reducedMotion}.png`, animations: 'allow' }); await send('touchCancel'); await pause(page, 1200);
      const rec = await recorder.stop(info(folder), `touch-${reducedMotion}`);
      const analysis = analyzeSpatialConstraints(rec, [{ id: 'touch-action-contained', kind: 'containment', target: 'action', boundary: 'card' }, { id: 'touch-action-width', kind: 'range', target: 'action', metric: 'width', min: b.width, max: b.width }], { tolerancePx: .5, maxFrameGapMs: 100, minSamples: 2 });
      const cancellation = await page.evaluate(() => ({ clicks: window.qaEvents.filter(e => e.id === 'primary' && e.type === 'click').length, canceled: window.qaEvents.some(e => e.type === 'pointercancel'), inks: document.querySelectorAll('[data-md3-ripple-ink]').length }));
      touches.push({ reducedMotion, viewport, taps, linkHash, heldInk, cancellation, spatial: analysis, frames: rec.frames.length, status: viewport.innerWidth === 390 && viewport.clientWidth === 390 && taps.filter(e => e.id === 'primary' && e.type === 'click').length === 1 && !taps.some(e => /disabled/.test(e.id) && e.type === 'click') && linkHash === '#destination' && cancellation.clicks === 0 && cancellation.canceled && cancellation.inks === 0 && analysis.samplingAdequate && analysis.violations.length === 0 && heldInk === (reducedMotion === 'reduce' ? 0 : 1) ? 'PASS_PENDING_VIEW' : 'UNVERIFIED_OR_FAIL_REVIEW' });
    }
    await page.emulateMedia({ reducedMotion: 'no-preference' }); await load(page, '?mode=layout'); await page.locator('#scroll-action').scrollIntoViewIfNeeded(); const box = await page.locator('#scroll-action').boundingBox();
    const before = await page.locator('#scroll-parent').evaluate(n => n.scrollTop); await send('touchStart', box.x + 40, box.y + Math.min(box.height - 15, 50));
    for (let i = 1; i <= 6; i += 1) { await send('touchMove', box.x + 40, box.y + Math.min(box.height - 15, 50) - i * 12); await pause(page, 25); } await send('touchEnd'); await pause(page, 700);
    const scroll = await page.evaluate(before => ({ before, after: document.querySelector('#scroll-parent').scrollTop, clicks: window.qaEvents.filter(e => e.id === 'scroll-action' && e.type === 'click').length, events: window.qaEvents }), before);
    report.touch = { touches, scroll, physicalDevices: 'UNVERIFIED: Chromium touch emulation only' }; await writeFile(`${folder}/analysis.json`, JSON.stringify(report.touch, null, 2)); await context.close();
  }
} finally { report.finishedAt = new Date().toISOString(); await writeFile(`${out}/results.json`, JSON.stringify(report, null, 2)); await browser.close(); }
