import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RangeCalendar } from '@flaut-travel/react-md3e/range-calendar';
import { readCss } from '../../../../tests/browser/css-assets';
import { calendarClasses } from '../../calendar/calendar.classes';
import { calendarTokens } from '../../calendar/calendar.tokens';
import { calendarDayTokens } from '../../calendar/calendar-day/calendar-day.tokens';
import { rangeCalendarClasses } from '../range-calendar.classes';
import { rangeCalendarTokens } from '../range-calendar.tokens';

const css = readCss(new URL('../../../../dist/range-calendar.css', import.meta.url));

function renderRange(calendars: 1 | 2 | 3, id: string, local = false) {
  return createElement(RangeCalendar, {
    defaultValue: ['2024-02-27', '2024-03-04'],
    today: '2024-02-29',
    calendars,
    fixedWeekNumber: 6,
    slots: {
      root: 'section',
      monthContainer: 'article',
      calendarHeader: 'header',
      grid: 'section',
      viewTransitionContainer: 'article',
    },
    slotProps: {
      root: {
        'data-testid': id,
        'className': 'range-consumer',
        ...(local
          ? {
              style: {
                [rangeCalendarTokens.gap]: '16px',
                [rangeCalendarTokens.columnGap]: '20px',
                [rangeCalendarTokens.headerControlSize]: '64px',
                [rangeCalendarTokens.headerPaddingInlineStart]: '6px',
                [calendarTokens.cellSize]: '52px',
                [calendarDayTokens.indicatorSize]: '42px',
              },
            }
          : {}),
      },
      calendarHeader: { className: 'range-header-consumer' },
      nextIconButton: ({ calendarIndex }) => ({ className: calendarIndex === 0 ? 'range-inner-control' : '' }),
    },
  });
}

test('RC-CSS-01/02/04 default and replacement parts retain aligned headers and ordinary overrides in either CSS order', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1500, height: 1100 });

  for (const order of ['before', 'after']) {
    await page.setContent(
      renderToStaticMarkup(createElement('main', undefined, renderRange(1, 'single'), renderRange(3, 'multiple'))),
    );

    const consumerCss = `
      .range-consumer { border-radius: 13px; }
      .range-header-consumer { background-color: #123456; }
      .range-inner-control { visibility: visible; }
    `;

    for (const content of order === 'before' ? [consumerCss, css] : [css, consumerCss]) {
      await page.addStyleTag({ content });
    }

    for (const [id, calendars] of [
      ['single', 1],
      ['multiple', 3],
    ] as const) {
      const root = page.getByTestId(id);
      const panels = root.locator(`.${rangeCalendarClasses.monthContainer}`);

      await expect(root).toHaveJSProperty('tagName', 'SECTION');
      await expect(root).toHaveClass(new RegExp(`\\b${rangeCalendarClasses.root}\\b`));
      await expect(root).toHaveCSS('display', 'flex');
      await expect(root).toHaveCSS('flex-wrap', 'wrap');
      await expect(root).toHaveCSS('column-gap', '0px');
      await expect(root).toHaveCSS('row-gap', '0px');
      await expect(root).toHaveCSS('max-inline-size', '100%');
      await expect(root).toHaveCSS('border-radius', '13px');
      await expect(root).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
      await expect(panels).toHaveCount(calendars);

      for (let index = 0; index < calendars; index += 1) {
        const panel = panels.nth(index);
        const header = panel.locator(`.${rangeCalendarClasses.calendarHeader}`);
        const heading = header.locator(`.${calendarClasses.heading}`);
        const previous = header.locator(`.${rangeCalendarClasses.previousIconButton}`);
        const next = header.locator(`.${rangeCalendarClasses.nextIconButton}`);

        await expect(panel).toHaveJSProperty('tagName', 'ARTICLE');
        await expect(panel).toHaveClass(new RegExp(`\\b${calendarClasses.root}\\b`));
        await expect(panel).toHaveCSS('inline-size', '360px');
        await expect(panel).toHaveCSS('flex-shrink', '0');
        await expect(header).toHaveJSProperty('tagName', 'HEADER');
        await expect(header).toHaveCSS('background-color', 'rgb(18, 52, 86)');
        await expect(previous).toHaveCSS('visibility', index === 0 ? 'visible' : 'hidden');
        // An ordinary application class intentionally exposes the first inner next control.
        await expect(next).toHaveCSS('visibility', index === 0 || index === calendars - 1 ? 'visible' : 'hidden');
        await expect(previous).toHaveCSS('grid-column-start', calendars === 1 ? '2' : '1');
        await expect(heading).toHaveCSS('grid-column-start', calendars === 1 ? '1' : '2');
        await expect(header).toHaveCSS('padding-inline-start', calendars === 1 ? '12px' : '0px');
        await expect(panel.locator(`.${rangeCalendarClasses.leftArrowIcon}`)).toHaveJSProperty('tagName', 'svg');
        await expect(panel.locator(`.${rangeCalendarClasses.rightArrowIcon}`)).toHaveJSProperty('tagName', 'svg');
        await expect(panel.locator(`.${rangeCalendarClasses.grid}`)).toHaveAttribute('aria-multiselectable', 'true');
        await expect(panel.locator(`.${rangeCalendarClasses.viewTransitionContainer}`)).toHaveJSProperty(
          'tagName',
          'ARTICLE',
        );

        if (calendars > 1) {
          const panelBox = (await panel.boundingBox())!;
          const headingBox = (await heading.boundingBox())!;

          expect(Math.abs(headingBox.x + headingBox.width / 2 - panelBox.x - panelBox.width / 2)).toBeLessThan(0.5);
        }
      }

      await expect(root.locator(`.${rangeCalendarClasses.day}[tabindex="0"]`)).toHaveCount(1);
    }
  }
});

