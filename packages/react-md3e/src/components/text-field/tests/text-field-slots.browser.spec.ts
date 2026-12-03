import { expect, test } from '@playwright/test';

test('TextField slots replace all five parts while preserving associations, controlled events and refs', async ({
  page,
}) => {
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-textfield-slots--composition&viewMode=story');

  const root = page.getByTestId('text-field-slot-root');
  const control = page.getByRole('textbox', { name: 'Slotted traveler' });

  await expect(root).toHaveAttribute('data-slot-root', '');
  await expect(root).toHaveAttribute('data-owner-variant', 'outlined');
  await expect(root.locator('[data-slot-container]')).toHaveClass(/legacy-container/);
  await expect(root.locator('[data-slot-container]')).toHaveClass(/slotted-container/);
  await expect(root.locator('[data-slot-container]')).toHaveCSS('min-height', '56px');
  await expect(control).toHaveAttribute('data-slot-control', '');
  await expect(control).toHaveAttribute('id', 'slotted-traveler');
  await expect(control).toHaveAttribute('maxlength', '20');
  await expect(control).toHaveAttribute('aria-labelledby', 'slotted-label');
  await expect(control).toHaveAttribute('aria-describedby', 'slotted-helper');
  await expect(control).toHaveAccessibleDescription('Associated helper');
  await expect(control).toHaveClass(/legacy-control/);
  await expect(control).toHaveClass(/slotted-control/);
  await expect(page.getByTestId('text-field-slot-label')).toHaveAttribute('data-slot-label', '');
  await expect(page.getByTestId('text-field-slot-label')).toHaveAttribute('for', 'slotted-traveler');
  await expect(page.getByTestId('text-field-slot-helper')).toHaveAttribute('data-slot-helper', '');
  await control.pressSequentially('A');
  await expect(control).toHaveValue('A');
  await expect(page.getByTestId('text-field-slot-counts')).toHaveText('{"own":1,"input":1,"native":1}');
  await page.getByRole('button', { name: 'Read refs' }).click();
  await expect(page.getByTestId('text-field-slot-refs')).toHaveText('same control and container');
  await page.getByRole('button', { name: 'Toggle field' }).click();
  await page.getByRole('button', { name: 'Read refs' }).click();
  await expect(page.getByTestId('text-field-slot-refs')).toHaveText('detached');
});

test('TextField multiline slots preserve the native textarea and RTL scope', async ({ page }) => {
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-textfield-slots--multiline&viewMode=story');

  const control = page.getByRole('textbox', { name: 'Slotted notes' });
  const root = page.locator('[data-md3-text-field]');

  await expect(root).toHaveJSProperty('tagName', 'SECTION');
  await expect(root).toHaveAttribute('dir', 'rtl');
  await expect(control).toHaveJSProperty('tagName', 'TEXTAREA');
  await expect(control).toHaveAttribute('rows', '4');
  await expect(control).toHaveAccessibleDescription('Native textarea');
  await control.fill('Notes');
  await expect(control).toHaveValue('Notes');
});
