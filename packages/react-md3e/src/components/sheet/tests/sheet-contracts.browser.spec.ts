import { fileURLToPath } from 'node:url';
import type { Locator, Page, TestInfo } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { build } from 'vite';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';
import type { SpatialConstraint, SpatialRecording } from '../../../../tests/browser/ui-quality/spatial';

// Build the fixture once per worker; CI isolates strict native-frame sampling through one worker.
test.describe.configure({ mode: 'default' });

const fixture = fileURLToPath(new URL('./sheet-contracts.fixture.tsx', import.meta.url));
const families = ['bottom', 'right', 'left'] as const;
const replacements = ['default', 'intrinsic', 'forwarding'] as const;
let script = '';
let css = '';
const errors: string[] = [];

test.beforeAll(async () => {
  // Public built JS and its extracted CSS are the inputs; no source alias or class-name stubs.
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      write: false,
      emptyOutDir: false,
      minify: false,
      lib: { entry: fixture, formats: ['iife'], name: 'SheetContractsFixture' },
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
  await page.setViewportSize({ width: 900, height: 720 });
  await page.setContent(
    '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sheet contracts</title></head><body style="margin:0"><div id="root"></div></body></html>',
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
  await expect(page.getByRole('button', { name: 'Open bottom-default', exact: true })).toBeVisible();
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

async function nextFrames(page: Page, count: number) {
  await page.evaluate(
    (frames) =>
      new Promise<void>((resolve) => {
        let remaining = frames;
        const sample = () => {
          remaining -= 1;

          if (remaining <= 0) {
            resolve();
          } else {
            requestAnimationFrame(sample);
          }
        };

        requestAnimationFrame(sample);
      }),
    count,
  );
}

async function transitionDuration(paper: Locator) {
  return paper.evaluate((node) =>
    Math.max(
      ...getComputedStyle(node)
        .transitionDuration.split(',')
        .map((value) => parseFloat(value) * (value.trim().endsWith('ms') ? 1 : 1000)),
    ),
  );
}

function envelope(
  edge: (typeof families)[number],
  { width, height } = { width: 900, height: 720 },
  bottomHeight = 256,
): SpatialConstraint[] {
  return [
    { id: 'SHS-001-attached', kind: 'attachment', target: 'paper', boundary: 'viewport', edge, allowOutside: true },
    edge === 'bottom'
      ? { id: 'SHS-001-outward', kind: 'range', target: 'paper', metric: 'y', min: height - bottomHeight, max: height }
      : {
          id: 'SHS-001-outward',
          kind: 'range',
          target: 'paper',
          metric: 'x',
          min: edge === 'left' ? -360 : width - 360,
          max: edge === 'left' ? 0 : width,
        },
  ];
}

function expectInteriorTravel(recording: SpatialRecording, family: (typeof families)[number]) {
  const positions = recording.frames.flatMap((frame) => {
    const { paper } = frame.elements;

    if (!paper || paper.rendered === false || paper.visibility === 'hidden') {
      return [];
    }

    if (family === 'bottom') {
      return [(paper.y + paper.height - frame.viewport.height) / paper.height];
    }

    return [family === 'left' ? -paper.x / paper.width : (paper.x + paper.width - frame.viewport.width) / paper.width];
  });
  const interior = positions.filter((position) => position > 0.05 && position < 0.95);

  // Coarse physical travel bins reject subpixel endpoint jitter masquerading as interpolation.
  expect(interior.length).toBeGreaterThanOrEqual(3);
  expect(new Set(interior.map((position) => Math.round(position * 20))).size).toBeGreaterThanOrEqual(3);
}

async function capture(
  page: Page,
  testInfo: TestInfo,
  id: string,
  family: (typeof families)[number],
  opening: boolean,
  reduced: boolean,
) {
  const paper = page.getByTestId(`paper-${id}`);
  const duration = opening ? 0 : await transitionDuration(paper);
  const recorder = await recordMotion(
    page,
    {
      paper: `[data-testid="paper-${id}"]`,
      viewport: `[data-testid="viewport-${id}"]`,
    },
    240,
    // Record entry from the actual press. Immediate reduced-motion exits also need resting samples.
    opening ? 'pointerdown' : undefined,
  );

  await nextFrames(page, 3);

  if (opening) {
    await page.getByRole('button', { name: `Open ${id}`, exact: true }).click();
    await paper.waitFor({ state: 'attached' });
  } else {
    await page.getByRole('button', { name: `Close ${id}`, exact: true }).click();
  }

  const elapsed = opening ? await transitionDuration(paper) : duration;
  const name = `${reduced ? 'reduced' : 'normal'}-${id}-${opening ? 'entry' : 'exit'}`;

  if (!reduced) {
    await page.waitForTimeout(elapsed * 0.7);
    await page.screenshot({ path: testInfo.outputPath(`${name}-native.png`), animations: 'allow' });
    await page.waitForTimeout(elapsed * 0.3 + 100);
  } else {
    await page.waitForTimeout(80);
  }

  const recording = await recorder.stop(testInfo, name);

  expectSpatialConstraints(recording, envelope(family), { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 3 });

  if (!reduced) {
    const samples = recording.frames.flatMap((frame) => {
      const item = frame.elements.paper;

      return item?.rendered && item.visibility !== 'hidden' ? [item] : [];
    });

    expect(samples.some((item) => item.animations > 0)).toBe(true);
    expectInteriorTravel(recording, family);
  }

  const viewports = recording.frames.flatMap((frame) => (frame.elements.viewport ? [frame.elements.viewport] : []));

  expect(viewports.length).toBeGreaterThanOrEqual(3);
  expect(
    viewports.every((viewport) => Math.abs(viewport.scrollLeft) <= 0.5 && Math.abs(viewport.scrollTop) <= 0.5),
  ).toBe(true);

  if (opening) {
    await expect(paper).toBeVisible();
  } else {
    await expect(paper).not.toBeVisible();
  }
}

test('[SHS-001] modal sheet entry and exit keep their anchoring edge covered in normal and reduced motion', async ({
  page,
}, testInfo) => {
  test.setTimeout(120000);

  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });

    for (const family of families) {
      for (const replacement of ['default', 'forwarding'] as const) {
        const id = `${family}-${replacement}`;

        await capture(page, testInfo, id, family, true, reducedMotion === 'reduce');
        await capture(page, testInfo, id, family, false, reducedMotion === 'reduce');
      }
    }
  }
});

