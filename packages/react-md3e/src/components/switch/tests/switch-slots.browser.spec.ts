import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { build } from 'vite';
import { switchClasses } from '../switch.classes';
import { switchTokens } from '../switch.tokens';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./switch-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';
const errors: string[] = [];

async function settle(root: Locator) {
  await expect
    .poll(() =>
      root.evaluate(
        (node) => node.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length,
      ),
    )
    .toBe(0);
}

async function drag(page: Page, root: Locator, distance: number) {
  const box = await root.boundingBox();

  if (!box) {
    throw new Error('A switch drag requires visible hit bounds.');
  }

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + distance, box.y + box.height / 2, { steps: 5 });
  await page.mouse.up();
}

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'switch-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'SwitchSlotsFixture' },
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
    '<!doctype html><html lang="en"><head><title>Switch slots</title></head><body style="margin:0"><div id="root"></div></body></html>',
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
  await expect(page.getByRole('switch', { name: 'Slotted setting' })).toBeVisible();
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

test('SW-SLOT-01 four replacements retain default anatomy, geometry and exact native prop targets', async ({
  page,
}) => {
  const root = page.getByRole('switch', { name: 'Slotted setting' });
  const track = root.locator('[data-md3-switch-track]');
  const base = root.locator('[data-md3-switch-position]');
  const thumb = base.locator('[data-md3-switch-handle]');

  await expect(root).toHaveAttribute('id', 'slotted-root');
  await expect(root).toHaveAttribute('data-replacement-root', '');
  await expect(root).toHaveAttribute('data-md3-switch', '');
  await expect(root).toHaveAttribute('data-owner-state', 'false:false:false:false:false:false');
  await expect(root).not.toHaveAttribute('data-checked');
  await expect(root).not.toHaveAttribute('data-disabled');
  await expect(root).not.toHaveAttribute('aria-disabled');
  await expect(root).not.toHaveAttribute('aria-readonly');
  await expect(root).not.toHaveAttribute('aria-required');
  await expect(root).toHaveClass(/custom-root/);
  await expect(root).toHaveClass(new RegExp(`\\b${switchClasses.root}\\b`));
  await expect(root).toHaveCSS('outline-offset', '7px');
  await expect(track).toHaveClass(/custom-track/);
  await expect(track).toHaveClass(new RegExp(`\\b${switchClasses.track}\\b`));
  await expect(track).toHaveAttribute('data-replacement-track', '');
  await expect(track).toHaveAttribute('aria-hidden', 'true');
  await expect(track).toHaveAttribute('title', 'Track');
  await expect(base).toHaveClass(/custom-base/);
  await expect(base).toHaveClass(new RegExp(`\\b${switchClasses.switchBase}\\b`));
  await expect(base).toHaveAttribute('data-replacement-base', '');
  await expect(base).toHaveAttribute('aria-hidden', 'true');
  await expect(thumb).toHaveClass(/custom-thumb/);
  await expect(thumb).toHaveClass(new RegExp(`\\b${switchClasses.thumb}\\b`));
  await expect(thumb).toHaveAttribute('data-replacement-thumb', '');
  await expect(thumb).not.toHaveAttribute('data-checked');
  await expect(thumb).toHaveAttribute('data-has-icon', 'false');
  await expect(root.locator(':scope > span')).toHaveCount(2);
  await expect(base.locator(':scope > span')).toHaveCount(2);
  await expect(base.locator(`:scope > .${switchClasses.ripple}`)).toHaveCount(1);
  await expect(base.locator(`.${switchClasses.icon}`)).toHaveCount(0);
  await expect(root.locator('input')).toHaveCount(0);
  await expect(page.locator('input[type="checkbox"]')).toHaveCount(7);
  expect(await root.evaluate((node) => node.nextElementSibling?.id)).toBe('slotted-input');
  await expect(root).toHaveCSS('width', '52px');
  await expect(root).toHaveCSS('height', '48px');
  await expect(track).toHaveCSS('width', '52px');
  await expect(track).toHaveCSS('height', '32px');
  await expect(base).toHaveCSS('width', '40px');
  await expect(thumb).toHaveCSS('width', '16px');
  await expect(page.getByTestId('default-switch')).toHaveCSS('width', '52px');
  expect(
    await track.evaluate((node) => node.getBoundingClientRect().y - node.parentElement!.getBoundingClientRect().y),
  ).toBeCloseTo(8);
  await page.screenshot({ path: test.info().outputPath('default-and-custom-unchecked.png'), fullPage: true });
});

