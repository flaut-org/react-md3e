import { chromium, firefox, webkit } from '@playwright/test';
import { recordMotion } from '../../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
import { writeFile, mkdir } from 'node:fs/promises';
const dir = new URL('../', import.meta.url).pathname;
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip/motion-harness-v1.html';
const summary = [];
const adapter = { outputDir: dir + 'raw', outputPath: name => dir + 'raw/' + name, attach: async () => {} };
for (const [engine, type] of Object.entries({ chromium, firefox, webkit })) {
  await mkdir('/private/tmp/react-md3e-qa-firefox-chip', { recursive: true });
  const browser = await type.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-chip' } } : {});
  try {
    for (const [scheme, reducedMotion] of [['expressive', 'no-preference'], ['standard', 'no-preference'], ['expressive', 'reduce']]) {
      const prefix = `control-${engine}-${scheme}-${reducedMotion}`;
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, reducedMotion, recordVideo: { dir: dir + 'videos', size: { width: 1280, height: 900 } } });
      const page = await context.newPage();
      const createdAt = new Date().toISOString();
      await page.goto(base + '?scheme=' + scheme); await page.locator('[data-harness-version="chip-motion-v1"]').waitFor(); await page.evaluate(() => document.fonts.ready);
      const info = { prefix, engine, version: browser.version(), scheme, reducedMotion, createdAt, marker: await page.locator('[data-harness-version]').getAttribute('data-harness-version'), overlay: await page.locator('vite-error-overlay').count(), transitions: [] };
      const reference = await page.locator('#filter').boundingBox();
      const rules = [
        { id: 'C08-root-top', kind: 'range', target: 'root', metric: 'y', min: reference.y, max: reference.y },
        { id: 'C08-root-start', kind: 'range', target: 'root', metric: 'x', min: reference.x, max: reference.x },
        { id: 'C08-root-height', kind: 'range', target: 'root', metric: 'height', min: 32, max: 32 },
        { id: 'C08-label-height', kind: 'range', target: 'label', metric: 'height', min: 20, max: 20 },
        { id: 'C08-label-contained', kind: 'containment', target: 'label', boundary: 'root' },
        { id: 'C08-delete-face-contained', kind: 'containment', target: 'deleteFace', boundary: 'compound' },
        { id: 'C08-delete-height', kind: 'range', target: 'deleteFace', metric: 'height', min: 24, max: 24 },
        { id: 'C08-delete-attachment', kind: 'relative', target: 'deleteFace', other: 'compound', metric: 'right', min: -5, max: -5 },
      ];
      const targets = { root: '#filter', action: '#filter button', label: '#filter [data-md3-chip-label]', check: '#filter [data-md3-chip-check]', compound: '#compound', deleteFace: '#compound [data-md3-chip-delete-surface]' };
      for (const transition of ['entry', 'exit', 'interrupted', 'press-release']) {
        await page.mouse.move(2, 2); await page.waitForTimeout(500);
        const initialSelected = await page.locator('#filter button').getAttribute('aria-pressed');
        if ((transition === 'entry' || transition === 'interrupted' || transition === 'press-release') && initialSelected === 'true') { { const b = await page.locator('#filter button').boundingBox(); await page.mouse.click(b.x + 10, b.y + b.height / 2); } await page.waitForTimeout(500); }
        if (transition === 'exit' && initialSelected === 'false') { { const b = await page.locator('#filter button').boundingBox(); await page.mouse.click(b.x + 10, b.y + b.height / 2); } await page.waitForTimeout(500); }
        const recording = await recordMotion(page, targets);
        await page.evaluate(() => {
          window.qaStyles = []; window.qaStyleRunning = true;
          const sample = () => { const root = document.querySelector('#filter'), label = root.querySelector('[data-md3-chip-label]'), check = root.querySelector('[data-md3-chip-check]'); const c = getComputedStyle(root), l = getComputedStyle(label), k = check ? getComputedStyle(check) : null; window.qaStyles.push({ at: performance.now(), radius: c.borderTopLeftRadius, background: c.backgroundColor, width: root.getBoundingClientRect().width, labelHeight: label.getBoundingClientRect().height, labelTransform: l.transform, checkWidth: check?.getBoundingClientRect().width, checkOpacity: k?.opacity, animations: root.getAnimations({ subtree: true }).filter(x => x.playState === 'running').length }); if (window.qaStyleRunning) requestAnimationFrame(sample); }; sample();
        });
        const actionAt = await page.evaluate(() => performance.now()); let interruptionRunning = null;
        if (transition === 'press-release') { await page.locator('#filter button').hover(); await page.mouse.down(); await page.waitForTimeout(120); await page.mouse.up(); }
        else { { const b = await page.locator('#filter button').boundingBox(); await page.mouse.click(b.x + 10, b.y + b.height / 2); } if (transition === 'interrupted') { await page.waitForTimeout(70); interruptionRunning = await page.locator('#filter').evaluate(el => el.getAnimations({ subtree: true }).filter(a => a.playState === 'running').length); { const b = await page.locator('#filter button').boundingBox(); await page.mouse.click(b.x + 10, b.y + b.height / 2); } } }
        await page.waitForTimeout(650);
        const data = await recording.stop(adapter, prefix + '-' + transition);
        const styles = await page.evaluate(() => { window.qaStyleRunning = false; return window.qaStyles; });
        await writeFile(dir + `raw/${prefix}-${transition}-styles.json`, JSON.stringify(styles, null, 2));
        const spatial = analyzeSpatialConstraints(data, rules, { tolerancePx: .5, maxFrameGapMs: 50, minSamples: 10 });
        const uniqueRadii = [...new Set(styles.map(x => x.radius))];
        const uniqueCheckWidths = [...new Set(styles.map(x => x.checkWidth))];
        info.transitions.push({ transition, actionAt, interruptionRunning, spatial, frames: data.frames.length, uniqueRadii, uniqueCheckWidths, labelTransforms: [...new Set(styles.map(x => x.labelTransform))], endSelected: await page.locator('#filter button').getAttribute('aria-pressed') });
      }
      const video = page.video(); await context.close();
      const target = dir + `videos/${prefix}.webm`; await video.saveAs(target); info.video = `videos/${prefix}.webm`;
      await writeFile(dir + `raw/${prefix}-summary.json`, JSON.stringify(info, null, 2)); summary.push(info);
      console.log(prefix, info.transitions.map(t => `${t.transition}: ${t.frames}frames ${t.uniqueRadii.length}radii gap${t.spatial.maxFrameGapMs.toFixed(1)}ms violations${t.spatial.violations.length}`).join('; '));
    }
  } finally { await browser.close(); }
}
await writeFile(dir + 'raw/motion-control-summary.json', JSON.stringify(summary, null, 2));
