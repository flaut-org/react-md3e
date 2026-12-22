import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

async function formState(page: Page) {
  return page.locator('#dates').evaluate((form: HTMLFormElement) => ({
    data: Object.fromEntries(new FormData(form)),
    fields: Array.from(form.elements)
      .filter(
        (element): element is HTMLInputElement => element instanceof HTMLInputElement && element.type !== 'hidden',
      )
      .map((input) => [input.value, input.validationMessage, input.getAttribute('aria-invalid')]),
    callbacks: document.querySelector('output')?.textContent,
  }));
}

async function reset(page: Page, prevent: 'capture' | 'bubble' | 'react' | 'none') {
  await page.getByLabel('Prevent reset').setChecked(prevent === 'react');

  const log = await page.locator('#dates').evaluateHandle((form, phase) => {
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

    if (phase === 'bubble') {
      form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
    }

    return events;
  }, prevent);

  const button = page.getByRole('button', { name: 'Reset dates' });

  if (prevent === 'capture') {
    await button.press('Enter');
  } else {
    await button.click();
  }

  expect(
    await log.evaluate(async (events) => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });

      return events.map((event) => [event.isTrusted, event.cancelable, event.defaultPrevented]);
    }),
  ).toEqual([[true, true, prevent !== 'none']]);
  await log.dispose();
}

test('[DFR-001] canceled resets preserve date edits, errors and submitted values', async ({ page }) => {
  await page.goto('/date-pickers/reset');

  const field = (name: string) => page.getByRole('textbox', { name, exact: true });
  const edit = async (name: string, value: string) => {
    await field(name).focus();
    await field(name).fill(value);
    await field(name).blur();
  };

  await edit('Controlled', '03/01/2024');
  await expect(field('Controlled')).toHaveValue('03/01/2024');

  const defaults = await formState(page);

  for (const name of ['Native date', 'Date', 'Picker', 'Start']) {
    await edit(name, '03/01/2024');
  }

  await edit('End', '03/12/2024');

  for (const name of ['Range', 'Trip']) {
    await edit(name, '03/01/2024 – 03/12/2024');
  }

  const edited = await formState(page);

  expect(edited.data).toEqual({
    'native': '03/01/2024',
    'date': '2024-03-01',
    'picker': '2024-03-01',
    'controlled': '2024-03-01',
    'range.start': '2024-03-01',
    'range.end': '2024-03-12',
    'trip.start': '2024-03-01',
    'trip.end': '2024-03-12',
    'external.start': '2024-03-01',
    'external.end': '2024-03-12',
  });

  for (const phase of ['react', 'capture', 'bubble'] as const) {
    await reset(page, phase);
    expect(await formState(page)).toEqual(edited);
  }

  await edit('Date', '02/31/2024');
  await edit('Picker', '02/31/2024');
  await edit('Range', '02/31/2024 – 03/12/2024');
  await edit('Trip', '02/31/2024 – 03/12/2024');
  await edit('End', '03/1');

  for (const name of ['Date', 'Range', 'End', 'Picker', 'Trip']) {
    await expect(field(name)).toHaveAttribute('aria-invalid', 'true');
  }

  const invalid = await formState(page);

  for (const phase of ['react', 'capture', 'bubble'] as const) {
    await reset(page, phase);
    expect(await formState(page)).toEqual(invalid);
  }

  await reset(page, 'none');
  await expect(field('Controlled')).toHaveValue('03/01/2024');
  await expect
    .poll(() => formState(page))
    .toEqual({
      ...defaults,
      callbacks: invalid.callbacks,
    });
});
