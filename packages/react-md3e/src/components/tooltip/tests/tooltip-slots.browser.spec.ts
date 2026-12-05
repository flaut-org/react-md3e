import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { build } from 'vite';
import { tooltipClasses } from '../tooltip.classes';
import { tooltipTokens } from '../tooltip.tokens';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./tooltip-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'tooltip-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'TooltipSlotsFixture' },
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

test('Tooltip plain slots retain description composition, actual primitive anatomy, geometry and refs', async ({
  page,
}) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));

  const trigger = page.getByRole('button', { name: 'Plain slot trigger', exact: true });

  await trigger.focus();

  const tooltip = page.getByRole('tooltip');

  await expect(tooltip).toBeVisible();
  await expect(tooltip).toHaveCSS('opacity', '1');
  await expect(tooltip).toHaveText('Plain slotted hint');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAccessibleDescription('Original description. Slot description. Plain slotted hint');
  await expect(trigger).toHaveAttribute('data-original-variant', 'filled');
  await expect(tooltip).toHaveAttribute('id', 'tooltip-slot-popup');
  await expect(tooltip).toHaveAttribute('data-owner-open', 'true');
  await expect(tooltip).toHaveAttribute('data-variant', 'plain');
  await expect(tooltip).toHaveCSS('outline-offset', '3px');
  await expect(page.getByTestId('tooltip-slot-popper')).toHaveAttribute('data-variant', 'plain');
  await expect(page.getByTestId('tooltip-slot-arrow')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.getByTestId('tooltip-slot-arrow')).toHaveCSS('width', '16px');
  await expect(page.getByTestId('tooltip-slot-arrow')).toHaveCSS('height', '8px');

  for (const part of ['root', 'popper', 'tooltip', 'arrow', 'body'] as const) {
    await expect(page.getByTestId(`tooltip-slot-${part}`)).toHaveAttribute('data-custom-tooltip-part', '');
    await expect(page.getByTestId(`tooltip-slot-${part}`)).toHaveClass(new RegExp(`\\b${tooltipClasses[part]}\\b`));
  }

  await expect(trigger).toHaveClass(new RegExp(`\\b${tooltipClasses.trigger}\\b`));
  await expect(trigger).toHaveClass(new RegExp(`\\b${tooltipClasses.open}\\b`));
  await expect(tooltip).toHaveClass(new RegExp(`\\b${tooltipClasses.plain}\\b`));
  await expect(tooltip).toHaveClass(new RegExp(`\\b${tooltipClasses.withArrow}\\b`));

  expect(
    await page.evaluate(() => {
      const { nodes } = window.tooltipSlotEvidence;

      return {
        sameTrigger: nodes.originalTrigger === nodes.trigger,
        allAttached: Object.values(nodes).every((node) => node?.isConnected),
        anatomy: nodes.tooltip?.parentElement === nodes.popper && nodes.popper?.parentElement === nodes.root,
      };
    }),
  ).toEqual({ sameTrigger: true, allAttached: true, anatomy: true });
  expect(await page.evaluate(() => window.tooltipSlotEvidence.events.slice(0, 2))).toEqual([
    'original-focus',
    'slot-focus',
  ]);

  const triggerBox = await trigger.boundingBox();
  const tooltipBox = await tooltip.boundingBox();

  expect(triggerBox).not.toBeNull();
  expect(tooltipBox).not.toBeNull();
  expect(tooltipBox!.y).toBeCloseTo(triggerBox!.y + triggerBox!.height + 12, 0);
  await page.screenshot({ path: test.info().outputPath('plain-slots.png') });
  await page.keyboard.press('Escape');
  await expect(tooltip).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(trigger).not.toHaveClass(new RegExp(`\\b${tooltipClasses.open}\\b`));
  expect(
    await page.evaluate(() =>
      ['root', 'popper', 'tooltip', 'arrow', 'body'].map((name) => window.tooltipSlotEvidence.nodes[name]),
    ),
  ).toEqual([null, null, null, null, null]);
  expect(await page.evaluate(() => window.tooltipSlotEvidence.states.at(-1))).toBe('plain:false:bottom:4:0');
  expect(errors).toEqual([]);
});

