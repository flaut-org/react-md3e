import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Calendar, calendarClasses } from '@flaut-travel/react-md3e/calendar';

const { calendarBounds, calendarWeeks, dateFormatter, findEnabledDate, toCalendarDate, weekInfo, weekNumber } =
  await import(new URL('../../../../dist/components/calendar/calendar-date.js', import.meta.url));
const { keyboardDate } = await import(
  new URL('../../../../dist/components/calendar/calendar-keyboard.js', import.meta.url)
);

const date = (value) => Temporal.PlainDate.from(value);

test('dates use Temporal, validate ISO inputs, and reject legacy Date and arbitrary objects', () => {
  for (const value of [new Date(), 0, {}, '2024-02-30', 'not a date']) {
    assert.throws(() => toCalendarDate(value));
  }

  assert.equal(toCalendarDate('2024-02-29').toString(), '2024-02-29');
  assert.equal(toCalendarDate(Temporal.PlainDateTime.from('2024-02-29T23:59')).toString(), '2024-02-29');
  assert.equal(toCalendarDate(date('2024-02-29'), 'Asia/Tokyo').toString(), '2024-02-29');
});

test('only exact instants need zones; zoned dates keep their own date unless a zone is requested', () => {
  const instant = Temporal.Instant.from('2024-03-01T01:30Z');
  const zoned = instant.toZonedDateTimeISO('Asia/Tokyo');

  assert.throws(() => toCalendarDate(instant), /explicit Calendar timezone/);
  assert.throws(() => toCalendarDate('2024-03-01T01:30Z'), /explicit Calendar timezone/);
  assert.equal(toCalendarDate(instant, 'America/Los_Angeles').toString(), '2024-02-29');
  assert.equal(toCalendarDate('2024-03-01T01:30Z', 'UTC').toString(), '2024-03-01');
  assert.equal(toCalendarDate(zoned).toString(), '2024-03-01');
  assert.equal(toCalendarDate(zoned, 'America/Los_Angeles').toString(), '2024-02-29');
  assert.equal(toCalendarDate(zoned.toString()).toString(), '2024-03-01');
});

test('month grids handle leap years, locale week starts and fixed row counts', () => {
  assert.equal(weekInfo('en-US').firstDay, 7);
  assert.equal(weekInfo('uk-UA').firstDay, 1);
  assert.equal(weekInfo('en-US', 1).firstDay, 1);
  assert.equal(weekInfo('uk-UA', 7).firstDay, 7);

  for (const invalid of [0, 8, 2.5, NaN]) {
    assert.throws(() => weekInfo('en-US', invalid), { name: 'RangeError', message: /weekStartsOn/ });
  }

  assert.equal(calendarWeeks(date('2024-02-01'), 1)[0][0].toString(), '2024-01-29');
  assert.equal(calendarWeeks(date('2024-02-01'), 1, 6).length, 6);

  for (const [year, length] of [
    [1900, 28],
    [2000, 29],
    [2024, 29],
  ]) {
    const days = calendarWeeks(date(`${year}-02-01`), 1)
      .flat()
      .filter((day) => day.month === 2);

    assert.equal(days.length, length);
    assert.equal(days.at(-1).day, length);
  }

  for (const invalid of [0, 7, 2.5, NaN]) {
    assert.throws(() => calendarWeeks(date('2024-02-01'), 1, invalid), /fixedWeekNumber/);
  }

  assert.equal(weekNumber(date('2020-12-28')), 53);
  assert.equal(weekNumber(date('2021-01-04')), 1);
});

test('keyboard date math constrains leap days, moves by weeks and mirrors horizontal arrows', () => {
  const leap = date('2024-02-29');

  assert.equal(keyboardDate(leap, 'PageUp', true, false, 1).toString(), '2023-02-28');
  assert.equal(keyboardDate(date('2024-03-31'), 'PageUp', false, false, 1).toString(), '2024-02-29');
  assert.equal(keyboardDate(leap, 'PageDown', true, false, 1).toString(), '2025-02-28');
  assert.equal(keyboardDate(date('2024-01-31'), 'PageDown', false, false, 1).toString(), '2024-02-29');
  assert.equal(keyboardDate(date('2024-01-01'), 'ArrowUp', false, false, 1).toString(), '2023-12-25');
  assert.equal(keyboardDate(leap, 'ArrowDown', false, false, 1).toString(), '2024-03-07');
  assert.equal(keyboardDate(leap, 'Home', false, false, 1).toString(), '2024-02-26');
  assert.equal(keyboardDate(leap, 'End', false, false, 1).toString(), '2024-03-03');
  assert.equal(keyboardDate(leap, 'ArrowLeft', false, false, 1).toString(), '2024-02-28');
  assert.equal(keyboardDate(leap, 'ArrowRight', false, false, 1).toString(), '2024-03-01');
  assert.equal(keyboardDate(leap, 'ArrowLeft', false, true, 1).toString(), '2024-03-01');
  assert.equal(keyboardDate(leap, 'ArrowRight', false, true, 1).toString(), '2024-02-28');
  assert.equal(keyboardDate(leap, 'Escape', false, false, 1), null);
});

