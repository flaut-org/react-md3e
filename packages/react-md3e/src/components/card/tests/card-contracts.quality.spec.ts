import { expectRestingPressElevation } from '../../../../tests/browser/ui-quality/assertions';
import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-093] #93 press overrides hover on all card variants', async ({ page, story }) => {
  await story('qa-control-contracts--elevations');

  const cards = page.locator('.md3e-Card-root');

  await expect(cards).toHaveCount(3);

  for (const card of await cards.all()) {
    await expectRestingPressElevation(page, card.getByRole('button'), card);
  }
});
