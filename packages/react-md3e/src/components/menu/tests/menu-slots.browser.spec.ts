import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./menu-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'menu-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'MenuSlotsFixture' },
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

test('Menu custom slots retain combined surface semantics, grouped anatomy, keyboard focus and all native refs', async ({
  page,
}) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));

  const trigger = page.getByRole('button', { name: 'Custom slot commands', exact: true });

  await expect(trigger).toHaveAttribute('data-original-trigger', '');
  await expect(trigger).toHaveAttribute('data-testid', 'menu-slot-trigger');
  await trigger.press('ArrowDown');

  const menu = page.getByRole('menu', { name: 'Slot commands', exact: true });

  await expect(menu.getByRole('menuitem', { name: 'First command', exact: true })).toBeFocused();
  await expect(menu).toHaveAttribute('data-md3-menu', '');
  await expect(menu).toHaveAttribute('data-md3-menu-surface', '');
  await expect(menu).toHaveAttribute('data-forwarded-menu-part', '');
  await expect(menu).toHaveAttribute('data-owner-open', 'true');
  await expect(menu).toHaveAttribute('data-variant', 'vibrant');
  await expect(menu).toHaveAttribute('data-density', '-1');
  await expect(menu).toHaveAttribute('data-layout', 'grouped');
  await expect(menu).toHaveAttribute('tabindex', '-1');
  await expect(menu).toHaveAttribute('title', 'list title');
  await expect(menu).toHaveClass(/slot-paper-class/);
  await expect(menu).toHaveClass(/slot-list-class/);
  await expect(menu).toHaveCSS('outline-offset', '4px');
  await expect(menu).toHaveCSS('border-color', 'rgb(1, 2, 3)');
  await expect(menu).toHaveCSS('display', 'flex');
  await expect(trigger).toHaveAttribute('aria-controls', 'menu-slot-list');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByTestId('menu-slot-backdrop')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.getByTestId('menu-slot-backdrop')).toHaveAttribute('role', 'presentation');
  await expect(page.getByTestId('menu-slot-positioner')).toHaveAttribute('data-md3-menu-layout', 'grouped');
  expect(await menu.locator(':scope > [data-md3-menu-group]').count()).toBe(2);
  expect(
    await page.evaluate(() => {
      const { nodes } = window.menuSlotEvidence;

      return {
        sameTrigger: nodes.originalTrigger === nodes.trigger,
        sameSurface: nodes.paper === nodes.list,
        allAttached: Object.values(nodes).every((node) => node?.isConnected),
      };
    }),
  ).toEqual({ sameTrigger: true, sameSurface: true, allAttached: true });

  await page.keyboard.press('ArrowDown');
  await expect(menu.getByRole('menuitem', { name: 'Second command', exact: true })).toBeFocused();
  expect(await page.evaluate(() => window.menuSlotEvidence.events.slice(-2))).toEqual(['list-key', 'paper-key']);
  await menu.screenshot({ path: test.info().outputPath('custom-grouped-menu.png') });
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(
    await page.evaluate(() =>
      ['root', 'positioner', 'paper', 'list'].map((name) => window.menuSlotEvidence.nodes[name]),
    ),
  ).toEqual([null, null, null, null]);
  expect(await page.evaluate(() => window.menuSlotEvidence.states.at(-1))).toBe('false:vibrant:-1:grouped:false:4');
  expect(errors).toEqual([]);
});

test('Menu trigger slot handlers compose with the supplied Button and canceled closes keep accepted owner state', async ({
  page,
}) => {
  const trigger = page.getByRole('button', { name: 'Custom slot commands', exact: true });

  await trigger.click();

  const menu = page.getByRole('menu', { name: 'Slot commands', exact: true });

  await expect(menu).toBeVisible();
  expect(await page.evaluate(() => window.menuSlotEvidence.events.slice(0, 2))).toEqual([
    'original-trigger',
    'slot-trigger',
  ]);
  await page.evaluate(() => {
    window.menuSlotEvidence.vetoClose = true;
  });
  await page.keyboard.press('Escape');
  await expect(menu).toBeVisible();
  await expect(menu).toHaveAttribute('data-owner-open', 'true');
  await page.evaluate(() => {
    window.menuSlotEvidence.vetoClose = false;
  });
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('Menu owns disabled trigger semantics and native cancellation through supplied Button slots', async ({ page }) => {
  const disabled = page.getByTestId('disabled-menu-trigger');

  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveAttribute('aria-haspopup', 'menu');
  await page.getByRole('button', { name: 'Prevented slot commands', exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.menuSlotEvidence.events)).toContain('prevented-initial:false');
  await expect(page.getByTestId('prevented-menu-popup')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Prevented slot commands', exact: true })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});

test('Menu default popup remains a usable RTL menu beyond a clipping parent at a short viewport', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 320 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'RTL edge commands', exact: true }).press('ArrowDown');

  const menu = page.getByTestId('menu-edge-popup');

  await expect(menu).toBeVisible();
  await expect(menu).toHaveAttribute('dir', 'rtl');
  await expect(
    menu.getByRole('menuitem', { name: 'A long command near the viewport edge', exact: true }),
  ).toBeFocused();

  const box = await menu.boundingBox();

  if (!box) {
    throw new Error('The visible edge menu must have actual hit bounds.');
  }

  expect(box.x).toBeGreaterThanOrEqual(7);
  expect(box.y).toBeGreaterThanOrEqual(7);
  expect(box.x + box.width).toBeLessThanOrEqual(353);
  expect(box.y + box.height).toBeLessThanOrEqual(313);
  expect(await menu.locator(':scope > [data-md3-menu-item]').count()).toBe(2);
  await menu.screenshot({ path: test.info().outputPath('rtl-short-default-menu.png') });
  await menu.getByRole('menuitem', { name: 'Another command', exact: true }).click();
  await expect(menu).toBeHidden();
});

test('HDS-001 a kept closed Menu never paints a registered Surface backdrop', async ({ page }) => {
  const backdrop = page.getByTestId('kept-surface-backdrop');
  const trigger = page.getByRole('button', { name: 'Kept surface commands', exact: true });
  const expectHiddenSurface = async () => {
    await expect(backdrop).toHaveAttribute('hidden', '');
    await expect(backdrop).toHaveCSS('display', 'none');
    expect(await backdrop.evaluate((element) => element.getClientRects().length)).toBe(0);
  };

  await expectHiddenSurface();
  await trigger.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: 'Kept command', exact: true })).toBeFocused();
  await expect(backdrop).toBeVisible();
  await page.keyboard.press('Escape');
  await expectHiddenSurface();
  await expect(trigger).toBeFocused();
  await page.screenshot({ path: test.info().outputPath('closed-surface-backdrop.png') });
});
