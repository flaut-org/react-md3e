import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

async function dragText(page: Page, input: Locator, start: number, distance: number) {
  await input.scrollIntoViewIfNeeded();

  const { x, y } = await input.evaluate((node) => {
    const rect = node.getBoundingClientRect();

    return { x: rect.left + parseFloat(getComputedStyle(node).paddingLeft), y: rect.top + rect.height / 2 };
  });

  await page.mouse.move(x + start, y);
  await page.mouse.down();
  await page.mouse.move(x + start + distance, y);
  await page.mouse.up();
}

function selection(input: Locator) {
  return input.evaluate((node: HTMLInputElement) => [node.selectionStart, node.selectionEnd]);
}

test('[ACP-006] selectOnFocus keeps the whole query selected after slight mouse movement', async ({ page }) => {
  await page.goto('/essentials');

  const input = page.getByRole('combobox', { name: 'Clearable destination', exact: true });

  for (const [distance, reducedMotion] of [
    [1, 'no-preference'],
    [-6, 'reduce'],
  ] as const) {
    await page.emulateMedia({ reducedMotion });
    await dragText(page, input, 18, distance);
    await expect(input).toBeFocused();
    expect(await selection(input)).toEqual([0, 4]);
    await input.press('Escape');
    await input.blur();
  }

  await input.focus();
  expect(await selection(input)).toEqual([0, 4]);
  await input.press('p');
  await expect(input).toHaveValue('p');
});

test('[ACP-006] selectOnFocus preserves a deliberate drag and later caret placement', async ({ page }) => {
  await page.goto('/essentials');

  const input = page.getByRole('combobox', { name: 'Clearable destination', exact: true });

  await dragText(page, input, 10, 13);

  const [start, end] = await selection(input);

  expect(start).toBeGreaterThan(0);
  expect(end).toBeGreaterThan(start ?? 0);
  expect(end).toBeLessThan(4);

  await input.click();
  expect(await selection(input)).toEqual([4, 4]);
});

test('a focusing click leaves the caret in place without selectOnFocus', async ({ page }) => {
  await page.goto('/essentials');

  const input = page.getByRole('combobox', { name: 'Preserved destination', exact: true });

  await input.click();
  expect(await selection(input)).toEqual([4, 4]);
});

test('selectOnFocus selects existing text without mouse-up collapsing the selection', async ({ page }) => {
  await page.goto('/essentials');

  const input = page.getByRole('combobox', { name: 'Clearable destination', exact: true });

  await input.click();
  expect(await selection(input)).toEqual([0, 4]);
  await input.press('p');
  await expect(input).toHaveValue('p');
});

test('Escape closes options first, then clears only when clearOnEscape is enabled', async ({ page }) => {
  await page.goto('/essentials');

  const input = page.getByRole('combobox', { name: 'Clearable destination', exact: true });

  await input.click();
  await expect(page.getByRole('listbox', { name: 'Clearable destination', exact: true })).toBeVisible();
  await input.press('Escape');
  await expect(input).toHaveValue('Rome');
  await input.press('Escape');
  await expect(input).toHaveValue('');
  await expect(page.getByTestId('autocomplete-clear-reason')).toHaveText('clear');

  const preserved = page.getByRole('combobox', { name: 'Preserved destination', exact: true });

  await preserved.focus();
  await preserved.press('Escape');
  await expect(preserved).toHaveValue('Rome');
});

test('a closed Autocomplete preserves selection and allows its parent Dialog to receive Escape', async ({ page }) => {
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Open autocomplete dialog', exact: true }).click();

  const dialog = page.getByRole('dialog', { name: 'Destination editor', exact: true });
  const input = dialog.getByRole('combobox', { name: 'Dialog preserved city', exact: true });

  await input.focus();
  await input.press('Escape');
  await expect(dialog).not.toBeVisible();
});
