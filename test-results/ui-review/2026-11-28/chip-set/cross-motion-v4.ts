import { firefox, webkit, chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(fileURLToPath(import.meta.url));
const artifact = path.join(dir, 'artifacts');
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/chip-set/harness-v2.html';
const output: any = { startedAt: new Date().toISOString(), engines: {} };
const adapter: any = { outputDir: artifact, outputPath: (file: string) => path.join(artifact, file), attach: async () => {} };
for (const [engineName, engine] of Object.entries({ firefox, webkit })) {
  const browser = await engine.launch({ headless: true, ...(engineName === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-chip-set' } } : {}) });
  const modes: any = {};
  try {
    for (const reduced of [false, true]) {
      const mode = reduced ? 'reduced' : 'normal';
      const context = await browser.newContext({ viewport: { width: 1000, height: 780 }, reducedMotion: reduced ? 'reduce' : 'no-preference', recordVideo: { dir: path.join(artifact, 'videos-v4'), size: { width: 1000, height: 780 } } });
      const page = await context.newPage();
      const run: any = {};
      try {
        await page.goto(url, { waitUntil: 'networkidle' });
        await page.locator('[data-harness-version="chip-set-v2"]').waitFor();
        if (await page.locator('vite-error-overlay').count()) throw Error('Fixture overlay');
        const childRecorder = await recordMotion(page, { parent: '#parent', set: '#set', alpha: '#alpha-chip', gamma: '#gamma-chip', delta: '#delta-chip' });
        await page.locator('#alpha-chip button').click();
        await page.waitForTimeout(100);
        await page.locator('#alpha-chip button').click();
        await page.waitForTimeout(500);
        const child = await childRecorder.stop(adapter, `child-motion-v4-${engineName}-${mode}`);
        run.child = analyzeSpatialConstraints(child, [
          { id: 'CS-08-set-in-parent', kind: 'containment', target: 'set', boundary: 'parent' },
          { id: 'CS-08-alpha-in-set', kind: 'containment', target: 'alpha', boundary: 'set' },
          { id: 'CS-08-height', kind: 'range', target: 'alpha', metric: 'height', min: 32, max: 32 },
          { id: 'CS-08-y', kind: 'relative', target: 'alpha', other: 'gamma', metric: 'y', min: 0, max: 0 },
          { id: 'CS-08-gap', kind: 'gap', target: 'gamma', other: 'delta', axis: 'x', min: 8, max: 8 },
        ], { tolerancePx: .5, maxFrameGapMs: 50, minSamples: 8 });
        run.child.frames = child.frames.length;
        await page.goto(url + '?case=overlay', { waitUntil: 'networkidle' });
        await page.locator('#open-dialog').click(); await page.waitForTimeout(550);
        const overlayRecorder = await recordMotion(page, { set: '#set', alpha: '#alpha-chip', popup: '[data-md3-popover]' });
        await page.locator('#open-popover').click(); await page.waitForTimeout(550);
        const overlay = await overlayRecorder.stop(adapter, `overlay-motion-v4-${engineName}-${mode}`);
        run.overlay = analyzeSpatialConstraints(overlay, [
          { id: 'CS-10-alpha-in-set', kind: 'containment', target: 'alpha', boundary: 'set' },
          { id: 'CS-10-set-in-popup', kind: 'containment', target: 'set', boundary: 'popup' },
        ], { tolerancePx: .5, maxFrameGapMs: 50, minSamples: 8 });
        run.overlay.frames = overlay.frames.length;
        run.overlay.widths = [...new Set(overlay.frames.filter((frame: any) => frame.elements.popup?.rendered).map((frame: any) => frame.elements.popup.width))];
      } finally {
        const video = page.video();
        await context.close(); run.video = path.relative(dir, await video.path());
      }
      modes[mode] = run;
    }
  } finally { await browser.close(); }
  output.engines[engineName] = modes;
}

// A short settling control discriminates the earlier 400ms Escape observation from a missing close.
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 780 } });
try {
  await page.goto(url + '?case=overlay', { waitUntil: 'networkidle' });
  await page.locator('#open-dialog').click(); await page.locator('#open-popover').click(); await page.waitForTimeout(600);
  const focusPath = [];
  for (let i = 0; i < 7; i += 1) { await page.keyboard.press('Tab'); focusPath.push(await page.evaluate(() => ({ id: document.activeElement?.id, chip: document.activeElement?.closest('[data-md3-chip]')?.id, label: document.activeElement?.getAttribute('aria-label') }))); }
  await page.keyboard.press('Escape'); await page.waitForTimeout(700);
  await page.keyboard.press('Escape'); await page.waitForTimeout(1300);
  output.escapeControl = { focusPath, dialogs: await page.getByRole('alertdialog').count(), active: await page.evaluate(() => ({ id: document.activeElement?.id, text: document.activeElement?.textContent })) };
} finally { await browser.close(); }
output.finishedAt = new Date().toISOString();
await writeFile(path.join(dir, 'results-v4.json'), JSON.stringify(output, null, 2));
