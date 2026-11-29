import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(new URL(import.meta.url).pathname);
const results = { at: new Date().toISOString(), scenarios: [], errors: [] };
await mkdir(path.join(dir, 'motion'), { recursive: true });
await mkdir(path.join(dir, 'video'), { recursive: true });
const targets = { popup: '[data-testid=popup]', item: '#item-one', other: '#item-two', body: '#item-one [data-md3-menu-item-body]', label: '[data-testid=label-one]', icon: '[data-testid=icon-one]' };
const adapter = { outputDir: path.join(dir, 'motion'), outputPath: (name) => path.join(dir, 'motion', name), attach: async () => {} };
for (const [name, engine] of Object.entries({ firefox })) {
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-fab-menu-item' } } : {}) });
  for (const scheme of name === 'chromium' ? ['expressive', 'standard'] : ['expressive']) {
    for (const reducedMotion of ['no-preference', 'reduce']) {
      const id = `${name}-${scheme}-${reducedMotion}-v3-font-preloaded`;
      const row = { id, browser: name, version: browser.version(), scheme, reducedMotion };
      results.scenarios.push(row);
      const context = await browser.newContext({ viewport: { width: 1024, height: 768 }, reducedMotion, recordVideo: { dir: path.join(dir, 'video'), size: { width: 1024, height: 768 } } });
      const page = await context.newPage(); page.on('pageerror', (e) => results.errors.push({ id, text: String(e) }));
      try {
        await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu-item/harness-v1.html?mode=${scheme === 'standard' ? 'six' : 'two'}&scheme=${scheme}`);
        await page.waitForSelector('[data-harness-version="fab-menu-item-v1"]'); await page.evaluate(() => document.fonts.load('500 16px Roboto')); await page.evaluate(() => document.fonts.ready); row.fontReady = await page.evaluate(() => ({check: document.fonts.check('500 16px Roboto'), status: document.fonts.status}));
        row.nativeTimelineStart = await page.evaluate(() => performance.now());
        const entry = await recordMotion(page, targets, 180);
        await page.getByRole('button', { name: 'Create actions', exact: true }).click();
        await page.waitForTimeout(1100);
        const entryData = await entry.stop(adapter, `${id}-entry`);
        const end = entryData.frames.at(-1).elements;
        row.endpoint = end;
        row.supportsIntrinsicInterpolation = await page.evaluate(() => CSS.supports('interpolate-size', 'allow-keywords'));
        const rules = [
          { id: 'FMI-M1-width-envelope', target: 'item', kind: 'range', metric: 'width', min: 0, max: end.body.width * 1.12 },
          { id: 'FMI-M1-trailing-edge', target: 'item', kind: 'attachment', boundary: 'popup', edge: 'right' },
          { id: 'FMI-M1-label-width', target: 'label', kind: 'range', metric: 'width', min: end.label.width, max: end.label.width },
          { id: 'FMI-M1-label-height', target: 'label', kind: 'range', metric: 'height', min: end.label.height, max: end.label.height },
          { id: 'FMI-M1-icon-width', target: 'icon', kind: 'range', metric: 'width', min: 24, max: 24 },
          { id: 'FMI-M1-icon-height', target: 'icon', kind: 'range', metric: 'height', min: 24, max: 24 },
          { id: 'FMI-M1-sibling-gap', target: 'item', kind: 'gap', other: 'other', axis: 'y', min: 4, max: 4 },
        ];
        row.rules = rules;
        row.entry = analyzeSpatialConstraints(entryData, rules, { tolerancePx: 0.75, maxFrameGapMs: 50, minSamples: 3 });
        row.entry.frames = entryData.frames.length;
        row.entry.intermediatePoses = entryData.frames.filter((f) => f.elements.item && f.elements.item.width > 0.75 && f.elements.item.width < end.item.width - 0.75).length;
        row.entry.distinctIntermediateWidths = [...new Set(entryData.frames.filter((f) => f.elements.item && f.elements.item.width > 0.75 && f.elements.item.width < end.item.width - 0.75).map((f) => f.elements.item.width.toFixed(2)))];
        row.entry.maxWidth = Math.max(...entryData.frames.map((f) => f.elements.item?.width || 0));
        const exit = await recordMotion(page, targets, 180);
        await page.getByRole('button', { name: 'Close actions', exact: true }).click();
        await page.waitForTimeout(1100);
        const exitData = await exit.stop(adapter, `${id}-exit`);
        row.exit = analyzeSpatialConstraints(exitData, rules, { tolerancePx: 0.75, maxFrameGapMs: 50, minSamples: 3 });
        row.exit.frames = exitData.frames.length;
        row.exit.intermediatePoses = exitData.frames.filter((f) => f.elements.item && f.elements.item.width > 0.75 && f.elements.item.width < end.item.width - 0.75).length;
        row.exit.remainingVisibleItems = await page.getByRole('menuitem').count();
        if (name === 'chromium' && reducedMotion === 'no-preference') {
          const interrupted = await recordMotion(page, targets, 180);
          await page.getByRole('button', { name: 'Create actions', exact: true }).click();
          await page.waitForTimeout(90);
          await page.getByRole('button', { name: 'Close actions', exact: true }).click();
          await page.waitForTimeout(75);
          await page.getByRole('button', { name: 'Create actions', exact: true }).click();
          await page.waitForTimeout(1100);
          const data = await interrupted.stop(adapter, `${id}-interrupted`);
          row.interrupted = analyzeSpatialConstraints(data, rules, { tolerancePx: 0.75, maxFrameGapMs: 50, minSamples: 3 });
          row.interrupted.finalWidth = data.frames.at(-1).elements.item?.width;
          row.interrupted.finalFocus = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
        }
        row.events = await page.evaluate(() => window.audit.events);
      } catch (e) { row.error = String(e); }
      const video = page.video(); await context.close(); row.video = path.relative(dir, await video.path());
      await writeFile(path.join(dir, 'motion-analysis-v3-font-preloaded.json'), JSON.stringify(results, null, 2));
      console.log(JSON.stringify({ id, error: row.error || null, entry: row.entry ? { adequate: row.entry.samplingAdequate, maxGap: row.entry.maxFrameGapMs, intermediate: row.entry.intermediatePoses, violations: row.entry.violations.length } : null, exit: row.exit ? { adequate: row.exit.samplingAdequate, maxGap: row.exit.maxFrameGapMs, intermediate: row.exit.intermediatePoses, violations: row.exit.violations.length } : null }));
    }
  }
  await browser.close();
}
await writeFile(path.join(dir, 'motion-analysis-v3-font-preloaded.json'), JSON.stringify(results, null, 2));
