import { expect, test } from '@playwright/test';

test('[TPS-001] semantic and forwarding roots retain CSS scopes in server HTML without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto('http://127.0.0.1:3100/theme-provider');

  const root = page.getByTestId('semantic-theme');

  await expect(root).toHaveJSProperty('tagName', 'SECTION');
  await expect(root).toHaveClass(/fixture-card/);
  await expect(root).toHaveAttribute('dir', 'rtl');
  await expect(root).toHaveAttribute('data-md3-theme', '');
  await expect(root).toHaveAttribute('data-color-scheme', 'light');
  await expect(root).toHaveCSS('--md-breakpoint-md', '777px');
  await expect(root).toHaveCSS('--md-breakpoint-sm', '600px');
  await expect(root).toHaveCSS('padding', '16px');
  await expect(root.getByRole('button', { name: 'Themed action' })).toBeVisible();
  await expect(page.getByTestId('nested-slot-theme')).toHaveCSS('color-scheme', 'dark');
  await expect(page.getByTestId('nested-slot-theme')).toHaveCSS('--md-breakpoint-md', '900px');
  await expect(page.getByTestId('forwarded-theme')).toHaveAttribute('data-forwarded-root', '');
  await expect(page.getByTestId('forwarded-theme')).toHaveCSS('color-scheme', 'light dark');
  await context.close();
});

test('[TPS-002] client root slots forward refs, clean up and deliver each native activation once', async ({ page }) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/theme-provider');
  await expect(page.getByTestId('root-ref-state')).toHaveText('client-slot-theme');
  await expect(page.getByTestId('client-slot-theme')).toHaveAttribute('data-client-root', '');
  await page.getByRole('button', { name: 'Slot action', exact: true }).click();
  await expect(page.getByTestId('root-click-count')).toHaveText('1');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('root-click-count')).toHaveText('2');
  await page.keyboard.press('Space');
  await expect(page.getByTestId('root-click-count')).toHaveText('3');
  await page.getByRole('button', { name: 'Toggle root', exact: true }).click();
  await expect(page.getByTestId('root-ref-state')).toHaveText('detached');
  await expect(page.getByTestId('client-slot-theme')).toHaveCount(0);
  await page.getByRole('button', { name: 'Toggle root', exact: true }).click();
  await expect(page.getByTestId('root-ref-state')).toHaveText('client-slot-theme');
  await expect(page.getByTestId('root-click-count')).toHaveText('3');
  expect(errors).toEqual([]);
});