test('SW-SLOT-05 owner state, native handlers, keyboard, controlled state and veto retain the primitive', async ({
  page,
}) => {
  const root = page.getByRole('switch', { name: 'Slotted setting' });

  await root.click();
  await expect(root).toBeChecked();
  await expect(root).toHaveAttribute('data-owner-state', 'true:false:false:false:false:true');
  await expect(page.locator('#slotted-input')).toBeChecked();
  await expect(root.locator('[data-md3-switch-handle]')).toHaveAttribute('data-has-icon', 'true');
  await expect(root.locator('[data-md3-switch-handle] svg')).toHaveCount(1);
  await expect(root.locator(`.${switchClasses.thumb} > .${switchClasses.icon} > svg`)).toHaveCount(1);
  expect(await page.evaluate(() => window.switchSlotEvidence.events)).toEqual(['root-click:false', 'change:true:true']);
  await root.focus();
  await page.keyboard.press('Space');
  await expect(root).not.toBeChecked();
  await page.keyboard.press('Enter');
  await expect(root).toBeChecked();
  expect(
    await page.evaluate(() => window.switchSlotEvidence.events.filter((event) => event.startsWith('change:'))),
  ).toEqual(['change:true:true', 'change:false:true', 'change:true:true']);
  await page.evaluate(() => {
    window.switchSlotEvidence.veto = true;
  });
  await root.click();
  await expect(root).toBeChecked();
  await expect(root).toHaveAttribute('data-owner-state', 'true:false:false:false:false:true');
  await expect(page.locator('#slotted-input')).toBeChecked();

  const fixed = page.getByRole('switch', { name: 'Fixed controlled setting' });

  await fixed.click();
  await expect(fixed).not.toBeChecked();
  await fixed.press('Space');
  await expect(fixed).not.toBeChecked();
  await expect(page.locator('#fixed-input')).not.toBeChecked();
  expect(
    await page.evaluate(() => window.switchSlotEvidence.events.filter((event) => event.startsWith('fixed-change:'))),
  ).toEqual(['fixed-change:true', 'fixed-change:true']);
});

test('SW-SLOT-06 native input routes preserve labels, own precedence, external forms and merged ref cleanup', async ({
  page,
}) => {
  const root = page.getByRole('switch', { name: 'Slotted setting' });
  const input = page.locator('#slotted-input');

  await expect(input).toHaveAttribute('name', 'own-name');
  await expect(input).toHaveAttribute('value', 'own-value');
  await expect(input).toHaveAttribute('form', 'own-form');
  await expect(input).not.toBeDisabled();
  await expect(input).not.toHaveAttribute('required');
  expect(
    await page.evaluate(() => {
      const { nodes } = window.switchSlotEvidence;

      return {
        sameInput: nodes.inputOwn === nodes.inputSlot,
        allAttached: Object.values(nodes).every((node) => node?.isConnected),
      };
    }),
  ).toEqual({ sameInput: true, allAttached: true });
  expect(await page.locator('#own-form').evaluate((node) => (node as HTMLFormElement).checkValidity())).toBe(false);
  await page.getByText('Explicit native label', { exact: true }).click();
  await expect(root).toBeChecked();
  await page.getByRole('switch', { name: 'Native route', exact: true }).click();
  expect(await page.locator('#own-form').evaluate((node) => (node as HTMLFormElement).checkValidity())).toBe(true);
  expect(
    await page.locator('#own-form').evaluate((node) => Object.fromEntries(new FormData(node as HTMLFormElement))),
  ).toEqual({ 'own-name': 'own-value', 'native-route': 'yes', 'readonly': 'locked' });
  await input.evaluate((node) => (node as HTMLInputElement).click());
  await expect(root).not.toBeChecked();
  expect(
    await page.evaluate(() => window.switchSlotEvidence.events.filter((event) => event.startsWith('change:'))),
  ).toEqual(['change:true:true', 'change:false:true']);
  await page.getByRole('button', { name: 'Toggle custom switch' }).click();
  expect(await page.evaluate(() => window.switchSlotEvidence.nodes)).toEqual({
    root: null,
    switchBase: null,
    thumb: null,
    track: null,
    inputOwn: null,
    inputSlot: null,
  });
  expect(await page.evaluate(() => window.switchSlotEvidence.cleanups)).toEqual({
    root: 1,
    switchBase: 1,
    thumb: 1,
    track: 1,
    inputOwn: 1,
    inputSlot: 1,
  });
});

