import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Calendar, CalendarDay } from '@flaut-travel/react-md3e/calendar';
import { readCss } from '../../../../../tests/browser/css-assets';
import { calendarClasses } from '../../calendar.classes';
import { calendarTokens } from '../../calendar.tokens';
import type { CalendarDayProps } from '../../calendar.types';
import { calendarDayClasses } from '../calendar-day.classes';
import { calendarDayTokens } from '../calendar-day.tokens';

const css = readCss(new URL('../../../../../dist/calendar.css', import.meta.url));
const state = {
  day: Temporal.PlainDate.from('2024-02-29'),
  selected: true,
  today: true,
  outsideCurrentMonth: false,
  disabled: false,
};

function renderDay(id: string, props: Partial<CalendarDayProps> = {}) {
  return createElement(CalendarDay, {
    ...state,
    ...props,
    slotProps: { root: { 'data-testid': id, 'className': 'day-consumer' } },
  });
}

test('CD-CSS-01/03/07 native roots retain classes and ordinary overrides in either CSS order', async ({ page }) => {
  for (const order of ['before', 'after']) {
    await page.setContent(
      renderToStaticMarkup(
        createElement(
          'main',
          { style: { inlineSize: '48px' } },
          renderDay('selected'),
          renderDay('disabled', { disabled: true }),
          renderDay('replacement', { disabled: true, slots: { root: 'div' } }),
        ),
      ),
    );

    const consumerCss = '.day-consumer { color: #123456; border-radius: 13px; }';

    for (const content of order === 'before' ? [consumerCss, css] : [css, consumerCss]) {
      await page.addStyleTag({ content });
    }

    for (const id of ['selected', 'disabled', 'replacement']) {
      const root = page.getByTestId(id);

      await expect(root).toHaveClass(new RegExp(`\\b${calendarDayClasses.root}\\b`));
      await expect(root).toHaveClass(new RegExp(`\\b${calendarDayClasses.selected}\\b`));
      await expect(root).toHaveCSS('inline-size', '48px');
      await expect(root).toHaveCSS('block-size', '48px');
      await expect(root).toHaveCSS('border-radius', '13px');
      await expect(root).toHaveCSS('color', 'rgb(18, 52, 86)');
      expect(
        await root.evaluate((element) => {
          const style = getComputedStyle(element, '::before');

          return { width: style.width, height: style.height, top: style.top };
        }),
      ).toEqual({ width: '40px', height: '40px', top: '4px' });
    }

    await expect(page.getByTestId('selected')).toHaveJSProperty('tagName', 'BUTTON');
    await expect(page.getByTestId('disabled')).toBeDisabled();
    await expect(page.getByTestId('replacement')).toHaveJSProperty('tagName', 'DIV');
    await expect(page.getByTestId('replacement')).toHaveAttribute('role', 'button');
    await expect(page.getByTestId('replacement')).toHaveAttribute('aria-disabled', 'true');
    await expect(page.getByTestId('replacement')).toHaveClass(new RegExp(`\\b${calendarDayClasses.disabled}\\b`));
  }
});

test('CD-CSS-04/05/06/08 Day tokens precede parent controls without resizing sibling cells', async ({ page }) => {
  await page.setContent(
    renderToStaticMarkup(
      createElement(
        'main',
        { dir: 'rtl' },
        createElement(Calendar, {
          defaultValue: '2024-02-29',
          today: '2024-02-29',
          shouldDisableDate: (day) => day.day === 28,
          slotProps: { root: { 'data-testid': 'calendar' } },
        }),
      ),
    ),
  );
  await page.addStyleTag({ content: css });
  await page.addStyleTag({
    content: `
      main {
        ${calendarTokens.cellSize}: 56px;
        ${calendarTokens.cellIndicatorSize}: 44px;
        ${calendarTokens.color}: #654321;
        ${calendarTokens.fontSize}: 24px;
        ${calendarDayTokens.color}: #123456;
        ${calendarDayTokens.fontSize}: 20px;
        ${calendarDayTokens.selectedColor}: #f0e0d0;
        ${calendarDayTokens.selectedContainerColor}: #102030;
        ${calendarDayTokens.disabledColor}: #abcdef;
        ${calendarDayTokens.disabledSelectedContainerColor}: #334455;
      }
    `,
  });

  const calendar = page.getByTestId('calendar');
  const selected = calendar.locator(`.${calendarDayClasses.selected}`);
  const disabled = calendar.locator(`.${calendarDayClasses.disabled}`).first();
  const sibling = calendar.locator(`.${calendarDayClasses.root}`).first();

  await expect(calendar).toHaveCSS('inline-size', '416px');
  await expect(selected).toHaveClass(new RegExp(`\\b${calendarClasses.day}\\b`));
  await expect(selected).toHaveCSS('block-size', '56px');
  await expect(selected).toHaveCSS('font-size', '20px');
  await expect(selected).toHaveCSS('color', 'rgb(240, 224, 208)');
  await expect(disabled).toHaveCSS('color', 'rgb(171, 205, 239)');
  await expect(sibling).toHaveCSS('color', 'rgb(18, 52, 86)');

  await calendar.evaluate((element, tokens) => {
    element.style.setProperty(tokens.targetSize, '60px');
    element.style.setProperty(tokens.indicatorSize, '46px');
  }, calendarDayTokens);
  await expect(calendar).toHaveCSS('inline-size', '444px');
  await expect(sibling).toHaveCSS('block-size', '60px');
  await expect(calendar.locator(`.${calendarClasses.dayCell}`).first()).toHaveCSS('block-size', '60px');

  await selected.evaluate((element, tokens) => {
    element.style.setProperty(tokens.targetSize, '64px');
    element.style.setProperty(tokens.indicatorSize, '48px');
    element.style.setProperty(tokens.indicatorShape, '11px');
    element.style.setProperty(tokens.color, '#fedcba');
  }, calendarDayTokens);
  await expect(calendar).toHaveCSS('inline-size', '444px');
  await expect(selected).toHaveCSS('block-size', '64px');
  await expect(selected).toHaveCSS('direction', 'rtl');
  await expect(selected).toHaveCSS('color', 'rgb(240, 224, 208)');
  await expect(sibling).toHaveCSS('block-size', '60px');
  await expect(selected.locator('..')).toHaveCSS('block-size', '60px');
  expect(
    await selected.evaluate((element) => {
      const style = getComputedStyle(element, '::before');

      return { width: style.width, height: style.height, top: style.top, radius: style.borderRadius };
    }),
  ).toEqual({ width: '48px', height: '48px', top: '8px', radius: '11px' });

  await selected.evaluate((element) => {
    element.setAttribute('disabled', '');
  });
  await expect(selected).toHaveCSS('color', 'rgb(171, 205, 239)');
  await expect
    .poll(async () => selected.evaluate((element) => getComputedStyle(element, '::before').backgroundColor))
    .toBe('rgb(51, 68, 85)');

  await page.emulateMedia({ forcedColors: 'active' });
  expect(
    await selected.evaluate((element) => {
      const reference = document.createElement('span');

      reference.style.color = 'GrayText';
      document.body.append(reference);

      const { color } = getComputedStyle(reference);

      reference.remove();

      return getComputedStyle(element).color === color;
    }),
  ).toBe(true);
});
