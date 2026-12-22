import { expect, test } from '@playwright/test';
import { recordMotion } from '../../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../../tests/browser/ui-quality/spatial';

for (const policy of ['media', 'prop', 'interrupted'] as const) {
  test.describe(policy, () => {
    test('[CAL-053] enabling motion cannot replay settled calendar pages', async ({ page }, testInfo) => {
      await page.emulateMedia({ reducedMotion: policy === 'media' ? 'reduce' : 'no-preference' });
      await page.goto('/calendars/motion');

      const reduce = page.getByRole('checkbox', { name: 'Reduce animations' });
      const next = page.getByRole('button', { name: 'Next month', exact: true });

      if (policy === 'prop') {
        await reduce.check();
      }

      await next.first().click();
      await next.last().click();
      await expect(page.locator('output')).toHaveText('2 months, 0 values');

      if (policy === 'interrupted') {
        await expect(page.locator('[data-md3-range-calendar] [data-calendar-previous]').first()).toBeVisible();
        await page.emulateMedia({ reducedMotion: 'reduce' });
      }

      await next.last().focus();
      await page.waitForTimeout(700);

      const recorder = await recordMotion(page, {
        single: '[data-md3-calendar] [data-calendar-current]',
        first: '[data-md3-range-calendar] > :first-child [data-calendar-current]',
        last: '[data-md3-range-calendar] > :last-child [data-calendar-current]',
        outgoing: '[data-calendar-previous]',
      });

      if (policy !== 'prop') {
        await page.emulateMedia({ reducedMotion: 'no-preference' });
      } else {
        await reduce.uncheck();
      }

      await page.waitForTimeout(500);

      const recording = await recorder.stop(testInfo);
      const bounds = (['single', 'first', 'last'] as const).flatMap((target) =>
        (['x', 'y', 'width', 'height'] as const).map((metric) => {
          const value = recording.frames[0]!.elements[target]![metric];

          return { id: `${target}-${metric}`, target, kind: 'range' as const, metric, min: value, max: value };
        }),
      );

      expectSpatialConstraints(recording, bounds);
      expect(recording.frames.some(({ elements }) => elements.outgoing?.rendered)).toBe(false);
      await expect(page.locator('[data-calendar-previous]')).toHaveCount(0);
      await expect(page.locator('output')).toHaveText('2 months, 0 values');
      await expect(page.getByRole('grid', { name: 'December 2026' })).toHaveCount(2);
      await expect(page.getByRole('grid', { name: 'January 2027' })).toHaveCount(1);

      if (policy !== 'prop') {
        await expect(next.last()).toBeFocused();
      }
    });
  });
}
