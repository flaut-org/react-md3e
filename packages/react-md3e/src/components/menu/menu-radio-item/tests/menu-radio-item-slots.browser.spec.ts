import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { build } from 'vite';
import { readCss } from '../../../../../tests/browser/css-assets';
import { menuRadioItemClasses as classes } from '../menu-radio-item.classes';

const sourceDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./menu-radio-item-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'radio-item-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'MenuRadioItemSlotsFixture' },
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

  const visited = new Set<string>();

  css = ['menu', 'surface', 'theme-provider']
    .map((name) => readCss(new URL(`../../../../../dist/${name}.css`, import.meta.url), visited))
    .join('\n');

  expect(script).not.toBe('');
  expect(css).not.toBe('');
});

test.beforeEach(async ({ page }) => {
  await page.setContent('<!doctype html><html><body style="margin:0"><div id="root"></div></body></html>');
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
});

test('MRI-SLOT-02/04/05/06 radio parts retain live exclusive state, callbacks, native IDs and ref cleanup', async ({
  page,
}) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.getByRole('button', { name: 'Radio settings', exact: true }).press('ArrowDown');

  const menu = page.getByTestId('radio-menu');
  const metric = menu.getByRole('menuitemradio', { name: 'Metric', exact: true });
  const imperial = menu.getByRole('menuitemradio', { name: 'Imperial', exact: true });

  await expect(metric).toBeFocused();
  await expect(metric).toHaveAttribute('id', 'selected-metric');
  await expect(metric).toHaveAttribute('aria-checked', 'true');
  await expect(metric).toHaveAccessibleName('Metric');
  await expect(metric).toHaveAccessibleDescription('Kilometres and kilograms');
  await expect(metric).toHaveAttribute('aria-labelledby', 'metric-label');
  await expect(metric).toHaveAttribute('aria-describedby', 'metric-description');
  await expect(metric).toHaveAttribute('data-checked', '');
  await expect(metric).not.toHaveAttribute('data-disabled');
  await expect(metric).not.toHaveAttribute('aria-disabled', 'true');
  await expect(metric).not.toHaveAttribute('tabindex', '8');
  await expect(metric).toHaveAttribute('data-md3-menu-item', '');
  await expect(metric).toHaveAttribute('data-forwarded-radio', '');
  await expect(metric).toHaveClass(/custom-radio-root/);
  await expect(metric).toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(metric).not.toHaveClass(new RegExp(`\\b${classes.disabled}\\b`));

  for (const name of ['root', 'content', 'leadingIcon', 'label', 'supportingText', 'trailing'] as const) {
    await expect(metric.locator(name === 'root' ? ':scope' : `[data-part="${name}"]`)).toHaveClass(
      new RegExp(`\\b${classes[name]}\\b`),
    );
  }

  for (const name of ['text', 'labelContainer', 'supportingTextContainer', 'trailingContainer'] as const) {
    await expect(metric.locator(`.${classes[name]}`)).toHaveCount(1);
  }

  await expect(metric.locator(`.${classes.labelContainer}`)).toHaveCSS('font-size', '14px');
  await expect(metric.locator(`.${classes.supportingTextContainer}`)).toHaveCSS('font-size', '12px');
  await expect(metric.locator(`.${classes.leadingIcon}`)).toHaveCSS('width', '20px');
  await expect(metric).toHaveCSS('outline-offset', '-5px');
  expect(await metric.locator(':scope > span').count()).toBe(2);
  expect(await metric.locator('[data-forwarded-radio-part]').count()).toBe(5);
  await expect(metric.locator('[data-part="leadingIcon"]')).toHaveAttribute('aria-hidden', 'true');
  expect(await metric.locator('[data-part="leadingIcon"]').textContent()).not.toContain('☆');
  expect(await page.evaluate(() => Object.values(window.menuRadioSlotEvidence.states))).toEqual(
    Array.from({ length: 6 }, () => ({ checked: true, disabled: false, value: 'metric', leaked: false })),
  );
  expect(
    await page.evaluate(() =>
      Object.fromEntries(
        Object.entries(window.menuRadioSlotEvidence.nodes).map(([name, node]) => [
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
  expect(await metric.evaluate((node) => node.outerHTML)).not.toMatch(/ownerState=|slotProps=|slots=|incorrect/);
  await menu.evaluate(async (node) => {
    await Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished));
  });

  const boxes = await Promise.all([
    metric.boundingBox(),
    metric.locator(':scope > [data-md3-menu-item-body]').boundingBox(),
    metric.locator('[data-part="leadingIcon"]').boundingBox(),
    metric.locator('[data-md3-list-primary]').boundingBox(),
    metric.locator('[data-trailing-kind]').boundingBox(),
  ]);
  const [root, body, leading, label, trailing] = boxes;

  if (!root || !body || !leading || !label || !trailing) {
    throw new Error('Radio parts require real bounding rectangles.');
  }

  expect(root.height).toBeGreaterThanOrEqual(48);
  expect(body.x).toBeGreaterThanOrEqual(root.x - 1);
  expect(body.x + body.width).toBeLessThanOrEqual(root.x + root.width + 1);
  expect(leading.x + leading.width).toBeLessThanOrEqual(label.x + 1);
  expect(label.x + label.width).toBeLessThanOrEqual(trailing.x + 1);
  await menu.screenshot({ path: test.info().outputPath('custom-checked-radio.png') });
  await page.keyboard.press('ArrowDown');
  await expect(imperial).toBeFocused();
  await page.keyboard.press(' ');
  await expect(imperial).toHaveAttribute('id', 'imperial-setting');
  await expect(imperial).toHaveAttribute('aria-checked', 'true');
  await expect(imperial).toHaveClass(new RegExp(`\\b${classes.root}\\b`));
  await expect(imperial).toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(imperial).toHaveAttribute('data-owner-checked', 'true');
  await expect(metric).toHaveAttribute('id', 'unselected-metric');
  await expect(metric).toHaveAttribute('aria-checked', 'false');
  await expect(metric).not.toHaveClass(new RegExp(`\\b${classes.checked}\\b`));

  for (const name of ['root', 'content', 'leadingIcon', 'label', 'supportingText', 'trailing']) {
    await expect(metric.locator(name === 'root' ? ':scope' : `[data-part="${name}"]`)).toHaveAttribute(
      'data-owner-checked',
      'false',
    );
  }

  await expect(metric.locator('[data-part="leadingIcon"]')).toHaveText('☆');
  await page.keyboard.press('m');
  await expect(metric).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(metric).toHaveAttribute('id', 'selected-metric');
  await expect(metric).toHaveAttribute('aria-checked', 'true');
  await expect(metric).toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(imperial).toHaveAttribute('aria-checked', 'false');
  await expect(imperial).not.toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(menu).toBeVisible();
  expect(await page.evaluate(() => window.menuRadioSlotEvidence.events)).toEqual([
    'group:imperial:true',
    'slot-click',
    'own-click',
    'group:metric:true',
  ]);
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Radio settings', exact: true })).toBeFocused();
  expect(
    await page.evaluate(() => Object.values(window.menuRadioSlotEvidence.nodes).every((node) => node === null)),
  ).toBe(true);
  expect(await page.evaluate(() => window.menuRadioSlotEvidence.cleanups)).toEqual(
    expect.arrayContaining(['root', 'content', 'leadingIcon', 'label', 'supportingText', 'trailing']),
  );
  expect(errors).toEqual([]);
});

test('MRI-SLOT-04/05 group-controlled state, disabled items and vetoes survive custom roots', async ({ page }) => {
  await page.getByRole('button', { name: 'Radio settings', exact: true }).press('ArrowDown');

  const menu = page.getByTestId('radio-menu');
  const disabled = menu.getByRole('menuitemradio', { name: 'Disabled units', exact: true });

  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(disabled).toBeFocused();
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await expect(disabled).toHaveClass(new RegExp(`\\b${classes.disabled}\\b`));
  await expect(disabled).toHaveAttribute('aria-checked', 'false');
  await page.keyboard.press('Enter');
  await expect(disabled).toHaveAttribute('aria-checked', 'false');

  for (const name of ['Veto click', 'Prevent click', 'Prevent slot click', 'Veto group change']) {
    const item = menu.getByRole('menuitemradio', { name, exact: true });

    await item.click();
    await expect(item).toHaveAttribute('aria-checked', 'false');
    await expect(item).not.toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
    await expect(menu).toBeVisible();
  }

  const controlled = menu.getByRole('menuitemradio', { name: 'Controlled other', exact: true });

  await controlled.click();
  await expect(controlled).toHaveAttribute('aria-checked', 'false');
  await expect(controlled).not.toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(controlled).toHaveAttribute('data-owner-checked', 'false');
  expect(await page.evaluate(() => window.menuRadioSlotEvidence.events)).toContain('controlled:other');
  await expect(menu.getByRole('menuitemradio', { name: 'Fixed choice', exact: true })).toHaveAttribute(
    'aria-checked',
    'true',
  );
  await menu.getByRole('menuitemradio', { name: 'Closing choice', exact: true }).click();
  await expect(menu).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Radio settings', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Lockable radio', exact: true }).click();

  const lock = page.getByRole('menuitemradio', { name: 'Lock menu', exact: true });

  await expect(lock).toHaveAttribute('data-owner-disabled', 'false');
  await lock.click();
  await expect(lock).toHaveAttribute('aria-checked', 'true');
  await expect(lock).toHaveAttribute('data-owner-checked', 'true');
  await expect(lock).toHaveAttribute('aria-disabled', 'true');
  await expect(lock).toHaveAttribute('data-owner-disabled', 'true');
  await expect(lock).toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(lock).toHaveClass(new RegExp(`\\b${classes.disabled}\\b`));
});

