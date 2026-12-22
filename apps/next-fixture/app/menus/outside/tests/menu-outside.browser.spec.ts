import { expect, test } from '@playwright/test';

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(reducedMotion, () => {
    test.use({ reducedMotion });

    test('[MNU-135] a canceled outside press retains menu focus and requests dismissal once', async ({ page }) => {
      for (const veto of ['close', 'change', 'prevent', 'none']) {
        for (const modal of [true, false]) {
          await page.goto('/menus/outside');
          await page.getByLabel('Cancel outside press').selectOption(veto);
          await page.getByLabel('Modal').setChecked(modal);

          const trigger = page.getByRole('button', { name: 'Commands' });
          const outside = await page.getByRole('button', { name: 'Outside action' }).evaluate((button) => {
            const rect = button.getBoundingClientRect();

            return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
          });
          const first = page.getByRole('menuitem', { name: 'Alpha' });

          await trigger.press('Enter');
          await expect(first).toBeFocused();
          await page.mouse.click(outside.x, outside.y);
          await expect(page.getByTestId('requests')).toHaveText('1');
          await expect(page.getByTestId('actions')).toHaveText(modal ? '0' : '1');

          if (veto !== 'none') {
            await expect(first).toBeFocused();
            await page.keyboard.press('ArrowDown');
            await expect(page.getByRole('menuitem', { name: 'Beta' })).toBeFocused();
            await page.keyboard.press('Escape');
            await expect(trigger).toBeFocused();
          }

          await expect(page.getByRole('menu')).toBeHidden();
        }
      }
    });
  });
}
