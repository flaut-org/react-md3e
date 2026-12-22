import { expect, test } from '@playwright/test';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(reducedMotion, () => {
    test.use({ reducedMotion });

    test('[CDP-001] date numerals change color with their selection circles', async ({ page }, testInfo) => {
      await page.goto('/calendars');

      for (const [name, from, to] of [
        ['Single date', '28', '25'],
        ['Travel dates', '27', '20'],
      ] as const) {
        const day = (date: string) =>
          `[aria-label="${name}"] [data-calendar-current] button[data-date="2024-02-${date}"][data-outside="false"]`;
        const targets = { previous: day(from), next: day(to) };
        const next = page.locator(targets.next);

        await next.scrollIntoViewIfNeeded();
        await expect(page.locator(targets.previous)).toHaveAttribute('data-selected', 'true');
        await expect(next).toHaveAttribute('data-selected', 'false');

        const paint = await page.evaluateHandle((selectors) => {
          const sample = (selector: string) => {
            const button = document.querySelector(selector)!;

            return {
              selected: button.getAttribute('data-selected') === 'true',
              text: getComputedStyle(button).color,
              circle: getComputedStyle(button, '::before').backgroundColor,
            };
          };
          const read = () => ({ previous: sample(selectors.previous), next: sample(selectors.next) });
          const frames = [read()];
          let frameId: number;

          const record = () => {
            frames.push(read());
            frameId = requestAnimationFrame(record);
          };

          frameId = requestAnimationFrame(record);

          return () => {
            cancelAnimationFrame(frameId);

            return frames;
          };
        }, targets);
        const motion = await recordMotion(page, targets, 360, 'pointerdown');

        await next.click();
        await expect(next).toHaveAttribute('data-selected', 'true');
        await page.waitForTimeout(250);

        const frames = await paint.evaluate((stop) => stop());

        await paint.dispose();

        const recording = await motion.stop(testInfo, `selection-${to}`);

        for (const target of ['previous', 'next'] as const) {
          const initial = recording.frames[0]!.elements[target]!;

          expectSpatialConstraints(
            recording,
            (['x', 'y', 'width', 'height'] as const).map((metric) => ({
              id: `${target}-${metric}`,
              kind: 'range',
              target,
              metric,
              min: initial[metric],
              max: initial[metric],
            })),
            { minSamples: 3 },
          );

          const changed = frames
            .map((frame) => frame[target])
            .filter((state) => state.selected === (target === 'next'));

          expect(changed.length).toBeGreaterThan(2);

          const settled = changed.at(-1)!;

          expect(settled.text).not.toBe(frames[0]![target].text);
          expect(settled.circle).not.toBe(frames[0]![target].circle);
          expect(changed.filter((state) => state.text !== settled.text || state.circle !== settled.circle)).toEqual([]);
        }
      }
    });
  });
}
