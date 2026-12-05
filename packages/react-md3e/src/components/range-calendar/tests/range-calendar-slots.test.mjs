import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CalendarDay, calendarClasses, calendarDayClasses } from '@flaut-travel/react-md3e/calendar';
import { RangeCalendar, rangeCalendarClasses, rangeCalendarTokens } from '@flaut-travel/react-md3e/range-calendar';
import { Surface } from '@flaut-travel/react-md3e/surface';

const dates = { defaultValue: ['2024-02-27', '2024-03-04'], today: '2024-02-29' };
const render = (props) => renderToStaticMarkup(createElement(RangeCalendar, { ...dates, ...props }));
const tags = (html, attribute) => [...html.matchAll(new RegExp(`<[^>]*${attribute}[^>]*>`, 'g'))].map(([tag]) => tag);

test('RC-CSS-01/05 aliases share actual native slots in default, native, custom and registered replacements', () => {
  const ForwardingWrapper = (props) => createElement('section', props);
  const ForwardingButton = (props) => createElement('button', props);
  const ForwardingIcon = (props) => createElement('svg', props);
  const wrappers = ['root', 'monthContainer', 'calendarHeader', 'grid', 'viewTransitionContainer'];
  const partKeys = Object.keys(rangeCalendarClasses).filter((key) => !['multipleCalendars', 'dragging'].includes(key));

  for (const calendars of [1, 3]) {
    for (const slots of [
      undefined,
      {
        root: 'section',
        monthContainer: 'article',
        calendarHeader: 'header',
        grid: 'section',
        viewTransitionContainer: 'article',
        day: CalendarDay,
        previousIconButton: 'button',
        nextIconButton: 'button',
        leftArrowIcon: 'svg',
        rightArrowIcon: 'svg',
      },
      {
        ...Object.fromEntries(wrappers.map((key) => [key, ForwardingWrapper])),
        day: CalendarDay,
        previousIconButton: ForwardingButton,
        nextIconButton: ForwardingButton,
        leftArrowIcon: ForwardingIcon,
        rightArrowIcon: ForwardingIcon,
      },
      { ...Object.fromEntries(wrappers.map((key) => [key, Surface])), day: CalendarDay },
    ]) {
      const html = render({
        calendars,
        ...(slots ? { slots } : {}),
        classes: { root: 'legacy-range', header: 'legacy-header', day: 'legacy-day' },
        slotProps: {
          ...Object.fromEntries(partKeys.map((key) => [key, { className: `consumer-${key}` }])),
          root: { className: 'consumer-root', style: { [rangeCalendarTokens.gap]: '16px' } },
        },
      });
      const root = tags(html, 'data-md3-range-calendar')[0];

      assert.equal(tags(html, 'data-md3-range-calendar').length, 1);
      assert.equal(tags(html, 'data-md3-calendar=""').length, calendars);
      assert.match(root, /role="group"/);
      assert.match(root, /legacy-range/);
      assert.match(root, /style="--md-comp-range-calendar-gap:16px"/);
      assert.equal(root.includes(rangeCalendarClasses.multipleCalendars), calendars > 1);
      assert.equal(root.includes(rangeCalendarClasses.dragging), false);

      for (const key of partKeys) {
        const nativeParts = tags(html, `class="[^"]*${rangeCalendarClasses[key]}(?: |")`);

        if (key === 'day') {
          assert.ok(nativeParts.length >= 29);
        } else {
          assert.equal(nativeParts.length, key === 'root' ? 1 : calendars, key);
        }

        for (const native of nativeParts) {
          assert.ok(native.includes(`consumer-${key}`), key);

          if (key !== 'root') {
            const calendarKey = key === 'monthContainer' ? 'root' : key;

            assert.ok(native.includes(calendarClasses[calendarKey]), `Calendar ${calendarKey} shares ${key}.`);
          }

          if (key === 'day') {
            assert.ok(native.includes(calendarDayClasses.root));
            assert.ok(native.includes('legacy-day'));
          }
        }
      }

      assert.equal(tags(html, 'role="grid"').length, calendars);
      assert.equal(tags(html, 'aria-multiselectable="true"').length, calendars);
      assert.equal(tags(html, 'data-date=').filter((tag) => tag.includes('tabindex="0"')).length, 1);
      assert.doesNotMatch(html, /ownerState=|slotProps=|calendarIndex=|rangePosition=/);
    }
  }
});