test('bounds and enabled-day searches respect disabled days and wholly disabled months', () => {
  const min = date('2024-02-05');
  const max = date('2024-02-29');
  const bounds = calendarBounds({ today: '2024-02-15', minDate: min, maxDate: max, disablePast: true });

  assert.equal(bounds.min.toString(), '2024-02-15');
  assert.equal(findEnabledDate(date('2024-02-01'), 1, min, max, () => false).toString(), '2024-02-05');
  assert.equal(findEnabledDate(date('2024-03-01'), -1, min, max, () => false).toString(), '2024-02-29');
  assert.equal(findEnabledDate(date('2024-02-14'), 1, min, max, (day) => day.day === 14).day, 15);
  assert.equal(findEnabledDate(date('2024-02-14'), -1, min, max, (day) => day.day === 14).day, 13);
  assert.equal(
    findEnabledDate(min, 1, min, max, () => true),
    null,
  );
  assert.throws(() => calendarBounds({ minDate: max, maxDate: min }), /minDate/);
});

test('Intl formats PlainDate without a zone, independently of the host TZ at DST changes', () => {
  assert.match(dateFormatter('uk-UA', { month: 'long', year: 'numeric' }).format(date('2024-03-10')), /березень/);

  const script =
    'const day = Temporal.PlainDate.from("2024-03-10"); console.log(new Intl.DateTimeFormat("en-US", {dateStyle:"full"}).format(day));';
  const outputs = ['UTC', 'America/New_York', 'Pacific/Kiritimati'].map((timezone) =>
    execFileSync(process.execPath, ['-e', script], { env: { ...process.env, TZ: timezone }, encoding: 'utf8' }),
  );

  assert.equal(new Set(outputs).size, 1);
  assert.match(outputs[0], /Sunday, March 10, 2024/);
});

test('server markup contains a labeled inline grid, selected day, today, and exactly one tab stop', () => {
  const html = renderToString(createElement(Calendar, { defaultValue: '2024-02-29', today: '2024-02-29' }));

  assert.match(html, /role="grid"/);

  const selected = html.match(/<button[^>]*data-date="2024-02-29"[^>]*>/)?.[0] ?? '';

  assert.match(selected, /data-selected="true"/);
  assert.match(selected, /data-today="true"/);
  assert.equal([...html.matchAll(/<table[\s\S]*?<\/table>/g)].join('').match(/tabindex="0"/g).length, 1);
  assert.doesNotMatch(html, /role="dialog"|<input/);
  assert.throws(() => renderToString(createElement(Calendar, { views: [] })), /unique views/);
});

test('package imports need no Temporal global until Calendar actually renders', () => {
  const script =
    'delete globalThis.Temporal; const {Calendar} = await import("@flaut-travel/react-md3e"); const {createElement} = await import("react"); const {renderToString} = await import("react-dom/server"); try { renderToString(createElement(Calendar)); process.exit(1); } catch(error) { console.log(error.message); }';
  const output = execFileSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });

  assert.match(output, /requires Temporal/);
});

