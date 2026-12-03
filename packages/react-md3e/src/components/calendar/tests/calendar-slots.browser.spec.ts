import { expect, test } from '@playwright/test';

test('calendar replacement slots retain native routing, composed refs and live grid associations', async ({ page }) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/calendar-slots');

  const calendar = page.getByRole('group', { name: 'Calendar slots', exact: true });
  const header = calendar.locator('[data-calendar-slot-header]');
  const grid = calendar.getByRole('grid');
  const pages = calendar.locator('[data-calendar-slot-pages]');

  await expect(calendar).toHaveClass(/calendar-slot-consumer-root/);
  await expect(calendar).toHaveAttribute('data-slot-month', '2024-02-01');
  expect(await calendar.evaluate((node) => node.tagName)).toBe('SECTION');
  expect(await header.evaluate((node) => node.tagName)).toBe('HEADER');
  expect(await grid.evaluate((node) => node.tagName)).toBe('SECTION');
  expect(await pages.evaluate((node) => node.tagName)).toBe('ARTICLE');
  await expect(grid).toHaveAttribute('aria-multiselectable', 'true');

  const label = await grid.getAttribute('aria-labelledby');

  expect(label).toBeTruthy();
  await expect(header.locator('[aria-live="polite"]')).toHaveAttribute('id', label!);
  await expect(calendar.locator('svg[data-calendar-custom-icon]')).toHaveCount(3);
  await expect(calendar.locator('svg[data-calendar-custom-icon][aria-hidden="true"]')).toHaveCount(3);
  await expect(calendar.locator('[data-calendar-current] button[data-date][tabindex="0"]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Check calendar slot refs', exact: true }).click();
  await expect(calendar).toHaveAttribute('data-slot-ref-checked', 'true');
  await expect(calendar.getByRole('button', { name: 'Next month', exact: true })).toHaveAttribute(
    'data-slot-ref-checked',
    'true',
  );
  await expect(calendar.locator('[data-calendar-current] button[data-date="2024-02-29"]')).toHaveAttribute(
    'data-slot-ref-checked',
    'true',
  );
  await expect(calendar.locator('[ownerState], [currentMonth], [outsideCurrentMonth]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('calendar navigation and view slot handlers compose once and preventDefault vetoes their actions', async ({
  page,
}) => {
  await page.goto('/calendar-slots');

  const calendar = page.getByRole('group', { name: 'Calendar slots', exact: true });
  const actions = page.getByTestId('calendar-slot-actions');

  await calendar.getByRole('button', { name: 'Next month', exact: true }).click();
  await expect(calendar).toHaveAttribute('data-slot-month', '2024-02-01');
  await expect(actions).toHaveText('next');
  await calendar.locator('[data-calendar-heading-button]').click();
  await expect(calendar).toHaveAttribute('data-slot-view', 'day');
  await expect(actions).toHaveText('next,switch');
  await calendar.locator('[data-calendar-current] button[data-date="2024-02-20"]').click();
  await expect(page.getByTestId('calendar-slot-selection')).toBeEmpty();
  await expect(actions).toHaveText('next,switch,day');
  await page.getByRole('button', { name: 'Allow calendar slots', exact: true }).click();
  await calendar.getByRole('button', { name: 'Next month', exact: true }).click();
  await expect(calendar).toHaveAttribute('data-slot-month', '2024-03-01');
  await calendar.getByRole('button', { name: 'Previous month', exact: true }).click();
  await expect(calendar).toHaveAttribute('data-slot-month', '2024-02-01');
  await expect(actions).toHaveText('next,switch,day,next,previous');
  await calendar.locator('[data-calendar-heading-button]').click();
  await expect(calendar).toHaveAttribute('data-slot-view', 'year');
  await expect(calendar.getByRole('radio', { name: '2024', exact: true })).toBeFocused();
});

test('calendar month/year replacements preserve keyboard focus, owner state and vetoable selection', async ({
  page,
}) => {
  await page.goto('/calendar-slots');
  await page.getByRole('button', { name: 'Allow calendar slots', exact: true }).click();

  const calendar = page.getByRole('group', { name: 'Calendar slots', exact: true });
  const selection = page.getByTestId('calendar-slot-selection');

  await calendar.locator('[data-calendar-heading-button]').click();

  const selectedYear = calendar.getByRole('radio', { name: '2024', exact: true });

  await expect(selectedYear).toBeFocused();
  await expect(selectedYear).toHaveAttribute('data-slot-selected', 'true');
  await page.getByRole('button', { name: 'Veto calendar slots', exact: true }).click();
  await selectedYear.focus();
  await page.keyboard.press('ArrowRight');
  await expect(selectedYear).toBeFocused();
  await calendar.getByRole('radio', { name: '2025', exact: true }).click();
  await expect(calendar).toHaveAttribute('data-slot-view', 'year');
  await expect(selection).toBeEmpty();
  await page.getByRole('button', { name: 'Allow calendar slots', exact: true }).click();
  await selectedYear.focus();
  await page.keyboard.press('ArrowRight');
  await expect(calendar.getByRole('radio', { name: '2025', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(selection).toHaveText('2025-02-28/partial/year');
  await expect(calendar.getByRole('radio', { name: 'Feb', exact: true })).toBeFocused();
  await expect(calendar.getByRole('radio', { name: 'Jun', exact: true })).toBeDisabled();
  await expect(calendar.getByRole('radio', { name: 'Jun', exact: true })).toHaveAttribute('data-slot-disabled', 'true');
  await page.getByRole('button', { name: 'Veto calendar slots', exact: true }).click();
  await calendar.getByRole('radio', { name: 'Apr', exact: true }).click();
  await expect(calendar).toHaveAttribute('data-slot-view', 'month');
  await expect(selection).toHaveText('2025-02-28/partial/year');
  await page.getByRole('button', { name: 'Allow calendar slots', exact: true }).click();
  await calendar.getByRole('radio', { name: 'Apr', exact: true }).click();
  await expect(selection).toHaveText('2025-04-28/partial/month');
  await calendar.locator('[data-calendar-current] button[data-date="2025-04-30"]').click();
  await expect(selection).toHaveText('2025-04-30/finish/day');
  await page.keyboard.press('ArrowRight');
  await expect(calendar.locator('[data-calendar-current] button[data-date="2025-05-01"]')).toBeFocused();
  await expect(selection).toHaveText('2025-04-30/finish/day');
});
