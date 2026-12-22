import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { RangeCalendar } from '@flaut-travel/react-md3e/range-calendar';

const { isInRange, selectRangeDate, toDateRange } = await import(
  new URL('../../../../dist/components/range-calendar/range-calendar-date.js', import.meta.url)
);

const date = (value) => Temporal.PlainDate.from(value);
const strings = (value) => value.map((day) => day?.toString() ?? null);

test('range values require an array of exactly two endpoints', () => {
  for (const value of [{ length: 2 }, [null], [null, null, null]]) {
    assert.throws(() => toDateRange(value), { name: 'TypeError', message: /exactly two endpoints/ });
  }
});

test('partial ranges preserve the missing endpoint and contain no days', () => {
  const startOnly = toDateRange(['2024-02-29', null]);
  const endOnly = toDateRange([null, '2024-02-29']);

  assert.equal(startOnly[1], null);
  assert.equal(endOnly[0], null);
  assert.equal(startOnly[0].toString(), '2024-02-29');
  assert.equal(endOnly[1].toString(), '2024-02-29');
  assert.equal(isInRange(startOnly[0], startOnly), false);
  assert.equal(isInRange(endOnly[1], endOnly), false);
});

test('range ordering uses calendar dates in the requested time zone', () => {
  const endpoints = ['2024-03-01', '2024-03-01T01:30Z'];
  const range = toDateRange(endpoints, 'UTC');

  assert.deepEqual(strings(range), ['2024-03-01', '2024-03-01']);
  assert.equal(isInRange(date('2024-03-01'), range), true);
  assert.throws(() => toDateRange(endpoints, 'America/Los_Angeles'), {
    name: 'RangeError',
    message: /start must be on or before end/,
  });
});

test('range arithmetic handles partial ranges, endpoint edits, same-day ranges and reversed clicks', () => {
  const range = toDateRange(['2024-02-27', '2024-03-04']);

  assert.deepEqual(strings(selectRangeDate(date('2024-02-28'), range, 'start')), ['2024-02-28', '2024-03-04']);
  assert.deepEqual(strings(selectRangeDate(date('2024-03-06'), range, 'start')), ['2024-03-06', null]);
  assert.deepEqual(strings(selectRangeDate(date('2024-02-20'), range, 'end')), ['2024-02-20', null]);
  assert.deepEqual(strings(selectRangeDate(date('2024-02-27'), range, 'end')), ['2024-02-27', '2024-02-27']);
  assert.deepEqual(strings(selectRangeDate(date('2024-03-01'), [null, null], 'end')), ['2024-03-01', null]);
  assert.equal(isInRange(date('2024-02-29'), range), true);
  assert.equal(isInRange(date('2024-03-05'), range), false);
  assert.throws(() => toDateRange(['2024-03-04', '2024-02-27']), /start/);
});

test('RangeCalendar composes Calendar grids with contiguous ranges and unique headings', () => {
  const html = renderToString(
    createElement(RangeCalendar, { defaultValue: ['2024-02-27', '2024-03-04'], today: '2024-02-29' }),
  );
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);

  assert.equal([...html.matchAll(/role="grid"/g)].length, 2);
  assert.equal([...html.matchAll(/aria-multiselectable="true"/g)].length, 2);
  assert.equal([...html.matchAll(/<td\b[^>]*\baria-selected="true"/g)].length, 7);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal([...html.matchAll(/<table[\s\S]*?<\/table>/g)].join('').match(/tabindex="0"/g).length, 1);
});

test('range calendars validate panel positions and support a centered current month', () => {
  assert.throws(
    () => renderToString(createElement(RangeCalendar, { calendars: 1, currentMonthCalendarPosition: 2 })),
    /positions/,
  );

  const html = renderToString(
    createElement(RangeCalendar, {
      calendars: 3,
      currentMonthCalendarPosition: 2,
      defaultValue: ['2024-02-27', '2024-03-04'],
      today: '2024-02-29',
    }),
  );

  for (const month of ['January 2024', 'February 2024', 'March 2024']) {
    assert.ok(html.includes(month));
  }
});
