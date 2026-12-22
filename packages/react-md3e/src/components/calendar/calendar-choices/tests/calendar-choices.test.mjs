import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Calendar } from '@flaut-travel/react-md3e/calendar';

test('a disabled selected year stays checked while the first available year receives the tab stop', () => {
  for (const disableAll of [false, true]) {
    const choices = [];

    renderToStaticMarkup(
      createElement(Calendar, {
        views: ['year'],
        value: '2024-02-29',
        today: '2024-02-29',
        minDate: '2023-01-01',
        maxDate: '2026-12-31',
        yearsOrder: 'desc',
        shouldDisableYear: (date) => date.year === 2026,
        slotProps: { yearButton: ({ selected }) => ({ disabled: disableAll || selected }) },
        slots: {
          yearButton: (props) => {
            choices.push(props);

            return createElement('button', props);
          },
        },
      }),
    );

    const years = (predicate) => choices.filter(predicate).map((choice) => choice.children);

    assert.deepEqual(
      years((choice) => choice['aria-checked']),
      ['2024'],
    );
    assert.deepEqual(
      years((choice) => !choice.disabled),
      disableAll ? [] : ['2025', '2023'],
    );
    assert.deepEqual(
      years((choice) => choice.tabIndex === 0),
      disableAll ? [] : ['2025'],
    );
  }
});
