import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import type { Locator, Page, TestInfo } from '@playwright/test';
import { build } from 'vite';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';
import { waitForOverlayEntry, expectUsableOverlay } from '../../../../tests/browser/ui-quality/assertions';

const fixture = fileURLToPath(new URL('./popover-motion.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      write: false,
      emptyOutDir: false,
      lib: { entry: fixture, formats: ['iife'], name: 'PopoverMotionFixture' },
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

async function mount(
  page: Page,
  scheme = 'light',
  motion: 'expressive' | 'standard' = 'expressive',
  retained = false,
  direction = 'ltr',
) {
  await page.setContent(
    `<!doctype html><html><body style="margin:0"><div id="root" data-scheme="${scheme}" data-motion="${motion}" data-retained="${String(retained)}" data-direction="${direction}"></div></body></html>`,
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({
    content: `window.popoverMotionTheme = ${JSON.stringify(createTheme({ motionScheme: motion }))};`,
  });
  await page.addScriptTag({ content: script });
  await expect(page.getByRole('button', { name: 'Motion popover', exact: true })).toBeVisible();
}

async function settle(paper: Locator) {
  await waitForOverlayEntry(paper);
  await paper.evaluate(async (node) => {
    await Promise.all(node.getAnimations().map((animation) => animation.finished));
  });
}

function arm(page: Page, startOn?: 'keydown') {
  return recordMotion(
    page,
    {
      paper: '#motion-paper',
      positioner: '#motion-positioner',
      trigger: '#motion-trigger',
      heading: '#motion-heading',
    },
    360,
    startOn,
  );
}

type Recording = Awaited<ReturnType<Awaited<ReturnType<typeof arm>>['stop']>>;

function expectGeometry(recording: Recording, box: { x: number; y: number; width: number; height: number }) {
  expectSpatialConstraints(
    recording,
    [
      { id: 'paper-in-viewport', kind: 'containment', target: 'paper', boundary: 'viewport' },
      {
        id: 'paper-width',
        kind: 'range',
        target: 'paper',
        metric: 'width',
        min: box.width * 0.9,
        max: box.width * 1.05,
      },
      {
        id: 'paper-height',
        kind: 'range',
        target: 'paper',
        metric: 'height',
        min: box.height * 0.9,
        max: box.height * 1.05,
      },
      {
        id: 'paper-x',
        kind: 'range',
        target: 'paper',
        metric: 'x',
        min: box.x - 16 - box.width * 0.05,
        max: box.x + 16 + box.width * 0.05,
      },
      {
        id: 'paper-y',
        kind: 'range',
        target: 'paper',
        metric: 'y',
        min: box.y - 16 - box.height * 0.05,
        max: box.y + 16 + box.height * 0.05,
      },
      {
        id: 'paper-right',
        kind: 'range',
        target: 'paper',
        metric: 'right',
        min: box.x + box.width - 16 - box.width * 0.05,
        max: box.x + box.width + 16 + box.width * 0.05,
      },
      {
        id: 'paper-bottom',
        kind: 'range',
        target: 'paper',
        metric: 'bottom',
        min: box.y + box.height - 16 - box.height * 0.05,
        max: box.y + box.height + 16 + box.height * 0.05,
      },
      { id: 'anchor-gap', kind: 'gap', target: 'trigger', other: 'paper', axis: 'y', min: 0, max: 24 },
      { id: 'positioner-gap', kind: 'gap', target: 'trigger', other: 'positioner', axis: 'y', min: 8, max: 8 },
      { id: 'positioner-align', kind: 'relative', target: 'positioner', other: 'trigger', metric: 'x', min: 0, max: 0 },
    ],
    { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 2 },
  );

  for (const target of ['trigger', 'heading'] as const) {
    const samples = recording.frames.flatMap((frame) => frame.elements[target] ?? []);

    for (const metric of ['x', 'y', 'width', 'height'] as const) {
      const values = samples.map((sample) => sample[metric]);

      expect(Math.max(...values) - Math.min(...values), `${target} ${metric} remains stable`).toBeLessThanOrEqual(0.5);
    }
  }
}

function expectFade(recording: Recording, direction: 'in' | 'out') {
  const frames = recording.frames.filter((frame) => frame.elements.paper?.rendered);
  const alpha = frames.map((frame) => frame.elements.paper!.opacity);
  const intermediate = alpha.filter((value) => value > 0.01 && value < 0.99);

  expect(recording.truncated).toBe(false);

  if (direction === 'out') {
    expect(alpha.at(-1), 'exit remains mounted until its visual fade finishes').toBeLessThanOrEqual(0.01);
  }

  expect(
    new Set(intermediate.map((value) => value.toFixed(3))).size,
    `${direction} fade has native intermediate opacity`,
  ).toBeGreaterThanOrEqual(2);

  for (let index = 1; index < alpha.length; index += 1) {
    const step = alpha[index]! - alpha[index - 1]!;

    expect(direction === 'in' ? step : -step, 'uninterrupted effects opacity is monotonic').toBeGreaterThanOrEqual(
      -0.01,
    );
  }

  const poses = frames.filter((frame) => frame.elements.paper!.animations > 0);

  expect(
    new Set(poses.map((frame) => frame.elements.paper!.width.toFixed(3))).size,
    'native spatial intermediate poses',
  ).toBeGreaterThanOrEqual(4);
}

async function closeWithRecording(page: Page, testInfo: TestInfo, action: () => Promise<void>, name: string) {
  const recorder = await arm(page);

  await action();
  await expect(page.locator('#motion-paper')).toBeHidden();

  return recorder.stop(testInfo, name);
}

test('[PPM-001] Escape dismissal retains native effects and spatial exit motion', async ({ page }, testInfo) => {
  await mount(page);

  const trigger = page.getByRole('button', { name: 'Motion popover', exact: true });
  const paper = page.getByRole('dialog', { name: 'Motion options', exact: true });

  await trigger.click();
  await expect(paper.getByRole('textbox', { name: 'Travel note' })).toBeFocused();
  await settle(paper);

  const recording = await closeWithRecording(page, testInfo, () => page.keyboard.press('Escape'), 'escape-exit');

  await expect(trigger).toBeFocused();
  expectFade(recording, 'out');
  expectSpatialConstraints(
    recording,
    [{ id: 'paper-in-viewport', kind: 'containment', target: 'paper', boundary: 'viewport' }],
    {
      tolerancePx: 0.5,
      maxFrameGapMs: 50,
      minSamples: 2,
    },
  );
});

for (const motion of ['expressive', 'standard'] as const) {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe(`${motion} ${scheme}`, () => {
      test('[PPM-002] keyboard entry and pointer focus dismissal preserve themed trajectories', async ({
        page,
      }, testInfo) => {
        await mount(page, scheme, motion);

        const trigger = page.getByRole('button', { name: 'Motion popover', exact: true });
        const paper = page.getByRole('dialog', { name: 'Motion options', exact: true });
        const expected = createTheme({ motionScheme: motion }).motion.fast;
        const entry = await arm(page, 'keydown');

        await trigger.press('Enter');
        await expect
          .poll(() => paper.evaluate((node) => node.getAnimations().length), { intervals: [16] })
          .toBeGreaterThan(0);

        const native = await paper.evaluate((node) =>
          node.getAnimations().map((animation) => ({
            property: (animation as CSSTransition).transitionProperty,
            duration: animation.effect?.getTiming().duration,
            easing: animation.effect?.getTiming().easing,
          })),
        );
        const easing = await page.evaluate(
          (springs) => ({
            effects: new KeyframeEffect(null, [], { easing: springs.effects.easing }).getTiming().easing,
            spatial: new KeyframeEffect(null, [], { easing: springs.spatial.easing }).getTiming().easing,
          }),
          expected,
        );

        await settle(paper);

        const box = (await paper.boundingBox())!;
        const recording = await entry.stop(testInfo, 'keyboard-entry');

        expect(recording.frames[0]?.activeElement).toBe('motion-trigger');
        expect(recording.frames[0]?.elements.paper).toBeUndefined();
        expect(native).toEqual(
          expect.arrayContaining([
            { property: 'opacity', duration: expected.effects.duration, easing: easing.effects },
            { property: 'transform', duration: expected.spatial.duration, easing: easing.spatial },
          ]),
        );
        expectFade(recording, 'in');
        expectGeometry(recording, box);
        await expectUsableOverlay(paper, paper.getByRole('textbox', { name: 'Travel note' }));
        await paper.getByRole('textbox', { name: 'Travel note' }).fill('A usable panel');

        const done = await closeWithRecording(
          page,
          testInfo,
          () => paper.getByRole('button', { name: 'Done', exact: true }).click(),
          'done-exit',
        );

        expectFade(done, 'out');
        expectGeometry(done, box);
        await expect(trigger).toBeFocused();
        await trigger.click();
        await settle(paper);

        const outside = await closeWithRecording(
          page,
          testInfo,
          () => page.locator('#motion-outside').click(),
          'outside-exit',
        );

        expectFade(outside, 'out');
        expectGeometry(outside, box);
        await trigger.click();
        await settle(paper);
        await paper.getByRole('button', { name: 'Done', exact: true }).focus();

        const focus = await closeWithRecording(page, testInfo, () => page.keyboard.press('Tab'), 'focus-exit');

        expectFade(focus, 'out');
        expectGeometry(focus, box);
        await expect(page.locator('#motion-outside')).toBeFocused();
      });
    });
  }
}

test('[PPM-003] interrupted close and reopen preserve final state and retained values', async ({ page }, testInfo) => {
  await mount(page, 'dark', 'expressive', true);

  const trigger = page.getByRole('button', { name: 'Motion popover', exact: true });
  const paper = page.locator('#motion-paper');
  const triggerBox = (await trigger.boundingBox())!;
  const click = () => page.mouse.click(triggerBox.x + triggerBox.width / 2, triggerBox.y + triggerBox.height / 2);

  await click();
  await settle(paper);
  await paper.getByRole('textbox', { name: 'Travel note' }).fill('Keep the note');

  const box = (await paper.boundingBox())!;

  for (let index = 0; index < 3; index += 1) {
    const recorder = await arm(page);

    await page.keyboard.press('Escape');
    await expect
      .poll(
        () => paper.evaluate((node) => node.getAnimations().some((animation) => animation.playState === 'running')),
        { intervals: [16] },
      )
      .toBe(true);
    await click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await settle(paper);

    const recording = await recorder.stop(testInfo, `interrupted-exit-${index}`);

    expectGeometry(recording, box);
    await expect(paper.getByRole('textbox', { name: 'Travel note' })).toHaveValue('Keep the note');
    await page.keyboard.press('Escape');
    await expect(paper).toBeHidden();
    await click();
    await expect
      .poll(
        () => paper.evaluate((node) => node.getAnimations().some((animation) => animation.playState === 'running')),
        { intervals: [16] },
      )
      .toBe(true);
    await click();
    await expect(paper).toBeHidden();
    await click();
    await settle(paper);
  }
});

test('[PPM-004] reduced motion RTL and compact viewport keep input and dismissal usable', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await mount(page, 'dark', 'expressive', true, 'rtl');

  const trigger = page.getByRole('button', { name: 'Motion popover', exact: true });
  const paper = page.locator('#motion-paper');
  const recorder = await arm(page);

  await trigger.press('Enter');
  await expectUsableOverlay(paper, paper.getByRole('textbox', { name: 'Travel note' }));
  await expect(paper).toHaveCSS('transition-duration', '0s');
  await expect(paper).toHaveCSS('direction', 'rtl');
  await paper.getByRole('textbox', { name: 'Travel note' }).fill('Reduced motion');
  await page.keyboard.press('Escape');
  await expect(paper).toBeHidden();
  await expect(trigger).toBeFocused();

  const recording = await recorder.stop(testInfo, 'reduced-rtl');

  expectSpatialConstraints(
    recording,
    [{ id: 'compact-paper', kind: 'containment', target: 'paper', boundary: 'viewport' }],
    { tolerancePx: 0.5, maxFrameGapMs: 50, minSamples: 2 },
  );
  expect(recording.frames.every((frame) => !frame.elements.paper?.animations)).toBe(true);
});
