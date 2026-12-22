import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';

async function expectVisibleFocus(row: Locator) {
  await expect(row).toBeFocused();
  await expect(row).toHaveCSS('outline-style', 'solid');

  const screenshot = await row.screenshot();
  const contrast = await row.evaluate(async (_, png) => {
    const image = new Image();

    image.src = `data:image/png;base64,${png}`;
    await image.decode();

    const canvas = document.createElement('canvas');

    canvas.width = image.width;
    canvas.height = image.height;

    const context = canvas.getContext('2d')!;

    context.drawImage(image, 0, 0);

    const luminance = (x: number) => {
      const pixel = context.getImageData(x, Math.floor(image.height / 2), 1, 1).data;
      const linear = (value: number) => {
        const channel = value / 255;

        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      };

      return 0.2126 * linear(pixel[0]!) + 0.7152 * linear(pixel[1]!) + 0.0722 * linear(pixel[2]!);
    };
    const ring = luminance(1);
    const fill = luminance(7);

    return (Math.max(ring, fill) + 0.05) / (Math.min(ring, fill) + 0.05);
  }, screenshot.toString('base64'));

  expect(contrast).toBeGreaterThanOrEqual(3);
}

test('[MKF-001] keyboard focus contrasts with checked and unchecked rows after pointer selection', async ({ page }) => {
  await page.goto('/menus/focus');

  for (const name of ['light standard', 'dark standard', 'light vibrant', 'dark vibrant']) {
    const trigger = page.getByRole('button', { name, exact: true });
    const alpha = page.getByRole('menuitemradio', { name: 'Alpha' });
    const beta = page.getByRole('menuitemradio', { name: 'Beta' });

    await trigger.click();
    await beta.click();
    await expect(beta).toBeChecked();
    await expect(beta).toHaveCSS('outline-style', 'none');
    await page.keyboard.press('Home');
    await expectVisibleFocus(alpha);
    await page.keyboard.press('ArrowDown');
    await expectVisibleFocus(beta);
    await expect(beta).toBeChecked();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  }
});

test('[MKF-001] pointer-opened SplitButton shows focus on commands and submenu triggers', async ({ page }) => {
  await page.goto('/split-buttons');

  const trigger = page.getByRole('button', { name: 'More send options' });

  await trigger.click();
  await expect(page.getByRole('menu')).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await expectVisibleFocus(page.getByRole('menuitem', { name: 'Schedule send' }));
  await page.keyboard.press('End');
  await expectVisibleFocus(page.getByRole('menuitem', { name: 'Send format' }));
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(page.getByTestId('primary-count')).toHaveText('0');
});
