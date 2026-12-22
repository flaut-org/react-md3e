import { expect, test } from '@playwright/test';

test('[SRCH-095] the closing query accepts edits and activation keys without submitting', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--destinations&viewMode=story');

  const reduced = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const bar = page.locator('[data-md3-search-anchor] input');
  const view = page.getByRole('dialog', { name: 'Search destinations' });
  const field = view.getByRole('searchbox');

  await bar.click();
  await expect(field).toBeFocused();
  await field.fill('Initial');

  const keys = await page.evaluateHandle(() => {
    const events: { key: string; query: boolean; exiting: boolean }[] = [];

    document.addEventListener(
      'keydown',
      (event) => {
        const input = event.target;

        events.push({
          key: event.key,
          query: input instanceof HTMLInputElement && input.matches('[data-md3-search-input]'),
          exiting: input instanceof Element && Boolean(input.closest('[data-ending-style]')),
        });
      },
      { capture: true },
    );

    return events;
  });

  for (const key of ['Z', 'Enter', 'ArrowDown']) {
    await view.evaluate(async (popup) => {
      await Promise.all(popup.getAnimations({ subtree: true }).map((animation) => animation.finished));
    });
    await page.keyboard.press('Escape');

    if (reduced) {
      await expect(view).toHaveCount(0);
      await expect(bar).toBeFocused();
    } else {
      await page.waitForFunction(() => {
        const query = document.querySelector('[role="dialog"][data-ending-style] [role="searchbox"]');

        if (!query) {
          return false;
        }

        const box = query.getBoundingClientRect();

        return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === query;
      });
    }

    await page.keyboard.press(key);
    expect(await keys.evaluate((events) => events.at(-1))).toEqual({ key, query: true, exiting: !reduced });
    await expect(view).toHaveAttribute('data-open');
    await expect(field).toBeFocused();
    await expect(field).toHaveValue('InitialZ');
    await expect(page.getByText(/^Searching for:/)).toHaveCount(0);
  }

  await keys.dispose();
  await page.keyboard.press('Escape');
  await expect(view).toHaveCount(0);
  await expect(bar).toBeFocused();
  await expect(bar).toHaveValue('InitialZ');
});
