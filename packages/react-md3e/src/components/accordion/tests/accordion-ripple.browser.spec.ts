import { expect, test } from '@playwright/test';

test('[ACC-018] summary inherits shared ripple geometry without stacking a solid pressed tint', async ({
  page,
}, testInfo) => {
  await page.goto('/accordions/appearance');

  const root = page.getByTestId('adjacent-2');
  const button = root.getByRole('button');

  await button.click();
  await expect.poll(() => root.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);

  const box = (await button.boundingBox())!;

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();

  try {
    const ink = button.locator('[data-md3-ripple-ink]');

    await expect(ink).toHaveCount(1);

    const geometry = await ink.evaluate((node) => {
      const surface = node.parentElement!.getBoundingClientRect();
      const host = node.parentElement!.parentElement!.getBoundingClientRect();

      return {
        surface: { x: surface.x, y: surface.y, width: surface.width, height: surface.height },
        host: { x: host.x, y: host.y, width: host.width, height: host.height },
      };
    });

    for (const dimension of ['x', 'y', 'width', 'height'] as const) {
      expect(Math.abs(geometry.surface[dimension] - geometry.host[dimension])).toBeLessThanOrEqual(0.5);
    }

    await expect(ink).toHaveCSS('animation-duration', '0.45s');
    await expect.poll(() => button.evaluate((node) => getComputedStyle(node, '::before').opacity)).toBe('0');
    await root.screenshot({ path: testInfo.outputPath('summary-pressed-ripple.png'), animations: 'allow' });
  } finally {
    await page.mouse.up();
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await button.scrollIntoViewIfNeeded();

  const reducedBox = (await button.boundingBox())!;

  await page.mouse.move(reducedBox.x + reducedBox.width / 2, reducedBox.y + reducedBox.height / 2);
  await page.mouse.down();

  try {
    await expect(button.locator('[data-md3-ripple-ink]')).toHaveCount(0);
    await expect.poll(() => button.evaluate((node) => getComputedStyle(node, '::before').opacity)).toBe('0.1');
  } finally {
    await page.mouse.up();
  }
});
