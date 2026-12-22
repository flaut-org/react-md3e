import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

async function state(page: Page) {
  return page.locator('#queries').evaluate((form: HTMLFormElement) => ({
    entries: [...new FormData(form)],
    queries: [...document.querySelectorAll<HTMLInputElement>('[role="searchbox"]')].map((input) => input.value),
    changes: document.querySelector('output')?.textContent,
  }));
}

async function reset(page: Page, mode: 'react' | 'native' | 'capture' | 'script' | 'allow') {
  await page.getByLabel('Prevent reset').setChecked(mode === 'react' || mode === 'script');

  const log = await page.locator('#queries').evaluateHandle((form: HTMLFormElement, phase) => {
    const events: Event[] = [];

    document.addEventListener(
      'reset',
      (event) => {
        events.push(event);

        if (phase === 'capture') {
          event.preventDefault();
        }
      },
      { capture: true, once: true },
    );

    if (phase === 'native') {
      form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
    }

    if (phase === 'script') {
      form.reset();
    }

    return events;
  }, mode);

  if (mode !== 'script') {
    await page.getByRole('button', { name: 'Reset queries' }).click();
  }

  expect(
    await log.evaluate(async (events) => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });

      return events.map((event) => [event.isTrusted, event.defaultPrevented]);
    }),
  ).toEqual([[true, mode !== 'allow']]);
  await log.dispose();
}

test('[SFR-001] canceled form resets preserve search queries and clear actions', async ({ page }) => {
  await page.goto('/search/reset');
  await page.getByLabel('Native').fill('Edited');
  await page.getByRole('searchbox', { name: 'Bar' }).fill('Edited');
  await page.getByRole('searchbox', { name: 'Controlled' }).fill('Edited');
  await page.getByRole('searchbox', { name: 'External' }).click();

  const dialog = page.getByRole('dialog');

  await dialog.getByRole('searchbox').fill('Edited');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);

  const edited = await state(page);

  expect(edited).toEqual({
    entries: [
      ['native', 'Edited'],
      ['bar', 'Edited'],
      ['controlled', 'Edited'],
      ['external', 'Edited'],
    ],
    queries: ['Edited', 'Edited', 'Edited'],
    changes: '3',
  });

  for (const mode of ['react', 'native', 'capture', 'script'] as const) {
    await reset(page, mode);
    expect(await state(page)).toEqual(edited);
    await expect(page.getByRole('button', { name: 'Clear bar' })).toBeVisible();
  }

  await reset(page, 'allow');
  await expect
    .poll(() => state(page))
    .toEqual({
      entries: [
        ['native', 'Initial'],
        ['bar', ''],
        ['controlled', 'Edited'],
        ['external', 'Initial'],
      ],
      queries: ['', 'Edited', 'Initial'],
      changes: '3',
    });
  await expect(page.getByRole('button', { name: 'Clear bar' })).toHaveCount(0);
});
