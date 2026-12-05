import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { DateRangeField } from '@flaut-travel/react-md3e/date-range-field';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { dateRangeFieldClasses } from '../date-range-field.classes';
import { dateRangeFieldTokens } from '../date-range-field.tokens';
import { textFieldClasses } from '../../text-field/text-field.classes';
import { textFieldTokens } from '../../text-field/text-field.tokens';
import { iconButtonTokens } from '../../icon-button/icon-button.tokens';
import { readCss } from '../../../../tests/browser/css-assets';

const css = [
  readCss(new URL('../../../../dist/theme.css', import.meta.url)),
  readCss(new URL('../../../../dist/date-range-field.css', import.meta.url)),
].join('\n');
const field = (fieldType: 'single-input' | 'multi-input', dir: 'ltr' | 'rtl' = 'ltr') =>
  renderToStaticMarkup(
    createElement(
      ThemeProvider,
      { slots: { root: 'main' }, slotProps: { root: { className: 'range-scope', dir } } },
      createElement(DateRangeField, {
        fieldType,
        label: 'Journey',
        startLabel: 'Departure',
        endLabel: 'Return',
        name: 'trip',
        defaultValue: ['2024-02-29', '2024-03-02'],
        today: '2024-02-29',
        clearable: true,
        fullWidth: true,
        slotProps: {
          root: { className: 'consumer-entry' },
          textField: ({ position }) => ({
            slotProps: { root: { 'className': 'consumer-field', 'data-position': position } },
          }),
          clearButton: { className: 'consumer-clear' },
          clearIcon: { className: 'consumer-icon' },
        },
      }),
    ),
  );

for (const order of ['before', 'after'] as const) {
  for (const fieldType of ['single-input', 'multi-input'] as const) {
    test(`DRF-CSS-01/03 ${fieldType} ordinary classes override ${order} library CSS`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });

      const override = `
        .consumer-entry { inline-size: 320px; gap: 21px; }
        .consumer-field { margin-block-start: 7px; }
        .consumer-clear { border-radius: 6px; }
        .consumer-icon { color: rgb(21, 31, 41); }
      `;
      const styles = order === 'before' ? `${override}\n${css}` : `${css}\n${override}`;

      await page.setContent(`<style>${styles}</style>${field(fieldType)}`);

      const root = page.locator(`.${dateRangeFieldClasses.root}`);
      const fields = root.locator(`.${dateRangeFieldClasses.textField}`);

      await expect(root).toHaveClass(new RegExp(dateRangeFieldClasses.fullWidth));
      await expect(root).toHaveCSS('width', '320px');
      await expect(root).toHaveCSS('column-gap', '21px');
      await expect(fields).toHaveCount(fieldType === 'single-input' ? 1 : 2);

      for (const nativeField of await fields.all()) {
        await expect(nativeField).toHaveCSS('margin-block-start', '7px');
      }

      await expect(root.locator(`.${dateRangeFieldClasses.clearButton}`)).toHaveCSS('border-radius', '6px');
      await expect(root.locator(`.${dateRangeFieldClasses.clearIcon}`)).toHaveCSS('color', 'rgb(21, 31, 41)');
      await expect(root.locator('input[type="hidden"][name="trip.start"]')).toHaveValue('2024-02-29');
      await expect(root.locator('input[type="hidden"][name="trip.end"]')).toHaveValue('2024-03-02');

      if (fieldType === 'single-input') {
        await expect(page.getByRole('textbox', { name: 'Journey' })).toHaveValue('02/29/2024 – 03/02/2024');
      } else {
        await expect(page.getByRole('textbox', { name: 'Departure' })).toHaveValue('02/29/2024');
        await expect(page.getByRole('textbox', { name: 'Return' })).toHaveValue('03/02/2024');
      }
    });
  }
}

