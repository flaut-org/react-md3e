import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';

async function expectSelection(field: Locator, start: number, end: number) {
  await expect
    .poll(() => field.evaluate((input: HTMLInputElement) => [input.selectionStart, input.selectionEnd]))
    .toEqual([start, end]);
}

async function focusMonth(field: Locator) {
  await field.focus();
  await expectSelection(field, 0, 2);
}

async function selectWholeDate(field: Locator) {
  await focusMonth(field);
  await field.press('ControlOrMeta+a');
  await expectSelection(field, 0, (await field.inputValue()).length);
}

async function cut(field: Locator) {
  return field.evaluate((input) => {
    const clipboardData = new DataTransfer();

    input.dispatchEvent(new ClipboardEvent('cut', { bubbles: true, cancelable: true, clipboardData }));

    return clipboardData.getData('text/plain');
  });
}

async function paste(field: Locator, text: string) {
  await field.evaluate((input, value) => {
    const clipboardData = new DataTransfer();

    clipboardData.setData('text/plain', value);
    input.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData }));
  }, text);
}

test.beforeEach(async ({ page }) => {
  await page.goto('/date-pickers');
});

test('cutting and replacing a day keeps the form value in sync without changing month or year', async ({ page }) => {
  const field = page.getByRole('textbox', { name: 'Form field', exact: true });
  const birthday = page.locator('input[name="birthday"]');

  await focusMonth(field);
  await field.press('ArrowRight');
  await expectSelection(field, 3, 5);
  expect(await cut(field), 'Only the selected day belongs on the clipboard').toBe('29');
  await expect(field).toHaveValue('02/dd/2024');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(birthday, 'An incomplete date must not submit the previous value').toHaveValue('');
  await paste(field, '28');
  await expect(field).toHaveValue('02/28/2024');
  await expect(field).not.toHaveAttribute('aria-invalid', 'true');
  await expect(birthday).toHaveValue('2024-02-28');
});

test('canceled and read-only edits cannot cut or replace the date', async ({ page }) => {
  const editable = page.getByRole('textbox', { name: 'Leap date', exact: true });
  const readOnly = page.getByRole('textbox', { name: 'Read only date', exact: true });

  await editable.evaluate((input) => {
    input.addEventListener('cut', (event) => event.preventDefault(), { once: true });
    input.addEventListener('paste', (event) => event.preventDefault(), { once: true });
  });

  for (const field of [editable, readOnly]) {
    await selectWholeDate(field);
    expect(await cut(field), 'A blocked cut must not overwrite the clipboard').toBe('');
    await expect(field).toHaveValue('02/29/2024');
    await paste(field, '01012025');
    await expect(field).toHaveValue('02/29/2024');
  }

  await selectWholeDate(editable);
  await paste(editable, '01012025');
  await expect(editable, 'Canceling one paste must not suppress the next paste').toHaveValue('01/01/2025');
});

test('a separator completes a short section and Backspace moves past an empty year', async ({ page }) => {
  const field = page.getByRole('textbox', { name: 'Leap date', exact: true });

  await focusMonth(field);
  await field.pressSequentially('1/2/');
  await expect(field).toHaveValue('01/02/2024');
  await field.press('Backspace');
  await expect(field).toHaveValue('01/02/yyyy');
  await field.press('Backspace');
  await expect(field).toHaveValue('01/dd/yyyy');
  await field.pressSequentially('152025');
  await expect(field).toHaveValue('01/15/2025');
  await expect(field).not.toHaveAttribute('aria-invalid', 'true');
});

test('pasting a whole range replaces both dates while a year edit only affects the selected endpoint', async ({
  page,
}) => {
  const field = page.getByRole('textbox', { name: 'Form range', exact: true });

  await focusMonth(field);
  await field.press('End');
  await expectSelection(field, 19, 23);
  await paste(field, '1231202401012025');
  await expect(field).toHaveValue('12/31/2024 – 01/01/2025');
  await expect(page.locator('input[name="trip.start"]')).toHaveValue('2024-12-31');
  await expect(page.locator('input[name="trip.end"]')).toHaveValue('2025-01-01');
  await paste(field, '2024');
  await expect(field).toHaveValue('12/31/2024 – 01/01/2024');
  await expect(field, 'The reversed range must remain visible for correction').toHaveAttribute('aria-invalid', 'true');
  await paste(field, '12/31/2024 — 01/02/2025');
  await expect(field).toHaveValue('12/31/2024 – 01/02/2025');
  await expect(field).not.toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('input[name="trip.end"]')).toHaveValue('2025-01-02');
});

test('IME candidates stay unformatted until commit, then section editing resumes', async ({ page, context }) => {
  const field = page.getByRole('textbox', { name: 'Form field', exact: true });
  const ime = await context.newCDPSession(page);

  await selectWholeDate(field);
  await ime.send('Input.imeSetComposition', { text: '0315', selectionStart: 4, selectionEnd: 4 });
  await expect(field, 'The mask must not insert separators into an IME candidate').toHaveValue('0315');
  await expect(page.locator('input[name="birthday"]')).toHaveValue('');

  const canNavigateCandidates = await field.evaluate((input) =>
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true, isComposing: true }),
    ),
  );

  expect(canNavigateCandidates, 'The date mask must leave navigation keys to the IME').toBe(true);
  await ime.send('Input.insertText', { text: '03152025' });
  await expect(field).toHaveValue('03/15/2025');
  await expect(page.locator('input[name="birthday"]')).toHaveValue('2025-03-15');
  await field.press('ArrowDown');
  await expect(field).toHaveValue('03/15/2024');
});
