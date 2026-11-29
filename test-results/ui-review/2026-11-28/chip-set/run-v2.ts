import { chromium, firefox, webkit } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(dir, 'artifacts');
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip-set/harness-v2.html';
const result: any = { startedAt: new Date().toISOString(), liveDirection: {}, motion: {} };
async function load(page: any, query = '') {
  await page.goto(url + query, { waitUntil: 'networkidle' });
  await page.locator('[data-harness-version="chip-set-v2"]').waitFor();
  const control = await page.evaluate(() => ({ marker: document.querySelector('main')?.getAttribute('data-harness-version'), overlay: Boolean(document.querySelector('vite-error-overlay')), width: innerWidth, clientWidth: document.documentElement.clientWidth }));
  if (control.overlay || control.marker !== 'chip-set-v2' || control.width !== 1000) throw Error('Invalid diagnostic fixture');
  return control;
}
async function directionState(page: any) {
  return page.evaluate(() => ({
    mainDirection: getComputedStyle(document.querySelector('main')!).direction,
    setDirection: getComputedStyle(document.getElementById('set')!).direction,
    activeChip: document.activeElement?.closest('[data-md3-chip]')?.id,
    activeText: document.activeElement?.textContent,
    controls: [...document.querySelectorAll('#set [data-md3-chip]')].map((node) => ({ id: node.id, x: node.getBoundingClientRect().x, right: node.getBoundingClientRect().right })),
    native: [...document.querySelectorAll('#native-direction button')].map((node) => ({ text: node.textContent, x: node.getBoundingClientRect().x })),
    events: (window as any).__events,
  }));
}
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-chip-set' } } : {}) });
  const page = await browser.newPage({ viewport: { width: 1000, height: 780 } });
  const rows: any[] = [];
  try {
    for (const query of ['', '?inheritedDir=rtl', '?dir=rtl']) {
      const fixture = await load(page, query);
      for (const phase of ['initial', 'flipped', 'returned']) {
        if (phase !== 'initial') { await page.locator('#toggle-direction').click(); await page.waitForTimeout(80); }
        await page.locator('#alpha-chip button').focus();
        const before = await directionState(page);
        await page.keyboard.press(before.setDirection === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
        const after = await directionState(page);
        rows.push({ query, phase, fixture, before, after, outcome: after.activeChip === 'gamma-chip' ? 'PASS' : 'FAIL' });
        if (query === '' && phase === 'flipped') await page.screenshot({ path: path.join(out, `${name}-live-inherited-rtl.png`) });
      }
    }
    await load(page, '?case=hidden');
    const action = page.getByRole('button', { name: 'Hidden action' });
    const roleCount = await action.count();
    await action.click();
    result.liveDirection[name] = {
      version: browser.version(), rows,
      hidden: { roleCount, active: await page.evaluate(() => ({ text: document.activeElement?.textContent, chip: Boolean(document.activeElement?.closest('[data-md3-chip]')) })), aria: await page.locator('#set').ariaSnapshot() },
    };
  } finally { await browser.close(); }
}
for (const reduced of [false, true]) {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1000, height: 780 }, reducedMotion: reduced ? 'reduce' : 'no-preference', recordVideo: { dir: path.join(out, 'videos-v2'), size: { width: 1000, height: 780 } } });
  const page = await context.newPage();
  const adapter: any = { outputDir: out, outputPath: (file: string) => path.join(out, file), attach: async () => {} };
  const key = reduced ? 'reduced' : 'normal';
  const run: any = {};
  try {
    await load(page);
    await page.evaluate(() => {
      (window as any).__poses = { running: true, samples: [] };
      function sample() {
        const alpha = document.getElementById('alpha-chip')!;
        const label = alpha.querySelector('[data-md3-chip-label]')!;
        const box = label.getBoundingClientRect();
        (window as any).__poses.samples.push({ time: performance.now(), radius: parseFloat(getComputedStyle(alpha).borderTopLeftRadius), label: { x: box.x, y: box.y, width: box.width, height: box.height, font: getComputedStyle(label).fontSize, transform: getComputedStyle(label).transform } });
        if ((window as any).__poses.running) requestAnimationFrame(sample);
      }
      sample();
    });
    const childRecorder = await recordMotion(page, { parent: '#parent', set: '#set', alpha: '#alpha-chip', gamma: '#gamma-chip', delta: '#delta-chip' });
    await page.locator('#alpha-chip button').click();
    await page.waitForTimeout(90);
    await page.locator('#alpha-chip button').click();
    await page.waitForTimeout(70);
    await page.locator('#alpha-chip button').click();
    await page.waitForTimeout(500);
    run.poses = await page.evaluate(() => { (window as any).__poses.running = false; return (window as any).__poses.samples; });
    const child = await childRecorder.stop(adapter, `child-motion-v2-${key}`);
    run.child = analyzeSpatialConstraints(child, [
      { id: 'CS-08-set-in-parent', kind: 'containment', target: 'set', boundary: 'parent' },
      { id: 'CS-08-alpha-in-set', kind: 'containment', target: 'alpha', boundary: 'set' },
      { id: 'CS-08-gamma-in-set', kind: 'containment', target: 'gamma', boundary: 'set' },
      { id: 'CS-08-height', kind: 'range', target: 'alpha', metric: 'height', min: 32, max: 32 },
      { id: 'CS-08-y', kind: 'relative', target: 'alpha', other: 'gamma', metric: 'y', min: 0, max: 0 },
      { id: 'CS-08-gap', kind: 'gap', target: 'gamma', other: 'delta', axis: 'x', min: 8, max: 8 },
    ], { tolerancePx: .5, maxFrameGapMs: 50, minSamples: 8 });
    run.child.frames = child.frames.length;
    run.child.radii = [...new Set(run.poses.map((pose: any) => pose.radius))];
    await load(page, '?case=overlay');
    await page.locator('#open-dialog').click();
    await page.waitForTimeout(550);
    const overlayRecorder = await recordMotion(page, { set: '#set', alpha: '#alpha-chip', popup: '[data-md3-popover]' });
    await page.locator('#open-popover').click();
    await page.waitForTimeout(550);
    const overlay = await overlayRecorder.stop(adapter, `overlay-motion-v2-${key}`);
    run.overlay = analyzeSpatialConstraints(overlay, [
      { id: 'CS-10-alpha-in-set', kind: 'containment', target: 'alpha', boundary: 'set' },
      { id: 'CS-10-set-in-popup', kind: 'containment', target: 'set', boundary: 'popup' },
    ], { tolerancePx: .5, maxFrameGapMs: 50, minSamples: 8 });
    run.overlay.frames = overlay.frames.length;
    run.overlay.popupPoses = overlay.frames.filter((frame: any) => frame.elements.popup?.rendered).map((frame: any) => ({ time: frame.time, rect: frame.elements.popup, group: frame.elements.set }));
    run.overlay.popupUniqueWidths = [...new Set(run.overlay.popupPoses.map((pose: any) => pose.rect.width))];
  } finally {
    const video = page.video();
    await context.close();
    run.video = path.relative(dir, await video.path());
    await browser.close();
  }
  result.motion[key] = run;
}
result.finishedAt = new Date().toISOString();
await writeFile(path.join(dir, 'results-v2.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify({ direction: Object.fromEntries(Object.entries(result.liveDirection).map(([name, value]: any) => [name, value.rows.filter((row: any) => row.outcome === 'FAIL').map((row: any) => ({ query: row.query, phase: row.phase, setDirection: row.before.setDirection, active: row.after.activeChip }))])), motion: Object.fromEntries(Object.entries(result.motion).map(([name, value]: any) => [name, { child: { ...value.child, radii: value.child.radii.slice(0, 8) }, overlay: { ...value.overlay, popupPoses: undefined } }])) }, null, 2));
