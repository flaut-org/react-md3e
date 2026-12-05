import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { build } from 'vite';
import { readCss } from '../../../../tests/browser/css-assets';
import { waitForOverlayEntry } from '../../../../tests/browser/ui-quality/assertions';
import { popoverClasses } from '../popover.classes';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./popover-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'popover-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'PopoverSlotsFixture' },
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

  css = ['popover', 'button', 'theme-provider']
    .map((entry) => readCss(new URL(`../../../../dist/${entry}.css`, import.meta.url), visited))
    .join('\n');

  expect(script).not.toBe('');
  expect(css).not.toBe('');
});

test.beforeEach(async ({ page }) => {
  await page.setContent('<!doctype html><html><body style="margin:0"><div id="root"></div></body></html>');
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
});

async function expectPopoverSlotJourney(page: Page, independentSpatialMotion = false) {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));

  const trigger = page.getByRole('button', { name: 'Custom slot options', exact: true });

  await trigger.press('Enter');

  const paper = page.getByRole('dialog', { name: 'Slotted options', exact: true });

  await expect(paper).toBeVisible();
  await expect(paper.getByRole('textbox', { name: 'Option note' })).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-controls', 'popover-slot-paper');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(trigger).toHaveAttribute('data-original-trigger', '');
  await expect(paper).toHaveAttribute('data-owner-open', 'true');
  await expect(paper).toHaveAttribute('data-md3-popover', '');
  await expect(paper).toHaveAttribute('data-match-anchor-width', 'true');
  await expect(paper).toHaveAttribute('data-disable-padding', 'true');
  await expect(paper).toHaveClass(new RegExp(popoverClasses.paper));
  await expect(paper).toHaveClass(new RegExp(popoverClasses.matchAnchorWidth));
  await expect(paper).toHaveClass(new RegExp(popoverClasses.noPadding));
  await expect(paper).toHaveClass(/slot-paper-class/);
  // POP-CSS-01/02/04: inherited general controls override both prop-specific fallbacks.
  await expect(paper).toHaveCSS('width', '340px');
  await expect(paper).toHaveCSS('padding', '22px');
  await expect(paper).toHaveCSS('border-radius', '13px');
  await expect(paper).toHaveCSS('font-size', '19px');
  await expect(paper).toHaveCSS('outline-offset', '3px');
  await expect(page.getByTestId('popover-slot-backdrop')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.getByTestId('popover-slot-backdrop')).toHaveClass(new RegExp(popoverClasses.backdrop));
  await expect(page.getByTestId('popover-slot-backdrop')).toHaveClass(/slot-backdrop-class/);
  await expect(page.getByTestId('popover-slot-backdrop')).toHaveCSS('position', 'fixed');
  await expect(page.getByTestId('popover-slot-backdrop')).toHaveCSS('background-color', 'rgba(12, 24, 36, 0.1)');

  for (const part of ['root', 'positioner'] as const) {
    await expect(page.getByTestId(`popover-slot-${part}`)).toHaveAttribute('data-custom-popover-part', '');
    await expect(page.getByTestId(`popover-slot-${part}`)).toHaveClass(new RegExp(`slot-${part}-class`));
    await expect(page.getByTestId(`popover-slot-${part}`)).toHaveClass(new RegExp(popoverClasses[part]));
  }

  expect(
    await page.evaluate(() => {
      const { nodes } = window.popoverSlotEvidence;

      return {
        sameTrigger: nodes.originalTrigger === nodes.trigger,
        allAttached: Object.values(nodes).every((node) => node?.isConnected),
        anatomy: nodes.paper?.parentElement === nodes.positioner && nodes.positioner?.parentElement === nodes.root,
      };
    }),
  ).toEqual({ sameTrigger: true, allAttached: true, anatomy: true });

  if (independentSpatialMotion) {
    await expect(paper).toHaveCSS('opacity', '1');

    const motion = await paper.evaluate((node) => ({
      opacity: getComputedStyle(node).opacity,
      transform: getComputedStyle(node).transform,
      transitions: node
        .getAnimations()
        .flatMap((animation) =>
          animation instanceof CSSTransition
            ? [{ property: animation.transitionProperty, state: animation.playState }]
            : [],
        ),
    }));

    expect(motion.opacity).toBe('1');
    expect(motion.transitions.some(({ property, state }) => property === 'transform' && state === 'running')).toBe(
      true,
    );
    await test.info().attach('opaque-before-spatial-entry-completes', {
      body: JSON.stringify(motion, null, 2),
      contentType: 'application/json',
    });
  }

  // Opacity settles before the independent spatial spring; measure the actual entry endpoint.
  await waitForOverlayEntry(paper);

  const triggerBox = await trigger.boundingBox();
  const paperBox = await paper.boundingBox();

  expect(triggerBox).not.toBeNull();
  expect(paperBox).not.toBeNull();
  expect(paperBox!.y).toBeCloseTo(triggerBox!.y + triggerBox!.height + 8, 0);
  await paper.screenshot({ path: test.info().outputPath('custom-popover.png') });
  await page.addStyleTag({ content: '.slot-paper-class { padding: 7px; border-radius: 5px; }' });
  await expect(paper).toHaveCSS('padding', '7px');
  await expect(paper).toHaveCSS('border-radius', '5px');
  await page.keyboard.press('Escape');
  await expect(paper).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => window.popoverSlotEvidence.states.at(-1))).toBe('false:bottom-start:8:false');
  expect(
    await page.evaluate(() =>
      ['root', 'backdrop', 'positioner', 'paper'].map((name) => window.popoverSlotEvidence.nodes[name]),
    ),
  ).toEqual([null, null, null, null]);
  expect(errors).toEqual([]);
}

