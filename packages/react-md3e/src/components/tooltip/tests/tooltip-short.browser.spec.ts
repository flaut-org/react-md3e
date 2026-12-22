import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { expectUsableOverlay, waitForOverlayEntry } from '../../../../tests/browser/ui-quality/assertions';

async function insidePopup(part: Locator) {
  return part.evaluate((element) => {
    const popup = element.closest('[role="dialog"]')!.getBoundingClientRect();
    const rect = element.getBoundingClientRect();

    return (
      rect.height > 0 &&
      rect.top >= popup.top - 0.5 &&
      rect.bottom <= popup.bottom + 0.5 &&
      element.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))
    );
  });
}

test.use({ viewport: { width: 320, height: 180 } });

test('[TT-104] short rich tooltips keep explanations and actions reachable without intercepting the trigger', async ({
  page,
}) => {
  await page.goto('/tooltips/short');

  const trigger = page.getByRole('button', { name: 'Baggage' });
  const popup = page.getByRole('dialog', { name: 'Baggage allowance' });
  const body = popup.getByText('Carry-on baggage: 8 kg.');
  const review = popup.getByRole('button', { name: 'Review' });
  const clear = popup.getByRole('button', { name: 'Clear' });
  const result = page.locator('output');

  await trigger.hover();
  await expect(popup).toBeVisible();
  await waitForOverlayEntry(popup);
  await expect.poll(() => insidePopup(popup.getByText('Baggage allowance'))).toBe(true);
  await expect.poll(() => insidePopup(body)).toBe(true);

  const box = (await body.boundingBox())!;
  const anchor = (await trigger.boundingBox())!;

  await page.mouse.click(anchor.x + anchor.width / 2, anchor.y + 5);
  await expect(result).toHaveText('Baggage');

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 10 });
  await page.mouse.wheel(0, 40);
  await expect(popup.getByText('Baggage allowance')).not.toBeInViewport();
  await page.mouse.wheel(0, 400);
  await expect.poll(() => insidePopup(review)).toBe(true);
  await expect.poll(() => insidePopup(clear)).toBe(true);
  await expectUsableOverlay(popup, review);
  await expectUsableOverlay(popup, clear);
  await review.click();
  await expect(result).toHaveText('Review');
  await page.keyboard.press('Escape');
  await expect(popup).toBeHidden();
});

test('[TT-104] keyboard focus reveals both actions in a short rich tooltip', async ({ page }) => {
  await page.goto('/tooltips/short');

  const trigger = page.getByRole('button', { name: 'Baggage' });
  const popup = page.getByRole('dialog', { name: 'Baggage allowance' });
  const review = popup.getByRole('button', { name: 'Review' });
  const clear = popup.getByRole('button', { name: 'Clear' });

  await page.keyboard.press('Tab');
  await expect(trigger).toBeFocused();
  await expect(popup).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(review).toBeFocused();
  await expect.poll(() => insidePopup(review)).toBe(true);
  await page.keyboard.press('Home');
  await expect.poll(() => insidePopup(popup.getByText('Carry-on baggage: 8 kg.'))).toBe(true);
  await page.keyboard.press('Tab');
  await expect(clear).toBeFocused();
  await expect.poll(() => insidePopup(clear)).toBe(true);
  await page.keyboard.press('Enter');
  await expect(page.locator('output')).toHaveText('Clear');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});
