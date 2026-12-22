import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

async function checkHost(popup: Locator, scheme: 'light' | 'dark') {
  await expect(popup).toBeVisible();
  await expect(popup).toHaveCSS('color-scheme', scheme);
  expect(await popup.evaluate((el) => el.closest('[id$="-host"]')?.id)).toBe(`${scheme}-host`);
}

async function checkReopen(page: Page, trigger: Locator, popup: Locator, closeButton?: Locator) {
  await page.goto('/portal-hosts');

  for (const scheme of ['dark', 'light'] as const) {
    await page.getByRole('button', { name: scheme === 'dark' ? 'Mount dark host' : 'Switch to light host' }).click();
    await expect(page.locator(`#${scheme}-host`)).toBeAttached();
    await trigger.click();
    await checkHost(popup, scheme);

    if (closeButton) {
      await closeButton.click();
    } else {
      await page.keyboard.press('Escape');
    }

    await expect(popup).toBeHidden();
  }
}

test('[PH-047] menus follow a stable container callback on each opening', async ({ page }) => {
  for (const name of ['Commands', 'Create']) {
    await checkReopen(page, page.getByRole('button', { name, exact: true }), page.getByRole('menu'));
  }

  await page.goto('/portal-hosts');
  await page.getByRole('button', { name: 'Mount dark host' }).click();

  const parent = page.getByRole('button', { name: 'Parent' });

  await parent.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: 'More' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await checkHost(page.getByRole('menu').filter({ hasText: 'Export' }), 'dark');
  await expect(page.getByRole('menuitem', { name: 'Export' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('menu')).toHaveCount(0);
});

test('[PH-047] dialogs and sheets resolve the current portal host on each opening', async ({ page }) => {
  for (const name of ['Dialog', 'Side sheet', 'Bottom sheet', 'Drawer', 'Popover']) {
    await checkReopen(
      page,
      page.getByRole('button', { name, exact: true }),
      page.getByRole(name === 'Dialog' ? 'alertdialog' : 'dialog'),
    );
  }
});

test('[PH-047] fields and notifications inherit their current portal theme', async ({ page }) => {
  await checkReopen(page, page.getByRole('searchbox'), page.getByRole('dialog'));
  await checkReopen(page, page.getByRole('combobox'), page.getByRole('listbox'));
  await checkReopen(
    page,
    page.getByRole('button', { name: 'Notify' }),
    page.getByText('Saved', { exact: true }),
    page.getByRole('button', { name: 'Close notification' }),
  );

  for (const name of ['Choose departure', 'Choose trip']) {
    await checkReopen(page, page.getByRole('button', { name }), page.getByRole('dialog'));
  }
});

test('[PH-047] a null host falls back to the theme and a default-open menu sees its later sibling', async ({
  page,
}) => {
  await page.goto('/portal-hosts');
  await page.getByRole('button', { name: 'Commands' }).click();

  const menu = page.getByRole('menu');

  await expect(menu).toHaveCSS('color-scheme', 'light');
  await page.getByRole('menuitem', { name: 'Save' }).click();
  await expect(menu).toBeHidden();
  await page.getByRole('button', { name: 'Mount open menu' }).click();
  await checkHost(menu, 'dark');
});
