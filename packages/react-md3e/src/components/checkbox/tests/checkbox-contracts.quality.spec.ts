import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-070] #70 forced colors use the same system palette for invalid and valid checkboxes', async ({
  page,
  story,
}) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await story('qa-control-contracts--selection');

  const forced = await page.evaluate(() => matchMedia('(forced-colors: active)').matches);
  const controls = page.getByRole('checkbox');

  await expect(controls).toHaveCount(12);

  const colors = (i: number) =>
    controls
      .nth(i)
      .locator('[data-indicator]')
      .evaluate((n) => {
        const s = getComputedStyle(n);

        return [s.borderTopColor, s.color, s.backgroundColor];
      });

  for (const i of [0, 1, 2, 6, 7, 8]) {
    await expect(controls.nth(i + 3)).toHaveAttribute('aria-invalid', 'true');
    await expect(controls.nth(i + 3)).toHaveAccessibleDescription('Choose an option');

    if (forced || i >= 6) {
      expect(await colors(i + 3)).toEqual(await colors(i));
    } else {
      expect(await colors(i + 3)).not.toEqual(await colors(i));
    }
  }
});
