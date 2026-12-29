import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-108] #108 the region follows the supplied trigger ID on remount', async ({ page, story }) => {
  await story('qa-control-contracts--actions');

  const trigger = page.locator('#details-trigger');
  const region = page.getByRole('region', { name: 'Details' });

  for (const key of ['Space', 'Enter']) {
    await trigger.press(key);
    await expect(region).toBeVisible();
    await expect(region).toHaveAttribute('aria-labelledby', 'details-trigger');
    await expect(trigger).toHaveAttribute('aria-controls', (await region.getAttribute('id'))!);
    await trigger.click();
    await expect(region).toHaveCount(0);
  }
});