test('MRI-CSS-4/5/7 inherited tokens preserve general fallback, accepted group state and disabled priority', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Token radio settings', exact: true }).press('ArrowDown');

  const menu = page.getByRole('menu', { name: 'Token radio settings', exact: true });
  const general = menu.getByRole('menuitemradio', { name: 'General choice', exact: true });
  const checked = menu.getByRole('menuitemradio', { name: 'General checked choice', exact: true });
  const controlled = menu.getByRole('menuitemradio', { name: 'Controlled accepted choice', exact: true });
  const initial = menu.getByRole('menuitemradio', { name: 'Controlled initial choice', exact: true });
  const disabled = menu.getByRole('menuitemradio', { name: 'Disabled checked choice', exact: true });

  for (const item of [general, checked, controlled, disabled]) {
    await expect(item).toHaveCSS('min-height', '62px');
    await expect(item).toHaveCSS('padding-block-start', '11px');
    await expect(item).toHaveCSS('padding-inline-start', '19px');
    await expect(item.locator(`.${classes.content}`)).toHaveCSS('gap', '17px');
    await expect(item.locator(`.${classes.labelContainer}`)).toHaveCSS('font-size', '17px');
    await expect(item.locator(`.${classes.labelContainer}`)).toHaveCSS('line-height', '23px');
    await expect(item.locator(`.${classes.supportingTextContainer}`)).toHaveCSS('font-size', '13px');
    await expect(item.locator(`.${classes.supportingTextContainer}`)).toHaveCSS('line-height', '18px');
    await expect(item.locator(`.${classes.leadingIcon}`)).toHaveCSS('width', '20px');
    await expect(item.locator(`.${classes.trailing}`)).toHaveCSS('font-size', '17px');
    await expect(item.locator(`.${classes.trailing}`)).toHaveCSS('color', 'rgb(90, 110, 130)');
  }

  for (const item of [general, checked, controlled]) {
    await expect(item).toHaveCSS('background-color', 'rgb(20, 40, 60)');
    await expect(item).toHaveCSS('border-radius', '22px');
    await expect(item.locator(`.${classes.label}`)).toHaveCSS('color', 'rgb(60, 80, 100)');
    await expect(item.locator(`.${classes.leadingIcon}`)).toHaveCSS('color', 'rgb(70, 90, 110)');
    await expect(item.locator(`.${classes.supportingText}`)).toHaveCSS('color', 'rgb(80, 100, 120)');
  }

  await expect(checked).toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(controlled).not.toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await controlled.click();
  await expect(controlled).toHaveAttribute('aria-checked', 'true');
  await expect(controlled).toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(initial).toHaveAttribute('aria-checked', 'false');
  await expect(initial).not.toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(controlled).toHaveCSS('background-color', 'rgb(30, 50, 70)');
  await expect(controlled).toHaveCSS('border-radius', '26px');
  await expect(controlled.locator(`.${classes.label}`)).toHaveCSS('color', 'rgb(100, 120, 140)');
  await initial.press(' ');
  await expect(initial).toHaveAttribute('aria-checked', 'true');
  await expect(controlled).toHaveAttribute('aria-checked', 'false');
  await expect(controlled).not.toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(controlled).toHaveCSS('background-color', 'rgb(20, 40, 60)');
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await expect(disabled).toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
  await expect(disabled).toHaveClass(new RegExp(`\\b${classes.disabled}\\b`));
  await expect(disabled).toHaveCSS('background-color', 'rgb(40, 60, 80)');
  await expect(disabled.locator(`.${classes.label}`)).toHaveCSS('color', 'rgb(110, 130, 150)');
  await expect(general).toHaveCSS('transition-duration', '0s');
  await menu.screenshot({ path: test.info().outputPath('tokenized-radio-rows.png') });
});

