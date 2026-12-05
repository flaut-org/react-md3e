import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { DateField } from '@flaut-travel/react-md3e/date-field';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { dateFieldClasses } from '../date-field.classes';
import { textFieldClasses } from '../../text-field/text-field.classes';
import { textFieldTokens } from '../../text-field/text-field.tokens';
import { iconButtonTokens } from '../../icon-button/icon-button.tokens';
import { readCss } from '../../../../tests/browser/css-assets';

const css = [
  readCss(new URL('../../../../dist/theme.css', import.meta.url)),
  readCss(new URL('../../../../dist/date-field.css', import.meta.url)),
].join('\n');
const field = (fullWidth = false, dir: 'ltr' | 'rtl' = 'ltr') =>
  renderToStaticMarkup(
    createElement(
      ThemeProvider,
      {
        slots: { root: 'main' },
        slotProps: { root: { className: 'date-scope', dir, style: { inlineSize: '360px' } } },
      },
      createElement(DateField, {
        label: 'Departure',
        name: 'departure',
        defaultValue: '2024-02-29',
        today: '2024-02-29',
        clearable: true,
        fullWidth,
        slotProps: {
          root: { className: 'consumer-entry' },
          textField: { slotProps: { root: { className: 'consumer-field' } } },
          clearButton: { className: 'consumer-clear' },
          clearIcon: { className: 'consumer-icon' },
        },
      }),
    ),
  );

for (const order of ['before', 'after'] as const) {
  test(`DF-CSS-01/03 ordinary native classes override ${order} library CSS`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    const override = `
      .consumer-entry { inline-size: 320px; }
      .consumer-field { margin-block-start: 7px; }
      .consumer-clear { border-radius: 6px; }
      .consumer-icon { color: rgb(21, 31, 41); }
    `;
    const styles = order === 'before' ? `${override}\n${css}` : `${css}\n${override}`;

    await page.setContent(`<style>${styles}</style>${field()}`);
    await expect(page.locator(`.${dateFieldClasses.root}`)).toHaveCSS('width', '320px');
    await expect(page.locator(`.${dateFieldClasses.textField}`)).toHaveCSS('margin-block-start', '7px');
    await expect(page.locator(`.${dateFieldClasses.clearButton}`)).toHaveCSS('border-radius', '6px');
    await expect(page.locator(`.${dateFieldClasses.clearIcon}`)).toHaveCSS('color', 'rgb(21, 31, 41)');
    await expect(page.getByRole('textbox', { name: 'Departure' })).toHaveValue('02/29/2024');
    await expect(page.locator('input[type="hidden"][name="departure"]')).toHaveValue('2024-02-29');
  });
}

test('DF-CSS-02/03/07 physical ancestor tokens reach the delegated field and clear skins', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setContent(`
    <style>
      ${css}
      .date-scope {
        inline-size: 360px;
        ${textFieldTokens.labelFontFamily}: monospace;
        ${textFieldTokens.labelFontSize}: 11px;
        ${textFieldTokens.labelLineHeight}: 20px;
        ${textFieldTokens.labelFontWeight}: 600;
        ${textFieldTokens.labelLetterSpacing}: 1px;
        ${iconButtonTokens.iconSize}: 18px;
      }
    </style>
    ${field(true, 'rtl')}
  `);

  const root = page.locator(`.${dateFieldClasses.root}`);

  await expect(root).toHaveClass(new RegExp(dateFieldClasses.fullWidth));
  await expect(root).toHaveCSS('width', '360px');

  for (const key of ['inputLabel', 'notch'] as const) {
    const part = root.locator(`.${textFieldClasses[key]}`);

    await expect(part).toHaveCSS('font-family', 'monospace');
    await expect(part).toHaveCSS('font-size', '11px');
    await expect(part).toHaveCSS('line-height', '20px');
    await expect(part).toHaveCSS('font-weight', '600');
    await expect(part).toHaveCSS('letter-spacing', '1px');
  }

  await expect(root.locator(`.${dateFieldClasses.clearIcon}`)).toHaveCSS('width', '18px');
  await expect(root.locator(`.${textFieldClasses.endAdornment}`)).toHaveCSS('display', 'flex');
  await expect(root.locator(`.${textFieldClasses.endAdornment}`)).toHaveCSS('align-items', 'center');
  await expect(root.locator(`.${textFieldClasses.notchedOutline}`)).toHaveCSS('inset-block-start', '-10px');

  const geometry = await root.evaluate((entry, names) => {
    const scope = entry.getBoundingClientRect();
    const nativeField = entry.querySelector(`.${names.textField}`)!.getBoundingClientRect();

    return { start: nativeField.left - scope.left, end: scope.right - nativeField.right };
  }, dateFieldClasses);

  expect(geometry.start).toBeGreaterThanOrEqual(-1);
  expect(geometry.end).toBeGreaterThanOrEqual(-1);

  await root.evaluate((entry, names) => {
    const scope = entry as HTMLElement;

    scope.style.setProperty(names.labelFontSize, '13px');
    scope.style.setProperty(names.labelLineHeight, '28px');
  }, textFieldTokens);

  for (const key of ['inputLabel', 'notch'] as const) {
    await expect(root.locator(`.${textFieldClasses[key]}`)).toHaveCSS('font-size', '13px');
    await expect(root.locator(`.${textFieldClasses[key]}`)).toHaveCSS('line-height', '28px');
  }

  await expect(root.locator(`.${textFieldClasses.notchedOutline}`)).toHaveCSS('inset-block-start', '-14px');
});
