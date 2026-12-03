import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./menu-checkbox-item-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'checkbox-item-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'MenuCheckboxItemSlotsFixture' },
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

test('MCI-SLOT-02/04/06 custom parts retain primitive state, accessible relationships and native refs', async ({
  page,
}) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.getByRole('button', { name: 'Checkbox settings', exact: true }).press('ArrowDown');

  const menu = page.getByTestId('checkbox-menu');
  const item = menu.getByRole('menuitemcheckbox', { name: 'Details', exact: true });

  await expect(item).toBeFocused();
  await expect(item).toHaveAttribute('id', 'custom-setting');
  await expect(item).toHaveAttribute('aria-checked', 'true');
  await expect(item).toHaveAccessibleName('Details');
  await expect(item).toHaveAccessibleDescription('Show detailed information');
  await expect(item).toHaveAttribute('aria-labelledby', 'custom-setting-label');
  await expect(item).toHaveAttribute('aria-describedby', 'custom-setting-description');
  await expect(item).toHaveAttribute('data-checked');
  await expect(item).not.toHaveAttribute('data-checked', 'incorrect');
  await expect(item).not.toHaveAttribute('data-disabled');
  await expect(item).not.toHaveAttribute('aria-disabled', 'true');
  await expect(item).not.toHaveAttribute('tabindex', '8');
  await expect(item).toHaveAttribute('data-md3-menu-item', '');
  await expect(item).toHaveAttribute('data-forwarded-checkbox', '');
  await expect(item).toHaveClass(/custom-checkbox-root/);
  await expect(item).toHaveCSS('outline-offset', '-5px');
  await expect(item.locator(':scope > [data-md3-menu-item-body]')).toHaveAttribute('data-md3-menu-item-body', '');
  await expect(item.locator('[data-part="leadingIcon"]')).toHaveAttribute('aria-hidden', 'true');
  expect(await item.locator(':scope > span').count()).toBe(2);
  expect(await item.locator('[data-forwarded-checkbox-part]').count()).toBe(5);
  expect(await item.locator('[data-part="leadingIcon"]').textContent()).not.toContain('☆');
  expect(
    await page.evaluate(() =>
      Object.fromEntries(
        Object.entries(window.menuCheckboxSlotEvidence.nodes).map(([name, node]) => [
          name,
          node?.isConnected && node.tagName,
        ]),
      ),
    ),
  ).toEqual({
    root: 'DIV',
    content: 'SPAN',
    leadingIcon: 'SPAN',
    label: 'SPAN',
    supportingText: 'SPAN',
    trailing: 'SPAN',
  });
  expect(await page.evaluate(() => Object.values(window.menuCheckboxSlotEvidence.states))).toEqual(
    Array.from({ length: 6 }, () => ({ checked: true, disabled: false, closeOnClick: false, leaked: false })),
  );
  expect(await item.evaluate((node) => node.outerHTML)).not.toMatch(/ownerState=|slotProps=|slots=|incorrect/);
  await menu.evaluate(async (node) => {
    await Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished));
  });

  const [itemBox, contentBox, leadingBox, labelBox, trailingBox] = await Promise.all([
    item.boundingBox(),
    item.locator(':scope > [data-md3-menu-item-body]').boundingBox(),
    item.locator('[data-part="leadingIcon"]').boundingBox(),
    item.locator('[data-md3-list-primary]').boundingBox(),
    item.locator('[data-trailing-kind]').boundingBox(),
  ]);

  if (!itemBox || !contentBox || !leadingBox || !labelBox || !trailingBox) {
    throw new Error('Settled checkbox parts require actual bounding rectangles.');
  }

  expect(itemBox.height).toBeGreaterThanOrEqual(48);
  expect(contentBox.x).toBeGreaterThanOrEqual(itemBox.x - 1);
  expect(contentBox.x + contentBox.width).toBeLessThanOrEqual(itemBox.x + itemBox.width + 1);
  expect(leadingBox.x + leadingBox.width).toBeLessThanOrEqual(labelBox.x + 1);
  expect(labelBox.x + labelBox.width).toBeLessThanOrEqual(trailingBox.x + 1);
  await menu.screenshot({ path: test.info().outputPath('custom-checked-checkbox.png') });
  await page.keyboard.press(' ');
  await expect(item).toHaveAttribute('aria-checked', 'false');
  await expect(menu).toBeVisible();

  for (const name of ['root', 'content', 'leadingIcon', 'label', 'supportingText', 'trailing']) {
    await expect(item.locator(name === 'root' ? ':scope' : `[data-part="${name}"]`)).toHaveAttribute(
      'data-owner-checked',
      'false',
    );
  }

  await expect(item.locator('[data-part="leadingIcon"]')).toHaveText('☆');
  expect(await page.evaluate(() => window.menuCheckboxSlotEvidence.events)).toEqual([
    'slot-click',
    'own-click',
    'change:false:true',
  ]);
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Checkbox settings', exact: true })).toBeFocused();
  expect(
    await page.evaluate(() => Object.values(window.menuCheckboxSlotEvidence.nodes).every((node) => node === null)),
  ).toBe(true);
  expect(await page.evaluate(() => window.menuCheckboxSlotEvidence.cleanups)).toEqual(
    expect.arrayContaining(['root', 'content', 'leadingIcon', 'label', 'supportingText', 'trailing']),
  );
  expect(errors).toEqual([]);
});

