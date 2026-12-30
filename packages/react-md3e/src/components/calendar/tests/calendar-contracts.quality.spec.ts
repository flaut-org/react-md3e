import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-056] #56 CalendarDay does not submit its form', async ({ page, story }) => {
  await story('qa-control-contracts--forms');

  const log = page.locator('output');
  const day = page.getByRole('button', { name: 'Date', exact: true });

  await expect(day).toHaveAttribute('type', 'button');
  await day.click();
  await day.press('Enter');
  await expect(log).toBeEmpty();
});
