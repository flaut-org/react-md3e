import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Calendar, CalendarDay, calendarClasses, calendarDayClasses } from '@flaut-travel/react-md3e/calendar';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const state = {
  day: Temporal.PlainDate.from('2024-02-29'),
  selected: true,
  today: true,
  outsideCurrentMonth: false,
  disabled: false,
};
const render = (props, children) => renderToStaticMarkup(createElement(CalendarDay, { ...state, ...props }, children));

test('CD-S02/CD-L01 CalendarDay root decorations preserve content, native semantics and semantic markers', () => {
  const html = render({
    disabled: true,
    isHighlighting: true,
    isStartOfHighlighting: true,
    isEndOfHighlighting: false,
    isPreviewing: true,
    isStartOfPreviewing: false,
    isEndOfPreviewing: true,
    slotProps: {
      root: {
        'id': 'departure',
        'dir': 'rtl',
        'aria-label': 'Departure date',
        'className': 'consumer-day',
        'style': { color: 'blue' },
        'data-custom-day': true,
        'data-date': 'wrong',
        'data-selected': false,
        'data-today': false,
        'data-outside': true,
        'data-in-range': false,
        'data-preview': false,
        'disabled': false,
        'type': 'submit',
      },
    },
  });

  assert.match(html, /^<button /);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.match(html, /id="departure"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Departure date"/);
  assert.match(html, /class="[^"]*consumer-day[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-day');

  const classes = new Set(html.match(/class="([^"]*)"/)?.[1].split(' '));

  for (const key of ['root', 'selected', 'today', 'disabled', 'inRange', 'rangeStart', 'preview', 'previewEnd']) {
    assert.ok(classes.has(calendarDayClasses[key]), `The actual root retains ${key}.`);
  }

  for (const key of ['outsideCurrentMonth', 'rangeEnd', 'previewStart']) {
    assert.ok(!classes.has(calendarDayClasses[key]), `False semantic state does not emit ${key}.`);
  }

  assert.match(html, /style="color:blue"/);
  assert.match(html, /data-custom-day="true"/);
  assert.match(html, /type="button"/);
  assert.match(html, /disabled=""/);

  for (const [name, value] of Object.entries({
    'date': '2024-02-29',
    'selected': true,
    'today': true,
    'outside': false,
    'in-range': true,
    'range-start': true,
    'range-end': false,
    'preview': true,
    'preview-start': false,
    'preview-end': true,
  })) {
    assert.ok(html.includes(`data-${name}="${value}"`));
  }

  assert.match(html, />29<\/button>$/);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=|outsideCurrentMonth=|isHighlighting=/);

  const decoratedDisabled = render({ selected: false, slotProps: { root: { disabled: true } } });

  assert.match(decoratedDisabled, /disabled=""/);
  assert.ok(decoratedDisabled.includes(calendarDayClasses.disabled));
  assert.match(render({}, createElement('span', undefined, 'Leap day')), /<span>Leap day<\/span><\/button>$/);
});

test('CD-S02/CD-X02 CalendarDay root callbacks receive semantic state and replacements keep one button', () => {
  const states = [];
  const ForwardingRoot = (props) => createElement('button', { ...props, 'data-custom-root': '' });
  const html = render({
    selected: false,
    outsideCurrentMonth: true,
    isPreviewing: true,
    slots: { root: ForwardingRoot },
    slotProps: {
      root: (owner) => {
        states.push(owner);

        return { 'title': owner.day.toString(), 'data-owner-selected': owner.selected };
      },
    },
  });

  assert.deepEqual(states, [{ ...state, selected: false, outsideCurrentMonth: true, isPreviewing: true }]);
  assert.match(html, /^<button /);
  assert.match(html, /data-custom-root=""/);
  assert.match(html, /title="2024-02-29"/);
  assert.match(html, /data-owner-selected="false"/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.ok(html.includes(calendarDayClasses.root));
  assert.ok(html.includes(calendarDayClasses.outsideCurrentMonth));
  assert.ok(html.includes(calendarDayClasses.preview));
  assert.ok(!html.includes(calendarDayClasses.selected));

  function OwnRoot({ children, slotProps }) {
    return createElement('button', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const ownHtml = render({ slots: { root: OwnRoot }, slotProps: { root: { id: 'own-root' } } }, 'Departure');

  assert.match(ownHtml, /^<button /);
  assert.match(ownHtml, /id="own-root"/);
  assert.match(ownHtml, /data-own-root=""/);
  assert.match(ownHtml, /data-date="2024-02-29"/);
  assert.match(ownHtml, />Departure<\/button>$/);
  assert.ok(ownHtml.includes(calendarDayClasses.root));
  assert.ok(ownHtml.includes(calendarDayClasses.selected));

  const nonButton = render({ disabled: true, slots: { root: 'div' } });

  assert.match(nonButton, /^<div /);
  assert.match(nonButton, /role="button"/);
  assert.ok(nonButton.includes(calendarDayClasses.root));
  assert.ok(nonButton.includes(calendarDayClasses.disabled));
});

test('CD-I01/CD-X01 CalendarDay bridge composes native handlers and refs through its root callback', () => {
  const calls = [];
  const cleanups = [];
  let prevent = false;
  const ownRef = (node) => {
    calls.push(['own-ref', node]);

    return () => cleanups.push('own-ref');
  };
  const calendarRef = (node) => {
    calls.push(['calendar-ref', node]);

    return () => cleanups.push('calendar-ref');
  };
  const composed = renderSlotElement(
    createElement(
      CalendarDay,
      {
        ...state,
        slotProps: {
          root: (owner) => ({
            'title': owner.day.toString(),
            'className': 'own-day',
            'style': { color: 'blue' },
            'tabIndex': -1,
            'aria-current': false,
            'ref': ownRef,
            'onClick': (event) => {
              calls.push('own-click');

              if (prevent) {
                event.preventDefault();
              }
            },
          }),
        },
      },
      'Leap day',
    ),
    {
      'aria-label': 'Thursday, February 29, 2024',
      'aria-current': 'date',
      'className': 'calendar-day',
      'style': { padding: 0 },
      'tabIndex': 0,
      'ref': calendarRef,
      'onClick': (event) => {
        if (!event.defaultPrevented) {
          calls.push('calendar-click');
        }
      },
    },
  );
  const root = CalendarDay(composed.props);
  const html = renderToStaticMarkup(root);

  assert.equal(composed.props.ref, undefined);
  assert.equal(composed.props.onClick, undefined);
  assert.match(html, /aria-label="Thursday, February 29, 2024"/);
  assert.match(html, /aria-current="date"/);
  assert.match(html, /tabindex="0"/);
  assert.match(html, /class="[^"]*own-day[^"]*calendar-day[^"]*"/);
  assert.match(html, /style="padding:0;color:blue"/);
  assert.match(html, />Leap day<\/button>$/);

  const node = { nodeType: 1 };
  const cleanup = root.props.ref(node);

  root.props.onClick(new Event('click', { cancelable: true }));
  prevent = true;
  root.props.onClick(new Event('click', { cancelable: true }));
  cleanup();

  assert.deepEqual(calls, [['own-ref', node], ['calendar-ref', node], 'own-click', 'calendar-click', 'own-click']);
  assert.deepEqual(cleanups, ['own-ref', 'calendar-ref']);
});

test('CD-X01 Calendar default day registration preserves roving native decorations and range content', () => {
  const html = renderToStaticMarkup(
    createElement(Calendar, {
      defaultValue: '2024-02-29',
      today: '2024-02-29',
      shouldDisableDate: (day) => day.day === 28,
      slots: { day: CalendarDay },
      slotProps: {
        day: ({ day }) => ({
          title: `Day ${day.day}`,
          className: 'decorated-day',
          disabled: false,
          isHighlighting: day.day === 29,
          isStartOfHighlighting: day.day === 29,
          isEndOfHighlighting: day.day === 29,
          children: day.day === 29 ? 'Departure' : day.day,
        }),
      },
    }),
  );
  const days = [...html.matchAll(/<button[^>]*data-date="([^"]+)"[^>]*>/g)];
  const selected = days.find((match) => match[1] === '2024-02-29')?.[0];
  const disabled = days.find((match) => match[1] === '2024-02-28')?.[0];

  assert.equal(days.length, 29);
  assert.equal(days.filter((match) => match[0].includes('tabindex="0"')).length, 1);
  assert.match(selected, /tabindex="0"/);
  assert.match(selected, /aria-label="Thursday, February 29, 2024"/);
  assert.match(selected, /aria-current="date"/);
  assert.match(selected, /data-selected="true"/);
  assert.match(selected, /data-in-range="true"/);
  assert.match(selected, /data-range-start="true"/);
  assert.match(selected, /data-range-end="true"/);
  assert.match(selected, /class="[^"]*decorated-day[^"]*"/);
  assert.ok(selected.includes(calendarClasses.day));
  assert.ok(selected.includes(calendarDayClasses.root));
  assert.ok(selected.includes(calendarDayClasses.selected));
  assert.ok(selected.includes(calendarDayClasses.inRange));
  assert.match(disabled, /disabled=""/);
  assert.match(html, />Departure<\/button>/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|outsideCurrentMonth=|isHighlighting=/);
});

test('CD-X01 custom day wrappers forward native decorations and refs into CalendarDay root callbacks', () => {
  function DecoratedDay({
    day,
    selected,
    today,
    outsideCurrentMonth,
    disabled,
    isHighlighting,
    isStartOfHighlighting,
    isEndOfHighlighting,
    isPreviewing,
    isStartOfPreviewing,
    isEndOfPreviewing,
    children,
    ...native
  }) {
    return createElement(
      CalendarDay,
      {
        day,
        selected,
        today,
        outsideCurrentMonth,
        disabled,
        isHighlighting,
        isStartOfHighlighting,
        isEndOfHighlighting,
        isPreviewing,
        isStartOfPreviewing,
        isEndOfPreviewing,
        slotProps: { root: (owner) => ({ ...native, 'data-wrapper-day': owner.day.toString() }) },
      },
      children,
    );
  }

  const calls = [];
  const nativeRef = (node) => calls.push(node);
  const wrapper = renderSlotElement(createElement(DecoratedDay, state, 'Departure'), {
    'ref': nativeRef,
    'onClick': () => calls.push('click'),
    'tabIndex': 0,
    'aria-label': 'Departure date',
  });
  const root = CalendarDay(DecoratedDay(wrapper.props).props);
  const node = { nodeType: 1 };

  root.props.ref(node);
  root.props.onClick(new Event('click'));

  assert.deepEqual(calls, [node, 'click']);

  const html = renderToStaticMarkup(
    createElement(Calendar, {
      defaultValue: '2024-02-29',
      today: '2024-02-29',
      slots: { day: DecoratedDay },
      slotProps: { day: { className: 'native-day' } },
    }),
  );
  const selected = html.match(/<button[^>]*data-date="2024-02-29"[^>]*>/)?.[0];

  assert.match(selected, /aria-label="Thursday, February 29, 2024"/);
  assert.match(selected, /tabindex="0"/);
  assert.match(selected, /data-wrapper-day="2024-02-29"/);
  assert.match(selected, /class="[^"]*native-day[^"]*"/);
  assert.doesNotMatch(html, /outsideCurrentMonth=|isHighlighting=|ownerState=|slotProps=/);
});
