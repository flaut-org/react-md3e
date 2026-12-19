import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

async function selectCity(page: Page, field: string, city: string) {
  const input = page.getByRole('combobox', { name: field, exact: true });

  await input.click();
  await page.getByRole('option', { name: city, exact: true }).click();
  await input.press('Escape');
  await expect(page.getByRole('listbox')).toHaveCount(0);
}

async function checkSelection(
  page: Page,
  name: string,
  input: string,
  checked: boolean,
  defaultChecked: boolean,
  radioValue?: string,
) {
  const control = page.getByRole(radioValue !== undefined ? 'radio' : 'checkbox', {
    name,
    exact: true,
  });
  const native = page.locator(`input[name="${input}"]${radioValue === undefined ? '' : `[value="${radioValue}"]`}`);

  await expect(control).toHaveAttribute('aria-checked', String(checked));
  await expect(control.locator('[data-indicator]')).toHaveAttribute('data-selected', String(checked));
  await expect(native).toHaveJSProperty('checked', checked);
  await expect(native).toHaveJSProperty('defaultChecked', defaultChecked);
}

async function submittedValues(form: Locator) {
  return form.evaluate((element) => [...new FormData(element as HTMLFormElement)]);
}

async function checkBooking(page: Page, edited: boolean) {
  await checkSelection(page, 'Alerts', 'alerts', edited, false);
  await checkSelection(page, 'Updates', 'updates', !edited, true);
  await checkSelection(page, 'Economy', 'cabin', !edited, true, 'a');
  await checkSelection(page, 'Business', 'cabin', edited, false, 'b');
  await checkSelection(page, 'Vegetarian', 'meal', edited, false, 'veg');
  await expect(page.getByRole('checkbox', { name: 'Mixed' })).toHaveAttribute('aria-checked', 'mixed');
  await expect(page.locator('input[name="mixed"]')).toHaveJSProperty('checked', !edited);
  await expect(page.locator('input[name="mixed"]')).toHaveJSProperty('indeterminate', true);
  await expect(page.getByRole('checkbox', { name: 'Native alerts' })).toBeChecked({ checked: edited });
  await expect(page.getByRole('radio', { name: 'Native business' })).toBeChecked({ checked: edited });
  await expect(page.getByRole('combobox', { name: 'City', exact: true })).toHaveValue(edited ? 'Rome' : 'Paris');
  await expect(page.getByRole('button', { name: 'Clear Berlin' })).toHaveCount(edited ? 1 : 0);
  await expect(page.getByRole('button', { name: 'Clear Paris' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Clear Rome' })).toBeVisible();

  const meal = page.locator('input[name="meal"]').first();

  expect(await meal.evaluate((node: HTMLInputElement) => node.validity.valueMissing)).toBe(!edited);
  expect(await submittedValues(page.locator('#booking'))).toEqual([
    ...(edited
      ? [
          ['alerts', 'on'],
          ['native', 'on'],
        ]
      : [['mixed', 'on']]),
    ['cabin', edited ? 'b' : 'a'],
    ['bare', edited ? 'b' : 'a'],
    ['city', edited ? 'ROM' : 'PAR'],
    ['seat', 'window'],
    ['chosen', 'Paris'],
    edited ? ['meal', 'veg'] : ['updates', 'on'],
    ['visited', 'PAR'],
    ['visited', 'ROM'],
    ...(edited ? [['visited', 'BER']] : []),
  ]);
}

test('[FR-001] button and scripted resets restore native and visible selection without changes', async ({
  page,
}, info) => {
  await page.goto('/selection-reset');
  await checkBooking(page, false);

  const booking = page.locator('#booking');
  const original = await page.getByRole('combobox', { name: 'City', exact: true }).elementHandle();

  for (const method of ['button', 'script']) {
    await page.getByRole('checkbox', { name: 'Alerts', exact: true }).press('Space');
    await page.getByRole('checkbox', { name: 'Native alerts' }).click();
    await page.getByRole('checkbox', { name: 'Mixed' }).click();
    await page.getByRole('checkbox', { name: 'Updates' }).click();
    await page.getByRole('radio', { name: 'Business', exact: true }).click();
    await page.getByRole('radio', { name: 'Native business' }).click();
    await page.getByRole('radio', { name: 'Vegetarian' }).click();
    await selectCity(page, 'City', 'Rome');
    await selectCity(page, 'Visited', 'Berlin');
    await checkBooking(page, true);

    const changes = await page.getByTestId('changes').innerText();

    await page.getByRole('button', { name: 'Reset other' }).click();
    await checkBooking(page, true);

    if (method === 'button') {
      await page.getByRole('button', { name: 'Reset booking' }).click();
    } else {
      await booking.evaluate((form: HTMLFormElement) => form.reset());
    }

    await checkBooking(page, false);
    await expect(page.getByTestId('changes')).toHaveText(changes);
    expect(await original.evaluate((node) => node.isConnected)).toBe(true);
    await page.getByRole('checkbox', { name: 'Mixed' }).press('Tab');
    await expect(page.getByRole('radio', { name: 'Economy', exact: true })).toBeFocused();
    await page.screenshot({ path: info.outputPath(`restored-${method}.png`), fullPage: true });
  }

  await page.getByRole('radio', { name: 'Meat' }).click();
  await page.getByRole('button', { name: 'Submit booking' }).click();
  await expect(page.getByTestId('submitted')).toHaveText(JSON.stringify(await submittedValues(booking)));
  await expect(page.getByTestId('submitted')).toContainText('["cabin","a"]');
});

test('[FR-002] cancellation, disabled controls and independent controlled owners survive reset', async ({ page }) => {
  await page.goto('/selection-reset');

  const reset = page.getByRole('button', { name: 'Reset booking' });

  await page.getByRole('checkbox', { name: 'Controlled', exact: true }).click();
  await page.getByRole('radio', { name: 'Aisle' }).click();
  await selectCity(page, 'Controlled city', 'Rome');
  await page.getByRole('checkbox', { name: 'Updates' }).click();
  await page.getByRole('radio', { name: 'Business', exact: true }).click();
  await selectCity(page, 'Visited', 'Berlin');
  await page.locator('#booking').evaluate((form) => {
    form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
  });
  await reset.click();
  await page.getByRole('button', { name: 'Toggle disabled' }).click();
  await checkSelection(page, 'Updates', 'updates', false, true);
  await checkSelection(page, 'Business', 'cabin', true, false, 'b');
  await expect(page.getByText('Berlin', { exact: true })).toBeVisible();
  await reset.click();
  await checkSelection(page, 'Updates', 'updates', true, true);
  await checkSelection(page, 'Economy', 'cabin', true, true, 'a');
  await expect(page.getByText('Berlin', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('checkbox', { name: 'Controlled', exact: true })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Aisle' })).toBeChecked();
  await expect(page.getByRole('combobox', { name: 'Controlled city' })).toHaveValue('Rome');
  expect(await submittedValues(page.locator('#booking'))).toEqual([
    ['mixed', 'on'],
    ['bare', 'a'],
    ['city', 'PAR'],
    ['controlled', 'on'],
    ['seat', 'aisle'],
    ['chosen', 'Rome'],
  ]);
  await page.getByRole('button', { name: 'Toggle disabled' }).click();
  await page.getByRole('checkbox', { name: 'Mixed' }).press('Tab');
  await expect(page.getByRole('radio', { name: 'Economy', exact: true })).toBeFocused();
});

test('[FR-003] reset restores explicit queries and empty multiple selections', async ({ page }) => {
  await page.goto('/selection-reset');

  const query = page.getByRole('combobox', { name: 'Search text' });

  await expect(query).toHaveValue('Pa');
  await selectCity(page, 'Search text', 'Paris');
  await selectCity(page, 'No defaults', 'Berlin');
  await expect(query).toHaveValue('Paris');
  expect(await submittedValues(page.locator('#other'))).toEqual([
    ['query', 'PAR'],
    ['empty', 'BER'],
  ]);
  await page.getByRole('button', { name: 'Reset other' }).click();
  await expect(query).toHaveValue('Pa');
  await expect(page.getByRole('button', { name: 'Clear Berlin' })).toHaveCount(0);
  expect(await submittedValues(page.locator('#other'))).toEqual([['query', '']]);

  // The popup's exit cleanup can run after reset. Wait for its actual unmount before checking.
  await query.fill('Ro');
  await expect(page.getByRole('option', { name: 'Rome' })).toBeVisible();
  await page.locator('#other button[type="reset"]').click();
  await expect(page.locator('[data-md3-autocomplete-popup]')).toHaveCount(0);
  await expect(query).toHaveValue('Pa');
});
