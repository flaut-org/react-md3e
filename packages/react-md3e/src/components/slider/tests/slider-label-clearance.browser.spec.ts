import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { captureFrames, recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

const sizes = ['extraSmall', 'small', 'medium', 'large', 'extraLarge'] as const;

async function visibleFieldLabel(root: Locator) {
  const id = await root.getByRole('slider').first().getAttribute('aria-labelledby');

  if (!id) {
    throw new Error('The visible Slider label must retain its native input association.');
  }

  return root.locator(`[id="${id}"]`);
}

async function rect(element: Locator) {
  const box = await element.boundingBox();

  expect(box).not.toBeNull();

  return box!;
}

async function expectClearance(root: Locator) {
  const fieldLabel = await visibleFieldLabel(root);
  const pill = root.locator('[data-md3-slider-value-label]').first();
  const field = await rect(fieldLabel);
  const value = await rect(pill);

  expect(value.height).toBeGreaterThanOrEqual(44);
  expect(value.y, 'Value feedback must stay below its own visible field label').toBeGreaterThanOrEqual(
    field.y + field.height - 0.5,
  );
}

async function waitForNativeValueMotion(pill: Locator) {
  await pill.evaluate(async (element) => {
    element.getBoundingClientRect();
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
  });
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(`value-label clearance ${reducedMotion}`, () => {
    test.use({ reducedMotion });

    test('[SLS-001] persistent value feedback leaves owned labels readable in every size and scaled RTL text', async ({
      page,
    }, testInfo) => {
      await page.goto('/sliders');
      await page.evaluate(async () => {
        await document.fonts.ready;
      });

      for (const size of sizes) {
        const root = page.getByTestId(`slider-clearance-${size}`);
        const input = root.getByRole('slider');

        await root.scrollIntoViewIfNeeded();
        await expectClearance(root);

        for (const key of ['Home', 'End']) {
          await input.press(key);
          await expect(input).toHaveValue(key === 'Home' ? '0' : '100');
          await expectClearance(root);
        }
      }

      const scaled = page.getByTestId('slider-clearance-scaled');

      await scaled.scrollIntoViewIfNeeded();
      await expect(scaled).toHaveCSS('direction', 'rtl');
      await expect(scaled.locator('[data-md3-slider-value-label]')).toHaveCSS('line-height', '40px');
      await expectClearance(scaled);
      await scaled.getByRole('slider').press('Home');
      await expectClearance(scaled);
      await page.screenshot({ path: testInfo.outputPath('scaled-rtl-value-clearance.png'), animations: 'allow' });
    });

    test('[SLS-001] automatic default and forwarding slots reserve the full opening envelope without layout shifts', async ({
      page,
    }, testInfo) => {
      await page.goto('/sliders');
      await page.evaluate(async () => {
        await document.fonts.ready;
      });

      for (const variant of ['auto', 'forwarding']) {
        await page.getByTestId('slider-clearance-focus-outside').click();

        const id = `slider-clearance-${variant}`;
        const selector = `[data-testid="${id}"]`;
        const root = page.getByTestId(id);
        const input = root.getByRole('slider');
        const pill = root.locator('[data-md3-slider-value-label]');
        const control = root.locator('[data-md3-slider-control]');
        const fieldLabel = await visibleFieldLabel(root);
        const labelId = await fieldLabel.getAttribute('id');

        await root.evaluate((element) => element.scrollIntoView({ block: 'center' }));
        await expect(pill).toHaveCSS('visibility', 'hidden');

        const restingRoot = await rect(root);
        const restingControl = await rect(control);
        const recorder = await recordMotion(page, {
          root: selector,
          label: `[id="${labelId}"]`,
          pill: `${selector} [data-md3-slider-value-label]`,
          control: `${selector} [data-md3-slider-control]`,
        });

        await input.press('Home');
        await expect(input).toHaveValue('0');
        await expect(pill).toBeVisible();
        await captureFrames(page, testInfo, `${variant}-opening`, 3, 2);
        await waitForNativeValueMotion(pill);
        await expectClearance(root);
        await page.evaluate(async () => {
          for (let index = 0; index < 6; index += 1) {
            await new Promise<void>((resolve) => {
              requestAnimationFrame(() => resolve());
            });
          }
        });

        const full = await rect(pill);
        const viewportHeight = await page.evaluate(() => window.innerHeight);
        const recording = await recorder.stop(testInfo, `${variant}-opening-geometry`);

        expectSpatialConstraints(
          recording,
          [
            {
              id: 'SLS-001-owned-label-gap',
              kind: 'gap',
              target: 'label',
              other: 'pill',
              axis: 'y',
              min: 0,
              max: viewportHeight,
            },
            {
              id: 'SLS-001-control-reservation',
              kind: 'relative',
              target: 'control',
              other: 'root',
              metric: 'y',
              min: restingControl.y - restingRoot.y,
              max: restingControl.y - restingRoot.y,
            },
            ...(['x', 'y', 'width', 'height'] as const).map((metric) => ({
              id: `SLS-001-stable-root-${metric}`,
              kind: 'range' as const,
              target: 'root',
              metric,
              min: restingRoot[metric],
              max: restingRoot[metric],
            })),
          ],
          { tolerancePx: 0.5, minSamples: 3, maxFrameGapMs: 100 },
        );

        if (reducedMotion === 'no-preference') {
          expect(
            recording.frames.some((frame) => {
              const value = frame.elements.pill;

              return value?.visibility === 'visible' && value.height > 0.5 && value.height < full.height - 0.5;
            }),
            'A normal-motion recording must contain an actual partial value-pill pose',
          ).toBe(true);
        }

        await input.press('Tab');
        await expect(pill).toHaveCSS('visibility', 'hidden');

        const closedRoot = await rect(root);
        const closedControl = await rect(control);

        expect(Math.abs(closedRoot.height - restingRoot.height)).toBeLessThanOrEqual(0.5);
        expect(Math.abs(closedControl.y - closedRoot.y - (restingControl.y - restingRoot.y))).toBeLessThanOrEqual(0.5);
      }
    });

    test('[SLS-001] off, unlabelled and vertical feedback keep their existing compact layout', async ({ page }) => {
      await page.goto('/sliders');
      await page.evaluate(async () => {
        await document.fonts.ready;
      });

      const off = page.getByTestId('slider-clearance-off');
      const fieldLabel = await visibleFieldLabel(off);
      const labelBox = await rect(fieldLabel);
      const controlBox = await rect(off.locator('[data-md3-slider-control]'));

      await expect(off.locator('[data-md3-slider-value-label]')).toHaveCount(0);
      expect(Math.abs(controlBox.y - labelBox.y - labelBox.height - 8)).toBeLessThanOrEqual(0.5);

      const unlabelled = page.getByTestId('slider-clearance-unlabelled');
      const unlabelledRoot = await rect(unlabelled);
      const unlabelledControl = await rect(unlabelled.locator('[data-md3-slider-control]'));

      await expect(unlabelled.getByRole('slider')).toHaveAccessibleName('Unlabelled visual feedback');
      expect(Math.abs(unlabelledRoot.height - unlabelledControl.height)).toBeLessThanOrEqual(0.5);

      const vertical = page.getByTestId('slider-clearance-vertical');

      await vertical.scrollIntoViewIfNeeded();

      const verticalLabel = await rect(await visibleFieldLabel(vertical));
      const verticalPill = await rect(vertical.locator('[data-md3-slider-value-label]'));

      expect(
        verticalPill.x >= verticalLabel.x + verticalLabel.width - 0.5 ||
          verticalPill.y >= verticalLabel.y + verticalLabel.height - 0.5 ||
          verticalPill.x + verticalPill.width <= verticalLabel.x + 0.5 ||
          verticalPill.y + verticalPill.height <= verticalLabel.y + 0.5,
        'Vertical feedback must remain spatially separate from its owned label',
      ).toBe(true);
    });
  });
}