test('[SHS-002] close root replacements preserve IconButton geometry, native refs, keyboard and cancellation', async ({
  page,
}, testInfo) => {
  for (const family of families) {
    for (const replacement of replacements) {
      const id = `${family}-${replacement}`;
      const paper = page.getByTestId(`paper-${id}`);
      const close = page.getByRole('button', { name: `Close ${id}`, exact: true });

      await page.getByRole('button', { name: `Open ${id}`, exact: true }).click();
      await expect(paper).toBeVisible();
      await expect(close).toHaveAttribute('data-md3-icon-button', '');
      await expect(close).toHaveAttribute('type', 'button');
      await expect(close).toHaveCSS('width', '48px');
      await expect(close).toHaveCSS('height', '48px');
      await expect(close.locator('svg')).toHaveCSS('width', '24px');
      await expect(close.locator('svg')).toHaveCSS('height', '24px');
      await expect(close.locator('svg')).toHaveAttribute('aria-hidden', 'true');
      await paper.getByRole('button', { name: `Inspect open ${id}`, exact: true }).click();
      await expect(page.getByTestId(`refs-${id}`)).toHaveText(/^BUTTON:[1-9]\d*:\d+$/);
      await paper.getByRole('checkbox', { name: `Prevent close ${id}`, exact: true }).check();
      await close.click();
      await expect(paper).toBeVisible();
      await expect(page.getByTestId(`clicks-${id}`)).toHaveText('1');
      await expect(page.getByTestId(`submits-${id}`)).toHaveText('0');
      await paper.getByRole('checkbox', { name: `Prevent close ${id}`, exact: true }).uncheck();
      await page.screenshot({ path: testInfo.outputPath(`${id}-close-native.png`), animations: 'allow' });
      await close.focus();
      await page.keyboard.press('Enter');
      await expect(paper).not.toBeVisible();
      await expect(page.getByTestId(`clicks-${id}`)).toHaveText('2');
      await expect(page.getByTestId(`submits-${id}`)).toHaveText('0');
      await page.getByRole('button', { name: `Inspect closed ${id}`, exact: true }).click();
      await expect(page.getByTestId(`refs-${id}`)).toHaveText(/^null:[1-9]\d*:[1-9]\d*$/);
    }
  }
});