test('MRI-CSS-4 ordinary classes override checked and disabled rows in either stylesheet order', async ({ page }) => {
  const overrides = `
    .custom-radio-root, .custom-disabled-radio {
      background-color: rgb(120, 140, 160); border-radius: 9px; padding-inline: 21px;
    }
    .custom-radio-content { gap: 7px; }
    .custom-radio-label { font-size: 19px; color: rgb(140, 160, 180); }
  `;

  for (const order of ['before', 'after']) {
    await page.setContent('<!doctype html><html><body style="margin:0"><div id="root"></div></body></html>');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addStyleTag({ content: order === 'before' ? overrides : css });
    await page.addStyleTag({ content: order === 'before' ? css : overrides });
    await page.addScriptTag({ content: script });
    await page.getByRole('button', { name: 'Radio settings', exact: true }).press('ArrowDown');

    const metric = page.getByRole('menuitemradio', { name: 'Metric', exact: true });

    await expect(metric).toHaveClass(new RegExp(`\\b${classes.checked}\\b`));
    await expect(metric).toHaveCSS('background-color', 'rgb(120, 140, 160)');
    await expect(metric).toHaveCSS('border-radius', '9px');
    await expect(metric).toHaveCSS('padding-inline-start', '21px');
    await expect(metric.locator(`.${classes.content}`)).toHaveCSS('gap', '7px');
    await expect(metric.locator(`.${classes.label}`)).toHaveCSS('font-size', '19px');
    await expect(metric.locator(`.${classes.label}`)).toHaveCSS('color', 'rgb(140, 160, 180)');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Token radio settings', exact: true }).press('ArrowDown');

    const disabled = page.getByRole('menuitemradio', { name: 'Disabled checked choice', exact: true });

    await expect(disabled).toHaveCSS('background-color', 'rgb(120, 140, 160)');
    await expect(disabled).toHaveCSS('border-radius', '9px');
    await expect(disabled).toHaveCSS('padding-inline-start', '21px');
  }
});