test('SW-SLOT-05 disabled and readOnly input routes cannot be bypassed through visible native slots', async ({
  page,
}) => {
  const disabled = page.getByRole('switch', { name: 'Disabled native route' });
  const readOnly = page.getByRole('switch', { name: 'Read-only native route' });

  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveAttribute('tabindex', '-1');
  await expect(page.locator('#disabled-input')).toBeDisabled();
  await disabled.evaluate((node) => (node as HTMLElement).click());
  await expect(disabled).toBeChecked();
  await readOnly.click();
  await readOnly.press('Space');
  await drag(page, readOnly, -20);
  await expect(readOnly).toBeChecked();
  await expect(readOnly).toHaveAttribute('aria-readonly', 'true');
  await expect(readOnly.locator('[data-md3-ripple-ink]')).toHaveCount(0);
});

test('SW-SLOT-06 replacement-root dragging commits once and logical RTL survives reduced motion', async ({ page }) => {
  const root = page.getByRole('switch', { name: 'Slotted setting' });
  const rtl = page.getByRole('switch', { name: 'RTL setting' });

  await drag(page, root, 14);
  await expect(root).toBeChecked();
  await settle(root);
  await expect(root.locator('[data-md3-switch-position]')).toHaveCSS('inset-inline-start', '16px');
  expect(
    await page.evaluate(() => window.switchSlotEvidence.events.filter((event) => event.startsWith('change:'))),
  ).toEqual(['change:true:true']);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 760 });
  await drag(page, rtl, -20);
  await expect(rtl).toBeChecked();
  await expect(rtl.locator('[data-md3-switch-position]')).toHaveCSS('inset-inline-start', '16px');
  await expect(rtl.locator('[data-md3-switch-position]')).toHaveCSS('transition-duration', '0s');
  await drag(page, rtl, 20);
  await expect(rtl).not.toBeChecked();
  await page.screenshot({ path: test.info().outputPath('compact-rtl-reduced.png'), fullPage: true });
});

test('SW-SLOT-07 custom visual parts preserve switch names and automated accessibility', async ({ page }) => {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

  expect(result.violations).toEqual([]);
  await expect(page.getByRole('switch')).toHaveCount(7);
  await expect(page.getByRole('checkbox')).toHaveCount(0);
});

test('SW-SLOT-09 explicit root names override synthesized native labels with aria-labelledby precedence', async ({
  page,
}) => {
  const explicitLabel = page.getByRole('switch', { name: 'Slotted setting', exact: true });
  const explicitLabelledBy = page.getByRole('switch', { name: 'Labelled by wins', exact: true });

  await expect(explicitLabel).toHaveAttribute('aria-label', 'Slotted setting');
  await expect(explicitLabel).not.toHaveAttribute('aria-labelledby');
  await expect(explicitLabelledBy).toHaveAttribute('aria-label', 'Ignored root label');
  await expect(explicitLabelledBy).toHaveAttribute('aria-labelledby', 'explicit-switch-name');
  await expect(page.getByRole('switch', { name: 'Explicit native label', exact: true })).toHaveCount(0);
  await expect(page.getByRole('switch', { name: 'Second native label', exact: true })).toHaveCount(0);
  await expect(page.getByRole('switch', { name: 'Ignored root label', exact: true })).toHaveCount(0);
  await page.getByText('Explicit native label', { exact: true }).click();
  await expect(explicitLabel).toBeChecked();
  await page.getByText('Second native label', { exact: true }).click();
  await expect(explicitLabelledBy).toBeChecked();
});

