import { expect, test } from '@playwright/test';

test('Slider named replacements preserve registered inputs, keyboard changes, external forms and ref cleanup', async ({
  page,
}) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-slider-slots--composition&viewMode=story');

  const root = page.getByTestId('slider-slot-root');
  const minimum = root.getByRole('slider', { name: 'Slotted minimum' });
  const maximum = root.getByRole('slider', { name: 'Slotted maximum' });

  await expect(root).toHaveJSProperty('tagName', 'SECTION');
  await expect(root).toHaveAttribute('role', 'group');
  await expect(root.locator('[data-slot-rail]')).toHaveCount(2);
  await expect(root.locator('[data-slot-track]')).toHaveCount(1);
  await expect(root.locator('[data-slot-thumb]')).toHaveCount(2);
  await expect(root.locator('[data-slot-input]')).toHaveCount(2);
  await expect(root.locator('[data-slot-mark]')).toHaveCount(3);
  await expect(root.locator('[data-slot-mark-label]')).toHaveText(['Low', 'Middle', 'High']);
  await expect(root.locator('[data-slot-value-label]')).toHaveCount(2);
  await page.getByRole('button', { name: 'Read slider refs' }).click();
  await expect(page.getByTestId('slider-slot-refs')).toHaveText('registered');
  await minimum.focus();
  await minimum.press('ArrowRight');
  await expect(minimum).toHaveValue('21');
  await expect(minimum).toHaveAttribute('data-slot-value', '21');
  await expect(root).toHaveAttribute('data-values', '21,80');
  await expect(root.locator('[data-slot-track]')).toHaveAttribute('data-slot-interval', '21,80');
  await expect(root.locator('[data-slot-value-label][data-open="true"]')).toHaveText('21');
  await expect(page.getByTestId('slider-slot-counts')).toHaveText('1:1:1');
  await minimum.press('Tab');
  await expect(maximum).toBeFocused();
  await maximum.press('ArrowLeft');
  await expect(maximum).toHaveValue('79');
  await expect(root).toHaveAttribute('data-values', '21,79');
  await expect(page.getByTestId('slider-slot-counts')).toHaveText('2:2:3');
  await page.getByRole('button', { name: 'Read form values' }).click();
  await expect(page.getByTestId('slider-slot-form')).toHaveText('21,79');
  await page.getByRole('button', { name: 'Toggle slider' }).click();
  await page.getByRole('button', { name: 'Read slider refs' }).click();
  await expect(page.getByTestId('slider-slot-refs')).toHaveText('cleaned');
  await expect(root).toHaveCount(0);
  expect(errors).toEqual([]);
});
