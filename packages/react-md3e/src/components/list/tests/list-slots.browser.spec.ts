import { writeFile } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { build } from 'vite';
import { readCss } from '../../../../tests/browser/css-assets';
import { listItemClasses } from '../list-item/list-item.classes';
import { listClasses } from '../list.classes';
import { listTokens } from '../list.tokens';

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
  }

  css = [
    readCss(new URL('../../../../dist/list.css', import.meta.url)),
    readCss(new URL('../../../../dist/theme-provider.css', import.meta.url)),
  ].join('\n');
  expect(script).not.toBe('');
  expect(css).not.toBe('');
});

test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setContent(
    '<!doctype html><html lang="en"><head><title>List slots</title><style id="list-layer-order">@layer reset, md3e, app;</style></head><body style="margin:0"><div id="root"></div></body></html>',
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
  await expect(list).toHaveClass(new RegExp(listClasses.root));
  await expect(list).toHaveClass(new RegExp(listClasses.selectionSingle));
  await expect(list).toHaveClass(new RegExp(listClasses.indicatorRadio));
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
  await expect(list).toHaveClass(new RegExp(listClasses.root));
  await expect(list).toHaveClass(new RegExp(listClasses.selectionMultiple));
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

  const french = fixed.getByRole('option', { name: 'Français', exact: true });
  const english = fixed.getByRole('option', { name: 'English', exact: true });

  await french.click();
  await expect(english).toHaveAttribute('aria-selected', 'true');
  await expect(french).toBeFocused();
  await expect(french).toHaveAttribute('tabindex', '0');
  await expect(english).toHaveAttribute('tabindex', '-1');
  await page.keyboard.press('Tab');
  await expect(english).toHaveAttribute('tabindex', '0');
  await page.keyboard.press('Shift+Tab');
  await expect(english).toBeFocused();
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

test('L-CSS-01/02/03/07 native root classes retain default standard and segmented grouped geometry', async ({
  page,
}) => {
  const segmented = page.locator('#css-segmented-list');
  const standard = page.locator('#css-standard-list');
  const rows = segmented.locator(`:scope > .${listItemClasses.root}`);

  await expect(segmented).toHaveClass(new RegExp(listClasses.root));
  await expect(segmented).toHaveClass(new RegExp(listClasses.segmented));
  await expect(segmented).toHaveClass(new RegExp(listClasses.selectionNone));
  await expect(segmented).not.toHaveClass(new RegExp(listClasses.controlEnd));
  await expect(segmented).toHaveCSS('row-gap', '2px');
  await expect(segmented).toHaveCSS('padding-block-start', '8px');
  await expect(rows).toHaveCount(3);
  await expect(rows.nth(0)).toHaveCSS('border-top-left-radius', '16px');
  await expect(rows.nth(1)).toHaveCSS('border-top-left-radius', '4px');
  await expect(rows.nth(2)).toHaveCSS('border-bottom-left-radius', '16px');
  await expect(standard).toHaveClass(new RegExp(listClasses.standard));
  await expect(standard).toHaveClass(new RegExp(listClasses.disablePadding));
  await expect(standard).toHaveCSS('row-gap', '0px');
  await expect(standard).toHaveCSS('padding-block-start', '0px');
  await expect(standard.locator(`:scope > .${listItemClasses.root}`).first()).toHaveCSS(
    'border-top-left-radius',
    '0px',
  );
  await segmented.screenshot({ path: test.info().outputPath('css-list-default-segments.png') });
});

test('L-CSS-02/04/07 ancestor tokens and nearer roots customize both variants without descendant defaults', async ({
  page,
}) => {
  await page.locator('#list-token-scope').evaluate((node, tokens) => {
    node.style.setProperty(tokens.gap, '13px');
    node.style.setProperty(tokens.paddingBlock, '7px');
    node.style.setProperty(tokens.paddingInline, '5px');
    node.style.setProperty(tokens.innerCornerRadius, '9px');
    node.style.setProperty(tokens.outerCornerRadius, '23px');
    node.style.setProperty(tokens.expandedSegmentedItemContainerColor, 'rgb(12, 34, 56)');
  }, listTokens);

  for (const id of ['css-segmented-list', 'css-standard-list']) {
    const list = page.locator(`#${id}`);
    const rows = list.locator(`:scope > .${listItemClasses.root}`);

    await expect(list).toHaveCSS('row-gap', '13px');
    await expect(list).toHaveCSS('padding-block-start', '7px');
    await expect(list).toHaveCSS('padding-inline-start', '5px');
    await expect(rows.first()).toHaveCSS('border-top-left-radius', '23px');
    await expect(rows.first()).toHaveCSS('border-bottom-left-radius', '9px');
    await expect(rows.last()).toHaveCSS('border-bottom-left-radius', '23px');
    await expect(list).not.toHaveAttribute('style', /--md-comp-list-/);
  }

  await expect(page.locator(`#css-expansion-list > .${listItemClasses.root}`)).toHaveCSS(
    'background-color',
    'rgb(12, 34, 56)',
  );
  await page.locator('#css-standard-list').evaluate((node, tokens) => {
    node.style.setProperty(tokens.gap, '6px');
    node.style.setProperty(tokens.outerCornerRadius, '17px');
  }, listTokens);
  await expect(page.locator('#css-standard-list')).toHaveCSS('row-gap', '6px');
  await expect(page.locator(`#css-standard-list > .${listItemClasses.root}`).first()).toHaveCSS(
    'border-top-left-radius',
    '17px',
  );
  await expect(page.locator('#css-segmented-list')).toHaveCSS('row-gap', '13px');
  await page.locator('#list-token-scope').screenshot({ path: test.info().outputPath('css-list-inherited-tokens.png') });
});

for (const order of ['before', 'after'] as const) {
  for (const layer of ['app', 'unlayered'] as const) {
    test(`L-CSS-05 one ordinary ${layer} class overrides both List variants ${order} library styles`, async ({
      page,
    }) => {
      const rule = '.list-ordinary-override { gap: 19px; padding-block: 11px; padding-inline: 3px; }';
      const override = await page.addStyleTag({ content: layer === 'app' ? `@layer app { ${rule} }` : rule });

      if (order === 'before') {
        await override.evaluate((node) => {
          const prelude = document.getElementById('list-layer-order');

          if (!prelude) {
            throw new Error('The named layer order must precede both stylesheet orders.');
          }

          prelude.after(node);
        });
      }

      for (const id of ['css-segmented-list', 'css-standard-list', 'custom-list']) {
        const list = page.locator(`#${id}`);

        await list.evaluate((node) => node.classList.add('list-ordinary-override'));
        await expect(list).toHaveCSS('row-gap', '19px');
        await expect(list).toHaveCSS('padding-block-start', '11px');
        await expect(list).toHaveCSS('padding-inline-start', '3px');
      }
    });
  }
}