test('[SHS-001] interrupted modal sheet entry preserves attachment while Escape reverses the spring', async ({
  page,
}, testInfo) => {
  for (const family of families) {
    const id = `${family}-forwarding`;
    const paper = page.getByTestId(`paper-${id}`);
    const recorder = await recordMotion(page, { paper: `[data-testid="paper-${id}"]` }, 180, 'pointerdown');

    await page.getByRole('button', { name: `Open ${id}`, exact: true }).click();
    await paper.waitFor({ state: 'attached' });

    const duration = await transitionDuration(paper);

    await page.waitForTimeout(duration * 0.25);
    await page.keyboard.press('Escape');
    await page.screenshot({ path: testInfo.outputPath(`${id}-interrupted-native.png`), animations: 'allow' });
    await page.waitForTimeout(duration + 100);

    const recording = await recorder.stop(testInfo, `${id}-interrupted`);

    expectSpatialConstraints(recording, envelope(family), { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 3 });
    expect(recording.frames.some((frame) => (frame.elements.paper?.animations ?? 0) > 0)).toBe(true);
    await expect(paper).not.toBeVisible();
  }
});

test('[SHS-003] autofocus preserves genuine interior sheet entry poses without scrolling the positioning viewport', async ({
  page,
}, testInfo) => {
  test.setTimeout(90000);

  const scenarios = [
    { id: 'bottom-auto-default', family: 'bottom' },
    { id: 'bottom-auto-forwarding', family: 'bottom' },
    { id: 'bottom-default', family: 'bottom' },
    { id: 'bottom-forwarding', family: 'bottom' },
    { id: 'right-default', family: 'right' },
    { id: 'right-forwarding', family: 'right' },
  ] as const;

  for (const { id, family } of scenarios) {
    const paper = page.getByTestId(`paper-${id}`);
    const recorder = await recordMotion(
      page,
      {
        paper: `[data-testid="paper-${id}"]`,
        viewport: `[data-testid="viewport-${id}"]`,
      },
      180,
      'pointerdown',
    );

    await nextFrames(page, 3);
    await page.getByRole('button', { name: `Open ${id}`, exact: true }).click();
    await paper.waitFor({ state: 'attached' });

    const duration = await transitionDuration(paper);

    await page.waitForTimeout(duration * 0.2);
    await page.screenshot({ path: testInfo.outputPath(`${id}-entry-native-1.png`), animations: 'allow' });
    await page.waitForTimeout(duration * 0.4);
    await page.screenshot({ path: testInfo.outputPath(`${id}-entry-native-2.png`), animations: 'allow' });
    await page.waitForTimeout(duration * 0.4 + 100);

    const recording = await recorder.stop(testInfo, `${id}-autofocus-entry`);
    const samples = recording.frames.flatMap((frame) => {
      const item = frame.elements.paper;

      return item?.rendered && item.visibility !== 'hidden' && item.height > 0 ? [item] : [];
    });
    const extent = family === 'bottom' ? samples[0]?.height : samples[0]?.width;

    expect(extent).toBeGreaterThan(0);
    expect(samples.some((item) => item.animations > 0)).toBe(true);
    expectInteriorTravel(recording, family);
    expectSpatialConstraints(
      recording,
      [
        {
          id: 'SHS-003-attached',
          kind: 'attachment',
          target: 'paper',
          boundary: 'viewport',
          edge: family === 'bottom' ? 'bottom' : 'right',
          allowOutside: true,
        },
        {
          id: 'SHS-003-outward',
          kind: 'range',
          target: 'paper',
          metric: family === 'bottom' ? 'y' : 'x',
          min: (family === 'bottom' ? 720 : 900) - extent!,
          max: family === 'bottom' ? 720 : 900,
        },
      ],
      { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 3 },
    );

    const viewports = recording.frames.flatMap((frame) => (frame.elements.viewport ? [frame.elements.viewport] : []));

    expect(viewports.length).toBeGreaterThanOrEqual(3);
    expect(
      viewports.every((viewport) => Math.abs(viewport.scrollLeft) <= 0.5 && Math.abs(viewport.scrollTop) <= 0.5),
    ).toBe(true);
    await expect(paper).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(paper).not.toBeVisible();
  }
});

const focusTargets = {
  viewport: '[data-testid="viewport"]',
  paper: '[data-testid="paper"]',
  scrim: '[data-testid="scrim"]',
  header: '[data-testid="header"]',
  content: '[data-testid="content"]',
};
const focusCases = [
  ['bottom', 'bottom'],
  ['start', 'left'],
  ['end', 'right'],
] as const;

