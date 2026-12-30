import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-121] #121 standard and modal sheets share top corners', async ({ page, story }) => {
  await story('qa-control-contracts--sheets');
  await page.getByRole('button', { name: 'Show sheet' }).click();

  const papers = page.locator('.md3e-BottomSheet-paper');

  await expect(papers).toHaveCount(2);

  for (const paper of await papers.all()) {
    await expect(paper).toHaveCSS('border-top-left-radius', '28px');
    await expect(paper).toHaveCSS('border-top-right-radius', '28px');
  }
});

test('[BUG-122] #122 the drag handle contrasts with the sheet in forced colors', async ({ page, story }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await story('qa-control-contracts--sheets');
  await page.getByRole('button', { name: 'Show sheet' }).click();

  const modal = page.getByRole('dialog', { name: 'Modal' });
  const handle = modal.locator('.md3e-BottomSheet-dragHandleIndicator');

  await expect(handle).toHaveCSS('width', '32px');
  await expect(handle).toHaveCSS('height', '4px');

  const background = await modal.evaluate((n) => getComputedStyle(n).backgroundColor);

  await expect(handle).not.toHaveCSS('background-color', background);
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await page.getByRole('button', { name: 'No handle' }).click();

  const hidden = page.getByRole('dialog', { name: 'Hidden handle' });

  await expect(hidden).toBeVisible();
  await expect(hidden.locator('.md3e-BottomSheet-dragHandleIndicator')).toHaveCount(0);
});
