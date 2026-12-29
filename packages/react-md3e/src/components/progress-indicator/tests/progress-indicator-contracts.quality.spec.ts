import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-133] #133 a low positive value paints a full dot and preserves the track gap', async ({ page, story }) => {
  await story('qa-control-contracts--indicators');

  const roots = page.locator('[data-md3-progress-indicator]');

  await expect(roots).toHaveCount(40);

  for (const root of await roots.all()) {
    const value = Number(await root.getAttribute('aria-valuenow'));
    const active = root.locator('[data-md3-progress-active]');

    if (value === 0) {
      await expect(active).toBeHidden();
    } else {
      const bar = (await active.boundingBox())!;

      if (value <= 1) {
        expect(bar.width).toBe(bar.height);
        expect(bar.width).toBeGreaterThanOrEqual(4);

        const gap = await root.evaluate((node) => {
          const track = node.querySelector('[data-md3-progress-track]')!.getBoundingClientRect();
          const dot = node.querySelector('[data-md3-progress-active]')!.getBoundingClientRect();

          return Math.max(track.left - dot.right, dot.left - track.right);
        });

        expect(gap).toBeCloseTo(4, 1);
      } else {
        expect(bar.width).toBeCloseTo((40 * value) / 100, 1);
      }
    }
  }
});
