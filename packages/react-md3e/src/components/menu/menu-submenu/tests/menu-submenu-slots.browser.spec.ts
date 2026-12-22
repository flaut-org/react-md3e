import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { build } from 'vite';
import { readCss } from '../../../../../tests/browser/css-assets';
import { menuClasses } from '../../menu.classes';
import { menuSubmenuClasses as classes } from '../menu-submenu.classes';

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
  }

  css = readCss(new URL('../../../../../dist/menu.css', import.meta.url));

  expect(script).not.toBe('');
  expect(css).not.toBe('');
});

async function mount(page: Page, direction: 'ltr' | 'rtl' = 'ltr', scenario = 'default') {
  await page.setContent(
    `<!doctype html><html><body dir="${direction}" style="margin:0" data-submenu-case="${scenario}"><div id="root"></div></body></html>`,
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
}

test('MS-CSS-03/04 actual default and registered native triggers retain stable classes and live primitive disabled state', async ({
  page,
}) => {
  await mount(page, 'ltr', 'native-disabled');

  for (const [label, id, tag] of [
    ['Default export', 'native-submenu-default', 'DIV'],
    ['Registered export', 'native-submenu-registered', 'SECTION'],
  ] as const) {
    const native = page.getByRole('menuitem', { name: label, exact: true });

    await expect(native).toHaveJSProperty('tagName', tag);
    await expect(native).toHaveAttribute('id', id);
    await expect(native).toHaveAttribute('role', 'menuitem');
    await expect(native).toHaveAttribute('aria-disabled', 'true');
    await expect(native).toHaveClass(new RegExp(classes.trigger));
    await expect(native).toHaveClass(new RegExp(classes.disabled));
    await expect(native).toHaveClass(/consumer-trigger/);

    for (const key of [
      'content',
      'leadingIcon',
      'label',
      'trailing',
      'arrow',
      'text',
      'labelContainer',
      'trailingContainer',
    ] as const) {
      await expect(native.locator(`.${classes[key]}`)).toHaveCount(1);
    }

    expect(await native.evaluate((node) => node.outerHTML)).not.toMatch(/slotProps=|ownerState=/);
  }
});

test('MS-G1/L1/I1 registered submenu slots retain keyboard entry, naming, aliases and primitive relationships', async ({
  page,
}) => {
  await mount(page);

  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.getByRole('button', { name: 'Submenu commands', exact: true }).press('ArrowDown');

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
  await expect(trigger).toHaveClass(new RegExp(`\\b${classes.trigger}\\b`));
  await expect(trigger).toHaveClass(/consumer-trigger/);

  for (const name of [
    'content',
    'leadingIcon',
    'label',
    'trailing',
    'arrow',
    'text',
    'labelContainer',
    'trailingContainer',
  ] as const) {
    await expect(trigger.locator(`.${classes[name]}`)).toHaveCount(1);
  }

  const unavailable = page.getByRole('menuitem', { name: 'Unavailable export', exact: true });

  await expect(unavailable).toHaveClass(new RegExp(`\\b${classes.trigger}\\b`));
  await expect(unavailable).toHaveClass(new RegExp(`\\b${classes.disabled}\\b`));
  await expect(unavailable).toHaveAttribute('aria-disabled', 'true');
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
  await expect(popup).toHaveClass(new RegExp(`\\b${classes.paper}\\b`));
  await expect(popup).toHaveClass(new RegExp(`\\b${classes.list}\\b`));
  await expect(popup).toHaveClass(new RegExp(`\\b${menuClasses.paper}\\b`));
  await expect(trigger).toHaveAttribute('aria-controls', 'list-id');
  await expect(page.getByRole('menuitem', { name: 'PDF document' })).toBeFocused();
  await expect(page.getByTestId('submenu-root')).toHaveAttribute('data-custom-root', '');
  await expect(page.getByTestId('submenu-positioner')).toHaveAttribute('data-custom-root', '');
  await expect(page.getByTestId('submenu-backdrop')).toBeAttached();

  for (const name of ['root', 'positioner', 'backdrop'] as const) {
    await expect(page.getByTestId(`submenu-${name}`)).toHaveClass(new RegExp(`\\b${classes[name]}\\b`));
  }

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

test('MS-CSS-01/02/03/04 inherited trigger tokens, disabled precedence and physical popup scope remain honest', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await mount(page);
  await page.getByRole('button', { name: 'Token submenu commands', exact: true }).press('ArrowDown');

  const general = page.getByRole('menuitem', { name: 'General export', exact: true });
  const specific = page.getByRole('menuitem', { name: 'Specific arrow export', exact: true });
  const disabled = page.getByRole('menuitem', { name: 'Disabled export', exact: true });

  for (const trigger of [general, specific, disabled]) {
    await expect(trigger).toHaveCSS('min-height', '62px');
    await expect(trigger).toHaveCSS('padding-block-start', '11px');
    await expect(trigger).toHaveCSS('padding-inline-start', '19px');
    await expect(trigger).toHaveCSS('border-radius', '22px');
    await expect(trigger.locator(`.${classes.content}`)).toHaveCSS('gap', '17px');
    await expect(trigger.locator(`.${classes.labelContainer}`)).toHaveCSS('font-size', '17px');
    await expect(trigger.locator(`.${classes.labelContainer}`)).toHaveCSS('line-height', '23px');
    await expect(trigger).toHaveCSS('transition-duration', '0s');
  }

  await expect(general).toHaveCSS('background-color', 'rgb(20, 40, 60)');
  await expect(general.locator(`.${classes.label}`)).toHaveCSS('color', 'rgb(60, 80, 100)');
  await expect(general.locator(`.${classes.leadingIcon}`)).toHaveCSS('color', 'rgb(70, 90, 110)');
  await expect(general.locator(`.${classes.trailing}`)).toHaveCSS('color', 'rgb(90, 110, 130)');
  await expect(general.locator(`.${classes.leadingIcon}`)).toHaveCSS('width', '20px');
  await expect(general.locator(`.${classes.arrow}`)).toHaveCSS('width', '20px');
  await expect(specific.locator(`.${classes.leadingIcon}`)).toHaveCSS('width', '26px');
  await expect(specific.locator(`.${classes.arrow}`)).toHaveCSS('width', '30px');
  await expect(disabled).toHaveClass(new RegExp(`\\b${classes.disabled}\\b`));
  await expect(disabled).toHaveCSS('background-color', 'rgb(40, 60, 80)');
  await expect(disabled.locator(`.${classes.label}`)).toHaveCSS('color', 'rgb(110, 130, 150)');
  await expect(disabled.locator(`.${classes.leadingIcon}`)).toHaveCSS('color', 'rgb(120, 140, 160)');
  await expect(disabled.locator(`.${classes.trailing}`)).toHaveCSS('color', 'rgb(130, 150, 170)');
  await disabled.press('ArrowRight');
  await expect(disabled).toHaveAttribute('aria-expanded', 'false');
  await general.press('ArrowRight');

  const popup = page.getByTestId('token-submenu-popup');

  await expect(popup).toBeVisible();
  await expect(popup).toHaveCSS('background-color', 'rgb(200, 210, 220)');
  await expect(general).toHaveCSS('background-color', 'rgb(20, 40, 60)');
  await expect(page.locator(`.${classes.root}`).filter({ has: popup }).locator(`.${classes.backdrop}`)).toHaveCount(0);
});

test('MS-CSS-04 ordinary trigger and arrow classes override the library in either stylesheet order', async ({
  page,
}) => {
  const overrides = `
    .consumer-trigger, .consumer-disabled-trigger {
      background-color: rgb(120, 140, 160); border-radius: 9px; padding-inline: 21px;
    }
    .consumer-trigger .${classes.label} { font-size: 19px; color: rgb(140, 160, 180); }
    .consumer-trigger .${classes.arrow} { width: 29px; height: 29px; fill: rgb(100, 120, 140); }
  `;

  for (const order of ['before', 'after']) {
    await page.setContent('<!doctype html><html><body style="margin:0"><div id="root"></div></body></html>');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addStyleTag({ content: order === 'before' ? overrides : css });
    await page.addStyleTag({ content: order === 'before' ? css : overrides });
    await page.addScriptTag({ content: script });
    await page.getByRole('button', { name: 'Submenu commands', exact: true }).press('ArrowDown');

    const trigger = page.getByRole('menuitem', { name: 'Export', exact: true });

    await expect(trigger).toHaveCSS('background-color', 'rgb(120, 140, 160)');
    await expect(trigger).toHaveCSS('border-radius', '9px');
    await expect(trigger).toHaveCSS('padding-inline-start', '21px');
    await expect(trigger.locator(`.${classes.label}`)).toHaveCSS('font-size', '19px');
    await expect(trigger.locator(`.${classes.label}`)).toHaveCSS('color', 'rgb(140, 160, 180)');
    await expect(trigger.locator(`.${classes.arrow}`)).toHaveCSS('width', '29px');
    await expect(trigger.locator(`.${classes.arrow}`)).toHaveCSS('fill', 'rgb(100, 120, 140)');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Token submenu commands', exact: true }).press('ArrowDown');

    const disabled = page.getByRole('menuitem', { name: 'Disabled export', exact: true });

    await expect(disabled).toHaveCSS('background-color', 'rgb(120, 140, 160)');
    await expect(disabled).toHaveCSS('border-radius', '9px');
    await expect(disabled).toHaveCSS('padding-inline-start', '21px');
  }
});

test('MS-S1/I1 accepted open callbacks follow keyboard entry/exit and cancelled requests remain closed', async ({
  page,
}) => {
  await mount(page);
  await page.getByRole('button', { name: 'Submenu commands', exact: true }).press('ArrowDown');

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
  await page.getByRole('button', { name: 'Submenu commands', exact: true }).press('ArrowDown');
  await expect(trigger).toBeFocused();
  await trigger.press('ArrowRight');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toHaveAttribute('data-current-open', 'false');
  await expect(page.getByTestId('submenu-arrow')).toHaveAttribute('data-open', 'false');
  await expect(page.getByTestId('submenu-popup')).not.toBeVisible();
});

test('[MS-149] one canceled hover stays closed and a later keyboard request can open', async ({ page }) => {
  await page.clock.install();
  await mount(page, 'ltr', 'cancel-hover');
  await page.getByRole('button', { name: 'Submenu commands', exact: true }).click();

  const trigger = page.getByRole('menuitem', { name: 'Export', exact: true });
  const log = page.locator('output');
  const hover = 'mousemove #0 trusted=true prevented=false->true';

  await trigger.hover();
  await page.clock.runFor(500);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByTestId('submenu-popup')).not.toBeVisible();
  await expect(log).toHaveText(hover);

  await trigger.press('ArrowRight');
  await expect(page.getByRole('menuitem', { name: 'PDF document' })).toBeFocused();
  await expect(log).toHaveText(`${hover} keydown #1 trusted=true prevented=true->true`);
});

test('MS-X1 inherited RTL direction retains matching arrow direction, keyboard entry and focus return', async ({
  page,
}) => {
  await mount(page, 'rtl');
  await page.getByRole('button', { name: 'Submenu commands', exact: true }).press('ArrowDown');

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
