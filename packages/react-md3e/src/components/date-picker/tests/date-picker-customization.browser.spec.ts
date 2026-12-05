import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { DatePicker } from '@flaut-travel/react-md3e/date-picker';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { datePickerClasses } from '../date-picker.classes';
import { datePickerTokens } from '../date-picker.tokens';
import { typographyTokens } from '../../typography/typography.tokens';
import { readCss } from '../../../../tests/browser/css-assets';

const css = [
  readCss(new URL('../../../../dist/theme.css', import.meta.url)),
  readCss(new URL('../../../../dist/date-picker.css', import.meta.url)),
].join('\n');
const field = () =>
  renderToStaticMarkup(
    createElement(
      ThemeProvider,
      { slotProps: { root: { style: { inlineSize: '360px' }, dir: 'rtl' } } },
      createElement(DatePicker, {
        label: 'Departure',
        name: 'departure',
        today: '2024-02-29',
        defaultValue: '2024-02-29',
        clearable: true,
        fullWidth: true,
        slots: { root: 'section' },
        slotProps: {
          root: { className: 'consumer-entry' },
          textField: { slotProps: { root: { className: 'consumer-field' } } },
          clearButton: { className: 'consumer-clear' },
          clearIcon: { className: 'consumer-clear-icon' },
          openPickerButton: { className: 'consumer-opener' },
          openPickerIcon: { className: 'consumer-open-icon' },
        },
      }),
    ),
  );

for (const order of ['before', 'after'] as const) {
  test(`DP-CSS-01/02 ordinary native part classes override ${order} emitted CSS`, async ({ page }) => {
    const override = `
      .consumer-entry { inline-size: 320px; }
      .consumer-field { margin-block-start: 7px; }
      .consumer-clear { border-radius: 6px; }
      .consumer-clear-icon { color: rgb(21, 31, 41); }
      .consumer-opener { border-radius: 9px; }
      .consumer-open-icon { color: rgb(51, 61, 71); }
    `;

    await page.setContent(
      `<style>${order === 'before' ? `${override}\n${css}` : `${css}\n${override}`}</style>${field()}`,
    );

    const root = page.locator(`.${datePickerClasses.root}`);

    await expect(root).toHaveJSProperty('tagName', 'SECTION');
    await expect(root).toHaveClass(new RegExp(datePickerClasses.field));
    await expect(root).toHaveClass(new RegExp(datePickerClasses.fullWidth));
    await expect(root).toHaveCSS('width', '320px');
    await expect(root.locator(`.${datePickerClasses.textField}`)).toHaveCSS('margin-block-start', '7px');
    await expect(root.locator(`.${datePickerClasses.clearButton}`)).toHaveCSS('border-radius', '6px');
    await expect(root.locator(`.${datePickerClasses.clearIcon}`)).toHaveCSS('color', 'rgb(21, 31, 41)');
    await expect(root.locator(`.${datePickerClasses.openPickerButton}`)).toHaveCSS('border-radius', '9px');
    await expect(root.locator(`.${datePickerClasses.openPickerIcon}`)).toHaveCSS('color', 'rgb(51, 61, 71)');
    await expect(root.getByRole('textbox', { name: 'Departure' })).toHaveValue('02/29/2024');
    await expect(page.locator('input[type="hidden"][name="departure"]')).toHaveValue('2024-02-29');
  });
}

for (const mode of ['docked', 'modal'] as const) {
  test(`DP-CSS-01/03/04 ${mode} popup classes and tokens follow physical ancestry`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/date-pickers');

    const input =
      mode === 'modal'
        ? page.getByRole('textbox', { name: 'Modal date', exact: true })
        : page.getByRole('region', { name: 'Docked example', exact: true }).getByRole('textbox');
    const entry = input.locator(
      `xpath=ancestor::*[contains(concat(' ', @class, ' '), ' ${datePickerClasses.root} ')][1]`,
    );

    await entry.evaluate((node, tokens) => node.style.setProperty(tokens.containerColor, '#112233'), datePickerTokens);
    await entry.locator(`.${datePickerClasses.openPickerButton}`).click();

    const paper = page.locator(`.${datePickerClasses.layout}`);

    await expect(paper).toBeVisible();
    await expect(paper).toHaveClass(new RegExp(datePickerClasses[mode]));
    await expect(paper).toHaveClass(new RegExp(datePickerClasses[mode === 'modal' ? 'mobilePaper' : 'desktopPaper']));
    await expect(paper).not.toHaveCSS('background-color', 'rgb(17, 34, 51)');
    await expect(paper.locator(`.${datePickerClasses.calendarRoot}`)).toHaveCount(1);

    const host = page.locator(`.${datePickerClasses[mode === 'modal' ? 'dialog' : 'popper']}`);

    await expect(host).toBeAttached();

    if (mode === 'modal') {
      await expect(host.getByRole('dialog', { name: 'Select date', exact: true })).toBeVisible();
    } else {
      await expect(host).toBeVisible();
    }

    await page.locator('body').evaluate((node, tokens) => {
      node.style.setProperty(tokens.containerColor, '#aabbcc');
      node.style.setProperty(tokens.containerWidth, '392px');
      node.style.setProperty(tokens.containerShape, '17px');
      node.style.setProperty(tokens.toolbarPadding, '18px 20px 14px');
      node.style.setProperty(tokens.actionGap, '13px');
      node.style.setProperty(tokens.labelColor, '#123456');
    }, datePickerTokens);

    await expect(paper).toHaveCSS('background-color', 'rgb(170, 187, 204)');
    await expect(paper).toHaveCSS('width', '392px');
    await expect(paper).toHaveCSS('border-radius', '17px');

    if (mode === 'modal') {
      await expect(paper.locator(`.${datePickerClasses.toolbar}`)).toHaveCSS('padding', '18px 20px 14px');
      await expect(paper.locator(`.${datePickerClasses.actionBar}`)).toHaveCSS('gap', '13px');
      await expect(paper.locator(`.${datePickerClasses.toolbarLabel}`)).toHaveCSS('color', 'rgb(18, 52, 86)');
      await paper.evaluate((node, tokens) => node.style.setProperty(tokens.color, '#654321'), typographyTokens);
      await expect(paper.locator(`.${datePickerClasses.toolbarLabel}`)).toHaveCSS('color', 'rgb(101, 67, 33)');
      await expect(paper.locator(`.${datePickerClasses.headline}`)).toHaveCSS('color', 'rgb(101, 67, 33)');
      await paper.locator(`.${datePickerClasses.switchModeButton}`).click();
      await expect(paper).toHaveClass(new RegExp(datePickerClasses.inputMode));
      await expect(paper.locator(`.${datePickerClasses.inputView} .${datePickerClasses.textField}`)).toHaveCount(1);
    }

    await paper.evaluate((node, tokens) => node.style.setProperty(tokens.containerColor, '#334455'), datePickerTokens);
    await expect(paper).toHaveCSS('background-color', 'rgb(51, 68, 85)');
    await page.keyboard.press('Escape');
    await expect(paper).toBeHidden();
    await expect(entry.locator(`.${datePickerClasses.openPickerButton}`)).toBeFocused();
  });
}
