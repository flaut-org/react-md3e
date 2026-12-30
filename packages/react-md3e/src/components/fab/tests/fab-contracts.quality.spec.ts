import { expectRestingPressElevation } from '../../../../tests/browser/ui-quality/assertions';
import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-043] #43 a held FAB uses resting elevation instead of hover', async ({ page, story }) => {
  await story('qa-control-contracts--elevations');

  const buttons = page.locator('.story-row button');

  await expect(buttons).toHaveCount(4);

  for (const button of await buttons.all()) {
    await expectRestingPressElevation(page, button, button);
  }
});

test('[BUG-044] #44 fieldset disablement prevents FAB ink without blocking the legend or links', async ({
  page,
  story,
}, testInfo) => {
  await story('qa-control-contracts--elevations');

  let clicks = 0;

  for (const name of ['Inherited', 'Legend', 'Link']) {
    const control = page.getByLabel(name, { exact: true });
    const box = (await control.boundingBox())!;

    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();

    const ink = control.locator('[data-md3-ripple-ink]');

    if (name === 'Inherited' || testInfo.project.use.reducedMotion === 'reduce') {
      await expect(ink).toHaveCount(0);
    } else {
      await expect(ink).toHaveCount(1);
    }

    await page.mouse.up();

    if (name !== 'Inherited') {
      clicks += 1;
    }

    await expect(page.locator('output')).toHaveText(String(clicks));
    await expect(ink).toHaveCount(0);
  }
});