test('MRI-SLOT-03/06/07 RTL reduced-motion rows retain logical geometry and generated label IDs', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 360 });
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
  await page.getByRole('button', { name: 'RTL radio settings', exact: true }).press('ArrowDown');

  const menu = page.getByTestId('rtl-radio-menu');
  const item = menu.getByRole('menuitemradio');

  await expect(item).toBeFocused();
  await expect(item).toHaveAttribute('aria-checked', 'true');
  await expect(item).toHaveAccessibleDescription('المسافة بالكيلومترات');
  await expect(menu).toHaveCSS('direction', 'rtl');
  await expect(menu).toHaveCSS('transition-duration', '0s');
  expect(await item.getAttribute('aria-labelledby')).toBeTruthy();
  expect(await item.getAttribute('aria-describedby')).toBeTruthy();

  const [root, leading, label, trailing, popup] = await Promise.all([
    item.boundingBox(),
    item.locator('[data-leading-kind]').boundingBox(),
    item.locator('[data-md3-list-primary]').boundingBox(),
    item.locator('[data-trailing-kind]').boundingBox(),
    menu.boundingBox(),
  ]);

  if (!root || !leading || !label || !trailing || !popup) {
    throw new Error('RTL radio parts require real bounding rectangles.');
  }

  expect(root.height).toBeGreaterThanOrEqual(48);
  expect(leading.x).toBeGreaterThanOrEqual(label.x + label.width - 1);
  expect(trailing.x + trailing.width).toBeLessThanOrEqual(label.x + 1);
  expect(popup.x).toBeGreaterThanOrEqual(7);
  expect(popup.y).toBeGreaterThanOrEqual(7);
  expect(popup.x + popup.width).toBeLessThanOrEqual(353);
  expect(popup.y + popup.height).toBeLessThanOrEqual(353);
  await menu.screenshot({ path: test.info().outputPath('rtl-forced-colors-checked-radio.png') });
});
