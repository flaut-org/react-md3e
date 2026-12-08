import { expect, test } from '@playwright/test';
import { recordMotion, captureFrames } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

test('[ACC-019] controlled2-to3 switch clears the shared edge before late panel hiding without a paint pop', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.goto('/accordions/appearance');

  for (const scheme of ['expressive', 'standard']) {
    const group = page.getByTestId(`switch-${scheme}`);
    const first = page.getByTestId(`switch-${scheme}-1`);
    const second = page.getByTestId(`switch-${scheme}-2`);
    const third = page.getByTestId(`switch-${scheme}-3`);

    await group.scrollIntoViewIfNeeded();
    await expect(second.getByRole('button')).toHaveAttribute('aria-expanded', 'true');

    const recording = await recordMotion(page, {
      first: `[data-testid="switch-${scheme}-1"]`,
      second: `[data-testid="switch-${scheme}-2"]`,
      third: `[data-testid="switch-${scheme}-3"]`,
      heading: `[data-testid="switch-${scheme}-2"] .md3e-Accordion-heading`,
      panel: `[data-testid="switch-${scheme}-2"] .md3e-Accordion-transition`,
    });

    await third.getByRole('button').click();
    await page.waitForTimeout(230);

    const bounds = (await first.boundingBox())!;
    const screenshot = await page.screenshot({
      path: testInfo.outputPath(`${scheme}-late-contact.png`),
      animations: 'allow',
    });
    const pixels = await page.evaluate(
      async ({ png, box }) => {
        const image = new Image();

        image.src = `data:image/png;base64,${png}`;
        await image.decode();

        const canvas = document.createElement('canvas');

        canvas.width = image.width;
        canvas.height = image.height;

        const context = canvas.getContext('2d')!;

        context.drawImage(image, 0, 0);

        const sample = (y: number) =>
          Array.from(context.getImageData(Math.round(box.x + box.width * 0.65), Math.round(y), 1, 1).data).slice(0, 3);

        return {
          background: sample(box.y + 24),
          contacts: [-2, -1].map((offset) => sample(box.y + box.height + offset)),
        };
      },
      { png: screenshot.toString('base64'), box: bounds },
    );

    await testInfo.attach(`${scheme}-contact-pixels`, {
      body: JSON.stringify(pixels),
      contentType: 'application/json',
    });

    for (const color of pixels.contacts) {
      expect(Math.max(...color.map((value, index) => Math.abs(value - pixels.background[index]!)))).toBeLessThanOrEqual(
        1,
      );
    }

    await captureFrames(page, testInfo, `${scheme}-end`, 2, 1);
    await expect.poll(() => group.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);

    const result = await recording.stop(testInfo, `${scheme}-switch`);

    expectSpatialConstraints(
      result,
      [
        { id: 'ACC-019-order', kind: 'gap', target: 'first', other: 'second', axis: 'y', min: -0.25, max: 16.25 },
        { id: 'ACC-019-attached', kind: 'gap', target: 'heading', other: 'panel', axis: 'y', min: 0, max: 0 },
        { id: 'ACC-019-inline', kind: 'relative', target: 'first', other: 'second', metric: 'x', min: 0, max: 0 },
      ],
      { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 3 },
    );
    await expect(second.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
    await expect(third.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
  }
});

test('[ACC-020] shared-edge effects continue across shorter content unmount and reduced motion is immediate', async ({
  page,
}, testInfo) => {
  await page.goto('/accordions/appearance');

  const group = page.getByTestId('switch-long-effects');
  const second = page.getByTestId('switch-long-effects-2');
  const third = page.getByTestId('switch-long-effects-3');

  await group.scrollIntoViewIfNeeded();
  await third.getByRole('button').click();
  await expect(second.locator('.md3e-Accordion-transition')).toHaveCount(0);

  const alpha = await second.evaluate((node) =>
    Number(getComputedStyle(node).getPropertyValue('--_md3e-accordion-shadow-start')),
  );

  expect(alpha).toBeGreaterThan(0);
  expect(alpha).toBeLessThan(1);
  await second.screenshot({ path: testInfo.outputPath('fade-after-content-unmount.png'), animations: 'allow' });
  await expect
    .poll(() =>
      second.evaluate((node) => Number(getComputedStyle(node).getPropertyValue('--_md3e-accordion-shadow-start'))),
    )
    .toBe(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await second.getByRole('button').click();
  await third.getByRole('button').click();
  await expect
    .poll(() =>
      second.evaluate((node) => Number(getComputedStyle(node).getPropertyValue('--_md3e-accordion-shadow-start'))),
    )
    .toBe(0);
  await expect(second).toHaveCSS('transition-duration', '0s');
});