test('RC-S02/RC-S07 range root replacement stays outside independently decorated month containers', () => {
  const html = render({
    slots: { root: 'section', monthContainer: 'article', calendarHeader: 'header', grid: 'section' },
    slotProps: {
      root: {
        'id': 'travel-range',
        'dir': 'rtl',
        'aria-label': 'Travel dates',
        'role': 'presentation',
        'className': 'consumer-range',
        'style': { color: 'red' },
        'data-calendars': 99,
        'data-range-position': 'wrong',
      },
      monthContainer: ({ calendarIndex, currentMonth }) => ({
        id: `panel-${calendarIndex}`,
        title: currentMonth.toString(),
        className: 'consumer-month',
      }),
      calendarHeader: { 'data-custom-header': '' },
      grid: { 'data-custom-grid': '', 'role': 'presentation', 'aria-multiselectable': false },
    },
  });

  assert.match(html, /^<section /);
  assert.equal(tags(html, 'data-md3-range-calendar').length, 1);
  assert.equal(tags(html, 'data-md3-calendar=""').length, 2);
  assert.equal(tags(html, 'id="travel-range"').length, 1);
  assert.match(tags(html, 'data-md3-range-calendar')[0], /role="group"/);
  assert.match(tags(html, 'data-md3-range-calendar')[0], /aria-label="Travel dates"/);
  assert.match(tags(html, 'data-md3-range-calendar')[0], /data-calendars="2"/);
  assert.match(tags(html, 'data-md3-range-calendar')[0], /data-range-position="start"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /style="color:red"/);
  assert.equal(tags(html, 'class="[^"]*consumer-range').length, 1);

  for (const [index, panel] of tags(html, 'data-md3-calendar=""').entries()) {
    assert.match(panel, /^<article /);
    assert.match(panel, new RegExp(`id="panel-${index}"`));
    assert.match(panel, /class="[^"]*consumer-month/);
    assert.doesNotMatch(panel, /consumer-range|travel-range|color:red|data-md3-range-calendar/);
  }

  assert.equal(tags(html, 'data-custom-header').length, 2);
  assert.equal(tags(html, 'data-custom-grid').length, 2);

  for (const grid of tags(html, 'data-custom-grid')) {
    assert.match(grid, /^<section /);
    assert.match(grid, /role="grid"/);
    assert.match(grid, /aria-multiselectable="true"/);
    assert.match(grid, /aria-labelledby="[^"]+"/);
  }

  assert.doesNotMatch(html, /ownerState=|slotProps=|calendarIndex=|currentMonth=|rangePosition=|outsideCurrentMonth=/);
});

test('RC-S05 part callbacks receive normalized shared range and the actual per-grid month', () => {
  const roots = [];
  const panels = [];
  const callbacks = Object.fromEntries(
    [
      'calendarHeader',
      'grid',
      'viewTransitionContainer',
      'previousIconButton',
      'nextIconButton',
      'leftArrowIcon',
      'rightArrowIcon',
    ].map((name) => [name, []]),
  );
  const html = render({
    calendars: 3,
    currentMonthCalendarPosition: 2,
    currentMonth: '2024-02-15',
    rangePosition: 'end',
    readOnly: true,
    reduceAnimations: true,
    displayWeekNumber: true,
    showDaysOutsideCurrentMonth: true,
    slotProps: {
      root: (state) => {
        roots.push(state);

        return { 'data-owner-range': state.value.map((day) => day?.toString()).join('/') };
      },
      monthContainer: (state) => {
        panels.push(state);

        return { 'data-panel-month': state.currentMonth.toString() };
      },
      ...Object.fromEntries(
        Object.entries(callbacks).map(([name, states]) => [
          name,
          (state) => {
            states.push(state);

            return { 'data-callback-panel': state.calendarIndex };
          },
        ]),
      ),
    },
  });

  assert.equal(roots.length, 1);
  assert.equal(roots[0].currentMonth.toString(), '2024-02-01');
  assert.equal(roots[0].firstMonth.toString(), '2024-01-01');
  assert.equal(roots[0].calendarIndex, undefined);
  assert.match(html, /data-owner-range="2024-02-27\/2024-03-04"/);

  for (const states of [panels, ...Object.values(callbacks)]) {
    assert.equal(states.length, 3);
    assert.deepEqual(
      states.map((state) => state.currentMonth.toString()),
      ['2024-01-01', '2024-02-01', '2024-03-01'],
    );
    assert.deepEqual(
      states.map((state) => state.calendarIndex),
      [0, 1, 2],
    );

    for (const state of states) {
      assert.deepEqual(
        state.value.map((day) => day?.toString()),
        ['2024-02-27', '2024-03-04'],
      );
      assert.equal(state.rangePosition, 'end');
      assert.equal(state.view, 'day');
      assert.equal(state.calendars, 3);
      assert.equal(state.currentMonthCalendarPosition, 2);
      assert.equal(state.readOnly, true);
      assert.equal(state.reduceAnimations, true);
      assert.equal(state.displayWeekNumber, true);
      assert.equal(state.showDaysOutsideCurrentMonth, false);
      assert.equal(state.dragging, false);
    }
  }
});

