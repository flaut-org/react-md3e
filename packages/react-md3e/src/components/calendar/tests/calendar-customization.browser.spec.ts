import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Calendar } from '@flaut-travel/react-md3e/calendar';
import { readCss } from '../../../../tests/browser/css-assets';
import { calendarClasses } from '../calendar.classes';
import { calendarTokens } from '../calendar.tokens';

const css = readCss(new URL('../../../../dist/calendar.css', import.meta.url));

function renderCalendar(view: 'day' | 'month' | 'year', weekNumbers = false, local = false) {
  return createElement(Calendar, {
    defaultValue: '2024-02-29',
    today: '2024-02-29',
    minDate: '2023-01-01',
    maxDate: '2025-12-31',
    views: ['year', 'month', 'day'],
    openTo: view,
    displayWeekNumber: weekNumbers,
    fixedWeekNumber: 6,
    slots: {
      root: 'section',
      calendarHeader: 'header',
      grid: 'section',
      viewTransitionContainer: 'article',
      monthButton: 'button',
      yearButton: 'button',
    },
    slotProps: {
      root: {
        'className': 'calendar-consumer',
        'data-testid': `${view}-${weekNumbers ? 'eight' : 'seven'}`,
        ...(local ? { style: { [calendarTokens.cellSize]: '52px', [calendarTokens.cellIndicatorSize]: '42px' } } : {}),
      },
      monthButton: { className: 'calendar-choice-consumer' },
      yearButton: { className: 'calendar-choice-consumer' },
      day: ({ day }) => ({
        isHighlighting: day.day >= 12 && day.day <= 16,
        isStartOfHighlighting: day.day === 12,
        isEndOfHighlighting: day.day === 16,
        isPreviewing: day.day >= 21 && day.day <= 23,
        isStartOfPreviewing: day.day === 21,
        isEndOfPreviewing: day.day === 23,
      }),
    },
  });
}

test('CAL-CSS-01/02/04 defaults and inherited geometry keep native Calendar parts aligned in either CSS order', async ({
  page,
}) => {
  for (const order of ['before', 'after']) {
    await page.setContent(
      renderToStaticMarkup(
        createElement('main', { className: 'calendar-scope' }, renderCalendar('day'), renderCalendar('day', true)),
      ),
    );

    const consumerCss = `
      .calendar-consumer { border-radius: 13px; }
      .calendar-scope .${calendarClasses.weekdayLabel} { text-decoration-line: underline; }
    `;

    for (const content of order === 'before' ? [consumerCss, css] : [css, consumerCss]) {
      await page.addStyleTag({ content });
    }

    for (const [id, width] of [
      ['day-seven', '360px'],
      ['day-eight', '408px'],
    ] as const) {
      const root = page.getByTestId(id);

      await expect(root).toHaveJSProperty('tagName', 'SECTION');
      await expect(root).toHaveClass(new RegExp(`\\b${calendarClasses.root}\\b`));
      await expect(root).toHaveCSS('min-inline-size', width);
      await expect(root).toHaveCSS('inline-size', width);
      await expect(root).toHaveCSS('padding', '12px');
      await expect(root).toHaveCSS('border-radius', '13px');
      await expect(root.locator(`.${calendarClasses.calendarHeader}`)).toHaveJSProperty('tagName', 'HEADER');
      await expect(root.locator(`.${calendarClasses.calendarHeader}`)).toHaveCSS('min-block-size', '56px');
      await expect(root.locator(`.${calendarClasses.dayCell}`).first()).toHaveCSS('block-size', '48px');
      await expect(root.locator(`.${calendarClasses.dayView}`)).toHaveCSS('min-block-size', '288px');
      await expect(root.locator(`.${calendarClasses.weekdays}`)).toHaveCSS('block-size', '48px');
      await expect(root.locator(`.${calendarClasses.weekdayLabel}`).first()).toHaveCSS(
        'text-decoration-line',
        'underline',
      );
      await expect(root.locator(`.${calendarClasses.viewTransitionContainer}`)).toHaveJSProperty('tagName', 'ARTICLE');
      await expect(root.locator(`.${calendarClasses.grid}`)).toHaveAttribute('role', 'grid');
    }

    await page.locator('main').evaluate((element, tokens) => {
      element.style.setProperty(tokens.cellSize, '56px');
      element.style.setProperty(tokens.cellIndicatorSize, '44px');
      element.style.setProperty(tokens.padding, '16px');
      element.style.setProperty(tokens.rangeContainerColor, '#aabbcc');
      element.style.setProperty(tokens.previewColor, '#334455');
      element.setAttribute('dir', 'rtl');
    }, calendarTokens);

    for (const [id, width] of [
      ['day-seven', '424px'],
      ['day-eight', '480px'],
    ] as const) {
      const root = page.getByTestId(id);

      await expect(root).toHaveCSS('inline-size', width);
      await expect(root.locator(`.${calendarClasses.dayCell}`).first()).toHaveCSS('block-size', '56px');
      await expect(root.locator(`.${calendarClasses.dayView}`)).toHaveCSS('min-block-size', '336px');
      await expect(root.locator(`.${calendarClasses.day}`).first()).toHaveCSS('block-size', '56px');
      expect(
        await root
          .locator(`.${calendarClasses.day}`)
          .first()
          .evaluate((element) => {
            const style = getComputedStyle(element, '::before');

            return { height: style.height, top: style.top };
          }),
      ).toEqual({ height: '44px', top: '6px' });
      expect(
        await root
          .locator(`.${calendarClasses.cellInRange}`)
          .first()
          .evaluate((element) => {
            const style = getComputedStyle(element, '::before');

            return { height: style.height, top: style.top, color: style.backgroundColor };
          }),
      ).toEqual({ height: '44px', top: '6px', color: 'rgb(170, 187, 204)' });
      expect(
        await root
          .locator(`.${calendarClasses.previewRow}`)
          .first()
          .evaluate((element) => {
            const style = getComputedStyle(element, '::after');

            return { height: style.height, top: style.top, color: style.borderTopColor };
          }),
      ).toEqual({ height: '44px', top: '6px', color: 'rgb(51, 68, 85)' });
    }

    const specific = page.getByTestId('day-seven');

    await specific.evaluate((element) => {
      element.style.setProperty('--md-comp-calendar-day-target-size', '60px');
      element.style.setProperty('--md-comp-calendar-day-indicator-size', '46px');
    });
    await expect(specific).toHaveCSS('inline-size', '452px');
    await expect(specific.locator(`.${calendarClasses.dayCell}`).first()).toHaveCSS('block-size', '60px');
    await expect(specific.locator(`.${calendarClasses.day}`).first()).toHaveCSS('block-size', '60px');
  }
});