function focusEnvelope(
  family: (typeof families)[number],
  size: { width: number; height: number },
): SpatialConstraint[] {
  // Compact bottom sheets reserve 72px above the panel and 48px for the drag handle.
  const headerOffset = family === 'bottom' ? 48 : 0;

  return [
    ...envelope(family, size, size.height - 72),
    {
      id: 'header',
      kind: 'relative',
      target: 'header',
      other: 'paper',
      metric: 'y',
      min: headerOffset,
      max: headerOffset,
    },
    { id: 'content', kind: 'gap', target: 'header', other: 'content', axis: 'y', min: 0, max: 0 },
    { id: 'horizontal', kind: 'relative', target: 'content', other: 'paper', metric: 'x', min: 0, max: 0 },
    ...(['left', 'top', 'right', 'bottom'] as const).map((side) => ({
      id: `scrim-${side}`,
      kind: 'attachment' as const,
      target: 'scrim',
      boundary: 'viewport',
      edge: side,
    })),
  ];
}

async function tabThroughContent(page: Page) {
  const content = page.getByTestId('content');
  const viewport = page.getByTestId('viewport');
  const lastStop = page.getByRole('textbox', { name: 'Last stop' });

  await expect(page.getByTestId('close')).toBeFocused();
  await page.keyboard.press('Tab');

  // Firefox puts the overflowing content itself in the native Tab sequence.
  if (await content.evaluate((node) => node === document.activeElement)) {
    await page.keyboard.press('Tab');
  }

  await expect(lastStop).toBeFocused();
  await expect(lastStop).toBeInViewport();
  expect(await content.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
  await expect(viewport).toHaveJSProperty('scrollTop', 0);
  await expect(viewport).toHaveJSProperty('scrollLeft', 0);
}

test('[SHS-005] keyboard focus scrolls only the content of bottom, start and end sheets', async ({
  page,
}, testInfo) => {
  test.setTimeout(60000);

  const paper = page.getByRole('dialog', { name: 'Trip details' });

  for (const [edge, family] of focusCases) {
    const size = edge === 'bottom' ? { width: 390, height: 700 } : { width: 1280, height: 800 };
    const trigger = page.getByRole('button', { name: `Focus ${edge}` });

    await page.setViewportSize(size);

    for (const reducedMotion of ['no-preference', 'reduce'] as const) {
      await page.emulateMedia({ reducedMotion });

      for (const skipFocus of [false, true]) {
        await page.getByLabel('Disable initial focus').setChecked(skipFocus);
        await trigger.focus();

        const recorder = await recordMotion(page, focusTargets, 180, 'keydown');

        await page.keyboard.press('Enter');
        await expect(paper).toBeVisible();
        await page.waitForTimeout((await transitionDuration(paper)) + 100);

        const name = `${edge}-${skipFocus ? 'opt-out' : 'default'}-${reducedMotion}`;
        const recording = await recorder.stop(testInfo, name);
        const frames = recording.frames.filter(({ elements }) => elements.paper?.rendered);

        expectSpatialConstraints(recording, focusEnvelope(family, size), {
          tolerancePx: 0.5,
          maxFrameGapMs: 50,
          minSamples: 3,
        });
        expect(
          frames.every(({ elements }) => elements.viewport?.scrollLeft === 0 && elements.viewport.scrollTop === 0),
        ).toBe(true);
        expect(frames.some(({ activeElement }) => activeElement === 'close')).toBe(!skipFocus);

        if (reducedMotion === 'no-preference') {
          expect(frames.some(({ elements }) => elements.paper!.animations > 0)).toBe(true);
          expectInteriorTravel(recording, family);
        } else {
          expect(await transitionDuration(paper)).toBe(0);
        }

        if (!skipFocus) {
          await tabThroughContent(page);
        }

        await page.keyboard.press('Escape');
        await expect(paper).not.toBeVisible();
        await expect(trigger).toBeFocused();
      }
    }
  }
});

test('[SHS-004] accepted swipes slide from the release position to the screen edge', async ({ page }, testInfo) => {
  for (const family of families) {
    const id = `${family}-default`;
    const trigger = page.getByRole('button', { name: `Open ${id}`, exact: true });
    const paper = page.getByTestId(`paper-${id}`);

    await trigger.click();
    await expect(paper).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
    await expect.poll(() => paper.evaluate((node) => node.getAnimations().length)).toBe(0);

    const box = (await paper.boundingBox())!;
    const bottom = family === 'bottom';
    const sign = family === 'left' ? -1 : 1;
    const extent = bottom ? box.height : box.width;
    const x = bottom ? box.x + box.width / 2 : box.x + (family === 'left' ? box.width - 24 : 24);
    const y = box.y + 24;

    // Drag from the handle or side header, leaving substantial visible travel.
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + (bottom ? 0 : sign * extent * 0.65), y + (bottom ? extent * 0.65 : 0), { steps: 16 });
    await nextFrames(page, 12);

    const held = (await paper.boundingBox())!;
    const release = bottom ? held.y - box.y : sign * (held.x - box.x);

    expect(release / extent).toBeGreaterThan(0.5);
    expect(release / extent).toBeLessThan(0.7);

    // Arm only after dragging: pointer movement must not count as exit animation.
    const recorder = await recordMotion(page, { paper: `[data-testid="paper-${id}"]` });

    await nextFrames(page, 3);
    await page.mouse.up();
    await expect(paper).not.toBeVisible();

    const recording = await recorder.stop(testInfo, `${family}-swipe-exit`);
    const offsets = recording.frames.flatMap(({ elements: { paper: panel } }) => {
      if (!panel?.rendered || panel.visibility === 'hidden') {
        return [];
      }

      return [bottom ? panel.y - box.y : sign * (panel.x - box.x)];
    });

    expectSpatialConstraints(recording, envelope(family), { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 3 });
    expect(Math.min(...offsets)).toBeGreaterThanOrEqual(release - 0.5);
    expectInteriorTravel(recording, family);
    expect(Math.max(...offsets)).toBeGreaterThanOrEqual(extent - 0.5);
    await expect(trigger).toBeFocused();
  }
});

