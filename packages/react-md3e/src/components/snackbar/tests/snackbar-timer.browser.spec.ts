import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const timeout = 'timeout:null, false:null';

async function openTimer(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/essentials/snackbar-timer');
  await page.clock.install({ time: new Date('2026-01-01T12:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T12:01:00Z'));

  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const configure = (name: string) => button(name).dispatchEvent('click');
  const undo = button('Undo');

  await button('Show').click();
  await expect(undo).toBeVisible();

  return { button, configure, undo, events: page.locator('output') };
}

test('[SBT-001] Snackbar preserves hover and focus across timing changes', async ({ page }) => {
  const { button, configure, undo, events } = await openTimer(page);

  await undo.hover();
  await configure('Shorten');
  await page.clock.fastForward(1200);
  await expect(events).toBeEmpty();
  await undo.focus();
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await configure('Toggle window pause');
  await page.mouse.move(0, 0);
  await page.clock.fastForward(1200);
  await expect(undo).toBeFocused();
  await expect(events).toBeEmpty();
  await button('Hide').focus();
  await page.clock.fastForward(599);
  await expect(events).toBeEmpty();
  await page.clock.fastForward(1);
  await expect(events).toHaveText(timeout);
});

test('[SBT-001] Snackbar keeps focus pauses through persistent mode and resets on reopen', async ({ page }) => {
  const { button, configure, undo, events } = await openTimer(page);

  await configure('Persist');
  await undo.focus();
  await configure('Shorten');
  await page.clock.fastForward(1200);
  await expect(undo).toBeFocused();
  await expect(events).toBeEmpty();
  await configure('Hide');
  await page.clock.runFor(100);
  await expect(undo).toBeHidden();
  await button('Show').click();
  await page.clock.fastForward(599);
  await expect(events).toBeEmpty();
  await page.clock.fastForward(1);
  await expect(events).toHaveText(timeout);
});

test('[SBT-001] Snackbar replaces the duration but preserves remaining time on window blur opt-out', async ({
  page,
}) => {
  const { configure, events } = await openTimer(page);

  await page.clock.fastForward(1300);
  await configure('Shorten');
  await page.clock.fastForward(400);
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await page.clock.fastForward(1200);
  await expect(events).toBeEmpty();
  await configure('Toggle window pause');
  await page.clock.fastForward(199);
  await expect(events).toBeEmpty();
  await page.clock.fastForward(1);
  await expect(events).toHaveText(timeout);
});
