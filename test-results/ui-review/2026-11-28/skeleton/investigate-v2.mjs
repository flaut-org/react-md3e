import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const out = resolve('test-results/ui-review/2026-11-28/skeleton');
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/skeleton/harness-v2.html';
const adapter = (name) => ({ outputDir: `${out}/raw`, outputPath: (file) => `${out}/raw/${name}-${file}`, attach: async () => {} });
const results = [];
for (const [name, engine] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
  const options = { headless: true };
  if (name === 'firefox') {
    await mkdir('/private/tmp/react-md3e-qa-firefox-skeleton', { recursive: true });
    options.env = { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-skeleton' };
  }
  const browser = await engine.launch(options);
  const page = await browser.newPage({ viewport: { width: 1000, height: 1100 }, reducedMotion: 'no-preference' });
  const row = { browser: name, version: browser.version(), consoleErrors: [], pageErrors: [] };
  page.on('console', (msg) => { if (msg.type() === 'error' || msg.type() === 'warning') row.consoleErrors.push(msg.text()); });
  page.on('pageerror', (error) => row.pageErrors.push(error.message));
  await page.goto(url);
  await page.locator('[data-harness-version="skeleton-v2"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  row.actualVersion = await page.locator('main').getAttribute('data-harness-version');
  row.probes = await page.evaluate(() => Object.fromEntries(['direct-defect', 'wrapped-control', 'multiline-direct', 'multiline-bare', 'multiline-wrapped', 'hidden-defect', 'hidden-bare-control', 'hidden-marker'].map((id) => {
    const node = document.getElementById(id);
    const style = getComputedStyle(node);
    const r = node.getBoundingClientRect();
    return [id, { rect: { x: r.x, y: r.y, width: r.width, height: r.height }, clientRects: node.getClientRects().length, hidden: node.hidden, display: style.display, visibility: style.visibility, blockSize: style.blockSize, transform: style.transform, text: node.textContent, inlineStyle: node.getAttribute('style') }];
  })));
  await page.locator('#discriminating-controls').screenshot({ path: `${out}/images/${name}-defect-controls.png`, animations: 'allow' });
  row.focusPaths = {};
  for (const key of ['Tab', 'Shift+Tab', 'Alt+Tab']) {
    await page.locator(key === 'Shift+Tab' ? '#bare-tail' : '#bare-input').focus();
    const path = [];
    for (let i = 0; i < 4; i += 1) {
      await page.keyboard.press(key);
      path.push(await page.evaluate(() => ({ id: document.activeElement?.id, tag: document.activeElement?.tagName })));
    }
    row.focusPaths[key] = path;
  }
  await page.evaluate(() => scrollTo(0, 0));
  const marker = await page.locator('#replacement-marker').boundingBox();
  const recording = await recordMotion(page, { marker: '#replacement-marker', parent: '#replacement-parent', loaded: '#loaded', placeholder: '#replacement' }, 360);
  for (let i = 0; i < 10; i += 1) {
    await page.evaluate((value) => window.qa.setLoaded(value), i % 2 === 0);
    await page.waitForTimeout(65);
  }
  await page.waitForTimeout(600);
  const motion = await recording.stop(adapter(name), 'normal-replacement');
  row.normalReplacement = analyzeSpatialConstraints(motion, [{ id: 'SK-08-marker-normal', kind: 'range', target: 'marker', metric: 'y', min: marker.y, max: marker.y }, { id: 'SK-08-placeholder-normal', kind: 'containment', target: 'placeholder', boundary: 'parent' }, { id: 'SK-08-loaded-normal', kind: 'containment', target: 'loaded', boundary: 'parent' }], { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
  await page.evaluate(() => document.querySelector('#native-dialog').showModal());
  await page.waitForTimeout(100);
  row.modal = await page.locator('#modal-skeleton').evaluate((node) => ({ width: node.getBoundingClientRect().width, parentWidth: node.parentElement.getBoundingClientRect().width, animation: getComputedStyle(node, '::after').animationName, inert: node.inert, active: document.activeElement?.id }));
  if (name === 'chromium') {
    await page.screenshot({ path: `${out}/images/native-modal-integration.png`, animations: 'allow' });
  }
  await page.locator('#close-dialog').click();
  results.push(row);
  await browser.close();
}
await writeFile(`${out}/raw/investigation-v2.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results.map((r) => ({ browser: r.browser, probes: r.probes, focus: r.focusPaths, normalReplacement: r.normalReplacement, modal: r.modal, errors: r.pageErrors })), null, 2));
