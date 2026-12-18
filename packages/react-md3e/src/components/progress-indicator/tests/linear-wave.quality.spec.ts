import { progressIndicatorTokens } from '@flaut-travel/react-md3e/progress-indicator';
import { expect, test } from '@playwright/test';

test('[PI-005] linear progress paints separate wave crests and a clear track gap', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 800 });

  for (const [story, thickness] of [
    ['wavy-linear', 4],
    ['thick', 8],
    ['wavy-linear-indeterminate', 4],
    ['thick-wavy-linear-indeterminate', 8],
  ] as const) {
    await page.goto(`/iframe.html?id=components-progressindicator--${story}&viewMode=story`);

    const indicator = page.getByRole('progressbar', { name: 'Operation progress' });

    await expect(indicator).toHaveCSS('height', `${thickness + 6}px`);

    const head = await indicator.evaluate((node, trackColor) => {
      node.style.setProperty('background', 'white');
      node.style.setProperty('color', 'black');
      node.style.setProperty(trackColor, 'red');

      for (const animation of node.getAnimations({ subtree: true })) {
        animation.pause();
        animation.currentTime = 500;
      }

      const bar = node.querySelector('[data-md3-progress-active]')!.getBoundingClientRect();

      return Math.round(bar.right - node.getBoundingClientRect().left);
    }, progressIndicatorTokens.trackColor);
    // Computed masks and SVG dimensions look correct even when WebKit paints a solid rect.
    const png = await indicator.screenshot({ scale: 'css', animations: 'allow' });
    const { crests, gap, track } = await page.evaluate(
      async ({ image, edge }) => {
        const bitmap = new Image();

        bitmap.src = `data:image/png;base64,${image}`;
        await bitmap.decode();

        const canvas = document.createElement('canvas');

        canvas.width = bitmap.width;
        canvas.height = bitmap.height;

        const context = canvas.getContext('2d')!;

        context.drawImage(bitmap, 0, 0);

        const row = context.getImageData(0, 2, edge, 1).data;
        const center = Math.floor(bitmap.height / 2);
        const pixel = (x: number) => Array.from(context.getImageData(x, center, 1, 1).data).slice(0, 3);
        let count = 0;

        for (let index = 4; index < row.length; index += 4) {
          if (row[index]! < 128 && row[index - 4]! >= 128) {
            count += 1;
          }
        }

        return { crests: count, gap: pixel(edge + 2), track: pixel(edge + 8) };
      },
      { image: png.toString('base64'), edge: head },
    );

    expect(crests).toBeGreaterThanOrEqual(3);
    expect(gap).toEqual([255, 255, 255]);
    expect(track).toEqual([255, 0, 0]);
  }
});