test('SW-CSS-04/07 inherited general controls survive state changes, disabled precedence and ordinary classes', async ({
  page,
}) => {
  const root = page.getByRole('switch', { name: 'Slotted setting' });
  const track = root.locator(`.${switchClasses.track}`);
  const thumb = root.locator(`.${switchClasses.thumb}`);
  const base = root.locator(`.${switchClasses.switchBase}`);
  const disabled = page.getByRole('switch', { name: 'Disabled native route' });
  const general = {
    [switchTokens.trackColor]: 'rgb(11, 22, 33)',
    [switchTokens.trackOutlineColor]: 'rgb(100, 111, 122)',
    [switchTokens.thumbColor]: 'rgb(44, 55, 66)',
    [switchTokens.iconColor]: 'rgb(77, 88, 99)',
    [switchTokens.stateLayerColor]: 'rgb(123, 134, 145)',
    [switchTokens.stateLayerOpacity]: '0.23',
    [switchTokens.trackOutlineWidth]: '3px',
    [switchTokens.trackBorderRadius]: '9px',
    [switchTokens.thumbBorderRadius]: '7px',
    [switchTokens.iconSize]: '12px',
    [switchTokens.focusOutlineColor]: 'rgb(146, 157, 168)',
    [switchTokens.focusOutlineWidth]: '4px',
    [switchTokens.focusOutlineOffset]: '3px',
  };

  await root.evaluate((node, controls) => {
    for (const [name, value] of Object.entries(controls)) {
      node.parentElement!.style.setProperty(name, value);
    }
  }, general);

  const expectGeneral = async () => {
    await settle(root);
    await expect(track).toHaveCSS('background-color', general[switchTokens.trackColor]);
    await expect(track).toHaveCSS('border-color', general[switchTokens.trackOutlineColor]);
    await expect(thumb).toHaveCSS('background-color', general[switchTokens.thumbColor]);
    await expect(thumb).toHaveCSS('color', general[switchTokens.iconColor]);
    await expect(root).toHaveCSS('color', general[switchTokens.stateLayerColor]);
  };

  await page.mouse.move(0, 0);
  await expectGeneral();
  await root.hover();
  await expectGeneral();
  await root.focus();
  await page.keyboard.press('ArrowRight');
  await expectGeneral();
  await expect(base).toHaveCSS('outline-color', general[switchTokens.focusOutlineColor]);
  await expect(base).toHaveCSS('outline-width', '4px');
  await expect(base).toHaveCSS('outline-offset', '3px');
  expect(await base.evaluate((node) => getComputedStyle(node, '::before').opacity)).toBe('0.23');
  await page.mouse.down();
  await expectGeneral();
  await expect(thumb).toHaveCSS('width', '28px');
  await page.mouse.up();
  await expect(root).toBeChecked();
  await expectGeneral();
  await expect(root.locator(`.${switchClasses.icon}`)).toHaveCSS('width', '12px');
  await expect(track).toHaveCSS('border-width', '3px');
  await expect(track).toHaveCSS('border-radius', '9px');
  await expect(thumb).toHaveCSS('border-radius', '7px');
  await expect(disabled.locator(`.${switchClasses.track}`)).toHaveCSS(
    'background-color',
    general[switchTokens.trackColor],
  );
  await expect(disabled.locator(`.${switchClasses.thumb}`)).toHaveCSS(
    'background-color',
    general[switchTokens.thumbColor],
  );

  await disabled.evaluate(
    (node, controls) => {
      for (const [name, value] of Object.entries(controls)) {
        node.style.setProperty(name, value);
      }
    },
    {
      [switchTokens.checkedTrackColor]: 'rgb(200, 10, 10)',
      [switchTokens.checkedThumbColor]: 'rgb(210, 20, 20)',
      [switchTokens.disabledTrackColor]: 'rgb(10, 30, 200)',
      [switchTokens.disabledThumbColor]: 'rgb(20, 40, 210)',
    },
  );
  await settle(disabled);
  await expect(disabled.locator(`.${switchClasses.track}`)).toHaveCSS('background-color', 'rgb(10, 30, 200)');
  await expect(disabled.locator(`.${switchClasses.thumb}`)).toHaveCSS('background-color', 'rgb(20, 40, 210)');

  for (const beforeLibrary of [true, false]) {
    const override = await page.addStyleTag({
      content: '.custom-track { background-color: rgb(1, 2, 3); } .custom-thumb { background-color: rgb(4, 5, 6); }',
    });

    if (beforeLibrary) {
      await override.evaluate((node) => document.head.prepend(node));
    }

    await settle(root);
    await expect(track).toHaveCSS('background-color', 'rgb(1, 2, 3)');
    await expect(thumb).toHaveCSS('background-color', 'rgb(4, 5, 6)');
    await override.evaluate((node) => node.parentNode?.removeChild(node));
  }
});
