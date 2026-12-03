import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./icon-button-slots.fixture.tsx', import.meta.url));
const container = '[data-md3-icon-button-container]';
const ink = '[data-md3-ripple-ink]';
let script = '';
let css = '';
const errors: string[] = [];

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'icon-button-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'IconButtonSlotsFixture' },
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
    '<!doctype html><html lang="en"><head><title>IconButton slots</title></head><body style="margin:0"><div id="root"></div></body></html>',
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
  await expect(page.getByRole('button', { name: 'Custom favorite' })).toBeVisible();
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

test('IB-SLOT-01/02/04/05/06 custom native root preserves anatomy, names, geometry and protected state', async ({
  page,
}) => {
  const root = page.getByRole('button', { name: 'Custom favorite' });
  const visual = root.locator(container);
  const ordinary = page.getByRole('button', { name: 'Default favorite' });

  await expect(root).toHaveAttribute('data-custom-root', '');
  await expect(root).toHaveAttribute('data-size', 'small');
  await expect(root).toHaveAttribute('data-owner-state', 'tonal:small:round:default:false:false:false');
  await expect(root).toHaveAttribute('dir', 'rtl');
  await expect(root).toHaveAttribute('aria-pressed', 'false');
  await expect(root).not.toHaveAttribute('aria-disabled');
  await expect(root).not.toBeDisabled();
  await expect(root).toHaveClass(/custom-action/);
  await expect(root).toHaveCSS('outline-offset', '7px');
  await expect(visual).toHaveAttribute('aria-hidden', 'true');
  await expect(root.locator(':scope > span')).toHaveCount(1);
  await expect(root.locator('span')).toHaveCount(3);
  await expect(visual).toHaveCSS('width', '40px');
  await expect(visual).toHaveCSS('height', '40px');
  await expect(root.locator('svg')).toHaveCSS('width', '24px');
  await expect(root.locator('svg')).toHaveCSS('height', '24px');

  const bounds = await root.boundingBox();
  const visualBounds = await visual.boundingBox();
  const ordinaryBounds = await ordinary.boundingBox();

  expect(bounds).not.toBeNull();
  expect(visualBounds).not.toBeNull();
  expect(ordinaryBounds).not.toBeNull();
  expect(bounds!.width).toBeGreaterThanOrEqual(48);
  expect(bounds!.height).toBeGreaterThanOrEqual(48);
  expect(Math.abs(bounds!.width - ordinaryBounds!.width)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(bounds!.height - ordinaryBounds!.height)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(visualBounds!.x + visualBounds!.width / 2 - (bounds!.x + bounds!.width / 2))).toBeLessThanOrEqual(
    0.5,
  );
  expect(Math.abs(visualBounds!.y + visualBounds!.height / 2 - (bounds!.y + bounds!.height / 2))).toBeLessThanOrEqual(
    0.5,
  );
  await expect(page.getByRole('button', { name: 'Labelled favorite' })).toBeVisible();
  await page.screenshot({ path: test.info().outputPath('default-and-custom.png'), fullPage: true });
});

test('IB-SLOT-02/03 custom root retains keyboard, controlled selection, native form behavior and ref cleanup', async ({
  page,
}) => {
  const root = page.getByRole('button', { name: 'Custom favorite' });
  const styles = await page.locator('style').count();

  await root.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  await root.click();
  await expect(root).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => window.iconButtonSlotEvidence.clicks)).toBe(3);
  expect(await page.evaluate(() => window.iconButtonSlotEvidence.submissions)).toBe(0);

  const fixed = page.getByRole('button', { name: 'Fixed favorite' });

  await fixed.click();
  await fixed.press('Space');
  await expect(fixed).toHaveAttribute('aria-pressed', 'false');
  expect(await page.evaluate(() => window.iconButtonSlotEvidence.fixedClicks)).toBe(2);
  await page.getByRole('button', { name: 'Disabled favorite' }).evaluate((node) => (node as HTMLButtonElement).click());
  expect(await page.evaluate(() => window.iconButtonSlotEvidence.disabledClicks)).toBe(0);
  await expect(page.getByRole('button', { name: 'Disabled favorite' })).toBeDisabled();
  await page.getByRole('button', { name: 'Submit favorite' }).click();
  expect(await page.evaluate(() => window.iconButtonSlotEvidence.submissions)).toBe(1);
  expect(await root.evaluate((node) => window.iconButtonSlotEvidence.nodes.custom === node)).toBe(true);
  expect(await page.locator('style').count()).toBe(styles);
  await page.getByRole('button', { name: 'Toggle mounted actions' }).click();
  expect(await page.evaluate(() => window.iconButtonSlotEvidence.nodes)).toEqual({
    custom: null,
    primitive: null,
    primitiveSlot: null,
  });
  expect(await page.evaluate(() => window.iconButtonSlotEvidence.cleanups)).toEqual({
    custom: 1,
    primitive: 1,
    primitiveSlot: 1,
  });
});

