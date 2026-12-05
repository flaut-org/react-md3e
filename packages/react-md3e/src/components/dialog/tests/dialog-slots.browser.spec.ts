import { expect, test } from '@playwright/test';
import { dialogClasses } from '../dialog.classes';

const story = 'http://127.0.0.1:6106/iframe.html?id=components-dialog-slots--forwarding-parts&viewMode=story';

test('Dialog slots target all actual parts and preserve native handlers, focus and ref cleanup', async ({ page }) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(story);

  const trigger = page.getByRole('button', { name: 'Open custom slot dialog', exact: true });

  await trigger.click();

  const dialog = page.getByRole('alertdialog', { name: 'Custom slot dialog', exact: true });

  await expect(dialog).toHaveAttribute('data-custom-dialog-paper', '');
  await expect(dialog).toHaveAttribute('data-md3-dialog', '');
  await expect(dialog).toHaveAttribute('data-owner-open', 'true');
  await expect(dialog).toHaveAttribute('data-owner-fullscreen', 'false');
  await expect(dialog).toHaveAttribute('data-owner-scroll', 'paper');
  await expect(dialog).toHaveAttribute('aria-modal', 'true');
  await expect(dialog).toHaveClass(/slot-paper-class/);
  await expect(dialog).toHaveClass(new RegExp(dialogClasses.paper));
  await expect(dialog).toHaveClass(new RegExp(dialogClasses.scrollPaper));
  await expect(dialog).not.toHaveClass(new RegExp(dialogClasses.fullScreen));
  await expect(dialog).toHaveCSS('display', 'flex');
  await expect(dialog).toHaveCSS('outline-offset', '2px');

  for (const part of ['root', 'backdrop', 'container'] as const) {
    const element = page.getByTestId(`dialog-slot-${part}`);

    await expect(element).toHaveAttribute(`data-custom-dialog-${part}`, '');
    await expect(element).toHaveClass(new RegExp(`slot-${part}-class`));
    await expect(element).toHaveClass(new RegExp(dialogClasses[part]));
    await expect(element).not.toHaveAttribute('slots');
    await expect(element).not.toHaveAttribute('slotProps');
    await expect(element).not.toHaveAttribute('ownerState');
  }

  await expect(page.getByTestId('dialog-slot-container')).toHaveClass(new RegExp(dialogClasses.scrollPaper));

  const check = dialog.getByRole('button', { name: 'Check slot refs', exact: true });
  const close = dialog.getByRole('button', { name: 'Close custom slot dialog', exact: true });

  await expect(check).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(check).toBeFocused();
  await check.click();
  await expect(page.getByTestId('dialog-slot-attached')).toHaveText('true');
  await expect(page.getByTestId('dialog-refs-match')).toHaveText('true');
  await expect(page.getByTestId('dialog-root-clicks')).toHaveText('1');
  await expect(page.getByTestId('dialog-slot-clicks')).toHaveText('1');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(page.getByTestId('dialog-slot-reason')).toHaveText('escapeKeyDown');
  await expect(page.getByTestId('dialog-slot-attached')).toHaveText('false');
  await trigger.click();
  await page.getByTestId('dialog-slot-container').click({ position: { x: 5, y: 5 } });
  await expect(dialog).toHaveCount(0);
  await expect(page.getByTestId('dialog-slot-reason')).toHaveText('backdropClick');
  expect(errors).toEqual([]);
});
