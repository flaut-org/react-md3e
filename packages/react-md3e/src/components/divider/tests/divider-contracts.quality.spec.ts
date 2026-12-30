import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-102] #102 vertical dividers fit compact icon rows at enlarged text sizes', async ({ page, story }) => {
  await story('qa-control-contracts--dividers');

  const rules = page.getByRole('separator');

  for (let index = 0; index < 4; index += 1) {
    await expect(rules.nth(index)).toHaveCSS('width', '1px');
    await expect(rules.nth(index)).toHaveCSS('height', '24px');
  }
});

test('[BUG-103] #103 vertical margins fit within the parent content height', async ({ page, story }) => {
  await story('qa-control-contracts--dividers');

  const rules = page.getByRole('separator');

  for (const [i, end] of [
    [4, 0],
    [5, 16],
  ] as const) {
    const gaps = await rules.nth(i).evaluate((n) => {
      const r = n.getBoundingClientRect();
      const p = n.parentElement!.getBoundingClientRect();

      return [r.top - p.top - 4, p.bottom - r.bottom - 4];
    });

    expect(gaps).toEqual([16, end]);
  }
});