test('RC-S04/RC-S05 legacy day callbacks retain range state, native decorations and localized children', () => {
  const states = [];
  const html = render({
    shouldDisableDate: (day) => day.day === 28,
    slots: { day: CalendarDay },
    slotProps: {
      day: (state) => {
        states.push(state);

        return {
          'className': 'range-day',
          'title': state.day.toString(),
          'disabled': false,
          'selected': false,
          'isHighlighting': false,
          'isStartOfHighlighting': false,
          'isEndOfHighlighting': false,
          'children': state.isStartOfHighlighting ? 'Departure' : state.day.day,
          'data-consumer-day': '',
        };
      },
    },
  });
  const state = (day) => states.find((entry) => entry.day.toString() === day && !entry.outsideCurrentMonth);
  const button = (day) => tags(html, `data-date="${day}"`)[0];

  assert.equal(state('2024-02-27').selected, true);
  assert.equal(state('2024-02-27').isStartOfHighlighting, true);
  assert.equal(state('2024-02-29').selected, false);
  assert.equal(state('2024-02-29').isHighlighting, true);
  assert.equal(state('2024-03-04').selected, true);
  assert.equal(state('2024-03-04').isEndOfHighlighting, true);
  assert.match(button('2024-02-27'), /data-selected="true"/);
  assert.match(button('2024-02-27'), /data-range-start="true"/);
  assert.match(button('2024-03-04'), /data-range-end="true"/);
  assert.match(button('2024-02-28'), /disabled=""/);
  assert.match(button('2024-02-29'), /class="[^"]*range-day/);
  assert.match(button('2024-02-29'), /aria-current="date"/);
  assert.match(html, />Departure<\/button>/);
  assert.equal((html.match(/<td[^>]*aria-selected="true"/g) ?? []).length, 7);
  assert.equal(tags(html, 'data-date=').filter((tag) => tag.includes('tabindex="0"')).length, 1);
});

test('RC-S03/RC-S07 registered own-prop roots preserve native range/panel/grid/transition targets', (context) => {
  const errors = context.mock.method(console, 'error', () => {});
  const html = render({
    slots: {
      root: Surface,
      monthContainer: Surface,
      calendarHeader: Surface,
      grid: Surface,
      viewTransitionContainer: Surface,
    },
    slotProps: {
      root: { id: 'surface-range', className: 'range-surface' },
      monthContainer: ({ calendarIndex }) => ({ 'data-surface-panel': calendarIndex }),
      calendarHeader: { 'data-surface-header': '' },
      grid: { 'data-surface-grid': '' },
      viewTransitionContainer: { 'data-surface-pages': '' },
    },
  });

  for (const marker of [
    'data-md3-range-calendar',
    'data-surface-panel',
    'data-surface-header',
    'data-surface-grid',
    'data-surface-pages',
  ]) {
    for (const tag of tags(html, marker)) {
      assert.match(tag, /data-md3-surface=""/);
    }
  }

  assert.equal(tags(html, 'data-md3-range-calendar').length, 1);
  assert.equal(tags(html, 'data-md3-calendar=""').length, 2);
  assert.equal(tags(html, 'data-md3-calendar-transition').length, 2);
  assert.equal(tags(html, 'data-calendar-current').length, 2);
  assert.equal(tags(html, 'role="grid"').length, 2);
  assert.doesNotMatch(html, /slotProps=|ownerState=|calendarIndex=/);
  assert.deepEqual(
    errors.mock.calls.map((call) => call.arguments),
    [],
  );
});