test('IB-SLOT-01/02/03 primitive render composition preserves appearance, selection and both refs', async ({
  page,
}) => {
  const root = page.getByRole('button', { name: 'Primitive favorite' });

  await expect(root).toHaveAttribute('data-size', 'extraSmall');
  await expect(root).toHaveAttribute('data-variant', 'standard');
  await expect(root).toHaveAttribute('aria-pressed', 'false');
  await root.click();
  await expect(root).toHaveAttribute('aria-pressed', 'true');
  await expect(root).toHaveAttribute('data-owner-selected', 'true');
  await root.press('Space');
  await expect(root).toHaveAttribute('aria-pressed', 'false');
  await expect(root).toHaveAttribute('data-owner-selected', 'false');
  expect(
    await root.evaluate(
      (node) =>
        window.iconButtonSlotEvidence.nodes.primitive === node &&
        window.iconButtonSlotEvidence.nodes.primitiveSlot === node,
    ),
  ).toBe(true);
});

test('IB-SLOT-05/06/07 ripple stays inside an anchored visual and reduced motion preserves compact RTL layout', async ({
  page,
}) => {
  const root = page.getByRole('button', { name: 'Custom favorite' });
  const visual = root.locator(container);
  const initial = await root.boundingBox();
  const initialVisual = await visual.boundingBox();

  if (!initial || !initialVisual) {
    throw new Error('Ripple checks require visible button bounds.');
  }

  await page.mouse.move(initialVisual.x + 8, initialVisual.y + 16);
  await page.mouse.down();
  await expect(root.locator(ink)).toHaveCount(1);
  await expect(root.locator(ink).locator('..')).toHaveCSS('overflow', 'hidden');

  const samples = await root.evaluate(async (node) => {
    const readBounds = (element: Element) => {
      const { x, y, width, height } = element.getBoundingClientRect();

      return { x, y, width, height };
    };
    const frames: { time: number; root: ReturnType<typeof readBounds>; visual: ReturnType<typeof readBounds> }[] = [];
    const visualNode = node.querySelector('[data-md3-icon-button-container]')!;

    for (let frame = 0; frame < 8; frame += 1) {
      const time = await new Promise<number>((resolveFrame) => {
        requestAnimationFrame(() => resolveFrame(performance.now()));
      });

      frames.push({ time, root: readBounds(node), visual: readBounds(visualNode) });
    }

    return frames;
  });

  expect(samples).toHaveLength(8);

  for (const [index, sample] of samples.entries()) {
    for (const key of ['x', 'y', 'width', 'height'] as const) {
      expect(Math.abs(sample.root[key] - initial[key])).toBeLessThanOrEqual(0.5);
      expect(Math.abs(sample.visual[key] - initialVisual[key])).toBeLessThanOrEqual(0.5);
    }

    if (index > 0) {
      expect(sample.time - samples[index - 1]!.time).toBeGreaterThan(0);
      expect(sample.time - samples[index - 1]!.time).toBeLessThan(100);
    }
  }

  await test.info().attach('intermediate-bounds', { body: JSON.stringify(samples), contentType: 'application/json' });
  await page.screenshot({ path: test.info().outputPath('custom-pressed.png'), fullPage: true });
  await page.mouse.up();
  await expect(root.locator(ink)).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 700 });
  await root.click();
  await expect(root.locator(ink)).toHaveCount(0);
  await expect(visual).toHaveCSS('transition-duration', '0s');
  await expect(root).toHaveCSS('width', '48px');
  await expect(root).toHaveAttribute('dir', 'rtl');
  await page.getByRole('button', { name: 'Quiet favorite' }).focus();
  await page.keyboard.press('Space');
  await expect(page.getByRole('button', { name: 'Quiet favorite' }).locator(ink)).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Quiet favorite' }).locator(container)).toHaveCSS(
    'outline-style',
    'solid',
  );
  await page.screenshot({ path: test.info().outputPath('compact-rtl-reduced.png'), fullPage: true });
});

test('IB-SLOT-06/08 custom roots and decorative icons retain accessible button names', async ({ page }) => {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

  expect(result.violations).toEqual([]);
  await expect(page.getByRole('button', { name: 'Custom favorite' })).toHaveAccessibleName('Custom favorite');
  await expect(page.getByRole('button', { name: 'Labelled favorite' })).toHaveAccessibleName('Labelled favorite');
  await expect(page.getByRole('img')).toHaveCount(0);
});
