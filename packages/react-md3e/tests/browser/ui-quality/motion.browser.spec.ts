import { expect, test } from '@playwright/test';
import { recordMotion } from './motion';
import { analyzeSpatialConstraints, expectSpatialConstraints } from './spatial';

for (const input of ['pointerdown', 'keydown'] as const) {
  test(`input-armed motion records pre-handler geometry after idle setup: ${input}`, async ({ page }, testInfo) => {
    await page.setContent('<button style="position:fixed;left:0;top:0;width:100px;height:40px">Move</button>');
    await page.getByRole('button').focus();
    await page.evaluate((event) => {
      const button = document.querySelector('button')!;

      button.addEventListener(event, () => {
        button.style.left = '100px';
      });
    }, input);

    const recorder = await recordMotion(page, { button: 'button' }, 360, input);

    // Deliberately block before input: this is setup, not a missing motion frame.
    await page.evaluate(() => {
      const end = performance.now() + 150;

      while (performance.now() < end) {
        // Model a busy browser task without changing the clock or native animation.
      }
    });

    if (input === 'pointerdown') {
      await page.mouse.click(20, 20);
    } else {
      await page.keyboard.press('ArrowRight');
    }

    await page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          requestAnimationFrame(() => resolve());
        }),
    );

    const recording = await recorder.stop(testInfo);

    expect(recording.frames[0]!.elements.button!.x).toBe(0);
    expect(recording.frames.at(-1)!.elements.button!.x).toBe(100);
    expectSpatialConstraints(recording, [
      { id: 'button-in-viewport', kind: 'containment', target: 'button', boundary: 'viewport' },
    ]);
  });
}

test('input-armed motion still rejects a missing frame after input', async ({ page }, testInfo) => {
  await page.setContent('<button>Block</button>');
  await page.evaluate(() => {
    document.querySelector('button')!.addEventListener('pointerdown', () => {
      const end = performance.now() + 150;

      while (performance.now() < end) {
        // The capture-phase sample must retain this genuine post-input gap.
      }
    });
  });

  const recorder = await recordMotion(page, { button: 'button' }, 360, 'pointerdown');

  await page.getByRole('button').click();
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      }),
  );

  const recording = await recorder.stop(testInfo);
  const result = analyzeSpatialConstraints(recording, [
    { id: 'button-in-viewport', kind: 'containment', target: 'button', boundary: 'viewport' },
  ]);

  expect(result.maxFrameGapMs).toBeGreaterThan(100);
  expect(result.samplingAdequate).toBe(false);
});

test('stopping before the armed input retains empty, inadequate evidence', async ({ page }, testInfo) => {
  await page.setContent('<button>Never pressed</button>');

  const recorder = await recordMotion(page, { button: 'button' }, 360, 'pointerdown');
  const recording = await recorder.stop(testInfo);

  expect(recording.frames).toEqual([]);
  await page.getByRole('button').click();
});
