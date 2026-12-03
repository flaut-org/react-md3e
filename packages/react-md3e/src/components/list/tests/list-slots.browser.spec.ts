import { writeFile } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./list-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';
const errors: string[] = [];

function collectIndicatorEvidence(list: Locator) {
  return list.locator('[data-indicator="radio"]').evaluateAll((nodes) => ({
    time: performance.now(),
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    indicators: nodes.map((node) => ({
      selected: node.getAttribute('data-selected'),
      ariaSelected: node.closest('[role="option"]')?.getAttribute('aria-selected'),
      opacity: getComputedStyle(node, '::after').opacity,
      transitionDuration: getComputedStyle(node, '::after').transitionDuration,
      transitionProperty: getComputedStyle(node, '::after').transitionProperty,
    })),
  }));
}

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'list-slot-existing-extracted-styles',
        enforce: 'pre',
        resolveId(source, importer) {
          if (importer?.startsWith(sourceDirectory) && source.endsWith('.styles')) {
            const path = resolve(dirname(importer), `${source}.js`);

            return resolve(packageDirectory, 'dist', relative(sourceDirectory, path));
          }

          return undefined;
        },
      },
    ],
    build: {
      write: false,
      emptyOutDir: false,
      minify: false,
      lib: { entry: fixture, formats: ['iife'], name: 'ListSlotsFixture' },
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
  expect(css).not.toBe('');
});

test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setContent(
    '<!doctype html><html lang="en"><head><title>List slots</title></head><body style="margin:0"><div id="root"></div></body></html>',
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
  await expect(page.getByRole('listbox', { name: 'Languages', exact: true })).toBeVisible();
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

test('LS-SLOT-01/04/05/06 custom list root keeps primitive keyboard, selection and native targeting', async ({
  page,
}) => {
  const list = page.getByRole('listbox', { name: 'Languages', exact: true });
  const french = list.getByRole('option', { name: 'Français' });
  const spanish = list.getByRole('option', { name: 'Español' });

  await expect(list).toHaveAttribute('id', 'custom-list');
  await expect(list).toHaveAttribute('data-forwarded-list-root', '');
  await expect(list).toHaveAttribute('data-owner-state', 'single:segmented:radio');
  await expect(list).toHaveAttribute('data-md3-list', '');
  await expect(list).toHaveAttribute('data-variant', 'segmented');
  await expect(list).toHaveAttribute('aria-orientation', 'vertical');
  await expect(list).not.toHaveAttribute('aria-multiselectable');
  await expect(list).not.toHaveAttribute('aria-disabled');
  await expect(list).toHaveClass(/consumer-list-root/);
  await expect(list).toHaveCSS('outline-offset', '5px');
  await expect(list).toHaveCSS('padding-block-start', '8px');
  await expect(list).toHaveCSS('row-gap', '2px');
  await expect(list.locator(':scope > li')).toHaveCount(4);
  expect(await list.evaluate((node) => node === window.listSlotEvidence.nodes.custom)).toBe(true);
  await page.getByRole('button', { name: 'Before custom list', exact: true }).click();
  await page.keyboard.press('Tab');
  await expect(french).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(spanish).toBeFocused();
  await expect(french).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Space');
  await expect(spanish).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Enter');
  await expect(spanish).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(list.getByRole('option', { name: 'English', exact: true })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(spanish).toBeFocused();
  await page.keyboard.press('End');
  await expect(french).toBeFocused();
  await page.keyboard.press('Home');
  await page.keyboard.press('f');
  await expect(french).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'After custom list', exact: true })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(spanish).toBeFocused();
  expect(
    await page.evaluate(() => window.listSlotEvidence.events.filter((value) => value.startsWith('single:'))),
  ).toEqual(['single:es']);
  expect(
    await page.evaluate(() => window.listSlotEvidence.events.filter((value) => value === 'key:ArrowUp')),
  ).toHaveLength(1);
  await list.screenshot({ path: test.info().outputPath('custom-selected-list.png') });
});

