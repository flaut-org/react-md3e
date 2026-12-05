import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { DateRangePicker } from '@flaut-travel/react-md3e/date-range-picker';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { dateRangePickerClasses as classes } from '../date-range-picker.classes';
import { dateRangePickerTokens as tokens } from '../date-range-picker.tokens';
import { calendarClasses } from '../../calendar/calendar.classes';
import { rangeCalendarClasses } from '../../range-calendar/range-calendar.classes';
import { typographyTokens } from '../../typography/typography.tokens';
import { readCss } from '../../../../tests/browser/css-assets';

const css = [
  readCss(new URL('../../../../dist/theme.css', import.meta.url)),
  readCss(new URL('../../../../dist/date-range-picker.css', import.meta.url)),
].join('\n');
const field = (dir: 'ltr' | 'rtl' = 'ltr') =>
  renderToStaticMarkup(
    createElement(
      ThemeProvider,
      { slotProps: { root: { className: 'range-scope', style: { inlineSize: '360px' }, dir } } },
      createElement(DateRangePicker, {
        fieldType: 'multi-input',
        startLabel: 'Departure',
        endLabel: 'Return',
        name: 'trip',
        defaultValue: ['2024-02-29', '2024-03-10'],
        today: '2024-02-29',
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
  test(`DRP-CSS-01/03 ordinary native part classes override ${order} library CSS`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    const override = `
      .consumer-entry { inline-size: 320px; gap: 21px; }
      .consumer-field { margin-block-start: 7px; }
      .consumer-clear { border-radius: 6px; }
      .consumer-clear-icon { color: rgb(21, 31, 41); }
      .consumer-opener { border-radius: 9px; }
      .consumer-open-icon { color: rgb(51, 61, 71); }
    `;

    await page.setContent(
      `<style>${order === 'before' ? `${override}\n${css}` : `${css}\n${override}`}</style>${field()}`,
    );

    const root = page.locator(`.${classes.root}`);
    const fields = root.locator(`.${classes.textField}`);

    await expect(root).toHaveJSProperty('tagName', 'SECTION');
    await expect(root).toHaveClass(new RegExp(classes.field));
    await expect(root).toHaveClass(new RegExp(classes.fullWidth));
    await expect(root).toHaveCSS('width', '320px');
    await expect(root).toHaveCSS('column-gap', '21px');
    await expect(fields).toHaveCount(2);

    for (const nativeField of await fields.all()) {
      await expect(nativeField).toHaveCSS('margin-block-start', '7px');
    }

    await expect(root.locator(`.${classes.clearButton}`)).toHaveCSS('border-radius', '6px');
    await expect(root.locator(`.${classes.clearIcon}`)).toHaveCSS('color', 'rgb(21, 31, 41)');
    await expect(root.locator(`.${classes.openPickerButton}`)).toHaveCSS('border-radius', '9px');
    await expect(root.locator(`.${classes.openPickerIcon}`)).toHaveCSS('color', 'rgb(51, 61, 71)');
    await expect(root.getByRole('textbox', { name: 'Departure' })).toHaveValue('02/29/2024');
    await expect(root.getByRole('textbox', { name: 'Return' })).toHaveValue('03/10/2024');
    await expect(page.locator('input[type="hidden"][name="trip.start"]')).toHaveValue('2024-02-29');
    await expect(page.locator('input[type="hidden"][name="trip.end"]')).toHaveValue('2024-03-10');
  });
}

for (const dir of ['ltr', 'rtl'] as const) {
  test(`DRP-CSS-02/06 root and ancestor gap preserve bounded equal-width fields in ${dir}`, async ({ page }) => {
    await page.setContent(`<style>${css}</style>${field(dir)}`);

    const root = page.locator(`.${classes.root}`);

    await expect(root).toHaveCSS('column-gap', '16px');
    await page.locator('.range-scope').evaluate((node, name) => node.style.setProperty(name, '24px'), tokens.fieldGap);
    await expect(root).toHaveCSS('column-gap', '24px');
    await root.evaluate((node, name) => node.style.setProperty(name, '28px'), tokens.fieldGap);
    await expect(root).toHaveCSS('column-gap', '28px');

    const geometry = await root.evaluate((entry, fieldClass) => {
      const bounds = entry.getBoundingClientRect();
      const fields = [...entry.querySelectorAll(`.${fieldClass}`)].map((node) => node.getBoundingClientRect());
      const ordered = [...fields].sort((first, second) => first.left - second.left);

      return {
        start: ordered[0]!.left - bounds.left,
        end: bounds.right - ordered[1]!.right,
        gap: ordered[1]!.left - ordered[0]!.right,
        equalWidths: Math.abs(fields[0]!.width - fields[1]!.width),
        correctOrder:
          getComputedStyle(entry).direction === 'ltr'
            ? fields[0]!.left < fields[1]!.left
            : fields[0]!.left > fields[1]!.left,
      };
    }, classes.textField);

    expect(geometry.start).toBeGreaterThanOrEqual(-1);
    expect(geometry.end).toBeGreaterThanOrEqual(-1);
    expect(Math.abs(geometry.gap - 28)).toBeLessThanOrEqual(1);
    expect(geometry.equalWidths).toBeLessThanOrEqual(1);
    expect(geometry.correctOrder).toBe(true);
  });
}

for (const mode of ['docked', 'modal'] as const) {
  test(`DRP-CSS-01/02/03/05 ${mode} popup controls follow physical ancestry and retain range layout`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/date-pickers');

    const input = page.getByRole('textbox', { name: mode === 'modal' ? 'Modal range' : 'Docked range', exact: true });
    const entry = input.locator(`xpath=ancestor::*[contains(concat(' ', @class, ' '), ' ${classes.root} ')][1]`);

    await entry.evaluate((node, name) => node.style.setProperty(name, '#112233'), tokens.containerColor);
    await entry.locator(`.${classes.openPickerButton}`).click();

    const paper = page.locator(`.${classes.layout}`);
    const calendar = paper.locator(`.${classes.calendarRoot}`);

    await expect(paper).toBeVisible();
    await expect(paper).toHaveClass(new RegExp(classes[mode]));
    await expect(paper).toHaveClass(new RegExp(classes[mode === 'modal' ? 'mobilePaper' : 'desktopPaper']));
    await expect(paper).not.toHaveCSS('background-color', 'rgb(17, 34, 51)');

    const host = page.locator(`.${classes[mode === 'modal' ? 'dialog' : 'popper']}`);

    await expect(host).toBeAttached();

    if (mode === 'modal') {
      await expect(host.getByRole('dialog', { name: 'Select date range', exact: true })).toBeVisible();
    } else {
      await expect(host).toBeVisible();
    }

    await expect(calendar).toHaveCount(1);
    await expect(calendar.locator(`.${classes.day}`).first()).toBeVisible();
    await expect(calendar).toHaveCSS('flex-direction', mode === 'modal' ? 'column' : 'row');
    await expect(calendar.locator(`.${rangeCalendarClasses.monthContainer}`)).toHaveCount(mode === 'modal' ? 3 : 2);

    if (mode === 'modal') {
      await expect(paper.locator(`.${classes.monthNavigation}`)).toHaveCSS('padding-inline-start', '12px');
      await expect(paper.locator(`.${classes.previousMonthsButton}`)).toBeVisible();
      await expect(paper.locator(`.${classes.nextMonthsButton}`)).toBeVisible();

      for (const arrow of await calendar.locator(`.${calendarClasses.previousIconButton}`).all()) {
        await expect(arrow).toHaveCSS('visibility', 'hidden');
      }

      await expect(paper.locator(`.${classes.content}`)).toHaveCSS('overflow-y', 'auto');
    } else {
      await expect(paper.locator(`.${classes.monthNavigation}`)).toHaveCount(0);
    }

    await page.locator('body').evaluate((node, names) => {
      node.style.setProperty(names.containerColor, '#aabbcc');
      node.style.setProperty(names.containerWidth, '784px');
      node.style.setProperty(names.containerShape, '17px');
      node.style.setProperty(names.color, '#654321');
      node.style.setProperty(names.monthNavigationPaddingInline, '20px');
      node.style.setProperty(names.fieldGap, '22px');
    }, tokens);
    await expect(paper).toHaveCSS('background-color', 'rgb(170, 187, 204)');
    await expect(paper).toHaveCSS('width', '784px');
    await expect(paper).toHaveCSS('border-radius', '17px');

    if (mode === 'modal') {
      await expect(paper.locator(`.${classes.monthNavigation}`)).toHaveCSS('padding-inline-start', '20px');
      await expect(paper.locator(`.${classes.toolbarLabel}`)).toHaveCSS('color', 'rgb(101, 67, 33)');
      await expect(paper.locator(`.${classes.headline}`)).toHaveCSS('color', 'rgb(101, 67, 33)');
      await paper.evaluate((node, name) => node.style.setProperty(name, '#123456'), typographyTokens.color);
      await expect(paper.locator(`.${classes.toolbarLabel}`)).toHaveCSS('color', 'rgb(18, 52, 86)');
      await expect(paper.locator(`.${classes.headline}`)).toHaveCSS('color', 'rgb(18, 52, 86)');
      await paper.locator(`.${classes.switchModeButton}`).click();
      await expect(paper).toHaveClass(new RegExp(classes.inputMode));
      await expect(paper.locator(`.${classes.inputView} .${classes.textField}`)).toHaveCount(2);
      await expect(paper.locator(`.${classes.inputView}`).locator(':scope > div')).toHaveCSS('column-gap', '22px');
    }

    await paper.evaluate((node, name) => node.style.setProperty(name, '#334455'), tokens.containerColor);
    await expect(paper).toHaveCSS('background-color', 'rgb(51, 68, 85)');
    await page.keyboard.press('Escape');
    await expect(paper).toBeHidden();
    await expect(entry.locator(`.${classes.openPickerButton}`)).toBeFocused();
  });
}
