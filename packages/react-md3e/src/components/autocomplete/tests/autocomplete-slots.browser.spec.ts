import { expect, test } from '@playwright/test';

const storyUrl = (name: string) =>
  `http://127.0.0.1:6106/iframe.html?id=components-autocomplete-slots--${name}&viewMode=story`;

test('Autocomplete slots replace native parts while preserving TextField refs, ARIA and selection events', async ({
  page,
}) => {
  await page.goto(storyUrl('composition'));

  const root = page.locator('#autocomplete-slot-root');
  const input = page.getByRole('combobox', { name: 'Slotted destination', exact: true });
  const trigger = page.getByTestId('autocomplete-slot-popup');

  await expect(root).toHaveJSProperty('tagName', 'SECTION');
  await expect(root).toHaveAttribute('data-md3-autocomplete', '');
  await expect(root).toHaveClass(/custom-autocomplete-root/);
  await expect(root).toHaveCSS('width', '320px');
  await expect(input).toHaveAttribute('id', 'autocomplete-slot-input');
  await expect(input).toHaveAttribute('aria-labelledby', 'autocomplete-slot-label');
  await expect(input).toHaveAttribute('aria-describedby', 'autocomplete-slot-helper');
  await expect(input).toHaveAccessibleDescription('Associated destination helper');
  await trigger.click();

  const listbox = page.getByRole('listbox', { name: 'Slotted destination', exact: true });
  const paper = page.locator('[data-slot-paper]');

  await expect(listbox).toHaveAttribute('data-slot-listbox', '');
  await expect(listbox).toHaveClass(/custom-autocomplete-listbox/);
  await expect(paper).toHaveClass(/custom-autocomplete-paper/);
  await expect(paper).toHaveAttribute('data-md3-menu-surface', '');
  await expect(paper).toHaveCSS('border-radius', '16px');
  await expect(page.locator('[data-slot-popper]')).toHaveClass(/custom-autocomplete-popper/);
  await expect(trigger).toHaveAttribute('data-slot-indicator', '');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(root).toHaveAttribute('data-owner-open', 'true');
  await expect(listbox).not.toHaveAttribute('id', 'must-not-break-controls');
  await expect(input).toHaveAttribute('aria-controls', (await listbox.getAttribute('id'))!);
  await expect(trigger).not.toHaveAttribute('aria-controls', 'must-not-break-controls');
  await expect(input).toBeFocused();
  await input.fill('Ky');
  await input.press('ArrowDown');

  const option = page.getByRole('option', { name: 'Kyiv', exact: true });

  await expect(input).toHaveAttribute('aria-activedescendant', (await option.getAttribute('id'))!);
  await expect(page.getByTestId('autocomplete-slot-value')).toHaveText('Paris');
  await input.press('Enter');
  await expect(input).toHaveValue('Kyiv');
  await expect(root).toHaveAttribute('data-owner-value', 'Kyiv');
  await page.getByTestId('autocomplete-slot-clear').click();
  await expect(input).toHaveValue('');
  await expect(page.getByTestId('autocomplete-slot-value')).toHaveText('none');
  await expect(page.getByTestId('autocomplete-slot-counts')).toHaveText('{"popup":1,"clear":1}');
  await page.getByRole('button', { name: 'Read autocomplete refs', exact: true }).click();
  await expect(page.getByTestId('autocomplete-slot-refs')).toHaveText('connected');
  await page.getByRole('button', { name: 'Toggle autocomplete', exact: true }).click();
  await page.getByRole('button', { name: 'Read autocomplete refs', exact: true }).click();
  await expect(page.getByTestId('autocomplete-slot-refs')).toHaveText('detached');
  expect(await page.locator('[ownerState], [slots], [slotProps]').count()).toBe(0);
});

test('Autocomplete whole-chip replacement preserves pointer removal and RTL keyboard chip registration', async ({
  page,
}) => {
  await page.goto(storyUrl('multiple'));

  const input = page.getByRole('combobox', { name: 'Slotted cities', exact: true });
  const chips = page.locator('[data-slot-chip]');

  await expect(chips).toHaveCount(2);
  await expect(chips.first()).toHaveClass(/custom-selected-chip/);
  await expect(chips.first()).toHaveAttribute('data-owner-count', '2');
  await page.getByRole('button', { name: 'Clear Paris', exact: true }).click();
  await expect(page.getByTestId('autocomplete-slot-values')).toHaveText('Rome');
  await expect(page.getByTestId('autocomplete-slot-deletes')).toHaveText('1');
  await expect(chips).toHaveCount(1);
  await expect(chips.first()).toHaveAttribute('data-owner-count', '1');
  await expect(input).toBeFocused();
  await input.press('ArrowRight');
  await expect(chips.first()).toBeFocused();
  await page.keyboard.press('Delete');
  await expect(page.getByTestId('autocomplete-slot-values')).toHaveText('');
  await expect(chips).toHaveCount(0);
  await expect(input).toBeFocused();
});

test('Autocomplete status and default Chip slot props reach their actual parts', async ({ page }) => {
  await page.goto(storyUrl('empty'));
  await page.getByRole('combobox', { name: 'Destination', exact: true }).click();
  await expect(page.getByTestId('autocomplete-slot-status')).toHaveAttribute('data-slot-status', '');
  await expect(page.getByTestId('autocomplete-slot-status')).toHaveText('No options');
  await page.goto(storyUrl('native-chip'));

  const chip = page.getByTestId('decorated-chip');

  await expect(chip).toHaveAttribute('data-md3-chip', '');
  await expect(chip).toHaveAttribute('data-shape', 'expressive');
  await expect(chip).toHaveClass(/decorated-chip/);
  await chip.getByRole('button', { name: 'Clear Paris', exact: true }).click();
  await expect(chip).toHaveCount(0);
});

test('Autocomplete composes an own-prop-only library Button as its popup indicator', async ({ page }) => {
  await page.goto(storyUrl('library-indicator'));

  const trigger = page.getByTestId('library-indicator');
  const input = page.getByRole('combobox', { name: 'Destination', exact: true });
  const glyph = trigger.locator('svg');

  await expect(trigger).toHaveAttribute('data-md3-button', '');
  await expect(trigger).toHaveAccessibleName('Open');
  await expect(glyph).toHaveCSS('width', '24px');
  await expect(glyph).toHaveCSS('height', '24px');
  await expect(glyph).toHaveCSS('fill', 'none');
  await expect(glyph).not.toHaveCSS('stroke', 'none');
  await expect(glyph).toHaveCSS('stroke-width', '2px');
  await trigger.screenshot({ path: test.info().outputPath('library-indicator-visible-glyph.png') });
  await trigger.click();
  // Base UI hides the external adornment from the accessibility tree while its listbox is open.
  await expect(trigger).toHaveAttribute('aria-label', 'Close');
  await expect(page.getByRole('listbox')).toBeVisible();
  await expect(input).toBeFocused();
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(input).toHaveValue('Paris');
  await expect(trigger).toHaveAccessibleName('Open');
});