test('LS-SLOT-05/06/07 registered roots preserve multiple selection, prevented typeahead and ref cleanup', async ({
  page,
}) => {
  const custom = page.getByRole('listbox', { name: 'Languages', exact: true });
  const list = page.getByRole('listbox', { name: 'Interests', exact: true });

  await expect(list).toHaveAttribute('data-own-list-root', '');
  await expect(list).toHaveAttribute('aria-multiselectable', 'true');
  await expect(list.locator(':scope > li')).toHaveCount(3);
  expect(await list.evaluate((node) => node === window.listSlotEvidence.nodes.registered)).toBe(true);
  await list.getByRole('option', { name: 'Nature', exact: true }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(list.getByRole('option', { name: 'Food', exact: true })).toBeFocused();
  await page.keyboard.press('Space');
  await expect(list.getByRole('option', { name: 'Food', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(list.getByRole('option', { name: 'Nature', exact: true })).toHaveAttribute('aria-selected', 'true');
  await custom.getByRole('option', { name: 'English', exact: true }).focus();
  await page.evaluate(() => {
    window.listSlotEvidence.preventTypeahead = true;
  });
  await page.keyboard.press('f');
  await expect(custom.getByRole('option', { name: 'English', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Toggle custom list', exact: true }).click();
  await expect(custom).toHaveCount(0);
  expect(await page.evaluate(() => window.listSlotEvidence.nodes.custom)).toBeNull();
  expect(await page.evaluate(() => window.listSlotEvidence.cleanups)).toContain('custom');
});

test('LS-SLOT-05 controlled and unavailable values survive native slots', async ({ page }) => {
  const readOnly = page.getByRole('listbox', { name: 'Read-only languages', exact: true });
  const disabled = page.getByRole('listbox', { name: 'Disabled languages', exact: true });
  const fixed = page.getByRole('listbox', { name: 'Fixed languages', exact: true });

  await expect(readOnly).toHaveAttribute('aria-readonly', 'true');
  await readOnly.getByRole('option', { name: 'Français', exact: true }).click();
  await page.keyboard.press('Space');
  await expect(readOnly.getByRole('option', { name: 'English', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await expect(disabled.getByRole('option', { name: 'Français', exact: true })).toBeDisabled();
  await fixed.getByRole('option', { name: 'Français', exact: true }).click();
  await expect(fixed.getByRole('option', { name: 'English', exact: true })).toHaveAttribute('aria-selected', 'true');
  expect(
    await page.evaluate(() => window.listSlotEvidence.events.filter((value) => /^(readonly|disabled):/.test(value))),
  ).toEqual([]);
  expect(await page.evaluate(() => window.listSlotEvidence.events)).toContain('fixed:fr');
});

test('LS-SLOT-01/02/03/04 narrow RTL roots preserve wrapping, parent geometry and accessible structure', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });

  const list = page.getByRole('list', { name: 'Static trips', exact: true });

  await expect(list).toHaveAttribute('dir', 'rtl');
  await expect(list).toHaveCSS('row-gap', '0px');
  await expect(list.locator(':scope > li')).toHaveCount(2);
  expect(await list.evaluate((node) => node.scrollWidth <= node.clientWidth + 0.5)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 0.5)).toBe(true);

  const custom = page.getByRole('listbox', { name: 'Languages', exact: true });
  const beforeSelection = await collectIndicatorEvidence(custom);

  await custom.getByRole('option', { name: 'English', exact: true }).click();
  await expect(custom.getByRole('option', { name: 'English', exact: true })).toHaveAttribute('aria-selected', 'true');

  const afterSelection = await collectIndicatorEvidence(custom);

  await page.screenshot({ path: test.info().outputPath('narrow-rtl-reduced-list-observed.png'), fullPage: true });
  await expect
    .poll(() =>
      custom.evaluate(
        (node) => node.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length,
      ),
    )
    .toBe(0);
  expect(
    await custom
      .getByRole('option', { name: 'Français', exact: true })
      .locator('[data-indicator="radio"]')
      .evaluate((node) => getComputedStyle(node, '::after').opacity),
  ).toBe('0');

  const settledControl = await collectIndicatorEvidence(custom);
  const observationPath = test.info().outputPath('reduced-indicator-observation.json');

  await writeFile(
    observationPath,
    JSON.stringify(
      { userAgent: await page.evaluate(() => navigator.userAgent), beforeSelection, afterSelection, settledControl },
      null,
      2,
    ),
  );
  await test.info().attach('reduced-indicator-observation.json', {
    path: observationPath,
    contentType: 'application/json',
  });
  await page.screenshot({ path: test.info().outputPath('narrow-rtl-reduced-list.png'), fullPage: true });

  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

  expect(result.violations).toEqual([]);
});