test('MCI-SLOT-04/05/06 controlled state, disabled focus, vetoes and registered roots retain behavior', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'Checkbox settings', exact: true }).press('ArrowDown');

  const menu = page.getByTestId('checkbox-menu');
  const controlled = menu.getByRole('menuitemcheckbox', { name: 'Controlled setting', exact: true });
  const disabled = menu.getByRole('menuitemcheckbox', { name: 'Disabled setting', exact: true });

  await expect(menu.getByRole('menuitemcheckbox', { name: 'Details', exact: true })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(controlled).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(controlled).toHaveAttribute('aria-checked', 'false');
  await expect(controlled).toHaveAttribute('data-owner-checked', 'false');
  expect(await page.evaluate(() => window.menuCheckboxSlotEvidence.events)).toContain('controlled:true');
  await page.keyboard.press('ArrowDown');
  await expect(disabled).toBeFocused();
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await page.keyboard.press('Enter');
  await expect(disabled).toHaveAttribute('aria-checked', 'false');
  expect(await page.evaluate(() => window.menuCheckboxSlotEvidence.events)).not.toContain('disabled-change');

  for (const name of ['Veto click', 'Prevent click', 'Prevent slot click', 'Veto change', 'Prevent change']) {
    const vetoed = menu.getByRole('menuitemcheckbox', { name, exact: true });

    await vetoed.click();
    await expect(vetoed).toHaveAttribute('aria-checked', 'false');
    await expect(menu).toBeVisible();
  }

  expect(await page.evaluate(() => window.menuCheckboxSlotEvidence.events)).toContain('prevented-own-click');

  const surface = page.getByTestId('surface-checkbox');

  await surface.click();
  await expect(surface).toHaveAttribute('role', 'menuitemcheckbox');
  await expect(surface).toHaveAttribute('aria-checked', 'true');
  await expect(surface).toHaveAttribute('data-owner-checked', 'true');
  await page.keyboard.press('d');
  await expect(menu.getByRole('menuitemcheckbox', { name: 'Details', exact: true })).toBeFocused();
  await menu.getByRole('menuitemcheckbox', { name: 'Closing setting', exact: true }).click();
  await expect(menu).toHaveCount(0);
});

test('MCI-SLOT-04 checkbox owner state follows effective parent disabled state after selection', async ({ page }) => {
  await page.getByRole('button', { name: 'Lockable settings', exact: true }).click();

  const item = page.getByRole('menuitemcheckbox', { name: 'Lock menu', exact: true });

  await expect(item).toHaveAttribute('data-owner-disabled', 'false');
  await item.click();
  await expect(item).toHaveAttribute('aria-checked', 'true');
  await expect(item).toHaveAttribute('data-owner-checked', 'true');
  await expect(item).toHaveAttribute('aria-disabled', 'true');
  await expect(item).toHaveAttribute('data-owner-disabled', 'true');
});

test('MCI-SLOT-03/06/07/08 narrow RTL/reduced-motion checkbox rows retain logical geometry and generated IDs', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 360 });
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
  await page.getByRole('button', { name: 'RTL checkbox settings', exact: true }).press('ArrowDown');

  const menu = page.getByTestId('rtl-checkbox-menu');
  const item = menu.getByRole('menuitemcheckbox');
  const leading = item.locator('[data-leading-kind]');
  const label = item.locator('[data-md3-list-primary]');
  const trailing = item.locator('[data-trailing-kind]');

  await expect(item).toBeFocused();
  await expect(item).toHaveAccessibleDescription('تفاصيل الإعداد');
  await expect(menu).toHaveCSS('direction', 'rtl');
  await expect(menu).toHaveCSS('transition-duration', '0s');
  expect(await item.getAttribute('aria-labelledby')).toBeTruthy();
  expect(await item.getAttribute('aria-describedby')).toBeTruthy();

  const [itemBox, leadingBox, labelBox, trailingBox, menuBox] = await Promise.all([
    item.boundingBox(),
    leading.boundingBox(),
    label.boundingBox(),
    trailing.boundingBox(),
    menu.boundingBox(),
  ]);

  if (!itemBox || !leadingBox || !labelBox || !trailingBox || !menuBox) {
    throw new Error('Visible checkbox menu parts require real bounding rectangles.');
  }

  expect(itemBox.height).toBeGreaterThanOrEqual(48);
  expect(leadingBox.x).toBeGreaterThanOrEqual(labelBox.x + labelBox.width - 1);
  expect(trailingBox.x + trailingBox.width).toBeLessThanOrEqual(labelBox.x + 1);
  expect(menuBox.x).toBeGreaterThanOrEqual(7);
  expect(menuBox.y).toBeGreaterThanOrEqual(7);
  expect(menuBox.x + menuBox.width).toBeLessThanOrEqual(353);
  expect(menuBox.y + menuBox.height).toBeLessThanOrEqual(353);
  await item.click();
  await expect(item).toHaveAttribute('aria-checked', 'true');
  await expect(leading).not.toHaveText('☆');
  await menu.screenshot({ path: test.info().outputPath('rtl-forced-colors-checked-checkbox.png') });
});

test('MCI-ID-01 callback root IDs reach the native checkbox while focus and ARIA relationships survive', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'Checkbox settings', exact: true }).press('ArrowDown');

  const item = page.getByRole('menuitemcheckbox', { name: 'Details', exact: true });

  await expect(item).toHaveAttribute('id', 'custom-setting');
  await expect(item).toBeFocused();
  await expect(item).toHaveAttribute('aria-labelledby', 'custom-setting-label');
  await expect(item).toHaveAttribute('aria-describedby', 'custom-setting-description');
  await page.keyboard.press(' ');
  await expect(item).toHaveAttribute('id', 'custom-setting');
  await expect(item).toBeFocused();
  await expect(item).toHaveAttribute('aria-checked', 'false');
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('menuitemcheckbox', { name: 'Controlled setting', exact: true })).toBeFocused();
  await page.keyboard.type('det');
  await expect(item).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Checkbox settings', exact: true })).toBeFocused();
});