test('Tooltip cancellation and trigger handlers survive a strict own-prop-only Button', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Plain slot trigger', exact: true });

  await trigger.focus();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.evaluate(() => {
    window.tooltipSlotEvidence.vetoClose = true;
  });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveAttribute('data-owner-open', 'true');
  await page.evaluate(() => {
    window.tooltipSlotEvidence.vetoClose = false;
  });
  await trigger.click();
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  expect(await page.evaluate(() => window.tooltipSlotEvidence.events.slice(-2))).toEqual([
    'original-click',
    'slot-click',
  ]);
});

test('Tooltip rich slots keep dialog naming, action focus navigation and Escape restoration', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Rich slot trigger', exact: true });

  await trigger.focus();

  const tooltip = page.getByRole('dialog', { name: 'Rich slot heading' });

  await expect(tooltip).toBeVisible();
  await expect(tooltip).toHaveCSS('opacity', '1');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-controls', 'rich-slot-popup');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
  await expect(tooltip).toHaveAttribute('aria-labelledby', 'custom-rich-headline');
  await expect(tooltip).not.toHaveAttribute('aria-modal', 'true');
  await expect(tooltip.getByTestId('rich-slot-headline')).toHaveJSProperty('tagName', 'H2');
  await expect(tooltip.getByTestId('rich-slot-body')).toHaveJSProperty('tagName', 'SECTION');
  await expect(tooltip.getByTestId('rich-slot-actions')).toHaveJSProperty('tagName', 'FOOTER');

  for (const part of ['headline', 'body', 'actions'] as const) {
    await expect(tooltip.getByTestId(`rich-slot-${part}`)).toHaveClass(new RegExp(`\\b${tooltipClasses[part]}\\b`));
  }

  await expect(tooltip).toHaveClass(new RegExp(`\\b${tooltipClasses.rich}\\b`));
  await trigger.press('Tab');

  const action = tooltip.getByRole('button', { name: 'Review details' });

  await expect(action).toBeFocused();
  await action.press('Enter');
  expect(await page.evaluate(() => window.tooltipSlotEvidence.events.at(-1))).toBe('action');
  await expect(tooltip).toBeVisible();
  await page.screenshot({ path: test.info().outputPath('rich-slots.png') });
  await page.keyboard.press('Escape');
  await expect(tooltip).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(
    await page.evaluate(() =>
      ['richTooltip', 'headline', 'actions'].map((name) => window.tooltipSlotEvidence.nodes[name]),
    ),
  ).toEqual([null, null, null]);
});