for (const dir of ['ltr', 'rtl'] as const) {
  test(`DRF-CSS-02/03/07 inherited gap and delegated tokens retain two-field geometry in ${dir}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 360, height: 600 });
    await page.setContent(`
      <style>
        ${css}
        .range-scope { inline-size: 320px; }
      </style>
      ${field('multi-input', dir)}
    `);

    const root = page.locator(`.${dateRangeFieldClasses.root}`);

    await expect(root).toHaveCSS('width', '320px');
    await expect(root).toHaveCSS('column-gap', '16px');
    await page.locator('.range-scope').evaluate(
      (scope, tokens) => {
        const ancestor = scope as HTMLElement;

        ancestor.style.setProperty(tokens.range.fieldGap, '24px');
        ancestor.style.setProperty(tokens.field.labelFontFamily, 'monospace');
        ancestor.style.setProperty(tokens.field.labelFontSize, '11px');
        ancestor.style.setProperty(tokens.field.labelLineHeight, '20px');
        ancestor.style.setProperty(tokens.field.labelFontWeight, '600');
        ancestor.style.setProperty(tokens.field.labelLetterSpacing, '1px');
        ancestor.style.setProperty(tokens.clear.iconSize, '18px');
      },
      { range: dateRangeFieldTokens, field: textFieldTokens, clear: iconButtonTokens },
    );
    await expect(root).toHaveCSS('column-gap', '24px');

    for (const key of ['inputLabel', 'notch'] as const) {
      const parts = root.locator(`.${textFieldClasses[key]}`);

      await expect(parts).toHaveCount(2);

      for (const part of await parts.all()) {
        await expect(part).toHaveCSS('font-family', 'monospace');
        await expect(part).toHaveCSS('font-size', '11px');
        await expect(part).toHaveCSS('line-height', '20px');
        await expect(part).toHaveCSS('font-weight', '600');
        await expect(part).toHaveCSS('letter-spacing', '1px');
      }
    }

    await expect(root.locator(`.${dateRangeFieldClasses.clearIcon}`)).toHaveCSS('width', '18px');
    await expect(root.locator(`.${textFieldClasses.endAdornment}`)).toHaveCSS('display', 'flex');
    await expect(root.locator(`.${textFieldClasses.endAdornment}`)).toHaveCSS('align-items', 'center');

    const geometry = await root.evaluate((entry, names) => {
      const scope = entry.getBoundingClientRect();
      const fields = [...entry.querySelectorAll(`.${names.textField}`)].map((part) => part.getBoundingClientRect());
      const ordered = [...fields].sort((first, second) => first.left - second.left);

      return {
        start: ordered[0]!.left - scope.left,
        end: scope.right - ordered[1]!.right,
        gap: ordered[1]!.left - ordered[0]!.right,
        widthDifference: Math.abs(fields[0]!.width - fields[1]!.width),
        correctOrder:
          getComputedStyle(entry).direction === 'ltr'
            ? fields[0]!.left < fields[1]!.left
            : fields[0]!.left > fields[1]!.left,
      };
    }, dateRangeFieldClasses);

    expect(geometry.start).toBeGreaterThanOrEqual(-1);
    expect(geometry.end).toBeGreaterThanOrEqual(-1);
    expect(Math.abs(geometry.gap - 24)).toBeLessThanOrEqual(1);
    expect(geometry.widthDifference).toBeLessThanOrEqual(1);
    expect(geometry.correctOrder).toBe(true);

    await root.evaluate(
      (entry, name) => (entry as HTMLElement).style.setProperty(name, '28px'),
      dateRangeFieldTokens.fieldGap,
    );
    await expect(root).toHaveCSS('column-gap', '28px');
    await root.locator('[data-position="end"]').evaluate((part, names) => {
      const endpoint = part as HTMLElement;

      endpoint.style.setProperty(names.labelFontSize, '13px');
      endpoint.style.setProperty(names.labelLineHeight, '28px');
    }, textFieldTokens);

    for (const key of ['inputLabel', 'notch'] as const) {
      await expect(root.locator(`[data-position="start"] .${textFieldClasses[key]}`)).toHaveCSS('font-size', '11px');
      await expect(root.locator(`[data-position="end"] .${textFieldClasses[key]}`)).toHaveCSS('font-size', '13px');
      await expect(root.locator(`[data-position="end"] .${textFieldClasses[key]}`)).toHaveCSS('line-height', '28px');
    }

    await expect(root.locator(`[data-position="end"] .${textFieldClasses.notchedOutline}`)).toHaveCSS(
      'inset-block-start',
      '-14px',
    );
  });
}
