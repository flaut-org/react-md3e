import { expect, test } from '@playwright/test';
import { textFieldClasses, textFieldTokens } from '@flaut-travel/react-md3e/text-field';

for (const order of ['before', 'after'] as const) {
  test(`TF-CUSTOM-002 a single ${order}-loaded consumer class overrides floating and unavailable label typography`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/fields');
    await page.locator(`.${textFieldClasses.inputLabel}`).evaluateAll((labels) => {
      labels.forEach((label) => label.classList.add('single-label-override'));
    });
    await page.evaluate((placement) => {
      const override = document.createElement('style');

      override.textContent = '.single-label-override { font-size: 11px; line-height: 12px; font-weight: 600; }';

      if (placement === 'before') {
        document.head.prepend(override);
      } else {
        document.head.append(override);
      }
    }, order);

    for (const name of ['Traveler', 'Filled traveler', 'Invalid name', 'Disabled name']) {
      const input = page.getByRole('textbox', { name, exact: true });
      const label = input
        .locator(`xpath=ancestor::*[contains(concat(' ', @class, ' '), ' ${textFieldClasses.root} ')][1]`)
        .locator(`.${textFieldClasses.inputLabel}`);

      await expect(label).toHaveCSS('font-size', '11px');
      await expect(label).toHaveCSS('line-height', '12px');
      await expect(label).toHaveCSS('font-weight', '600');

      if (name !== 'Disabled name') {
        await input.focus();
        await expect(label).toHaveCSS('font-size', '11px');
        await input.fill('Saved value');
        await input.blur();
        await expect(label).toHaveCSS('font-size', '11px');
      }
    }
  });
}

test('TF-CUSTOM-003 root label metrics and floating overrides keep outlined notch geometry coupled', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/fields');

  const input = page.getByRole('textbox', { name: 'Traveler', exact: true });
  const root = input.locator(`xpath=ancestor::*[contains(concat(' ', @class, ' '), ' ${textFieldClasses.root} ')][1]`);

  await root.evaluate((field, names) => {
    const element = field as HTMLElement;

    element.style.setProperty(names.labelFontFamily, 'monospace');
    element.style.setProperty(names.labelFontSize, '11px');
    element.style.setProperty(names.labelLineHeight, '20px');
    element.style.setProperty(names.labelFontWeight, '600');
    element.style.setProperty(names.labelLetterSpacing, '1px');
    element.style.setProperty(names.labelTextTransform, 'uppercase');
  }, textFieldTokens);
  await input.fill('Alex');
  await input.blur();

  const label = root.locator(`.${textFieldClasses.inputLabel}`);
  const notch = root.locator(`.${textFieldClasses.notch}`);

  for (const part of [label, notch]) {
    await expect(part).toHaveCSS('font-family', 'monospace');
    await expect(part).toHaveCSS('font-size', '11px');
    await expect(part).toHaveCSS('line-height', '20px');
    await expect(part).toHaveCSS('font-weight', '600');
    await expect(part).toHaveCSS('letter-spacing', '1px');
    await expect(part).toHaveCSS('text-transform', 'uppercase');
  }

  await expect(root.locator(`.${textFieldClasses.notchedOutline}`)).toHaveCSS('inset-block-start', '-10px');
  await expect(notch).toHaveCSS('height', '20px');

  const widths = await root.evaluate((field, names) => {
    const visible = field.querySelector(`.${names.inputLabel}`)!.getBoundingClientRect().width;
    const hidden = field.querySelector(`.${names.notchText}`)!.getBoundingClientRect().width;

    return { visible, hidden };
  }, textFieldClasses);

  expect(Math.abs(widths.visible - widths.hidden)).toBeLessThanOrEqual(0.5);
  await root.evaluate((field, names) => {
    const element = field as HTMLElement;

    element.style.setProperty(names.floatingLabelFontSize, '13px');
    element.style.setProperty(names.floatingLabelLineHeight, '28px');
    element.style.setProperty(names.floatingLabelInsetBlockStart, '2px');
  }, textFieldTokens);

  for (const part of [label, notch]) {
    await expect(part).toHaveCSS('font-size', '13px');
    await expect(part).toHaveCSS('line-height', '28px');
  }

  await expect(root.locator(`.${textFieldClasses.notchedOutline}`)).toHaveCSS('inset-block-start', '-12px');
  await expect(notch).toHaveCSS('height', '28px');
});