test('CAL-CSS-01/04/05 root geometry and specific heading/choice controls outrank inherited general values', async ({
  page,
}) => {
  await page.setContent(
    renderToStaticMarkup(
      createElement(
        'main',
        { className: 'calendar-scope' },
        renderCalendar('month', false, true),
        renderCalendar('year'),
      ),
    ),
  );
  await page.addStyleTag({ content: css });
  await page.addStyleTag({
    content: `
    .calendar-scope {
      ${calendarTokens.cellSize}: 56px;
      ${calendarTokens.fontSize}: 19px;
      ${calendarTokens.headingFontSize}: 17px;
      ${calendarTokens.color}: #123456;
      ${calendarTokens.choiceSelectedColor}: #ffffff;
      ${calendarTokens.choiceSelectedContainerColor}: #654321;
      ${calendarTokens.choiceIndicatorWidth}: 80px;
      ${calendarTokens.choiceIndicatorHeight}: 38px;
    }
    .calendar-choice-consumer { letter-spacing: 2px; }
  `,
  });

  for (const [view, target, reserve] of [
    ['month', '52px', '364px'],
    ['year', '56px', '392px'],
  ] as const) {
    const root = page.getByTestId(`${view}-seven`);
    const choices = root.getByRole('radiogroup');
    const selected = choices.getByRole('radio', { checked: true });

    await expect(root.locator(`.${calendarClasses.switchViewButton}`)).toHaveCSS('font-size', '17px');
    await expect(choices).toHaveCSS('block-size', reserve);
    await expect(selected).toHaveCSS('min-block-size', target);
    await expect(selected).toHaveCSS('font-size', '19px');
    await expect(selected).toHaveCSS('letter-spacing', '2px');
    await expect(selected).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(choices.getByRole('radio', { checked: false }).first()).toHaveCSS('color', 'rgb(18, 52, 86)');
    await expect
      .poll(() =>
        selected.evaluate((element) => {
          const style = getComputedStyle(element, '::before');

          return { width: style.width, height: style.height, radius: style.borderRadius, color: style.backgroundColor };
        }),
      )
      .toEqual({ width: '80px', height: '38px', radius: '19px', color: 'rgb(101, 67, 33)' });
    await expect(root.getByRole('radio')).toHaveCount(view === 'month' ? 12 : 3);
    await expect(root.locator('[role="radio"][tabindex="0"]')).toHaveCount(1);
  }
});
