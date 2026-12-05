import { expect, test } from '@playwright/test';
import { autocompleteClasses as classes, autocompleteTokens as tokens } from '@flaut-travel/react-md3e/autocomplete';

for (const order of ['before', 'after'] as const) {
  test(`AC-CUSTOM-002 a stable ordinary input/indicator class overrides defaults ${order} library CSS`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/fields');
    await page.evaluate(
      ({ position, names }) => {
        const sheet = document.createElement('style');

        sheet.textContent = `.${names.input} { font-size: 18px; line-height: 26px; } .${names.popupIndicator} { color: rgb(31, 41, 51); }`;

        if (position === 'before') {
          document.head.prepend(sheet);
        } else {
          document.head.append(sheet);
        }
      },
      { position: order, names: classes },
    );

    const input = page.getByRole('combobox', { name: 'Server destination', exact: true });
    const root = input.locator(`xpath=ancestor::*[contains(concat(' ', @class, ' '), ' ${classes.root} ')][1]`);
    const toggle = root.locator(`.${classes.popupIndicator}`);

    await expect(input).toHaveCSS('font-size', '18px');
    await expect(input).toHaveCSS('line-height', '26px');
    await expect(toggle).toHaveCSS('color', 'rgb(31, 41, 51)');
    await input.click();
    await expect(root).toHaveClass(new RegExp(classes.open));
    await expect(input).toHaveCSS('font-size', '18px');
    await page.getByRole('option', { name: 'Rome', exact: true }).click();
    await expect(input).toHaveValue('Rome');
    await expect(input).toHaveCSS('font-size', '18px');
    await expect(toggle).toHaveCSS('color', 'rgb(31, 41, 51)');
  });
}

test('AC-CUSTOM-002 ancestor popup tokens reach real portal parts while selection keeps the stable option classes', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/fields');

  const input = page.getByRole('combobox', { name: 'Server destination', exact: true });

  await input.evaluate((element, names) => {
    const scope = element.closest<HTMLElement>('[data-md3-theme]')!;

    scope.style.setProperty(names.popupContainerColor, 'rgb(242, 245, 248)');
    scope.style.setProperty(names.popupBorderRadius, '22px');
    scope.style.setProperty(names.popupPadding, '8px');
    scope.style.setProperty(names.listboxGap, '6px');
    scope.style.setProperty(names.optionMinHeight, '56px');
    scope.style.setProperty(names.optionPaddingInline, '20px');
    scope.style.setProperty(names.optionSelectedBorderRadius, '26px');
    scope.style.setProperty(names.indicatorIconSize, '26px');
  }, tokens);
  await input.click();

  const paper = page.locator(`.${classes.paper}`);
  const option = page.getByRole('option', { name: 'Paris', exact: true });

  await expect(paper).toHaveCSS('background-color', 'rgb(242, 245, 248)');
  await expect(paper).toHaveCSS('border-radius', '22px');
  await expect(paper).toHaveCSS('padding', '8px');
  await expect(page.getByRole('listbox')).toHaveCSS('gap', '6px');
  await expect(option).toHaveClass(new RegExp(classes.option));
  await expect(option).toHaveClass(new RegExp(classes.optionSelected));
  await expect(option).toHaveCSS('min-height', '56px');
  await expect(option).toHaveCSS('padding-inline-start', '20px');
  await expect(option).toHaveCSS('border-radius', '26px');
  await expect(option.locator(`.${classes.optionBody}`)).toHaveCount(1);
  await expect(input).toBeFocused();
  await input.press('Escape');
  await expect(paper).toHaveCount(0);
});
