import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import wyw from '@wyw-in-js/vite';
import { build } from 'vite';

let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    plugins: [wyw()],
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      write: false,
      emptyOutDir: false,
      minify: false,
      cssMinify: false,
      lib: {
        entry: fileURLToPath(new URL('./selection-indicator-motion.fixture.tsx', import.meta.url)),
        formats: ['iife'],
        name: 'SelectionIndicatorMotionFixture',
      },
    },
  });
  const outputs = (Array.isArray(bundle) ? bundle : [bundle]).flatMap((entry) =>
    'output' in entry ? entry.output : [],
  );

  for (const output of outputs) {
    if (output.type === 'chunk' && output.isEntry) {
      script = output.code;
    }

    if (output.type === 'asset' && output.fileName.endsWith('.css')) {
      css += String(output.source);
    }
  }

  expect(script).not.toBe('');
  expect(css).toContain('prefers-reduced-motion');
  await mkdir(new URL('../../../../../../test-results/ui-review/all-slots-2026-12-02/list-item/', import.meta.url), {
    recursive: true,
  });

  await writeFile(
    fileURLToPath(
      new URL(
        '../../../../../../test-results/ui-review/all-slots-2026-12-02/list-item/indicator-extracted.css',
        import.meta.url,
      ),
    ),
    css,
  );
});

test('LI-SLOT-03 reduced radio indicators immediately match selection in both directions with extracted CSS', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setContent(
    '<!doctype html><html lang="en"><title>Indicator motion</title><body><div id="root"></div></body></html>',
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
  await expect(page.getByRole('button', { name: 'first', exact: true })).toBeVisible();

  const observations = [];

  for (const value of ['second', 'first', 'second', 'first']) {
    await page.getByRole('button', { name: value, exact: true }).click();

    const evidence = await page.locator('[data-indicator="radio"]').evaluateAll((nodes) => ({
      time: performance.now(),
      reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
      indicators: nodes.map((node) => ({
        value: node.getAttribute('data-value'),
        selected: node.getAttribute('data-selected'),
        opacity: getComputedStyle(node, '::after').opacity,
        transitionDuration: getComputedStyle(node, '::after').transitionDuration,
        animations: node.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running')
          .length,
      })),
    }));

    observations.push(evidence);
    await test.info().attach(`indicator-${value}-${observations.length}.json`, {
      body: JSON.stringify(evidence, null, 2),
      contentType: 'application/json',
    });
    expect(evidence.reduced).toBe(true);

    for (const indicator of evidence.indicators) {
      expect(indicator.transitionDuration).toBe('0s');
      expect(indicator.opacity).toBe(indicator.selected === 'true' ? '1' : '0');
      expect(indicator.animations).toBe(0);
    }
  }

  await page.screenshot({ path: test.info().outputPath('reduced-radio-state.png') });
  await writeFile(test.info().outputPath('observations.json'), JSON.stringify(observations, null, 2));
});

test('LI-SLOT-03 normal radio indicators retain finite opacity transitions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setContent(
    '<!doctype html><html lang="en"><title>Indicator motion</title><body><div id="root"></div></body></html>',
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
  await expect(page.getByRole('button', { name: 'first', exact: true })).toBeVisible();

  const duration = await page
    .locator('[data-indicator="radio"]')
    .first()
    .evaluate((node) => getComputedStyle(node, '::after').transitionDuration);

  expect(duration).toBe('0.15s');
  await page.getByRole('button', { name: 'second', exact: true }).click();
  await expect
    .poll(() => page.locator('[data-value="second"]').evaluate((node) => getComputedStyle(node, '::after').opacity))
    .toBe('1');
  await expect
    .poll(() => page.locator('[data-value="first"]').evaluate((node) => getComputedStyle(node, '::after').opacity))
    .toBe('0');
});