test('RC-CSS-02/03/04 inherited and root layout controls preserve wrapping, child geometry precedence and RTL', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1500, height: 1500 });
  await page.setContent(
    renderToStaticMarkup(
      createElement('main', { className: 'range-scope' }, renderRange(3, 'inherited'), renderRange(2, 'local', true)),
    ),
  );
  await page.addStyleTag({ content: css });
  await page.addStyleTag({
    content: `
      .range-scope {
        ${rangeCalendarTokens.gap}: 12px;
        ${rangeCalendarTokens.rowGap}: 24px;
        ${rangeCalendarTokens.maxInlineSize}: 900px;
        ${calendarTokens.cellSize}: 56px;
        ${calendarTokens.headerPaddingInlineStart}: 8px;
        ${calendarDayTokens.indicatorSize}: 44px;
      }
    `,
  });

  for (const [id, cell, indicator, columnGap, headerSize, headerPadding] of [
    ['inherited', 56, 44, '12px', 56, '8px'],
    ['local', 52, 42, '20px', 64, '6px'],
  ] as const) {
    const root = page.getByTestId(id);
    const panel = root.locator(`.${rangeCalendarClasses.monthContainer}`).first();
    const header = panel.locator(`.${rangeCalendarClasses.calendarHeader}`);

    await expect(root).toHaveCSS('column-gap', columnGap);
    // Inherited specific rowGap wins even over the local general gap.
    await expect(root).toHaveCSS('row-gap', '24px');
    await expect(root).toHaveCSS('max-inline-size', '900px');
    await expect(panel).toHaveCSS('inline-size', `${cell * 7 + 24}px`);
    await expect(header).toHaveCSS('padding-inline-start', headerPadding);
    await expect(panel.locator(`.${calendarClasses.dayCell}`).first()).toHaveCSS('block-size', `${cell}px`);
    await expect(panel.locator(`.${rangeCalendarClasses.day}`).first()).toHaveCSS('block-size', `${cell}px`);

    const columns = await header.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' '));

    expect(columns[0]).toBe(`${headerSize}px`);
    expect(columns[2]).toBe(`${headerSize}px`);
    expect(
      await panel
        .locator(`.${calendarClasses.cellInRange}`)
        .first()
        .evaluate((element) => {
          const style = getComputedStyle(element, '::before');

          return { height: style.height, top: style.top };
        }),
    ).toEqual({ height: `${indicator}px`, top: `${(cell - indicator) / 2}px` });
  }

  const panels = page.getByTestId('inherited').locator(`.${rangeCalendarClasses.monthContainer}`);
  const first = (await panels.nth(0).boundingBox())!;
  const second = (await panels.nth(1).boundingBox())!;
  const third = (await panels.nth(2).boundingBox())!;

  expect(second.y).toBe(first.y);
  expect(second.x - first.x - first.width).toBeCloseTo(12, 1);
  expect(third.y - first.y - first.height).toBeCloseTo(24, 1);

  await page.locator('main').evaluate((element, token) => {
    element.setAttribute('dir', 'rtl');
    element.style.setProperty(token, '60px');
  }, calendarDayTokens.targetSize);

  for (const [id, headerSize] of [
    ['inherited', 60],
    ['local', 64],
  ] as const) {
    const panel = page.getByTestId(id).locator(`.${rangeCalendarClasses.monthContainer}`).first();
    const header = panel.locator(`.${rangeCalendarClasses.calendarHeader}`);
    const columns = await header.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' '));

    await expect(panel).toHaveCSS('direction', 'rtl');
    await expect(panel.locator(`.${calendarClasses.dayCell}`).first()).toHaveCSS('block-size', '60px');
    await expect(panel.locator(`.${rangeCalendarClasses.day}`).first()).toHaveCSS('block-size', '60px');
    expect(columns[0]).toBe(`${headerSize}px`);
    expect(columns[2]).toBe(`${headerSize}px`);
  }

  const rtlFirst = (await panels.nth(0).boundingBox())!;
  const rtlSecond = (await panels.nth(1).boundingBox())!;

  expect(rtlSecond.y).toBe(rtlFirst.y);
  expect(rtlFirst.x - rtlSecond.x - rtlSecond.width).toBeCloseTo(12, 1);
});
