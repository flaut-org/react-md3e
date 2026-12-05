import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { build } from 'vite';
import { chipClasses } from '../chip.classes';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./chip-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'chip-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'ChipSlotsFixture' },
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
  await page.setContent('<!doctype html><html><body style="margin:0"><div id="root"></div></body></html>');
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
});

test('Chip forwarding slots retain native refs, owned selection and independent removal', async ({ page }) => {
  const chip = page.getByTestId('custom-filter');
  const action = chip.getByRole('button', { name: 'Custom nonstop', exact: true });
  const remove = chip.getByRole('button', { name: 'Remove Custom nonstop', exact: true });

  await expect(chip).toHaveAttribute('data-forwarded-root', '');
  await expect(chip).toHaveAttribute('data-kind', 'filter');
  await expect(chip.locator('[data-md3-chip-label]')).toHaveAttribute('data-forwarded-label', '');
  await expect(action).toHaveClass(/custom-action-class/);
  await expect(action).toHaveAttribute('aria-pressed', 'false');
  await expect(chip).not.toHaveClass(new RegExp(chipClasses.selected));
  await expect(action).toHaveClass(new RegExp(chipClasses.action));
  await expect(remove).toHaveClass(new RegExp(chipClasses.deleteButton));
  expect(await chip.locator('button button').count()).toBe(0);
  expect(
    await page.evaluate(() => Object.values(window.chipSlotEvidence.nodes).every((node) => node?.isConnected)),
  ).toBe(true);
  await action.click();
  await expect(action).toHaveAttribute('aria-pressed', 'true');
  await expect(chip).toHaveClass(new RegExp(chipClasses.selected));
  await expect(chip).toHaveAttribute('data-owner-selected', 'true');
  expect(await page.evaluate(() => window.chipSlotEvidence.events)).toEqual(['primary', 'selection:true']);
  await action.press('Space');
  await expect(action).toHaveAttribute('aria-pressed', 'false');
  await expect(chip).not.toHaveClass(new RegExp(chipClasses.selected));
  expect(await page.evaluate(() => window.chipSlotEvidence.events.slice(-2))).toEqual(['primary', 'selection:false']);
  await remove.click();
  await expect(chip).toHaveCount(0);
  expect(await page.evaluate(() => window.chipSlotEvidence.events.slice(-2))).toEqual(['delete-slot', 'delete']);
  expect(await page.evaluate(() => Object.values(window.chipSlotEvidence.nodes))).toEqual(Array(8).fill(null));
});

test('Chip slot actions respect cancellation, controlled state, disabled and readOnly boundaries', async ({ page }) => {
  const controlled = page.getByRole('button', { name: 'Controlled', exact: true });

  await controlled.click();
  await expect(controlled).toHaveAttribute('aria-pressed', 'false');
  expect(await page.evaluate(() => window.chipSlotEvidence.events)).toContain('controlled:true');
  await page.getByRole('button', { name: 'Canceled selection', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Canceled selection', exact: true })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
  await page.getByRole('button', { name: 'Input action', exact: true }).click();
  expect(await page.evaluate(() => window.chipSlotEvidence.events)).toContain('input-action');
  await page.getByRole('button', { name: 'Remove Canceled removal', exact: true }).click();
  expect(await page.evaluate(() => window.chipSlotEvidence.events)).not.toContain('unexpected-delete');
  await expect(page.getByRole('button', { name: 'Disabled', exact: true })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Remove Disabled', exact: true })).toBeDisabled();
  await expect(page.getByTestId('readonly-chip').getByRole('button')).toHaveCount(0);
});

test('Chip legacy remove primitives and Toolbar custom action slots retain focus behavior', async ({ page }) => {
  const first = page.getByRole('button', { name: 'First toolbar chip', exact: true });
  const second = page.getByRole('button', { name: 'Second toolbar chip', exact: true });

  await first.focus();
  await first.press('ArrowRight');
  await expect(second).toBeFocused();
  await page.getByRole('button', { name: 'Remove Paris', exact: true }).click();
  await expect(page.getByTestId('combobox-chip')).toHaveCount(0);
  await expect(page.getByRole('combobox', { name: 'Recipients', exact: true })).toBeFocused();
});

test('Chip forwarding slots preserve visible geometry and narrow RTL layout', async ({ page }) => {
  const chip = page.getByTestId('custom-filter');
  const rtl = page.getByTestId('rtl-chip');

  await expect(chip).toHaveCSS('height', '32px');
  await expect(rtl).toHaveCSS('height', '32px');
  await expect(rtl).toHaveCSS('width', '180px');
  await expect(rtl.locator('[data-md3-chip-label]')).toHaveCSS('text-overflow', 'ellipsis');

  const geometry = await rtl.evaluate((owner) => {
    const root = owner.getBoundingClientRect();
    const avatar = owner.querySelector('[data-md3-chip-avatar]')!.getBoundingClientRect();
    const circle = owner.querySelector('[data-md3-chip-delete-surface]')!.getBoundingClientRect();
    const iconBox = owner.querySelector('[data-md3-chip-delete] svg')!.getBoundingClientRect();
    const label = owner.querySelector('[data-md3-chip-label]')!.getBoundingClientRect();

    return {
      avatar: [avatar.width, avatar.height],
      circle: [circle.width, circle.height],
      icon: [iconBox.width, iconBox.height],
      direction: avatar.left > label.right,
      contained: label.left >= circle.right && label.right <= root.right,
    };
  });

  expect(geometry).toEqual({ avatar: [24, 24], circle: [24, 24], icon: [18, 18], direction: true, contained: true });
  await page.screenshot({ path: test.info().outputPath('chip-custom-slots.png'), fullPage: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(chip).toHaveCSS('transition-duration', '0s');
});
