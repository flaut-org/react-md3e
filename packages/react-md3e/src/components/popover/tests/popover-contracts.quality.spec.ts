import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-089] #89 prevented close actions leave the popover usable', async ({ page, story }) => {
  await story('qa-control-contracts--actions');

  const trigger = page.getByRole('button', { name: 'Edit' });

  await trigger.click();

  const stay = page.getByRole('button', { name: 'Stay' });

  await stay.click();
  await stay.press('Enter');
  await stay.press('Space');
  await expect(page.locator('output')).toBeEmpty();
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(trigger).toBeFocused();
  await expect(page.locator('output')).toHaveText('closeButtonClick');
});
