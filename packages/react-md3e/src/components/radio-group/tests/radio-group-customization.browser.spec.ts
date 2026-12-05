import { expect, test } from '@playwright/test';
import { radioGroupClasses } from '../radio-group.classes';
import { radioGroupTokens } from '../radio-group.tokens';

test('RG-CSS-01/02/07 stable group classes retain default spacing and constrained RTL wrapping', async ({
  page,
}, info) => {
  await page.goto('/selection-controls');

  const groups = page.getByRole('radiogroup');
  const column = page.getByRole('radiogroup', { name: 'Cabin', exact: true });
  const row = page.getByRole('radiogroup', { name: 'RTL radios', exact: true });

  await expect(page.locator(`.${radioGroupClasses.root}`)).toHaveCount(await groups.count());
  await expect(column).not.toHaveClass(new RegExp(radioGroupClasses.row));
  await expect(column).toHaveCSS('flex-direction', 'column');
  await expect(column).toHaveCSS('gap', '8px');
  await expect(row).toHaveClass(new RegExp(radioGroupClasses.row));
  await expect(row).toHaveCSS('direction', 'rtl');
  await expect(row).toHaveCSS('flex-direction', 'row');
  await expect(row).toHaveCSS('flex-wrap', 'wrap');
  await expect(row).toHaveCSS('gap', '8px');

  const columnRects = await column.locator(':scope > label').evaluateAll((elements) =>
    elements.map((element) => {
      const { top, bottom } = element.getBoundingClientRect();

      return { top, bottom };
    }),
  );

  expect(columnRects).toHaveLength(3);

  for (let index = 1; index < columnRects.length; index += 1) {
    expect(Math.abs(columnRects[index]!.top - columnRects[index - 1]!.bottom - 8)).toBeLessThanOrEqual(0.5);
  }

  await row.evaluate((element) => {
    element.style.setProperty('inline-size', '130px');
  });

  const rowRects = await row.locator(':scope > label').evaluateAll((elements) =>
    elements.map((element) => {
      const { top, bottom } = element.getBoundingClientRect();

      return { top, bottom };
    }),
  );

  expect(rowRects).toHaveLength(3);

  for (let index = 1; index < rowRects.length; index += 1) {
    expect(Math.abs(rowRects[index]!.top - rowRects[index - 1]!.bottom - 8)).toBeLessThanOrEqual(0.5);
  }

  await expect(row.getByRole('radio').first()).toHaveCSS('width', '48px');
  await expect(row.getByRole('radio').first()).toHaveCSS('height', '48px');
  await page.screenshot({ path: info.outputPath('radio-group-default-and-rtl-wrap.png'), fullPage: true });
});

test('RG-CSS-02/03 ancestor, nested scope and root gap tokens inherit without shadow defaults', async ({ page }) => {
  await page.goto('/selection-controls');
  await page
    .locator('body')
    .evaluate((element, token) => element.style.setProperty(token, '19px'), radioGroupTokens.gap);

  const column = page.getByRole('radiogroup', { name: 'Cabin', exact: true });
  const row = page.getByRole('radiogroup', { name: 'RTL radios', exact: true });
  const dark = page.getByRole('radiogroup', { name: 'Dark group', exact: true });

  for (const group of [column, row, dark]) {
    await expect(group).toHaveCSS('gap', '19px');
  }

  const originalControl = await column.getByRole('radio', { name: 'Economy', exact: true }).boundingBox();

  await column.evaluate((element, token) => element.style.setProperty(token, '11px'), radioGroupTokens.gap);
  await page
    .getByTestId('dark-controls')
    .evaluate((element, token) => element.style.setProperty(token, '13px'), radioGroupTokens.gap);
  await expect(column).toHaveCSS('gap', '11px');
  await expect(row).toHaveCSS('gap', '19px');
  await expect(dark).toHaveCSS('gap', '13px');
  await dark.evaluate((element, token) => element.style.setProperty(token, '7px'), radioGroupTokens.gap);
  await expect(dark).toHaveCSS('gap', '7px');
  await expect(row).toHaveCSS('gap', '19px');

  const columnRects = await column.locator(':scope > label').evaluateAll((elements) =>
    elements.map((element) => {
      const { top, bottom } = element.getBoundingClientRect();

      return { top, bottom };
    }),
  );
  const customizedControl = await column.getByRole('radio', { name: 'Economy', exact: true }).boundingBox();

  expect(Math.abs(columnRects[1]!.top - columnRects[0]!.bottom - 11)).toBeLessThanOrEqual(0.5);
  expect(originalControl).not.toBeNull();
  expect(customizedControl).not.toBeNull();
  expect(customizedControl!.width).toBe(originalControl!.width);
  expect(customizedControl!.height).toBe(originalControl!.height);
});