test('calendar slots route native decorations and protect group/grid relationships during SSR', () => {
  const states = [];
  const html = renderToString(
    createElement(Calendar, {
      defaultValue: '2024-02-29',
      today: '2024-02-29',
      minDate: '2024-02-01',
      slots: {
        root: 'section',
        calendarHeader: 'header',
        grid: 'section',
        viewTransitionContainer: 'article',
        previousIconButton: 'button',
        nextIconButton: 'button',
        switchViewButton: 'button',
        day: 'button',
      },
      classes: { root: 'calendar-legacy-root', header: 'calendar-legacy-header' },
      slotProps: {
        root: (state) => {
          states.push(state);

          return { 'aria-label': 'Departure', 'role': 'none', 'className': 'consumer-root', 'data-calendar': 'root' };
        },
        calendarHeader: { 'className': 'consumer-header', 'data-slot': 'header' },
        grid: { 'aria-labelledby': 'wrong-heading', 'aria-multiselectable': true, 'data-slot': 'grid' },
        viewTransitionContainer: { 'data-slot': 'pages', 'role': 'none' },
        previousIconButton: { 'disabled': false, 'data-slot': 'previous' },
        nextIconButton: { 'data-slot': 'next' },
        day: ({ day }) => ({ 'data-day': day.day, 'selected': day.day === 20 }),
      },
    }),
  );

  assert.match(html, /^<section[^>]*role="group"[^>]*>/);
  assert.match(html, /class="[^"]*calendar-legacy-root[^"]*"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.match(html, /<header[^>]*data-slot="header"/);
  assert.match(html, /<article[^>]*data-slot="pages"[^>]*role="presentation"/);
  assert.match(html.match(/<button[^>]*data-slot="previous"[^>]*>/)?.[0] ?? '', /disabled=""/);
  assert.match(html, /aria-multiselectable="true"/);
  assert.doesNotMatch(html, /wrong-heading|ownerState|outsideCurrentMonth|currentMonth| selected="true"/);

  const headingId = html.match(/<span id="([^"]+)" aria-live="polite"/)?.[1];

  assert.ok(headingId);
  assert.ok(html.includes(`aria-labelledby="${headingId}"`));

  for (const key of [
    'root',
    'calendarHeader',
    'heading',
    'headingLabel',
    'previousIconButton',
    'nextIconButton',
    'leftArrowIcon',
    'rightArrowIcon',
    'switchViewButton',
    'switchViewIcon',
    'grid',
    'weekdays',
    'weekdayLabel',
    'table',
    'tableBody',
    'weekRow',
    'dayCell',
    'day',
    'viewTransitionContainer',
    'currentView',
    'dayView',
    'transitionForward',
  ]) {
    assert.ok(html.includes(calendarClasses[key]), `${key} has an actual rendered native target`);
  }

  assert.match(html.match(/<button[^>]*data-day="20"[^>]*>/)?.[0] ?? '', new RegExp(calendarClasses.day));
  assert.equal(states.length, 1);
  assert.equal(states[0].value.toString(), '2024-02-29');
  assert.equal(states[0].currentMonth.toString(), '2024-02-01');
  assert.equal(states[0].view, 'day');
});

test('month/year button callbacks receive individual state and cannot replace radio semantics or validation', () => {
  for (const view of ['month', 'year']) {
    const states = [];
    const html = renderToString(
      createElement(Calendar, {
        defaultValue: '2024-02-29',
        today: '2024-02-29',
        minDate: '2023-01-01',
        maxDate: '2025-12-31',
        views: ['year', 'month', 'day'],
        openTo: view,
        shouldDisableMonth: (month) => month.month === 4,
        shouldDisableYear: (year) => year.year === 2025,
        slots: { monthButton: 'button', yearButton: 'button' },
        slotProps: {
          [view === 'month' ? 'monthButton' : 'yearButton']: (state) => {
            states.push(state);

            return {
              'data-choice': state.date.toString(),
              'role': 'none',
              'aria-checked': false,
              'disabled': false,
              'tabIndex': 0,
            };
          },
        },
      }),
    );
    const choices = [...html.matchAll(/<button[^>]*data-choice="[^"]+"[^>]*>/g)].map((match) => match[0]);
    const selected = choices.filter((button) => button.includes('aria-checked="true"'));
    const unavailable = choices.find((button) =>
      button.includes(view === 'month' ? 'data-choice="2024-04-01"' : 'data-choice="2025-02-01"'),
    );

    assert.equal(choices.length, view === 'month' ? 12 : 3);
    assert.equal(selected.length, 1);
    assert.equal(choices.filter((button) => button.includes('tabindex="0"')).length, 1);
    assert.ok(choices.every((button) => button.includes('role="radio"')));
    assert.match(unavailable, /disabled=""/);
    assert.equal(states.length, choices.length);
    assert.ok(states.every((state) => state.date instanceof Temporal.PlainDate && state.view === view));
    assert.ok(states.some((state) => state.selected));
    assert.ok(states.some((state) => state.disabled));
    assert.ok(
      choices.every((button) => button.includes(calendarClasses[view === 'month' ? 'monthButton' : 'yearButton'])),
    );
    assert.ok(html.includes(calendarClasses.choices));
  }
});

test('decorative icon slots receive SVG props without altering calendar-owned navigation', () => {
  const Icon = (props) => createElement('svg', { ...props, 'data-custom-icon': '' });
  const html = renderToString(
    createElement(Calendar, {
      defaultValue: '2024-02-29',
      today: '2024-02-29',
      slots: { leftArrowIcon: Icon, rightArrowIcon: Icon, switchViewIcon: Icon },
      slotProps: {
        leftArrowIcon: { 'aria-hidden': false, 'className': 'left-icon' },
        rightArrowIcon: { title: 'Forward icon' },
        switchViewIcon: { title: 'Switch icon' },
      },
    }),
  );
  const icons = [...html.matchAll(/<svg[^>]*data-custom-icon=""[^>]*>/g)].map((match) => match[0]);

  assert.equal(icons.length, 3);
  assert.ok(icons.every((icon) => icon.includes('aria-hidden="true"')));
  assert.ok(icons.some((icon) => icon.includes(calendarClasses.leftArrowIcon) && icon.includes('left-icon')));
  assert.match(html, /aria-label="Previous month"/);
  assert.match(html, /aria-label="Next month"/);
});
