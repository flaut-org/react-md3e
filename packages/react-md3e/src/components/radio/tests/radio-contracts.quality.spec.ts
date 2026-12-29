import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-067] #67 radio dots fade only when motion is enabled', async ({ page, story }, testInfo) => {
  for (const motionScheme of ['expressive', 'standard']) {
    await story('qa-control-contracts--selection', { motionScheme });

    const dots = page.locator('[data-indicator=radio]');

    await expect(dots).toHaveCount(2);

    const reduced = testInfo.project.use.reducedMotion === 'reduce';

    for (const index of [1, 0]) {
      const dot = dots.nth(index);
      const recording = await dot.evaluateHandle((n) => {
        const frames: number[] = [];
        let frame = 0;
        const sample = () => {
          frames.push(Number(getComputedStyle(n, '::after').opacity));
          frame = requestAnimationFrame(sample);
        };

        sample();

        return () => {
          cancelAnimationFrame(frame);

          return frames;
        };
      });

      await page.getByRole('radio').nth(index).click();
      await expect(page.getByRole('radio').nth(index)).toBeChecked();
      await expect.poll(() => dot.evaluate((n) => getComputedStyle(n, '::after').opacity)).toBe('1');

      const frames = await recording.evaluate((stop) => stop());

      await recording.dispose();
      await testInfo.attach(`${motionScheme + index}.json`, {
        body: JSON.stringify(frames),
        contentType: 'application/json',
      });
      expect(frames.some((v) => v > 0 && v < 1)).toBe(!reduced);

      if (reduced) {
        expect(await dot.evaluate((n) => getComputedStyle(n, '::after').transitionDuration)).toBe('0s');
      }
    }
  }
});