test('[SHS-006] reversing a swipe past the resting position keeps the sheet attached', async ({ page }, testInfo) => {
  const size = { width: 390, height: 700 };
  const paper = page.getByTestId('paper');

  await page.setViewportSize(size);
  await page.getByLabel('Disable initial focus').check();

  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });

    for (const [edge, family] of focusCases) {
      await page.getByRole('button', { name: `Focus ${edge}` }).click();
      await expect(paper).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
      await expect.poll(() => paper.evaluate((node) => node.getAnimations().length)).toBe(0);

      const box = (await paper.boundingBox())!;
      const bottom = family === 'bottom';
      const sign = family === 'left' ? -1 : 1;
      const x = box.x + box.width / 2;
      const y = box.y + 24;
      const move = (distance: number) =>
        page.mouse.move(x + (bottom ? 0 : sign * distance), y + (bottom ? distance : 0), { steps: 8 });

      await page.mouse.move(x, y);

      const recorder = await recordMotion(page, focusTargets, 180, 'pointerdown');

      await page.mouse.down();
      await move(90);
      await nextFrames(page, 3);

      const dragged = (await paper.boundingBox())!;

      expect(bottom ? dragged.y - box.y : sign * (dragged.x - box.x)).toBeGreaterThan(40);
      await move(-40);
      await nextFrames(page, 4);
      await page.mouse.up();
      await page.waitForTimeout((await transitionDuration(paper)) + 100);

      const recording = await recorder.stop(testInfo, `${family}-reverse-${reducedMotion}`);

      expectSpatialConstraints(recording, focusEnvelope(family, size), {
        tolerancePx: 0.5,
        maxFrameGapMs: 50,
        minSamples: 3,
      });
      expect(
        recording.frames.every(({ elements: { viewport } }) => viewport?.scrollTop === 0 && viewport.scrollLeft === 0),
      ).toBe(true);
      await expect(paper).toBeVisible();

      const resting = (await paper.boundingBox())!;

      expect(Math.abs(bottom ? resting.y - box.y : resting.x - box.x)).toBeLessThanOrEqual(0.5);
      await page.keyboard.press('Escape');
      await expect(paper).not.toBeVisible();
    }
  }
});

test('[SHS-001] built-in sheet springs transition the transform and preserve custom easing bounds', async ({
  page,
}) => {
  for (const family of families) {
    const id = `${family}-default`;
    const panel = page.getByTestId(`paper-${id}`);

    await page.getByRole('button', { name: `Open ${id}`, exact: true }).click();
    await expect(panel).toHaveCSS('transition-property', 'transform, translate');
    await page.keyboard.press('Escape');
    await expect(panel).not.toBeVisible();
  }

  await page.addStyleTag({
    content: '[data-md3-sheet] { --md-sys-motion-spring-default-spatial-easing: cubic-bezier(.4,0,.6,1.5); }',
  });
  await page.getByRole('button', { name: 'Open bottom-default', exact: true }).click();

  const panel = page.getByTestId('paper-bottom-default');

  await expect(panel).toHaveCSS('transition-property', '--md3e-sheet-offset');
  await expect(panel).toHaveCSS('transition-timing-function', 'cubic-bezier(0.4, 0, 0.6, 1.5)');
});
