import { expect, test } from '@playwright/test';

test('month arrows skip disabled choices in the same column without changing the selection', async ({ page }) => {
  await page.goto('/calendar-slots');
  await page.getByRole('button', { name: 'Allow calendar slots' }).click();

  const calendar = page.getByRole('group', { name: 'Calendar slots', exact: true });
  const choice = (name: string) => calendar.getByRole('radio', { name, exact: true });

  await calendar.getByRole('button', { name: /Choose year/ }).click();
  await expect(choice('2024')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(choice('Feb')).toBeFocused();
  await expect(choice('Jun')).toBeDisabled();
  await page.keyboard.press('ArrowRight');
  await expect(choice('Mar')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(choice('Sep')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(choice('Mar')).toBeFocused();
  await expect(choice('Feb')).toBeChecked();
  await expect(page.getByTestId('calendar-slot-selection')).toHaveText('2024-02-29/partial/year');
});

test('RTL year arrows mirror, stop at the chooser bounds and preserve the tab stop on reentry', async ({ page }) => {
  await page.goto('/calendars');

  const calendar = page.getByRole('group', { name: 'Final year', exact: true });
  const year = (name: string) => calendar.getByRole('radio', { name, exact: true });

  await calendar.evaluate((root) => root.parentElement!.setAttribute('dir', 'rtl'));
  await year('2024').focus();
  await page.keyboard.press('ArrowRight');
  await expect(year('2023')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(year('2024')).toBeFocused();
  await page.keyboard.press('End');
  await expect(year('2026')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(year('2026')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(year('2023')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(year('2023')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('group', { name: 'Final month' }).getByRole('radio', { name: 'Feb' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(year('2023')).toBeFocused();
  await expect(year('2024')).toBeChecked();
  await expect(page.getByTestId('final-choices')).toBeEmpty();
});