test('RG-CSS-04 one ordinary class overrides row layout before and after library styles', async ({ page }) => {
  await page.goto('/selection-controls');

  const group = page.getByRole('radiogroup', { name: 'RTL radios', exact: true });
  const style = await page.addStyleTag({
    content: `
      @layer reset, md3e, app;
      @layer app {
        .radio-group-app-override { gap: 23px; flex-direction: column; flex-wrap: nowrap; }
      }
      .radio-group-ordinary-override { gap: 29px; flex-direction: column; flex-wrap: nowrap; }
    `,
  });

  for (const [className, gap] of [
    ['radio-group-app-override', '23px'],
    ['radio-group-ordinary-override', '29px'],
  ] as const) {
    await group.evaluate((element, name) => element.classList.add(name), className);

    for (const position of ['before', 'after'] as const) {
      await style.evaluate((element, placement) => {
        if (placement === 'before') {
          document.head.prepend(element);
        } else {
          document.body.append(element);
        }
      }, position);
      await expect(group).toHaveCSS('gap', gap);
      await expect(group).toHaveCSS('flex-direction', 'column');
      await expect(group).toHaveCSS('flex-wrap', 'nowrap');
    }

    await group.evaluate((element, name) => element.classList.remove(name), className);
  }

  await expect(group).toHaveCSS('gap', '8px');
  await expect(group).toHaveCSS('flex-direction', 'row');
  await expect(group).toHaveCSS('flex-wrap', 'wrap');
});

test('RG-CSS-05/06/07 gap customization preserves keyboard, restrictions and native form state', async ({
  page,
}, info) => {
  await page.goto('/selection-controls');
  await page
    .locator('body')
    .evaluate((element, token) => element.style.setProperty(token, '16px'), radioGroupTokens.gap);

  const rtl = page.getByRole('radiogroup', { name: 'RTL radios', exact: true });
  const cabin = page.getByRole('radiogroup', { name: 'Cabin', exact: true });
  const readOnly = page.getByRole('radiogroup', { name: 'Read-only radios', exact: true });
  const disabled = page.getByRole('radiogroup', { name: 'Disabled radios', exact: true });

  await rtl.getByRole('radio', { name: 'RTL A', exact: true }).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(rtl.getByRole('radio', { name: 'RTL B', exact: true })).toBeFocused();
  await expect(rtl.getByRole('radio', { name: 'RTL B', exact: true })).toBeChecked();
  await expect(rtl.locator('[role="radio"][tabindex="0"]')).toHaveCount(1);
  await page.keyboard.press('Space');
  await expect(rtl.getByRole('radio', { name: 'RTL B', exact: true })).toBeChecked();
  await cabin.getByRole('radio', { name: 'Economy', exact: true }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(cabin.getByRole('radio', { name: 'Business', exact: true })).toBeFocused();
  await expect(cabin.getByRole('radio', { name: 'Business', exact: true })).toBeChecked();

  const submittedCabin = await page
    .getByRole('form', { name: 'Travel preferences' })
    .evaluate((form: HTMLFormElement) => new FormData(form).get('cabin'));

  expect(submittedCabin).toBe('business');
  await page.keyboard.press('ArrowDown');
  await expect(cabin.getByRole('radio', { name: 'Economy', exact: true })).toBeFocused();
  await expect(cabin.getByRole('radio', { name: 'Economy', exact: true })).toBeChecked();
  await readOnly.getByRole('radio', { name: 'Read-only B', exact: true }).click();
  await expect(readOnly.getByRole('radio', { name: 'Read-only A', exact: true })).toBeChecked();
  await expect(disabled.getByRole('radio', { name: 'Disabled B', exact: true })).toBeDisabled();
  await expect(disabled.getByRole('radio', { name: 'Disabled A', exact: true })).toBeChecked();
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
  await expect(rtl).toHaveCSS('gap', '16px');
  await expect(rtl).toHaveCSS('direction', 'rtl');
  await expect(rtl.getByRole('radio', { name: 'RTL B', exact: true })).toBeChecked();
  await page.screenshot({ path: info.outputPath('radio-group-forced-colors-reduced-motion.png'), fullPage: true });
});
