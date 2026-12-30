import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-132] #132 ink and container overrides apply to every color role', async ({ page, story }) => {
  await story('qa-control-contracts--indicators');

  const roots = page.locator('[data-md3-loading-indicator]');

  await expect(roots).toHaveCount(6);

  for (const root of await roots.all()) {
    await root.evaluate((n) => {
      n.style.setProperty('--md-loading-indicator-color', 'rgb(10,20,30)');
      n.style.setProperty('--md-loading-indicator-container-color', 'rgb(230,235,240)');
    });
    await expect(root).toHaveCSS('color', 'rgb(10, 20, 30)');

    if ((await root.getAttribute('data-variant')) === 'contained') {
      await expect(root).toHaveCSS('background-color', 'rgb(230, 235, 240)');
    }
  }
});
