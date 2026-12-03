import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./menu-submenu-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'menu-submenu-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'MenuSubmenuSlotsFixture' },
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

async function mount(page: Page, direction: 'ltr' | 'rtl' = 'ltr') {
  await page.setContent(
    `<!doctype html><html><body dir="${direction}" style="margin:0"><div id="root"></div></body></html>`,
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
}

test('MS-G1/L1/I1 registered submenu slots retain keyboard entry, naming, aliases and primitive relationships', async ({
  page,
}) => {
  await mount(page);

  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.getByRole('button', { name: 'Submenu commands' }).press('ArrowDown');

  const trigger = page.getByRole('menuitem', { name: 'Export', exact: true });

  await test.info().attach('initial-focus.json', {
    body: JSON.stringify(
      await page.evaluate(() => ({
        active: document.activeElement?.outerHTML,
        items: [...document.querySelectorAll('[role="menuitem"]')].map((item) => item.outerHTML),
      })),
      null,
      2,
    ),
    contentType: 'application/json',
  });
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('id', 'export-trigger');
  await expect(trigger).toHaveAttribute('aria-labelledby', 'export-label');
  await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).not.toHaveAttribute('data-popup-open');
  await expect(trigger).not.toHaveAttribute('tabindex', '7');
  await expect(trigger).toHaveAttribute('data-custom-root', '');
  await expect(page.getByTestId('submenu-content')).toHaveJSProperty('tagName', 'STRONG');
  await expect(page.getByTestId('submenu-leading')).toHaveJSProperty('tagName', 'I');
  await expect(page.getByTestId('submenu-label')).toHaveJSProperty('tagName', 'B');
  await expect(page.getByTestId('submenu-trailing')).toHaveJSProperty('tagName', 'EM');
  await expect(page.getByTestId('submenu-arrow')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.getByTestId('submenu-arrow')).toHaveAttribute('focusable', 'false');
  await expect(page.getByTestId('submenu-arrow')).toHaveAttribute('tabindex', '-1');
  await trigger.press('ArrowRight');

  const popup = page.getByTestId('submenu-popup');

  await expect(popup).toBeVisible();
  await expect(popup).toHaveAttribute('id', 'list-id');
  await expect(popup).toHaveAttribute('role', 'menu');
  await expect(popup).toHaveAttribute('aria-labelledby', 'export-trigger');
  await expect(popup).toHaveClass(/paper-class/);
  await expect(popup).toHaveClass(/list-class/);
  await expect(trigger).toHaveAttribute('aria-controls', 'list-id');
  await expect(page.getByRole('menuitem', { name: 'PDF document' })).toBeFocused();
  await expect(page.getByTestId('submenu-root')).toHaveAttribute('data-custom-root', '');
  await expect(page.getByTestId('submenu-positioner')).toHaveAttribute('data-custom-root', '');
  await expect(page.getByTestId('submenu-backdrop')).toBeAttached();
  await popup.evaluate(async (node) => {
    await Promise.all(
      node
        .getAnimations({ subtree: true })
        .filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity)
        .map((animation) => animation.finished.catch(() => undefined)),
    );
  });

  const firstRow = await page.getByRole('menuitem', { name: 'PDF document' }).boundingBox();
  const secondRow = await page.getByRole('menuitem', { name: 'Text document' }).boundingBox();

  expect(firstRow).not.toBeNull();
  expect(secondRow).not.toBeNull();
  expect(firstRow!.y + firstRow!.height).toBeLessThanOrEqual(secondRow!.y + 0.5);
  await page.screenshot({ path: test.info().outputPath('submenu-slots.png') });
  expect(errors).toEqual([]);
});

test('MS-S1/I1 accepted open callbacks follow keyboard entry/exit and cancelled requests remain closed', async ({
  page,
}) => {
  await mount(page);
  await page.getByRole('button', { name: 'Submenu commands' }).press('ArrowDown');

  const trigger = page.getByRole('menuitem', { name: 'Export', exact: true });

  await expect(trigger).toBeFocused();
  await expect(page.getByTestId('submenu-arrow')).toHaveAttribute('data-open', 'false');
  await expect(trigger).toHaveAttribute('data-variant', 'vibrant');
  await expect(trigger).toHaveAttribute('data-density', '-1');
  await trigger.press('ArrowRight');
  await expect(page.getByRole('menuitem', { name: 'PDF document' })).toBeFocused();
  await expect(trigger).toHaveAttribute('data-current-open', 'true');
  await expect(page.getByTestId('submenu-arrow')).toHaveAttribute('data-open', 'true');
  await expect(page.getByTestId('submenu-popup')).toHaveAttribute('data-list', 'true');
  await page.getByRole('menuitem', { name: 'PDF document' }).press('ArrowLeft');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('data-current-open', 'false');
  await expect(page.getByTestId('submenu-arrow')).toHaveAttribute('data-open', 'false');
  await page.keyboard.press('Escape');
  await page.getByRole('checkbox', { name: 'Veto submenu opening' }).check();
  await page.getByRole('button', { name: 'Submenu commands' }).press('ArrowDown');
  await expect(trigger).toBeFocused();
  await trigger.press('ArrowRight');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toHaveAttribute('data-current-open', 'false');
  await expect(page.getByTestId('submenu-arrow')).toHaveAttribute('data-open', 'false');
  await expect(page.getByTestId('submenu-popup')).not.toBeVisible();
});

test('MS-X1 inherited RTL direction retains matching arrow direction, keyboard entry and focus return', async ({
  page,
}) => {
  await mount(page, 'rtl');
  await page.getByRole('button', { name: 'Submenu commands' }).press('ArrowDown');

  const trigger = page.getByRole('menuitem', { name: 'Export', exact: true });

  await expect(trigger).toBeFocused();
  await trigger.press('ArrowLeft');
  await expect(page.getByRole('menuitem', { name: 'PDF document' })).toBeFocused();
  await expect(page.getByTestId('submenu-popup')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('submenu-arrow')).toHaveCSS('direction', 'rtl');
  await page.getByRole('menuitem', { name: 'PDF document' }).press('ArrowRight');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await page.screenshot({ path: test.info().outputPath('submenu-slots-rtl.png') });
});