test('Tooltip default, empty, disabled and persistent states retain public behavior', async ({ page }) => {
  await page.getByRole('button', { name: 'Empty slot trigger', exact: true }).focus();
  await expect(page.getByRole('button', { name: 'Empty slot trigger', exact: true })).not.toHaveAttribute(
    'aria-describedby',
  );
  await page.getByRole('button', { name: 'Disabled slot trigger', exact: true }).focus();
  await expect(page.getByRole('button', { name: 'Disabled slot trigger', exact: true })).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Disabled slot trigger', exact: true })).toHaveClass(
    new RegExp(`\\b${tooltipClasses.disabled}\\b`),
  );
  await expect(page.getByRole('button', { name: 'Disabled slot trigger', exact: true })).toHaveAttribute(
    'aria-describedby',
    'original-description',
  );
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await page.getByRole('button', { name: 'Zero slot trigger', exact: true }).focus();
  await expect(page.getByRole('tooltip')).toHaveText('0');
  await expect(page.getByRole('button', { name: 'Zero slot trigger', exact: true })).toHaveAccessibleDescription(
    'Original description. 0',
  );
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await page.getByRole('button', { name: 'Default slot trigger', exact: true }).focus();

  const defaultTooltip = page.getByRole('tooltip');

  await expect(defaultTooltip).toHaveText('Default anatomy');
  await expect(defaultTooltip).toHaveJSProperty('tagName', 'DIV');
  await expect(defaultTooltip.locator('[data-md3-tooltip-body]')).toHaveJSProperty('tagName', 'DIV');
  await expect(defaultTooltip.locator('[aria-hidden=true]')).toHaveCount(0);
  await expect(defaultTooltip.locator('..')).toHaveJSProperty('tagName', 'DIV');
  await page.keyboard.press('Escape');
  await expect(defaultTooltip).toHaveCount(0);

  const persistent = page.getByRole('button', { name: 'Persistent slot trigger', exact: true });

  await persistent.hover();
  await expect(page.getByRole('dialog', { name: 'Persistent details' })).toHaveCount(0);
  await persistent.click();
  await expect(page.getByRole('dialog', { name: 'Persistent details' })).toBeVisible();
  await expect(persistent).toHaveClass(new RegExp(`\\b${tooltipClasses.persistent}\\b`));
  await page.getByRole('heading', { level: 1 }).hover();
  await expect(page.getByRole('dialog', { name: 'Persistent details' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Persistent details' })).toHaveCount(0);
});

test('Tooltip tokens inherit through actual portal ancestry and retain rich-specific precedence', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Plain slot trigger', exact: true });

  await trigger.focus();

  const tooltip = page.getByRole('tooltip');
  const arrow = page.getByTestId('tooltip-slot-arrow');

  await expect(tooltip).toHaveCSS('opacity', '1');

  const originalBackground = await tooltip.evaluate((element) => getComputedStyle(element).backgroundColor);

  await trigger.evaluate(
    (element, token) => element.style.setProperty(token, 'rgb(3, 17, 29)'),
    tooltipTokens.containerColor,
  );
  await expect(tooltip).toHaveCSS('background-color', originalBackground);
  await page.getByTestId('tooltip-theme').evaluate((element, tokens) => {
    element.style.setProperty(tokens.containerColor, 'rgb(14, 38, 62)');
    element.style.setProperty(tokens.padding, '13px 17px');
    element.style.setProperty(tokens.fontSize, '19px');
    element.style.setProperty(tokens.minHeight, '44px');
  }, tooltipTokens);
  await expect(tooltip).toHaveCSS('background-color', 'rgb(14, 38, 62)');
  await expect(arrow).toHaveCSS('background-color', 'rgb(14, 38, 62)');
  await expect(tooltip).toHaveCSS('padding', '13px 17px');
  await expect(tooltip).toHaveCSS('font-size', '19px');
  await expect(tooltip).toHaveCSS('min-height', '44px');
  await page.keyboard.press('Escape');
  await expect(tooltip).toHaveCount(0);
  await page.getByRole('button', { name: 'Rich slot trigger', exact: true }).focus();

  const rich = page.getByRole('dialog', { name: 'Rich slot heading' });
  const richArrow = rich.locator(`.${tooltipClasses.arrow}`);

  await expect(rich).toHaveCSS('background-color', 'rgb(14, 38, 62)');
  await expect(richArrow).toHaveCSS('background-color', 'rgb(14, 38, 62)');
  await expect(rich).toHaveCSS('padding', '13px 17px');
  await page.getByTestId('tooltip-theme').evaluate((element, tokens) => {
    element.style.setProperty(tokens.richContainerColor, 'rgb(26, 52, 78)');
    element.style.setProperty(tokens.richPadding, '21px 23px');
    element.style.setProperty(tokens.actionsGap, '12px');
    element.style.setProperty(tokens.actionsSpacing, '24px');
  }, tooltipTokens);
  await expect(rich).toHaveCSS('background-color', 'rgb(26, 52, 78)');
  await expect(richArrow).toHaveCSS('background-color', 'rgb(26, 52, 78)');
  await expect(rich).toHaveCSS('padding', '21px 23px');
  await expect(rich.getByTestId('rich-slot-actions')).toHaveCSS('gap', '12px');
  await expect(rich.getByTestId('rich-slot-actions')).toHaveCSS('margin-top', '24px');
});

test('Tooltip classes reach registered replacement native roots and resolved noninteractive state', async ({
  page,
}) => {
  const trigger = page.getByRole('button', { name: 'Registered slot trigger', exact: true });

  await trigger.focus();

  const popup = page.getByRole('dialog', { name: 'Registered rich heading' });

  await expect(popup).toBeVisible();
  await expect(trigger).toHaveClass(/\boriginal-registered-trigger\b/);
  await expect(trigger).toHaveClass(/\bregistered-trigger\b/);
  await expect(trigger).toHaveClass(new RegExp(`\\b${tooltipClasses.trigger}\\b`));

  for (const part of ['root', 'popper', 'tooltip', 'arrow', 'headline', 'body', 'actions'] as const) {
    const nativePart = page.getByTestId(`registered-${part}`);

    await expect(nativePart).toHaveClass(new RegExp(`\\b${tooltipClasses[part]}\\b`));
    await expect(nativePart).toHaveClass(new RegExp(`\\bregistered-${part}\\b`));
    await expect(nativePart).toHaveJSProperty('tagName', 'DIV');
  }

  expect(await popup.evaluate((element) => element.parentElement?.parentElement?.dataset.testid)).toBe(
    'registered-root',
  );
  await trigger.press('Tab');
  await expect(popup.getByRole('link', { name: 'Registered details' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(popup).toHaveCount(0);

  const noninteractive = page.getByRole('button', { name: 'Noninteractive slot trigger', exact: true });

  await noninteractive.focus();
  await expect(page.getByRole('tooltip')).toHaveClass(new RegExp(`\\b${tooltipClasses.noninteractive}\\b`));
  await expect(page.getByRole('tooltip')).toHaveCSS('pointer-events', 'none');
  await expect(noninteractive).toHaveClass(new RegExp(`\\b${tooltipClasses.noninteractive}\\b`));
});

test('Tooltip rich replacement fits a narrow viewport and retains reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Rich slot trigger', exact: true }).focus();

  const tooltip = page.getByRole('dialog', { name: 'Rich slot heading' });

  await expect(tooltip).toBeVisible();
  await expect(tooltip).toHaveCSS('transition-duration', '0s');

  const box = await tooltip.boundingBox();

  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(7);
  expect(box!.x + box!.width).toBeLessThanOrEqual(313);
  expect(box!.y).toBeGreaterThanOrEqual(7);
  expect(box!.y + box!.height).toBeLessThanOrEqual(473);
  await tooltip.getByRole('button', { name: 'Review details' }).click();
  await expect(tooltip).toBeVisible();
  await page.screenshot({ path: test.info().outputPath('narrow-rich-slots.png') });
});

test.describe('Tooltip touch slot composition', () => {
  test.use({ hasTouch: true });

  test('Tooltip Button slots retain long press, click suppression and reachable rich actions', async ({ page }) => {
    const session = await page.context().newCDPSession(page);
    const trigger = page.getByRole('button', { name: 'Plain slot trigger', exact: true });
    const box = await trigger.boundingBox();

    expect(box).not.toBeNull();
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 }],
    });
    await expect(page.getByRole('tooltip')).toBeVisible();
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(page.getByRole('tooltip')).toBeVisible();
    expect(
      await page.evaluate(() => window.tooltipSlotEvidence.events.filter((event) => event.endsWith('click'))),
    ).toEqual([]);
    await expect(page.getByRole('tooltip')).toHaveCount(0);

    const richTrigger = page.getByRole('button', { name: 'Rich slot trigger', exact: true });
    const richBox = await richTrigger.boundingBox();

    expect(richBox).not.toBeNull();
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: richBox!.x + richBox!.width / 2, y: richBox!.y + richBox!.height / 2 }],
    });

    const rich = page.getByRole('dialog', { name: 'Rich slot heading' });

    await expect(rich).toBeVisible();
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await rich.getByRole('button', { name: 'Review details' }).tap();
    await expect(rich).toBeVisible();
    expect(await page.evaluate(() => window.tooltipSlotEvidence.events.at(-1))).toBe('action');
    await session.detach();
  });
});