test('Popover slots keep actual portal and positioned paper, trigger composition, focus and ref cleanup', async ({
  page,
}) => {
  await expectPopoverSlotJourney(page);
});

test('[PPS-001] slot geometry waits for spatial entry after opacity has settled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addStyleTag({
    content: '.slot-paper-class { transition-duration: 16ms, 2000ms; transition-timing-function: linear; }',
  });
  await expectPopoverSlotJourney(page, true);
});

test('Popover trigger handlers compose and canceled dismissal preserves accepted owner state', async ({ page }) => {
  await page.getByRole('button', { name: 'Custom slot options', exact: true }).click();

  const paper = page.getByRole('dialog', { name: 'Slotted options', exact: true });

  await expect(paper).toBeVisible();
  expect(await page.evaluate(() => window.popoverSlotEvidence.events.slice(0, 2))).toEqual([
    'original-trigger',
    'slot-trigger',
  ]);
  await page.evaluate(() => {
    window.popoverSlotEvidence.vetoClose = true;
  });
  await page.keyboard.press('Escape');
  await expect(paper).toHaveAttribute('data-owner-open', 'true');
  await page.evaluate(() => {
    window.popoverSlotEvidence.vetoClose = false;
  });
  await page.getByTestId('popover-slot-backdrop').click({ position: { x: 4, y: 4 } });
  await expect(paper).toHaveCount(0);
  expect(await page.evaluate(() => window.popoverSlotEvidence.events.at(-1))).toBe('close:clickAway');
});

test('Popover default anatomy omits backdrop and the custom modal dismiss remains the actual close primitive', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'Default slot options', exact: true }).click();

  const defaultPaper = page.getByRole('dialog', { name: 'Default options', exact: true });

  await expect(defaultPaper).toBeVisible();
  await expect(defaultPaper).toHaveClass(new RegExp(popoverClasses.paper));
  await expect(defaultPaper).not.toHaveClass(new RegExp(popoverClasses.matchAnchorWidth));
  await expect(defaultPaper).not.toHaveClass(new RegExp(popoverClasses.noPadding));
  await expect(defaultPaper).toHaveCSS('width', '320px');
  await expect(defaultPaper).toHaveCSS('padding', '16px');
  await expect(page.locator('[data-md3-popover-backdrop]')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Modal slot options', exact: true }).click();

  const modalPaper = page.getByRole('dialog', { name: 'Modal slotted options', exact: true });

  await expect(modalPaper).toHaveAttribute('aria-modal', 'true');
  await expect(modalPaper.getByRole('textbox', { name: 'Modal note' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByTestId('popover-slot-dismiss')).toBeFocused();
  await expect(page.getByTestId('popover-slot-dismiss')).toHaveAttribute('data-custom-popover-dismiss', '');
  await expect(page.getByTestId('popover-slot-dismiss')).toHaveClass(new RegExp(popoverClasses.dismiss));
  await expect(page.getByTestId('popover-slot-dismiss')).toHaveClass(/slot-dismiss-class/);
  await expect(page.getByTestId('popover-slot-dismiss')).toHaveCSS('min-height', '52px');
  await expect(page.getByTestId('popover-slot-dismiss')).toHaveCSS('padding', '14px 24px');
  await page.keyboard.press('Enter');
  await expect(modalPaper).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Modal slot options', exact: true })).toBeFocused();
});
