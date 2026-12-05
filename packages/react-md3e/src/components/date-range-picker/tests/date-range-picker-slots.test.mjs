import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DateRangePicker, dateRangePickerClasses } from '@flaut-travel/react-md3e/date-range-picker';
import { RangeCalendar } from '@flaut-travel/react-md3e/range-calendar';

const { pickerRangeCalendarSlots, pickerRangeCalendarSlotProps, pickerPaperSlots } = await import(
  new URL('../../../../dist/node/components/date-picker-panel/date-picker-panel-slots.js', import.meta.url)
);
const { DatePickerPanelContent } = await import(
  new URL(
    '../../../../dist/node/components/date-picker-panel/date-picker-panel-content/date-picker-panel-content.component.js',
    import.meta.url,
  )
);
const { dateEntryLocale } = await import(
  new URL('../../../../dist/node/components/date-entry/date-entry-locale.js', import.meta.url)
);
const start = Temporal.PlainDate.from('2024-02-29');
const end = Temporal.PlainDate.from('2024-03-10');
const render = (props = {}) => renderToStaticMarkup(createElement(DateRangePicker, { today: '2024-02-29', ...props }));
const owner = {
  value: start,
  values: [start, end],
  open: true,
  range: true,
  variant: 'modal',
  modal: true,
  pickerVariant: 'mobile',
  fullScreen: true,
  mode: 'calendar',
  disabled: false,
  readOnly: false,
  required: false,
  clearable: true,
  closeOnSelect: false,
  reduceAnimations: false,
  validationError: null,
};

test('DRPS-S01 range fields retain canonical endpoint values and a named opener without server portals', () => {
  const html = render({ label: 'Journey', name: 'trip', form: 'journey', defaultValue: ['2024-02-29', '2024-03-10'] });
  const inputs = html.match(/<input\b[^>]*>/g) ?? [];
  const named = inputs.filter((input) => /\sname=/.test(input));

  assert.equal(inputs.length, 5);
  assert.equal(named.length, 2);
  assert.match(named[0], /name="trip.start"/);
  assert.match(named[0], /value="2024-02-29"/);
  assert.match(named[1], /name="trip.end"/);
  assert.match(named[1], /value="2024-03-10"/);
  assert.ok(named.every((input) => input.includes('form="journey"')));
  assert.match(inputs[0], /value="02\/29\/2024 – 03\/10\/2024"/);
  assert.match(html, /<button[^>]*aria-label="Choose date range, /);
  assert.doesNotMatch(html, /role="dialog"|ownerState=|slots=|slotProps=/);
  assert.match(html, new RegExp(`class="[^"]*${dateRangePickerClasses.root}[^"]*${dateRangePickerClasses.field}`));
  assert.match(html, new RegExp(`<div[^>]*class="[^"]*${dateRangePickerClasses.textField}`));
  assert.match(html, new RegExp(`<button[^>]*class="[^"]*${dateRangePickerClasses.openPickerButton}`));
  assert.match(html, new RegExp(`<svg[^>]*class="[^"]*${dateRangePickerClasses.openPickerIcon}`));
});

test('DRPS-S02 scope aliases and positional textField callbacks retain unique range input associations', () => {
  const calls = [];
  const Root = (props) => createElement('section', props);
  const html = render({
    name: 'trip',
    fieldType: 'multi-input',
    defaultValue: ['2024-02-29', '2024-03-10'],
    slots: { root: Root, field: Root },
    slotProps: {
      root: (state) => {
        calls.push(['root', state.range, state.values]);

        return { id: 'range-scope', className: 'root-class' };
      },
      field: (state) => {
        calls.push(['field', state.open]);

        return { className: 'field-class', dir: 'rtl' };
      },
      textField: ({ position }) => {
        calls.push(['textField', position]);

        return {
          label: position === 'start' ? 'Departure' : 'Return',
          helperText: `Help ${position}`,
          slotProps: { htmlInput: { id: `${position}-date` } },
        };
      },
    },
  });

  assert.match(html, /^<section[^>]*id="range-scope"/);
  assert.equal((html.match(/data-md3-date-entry=""/g) ?? []).length, 1);
  assert.equal((html.match(/data-md3-text-field=""/g) ?? []).length, 2);
  assert.match(html, /dir="rtl"/);

  const classes = html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

  assert.ok(classes.includes('root-class'));
  assert.ok(classes.includes('field-class'));
  assert.ok(classes.includes(dateRangePickerClasses.root));
  assert.ok(classes.includes(dateRangePickerClasses.field));
  assert.equal((html.match(new RegExp(dateRangePickerClasses.textField, 'g')) ?? []).length, 2);
  assert.match(html, /id="start-date-0"/);
  assert.match(html, /for="start-date-0"/);
  assert.match(html, /aria-describedby="start-date-0-helper"/);
  assert.match(html, /id="end-date-1"/);
  assert.match(html, /for="end-date-1"/);
  assert.match(html, />Departure<\/label>/);
  assert.match(html, />Return<\/label>/);
  assert.deepEqual(
    calls.map(([part]) => part),
    ['root', 'field', 'textField', 'textField'],
  );
  assert.equal(calls[0][1], true);
  assert.ok(calls[0][2][0].equals(start));
  assert.ok(calls[0][2][1].equals(end));
  assert.deepEqual(
    calls.slice(2).map(([, position]) => position),
    ['start', 'end'],
  );
  assert.throws(() => render({ label: 'Range', slots: { root: 'section', field: 'article' } }), /same native part/);
});

test('DRPS-S03 nested range input adornments retain clear consumer and opening controls in owned order', () => {
  const html = render({
    label: 'Journey',
    defaultValue: ['2024-02-29', '2024-03-10'],
    clearable: true,
    slotProps: {
      textField: {
        slotProps: { input: { endAdornment: createElement('span', { 'data-consumer-adornment': '' }, 'suffix') } },
      },
    },
  });
  const clear = html.indexOf('aria-label="Clear"');
  const consumer = html.indexOf('data-consumer-adornment=""');
  const opener = html.indexOf('aria-label="Choose date range, ');

  assert.ok(clear >= 0, html);
  assert.ok(consumer > clear, html);
  assert.ok(opener > consumer, html);
  assert.equal((html.match(/aria-label="Choose date range, /g) ?? []).length, 1);
  assert.match(html, new RegExp(`<button[^>]*class="[^"]*${dateRangePickerClasses.clearButton}`));
  assert.match(html, new RegExp(`<svg[^>]*class="[^"]*${dateRangePickerClasses.clearIcon}`));
});

test('DRPS-S04 range calendar callbacks stay separate from entry and range-only popup navigation callbacks', () => {
  const calls = [];
  const dayCalls = [];
  const Root = (props) => createElement('article', props);
  const panel = DateRangePicker({
    today: '2024-02-29',
    value: [start, end],
    calendars: 1,
    rangePosition: 'end',
    slots: { root: 'section', calendarRoot: Root, monthContainer: 'section', calendarHeader: 'header' },
    slotProps: {
      root: () => {
        throw new Error('Picker root must not resolve in RangeCalendar');
      },
      monthNavigation: () => {
        throw new Error('Picker month window must not resolve in RangeCalendar');
      },
      calendarRoot: (state) => {
        calls.push(['calendarRoot', state.rangePosition]);

        return { 'data-range-current-month': state.currentMonth.toString(), 'className': 'consumer-calendar' };
      },
      monthContainer: (state) => {
        calls.push(['monthContainer', state.calendarIndex]);

        return { 'data-range-month-index': state.calendarIndex };
      },
      day: (state) => {
        dayCalls.push(state.day.toString());

        return {
          'className': 'consumer-day',
          'data-day': state.day.toString(),
          'data-slot-end': state.isEndOfHighlighting,
          'style': { '--consumer-day': 'red' },
        };
      },
    },
  });
  const html = renderToStaticMarkup(
    createElement(RangeCalendar, { ...panel.props.rangeCalendarProps, ...panel.props.rules, value: [start, end] }),
  );

  assert.equal(panel.props.slots.root, 'section');
  assert.equal(panel.props.rangeCalendarProps.slots.root, Root);
  assert.equal(panel.props.rangeCalendarProps.rangePosition, 'end');
  assert.equal('field' in panel.props.rangeCalendarProps.slots, false);
  assert.equal('monthNavigation' in panel.props.rangeCalendarProps.slotProps, false);
  assert.equal('textField' in panel.props.rangeCalendarProps.slotProps, false);
  assert.match(html, /^<article/);
  assert.match(html, /data-range-current-month="2024-03-01"/);
  assert.match(html, /data-range-month-index="0"/);
  assert.match(html, /<header[^>]*data-calendar-header=""/);

  const activeEnd = (html.match(/<button\b[^>]*>/g) ?? []).find((tag) => tag.includes('data-day="2024-03-10"'));

  assert.ok(activeEnd);
  assert.match(activeEnd, /data-slot-end="true"/);
  assert.ok(activeEnd.includes(dateRangePickerClasses.day));
  assert.ok(activeEnd.includes('consumer-day'));
  assert.match(activeEnd, /--consumer-day:red/);

  const rootTag = html.match(/^<article\b[^>]*>/)?.[0];
  const rootClasses = new Set((rootTag?.match(/class="([^"]*)"/)?.[1] ?? '').split(/\s+/));

  assert.ok(rootClasses.has(dateRangePickerClasses.calendarRoot));
  assert.ok(rootClasses.has('consumer-calendar'));
  assert.deepEqual(calls, [
    ['calendarRoot', 'end'],
    ['monthContainer', 0],
  ]);
  assert.ok(dayCalls.includes('2024-03-10'));
  assert.equal(new Set(dayCalls).size, dayCalls.length);
  assert.deepEqual(pickerRangeCalendarSlots({ root: 'section', calendarRoot: 'article' }), { root: 'article' });
  assert.deepEqual(pickerRangeCalendarSlotProps({ root: { id: 'entry' } }), {});
});

test('DRPS-S05 active mobile range paper aliases preserve callbacks refs and specific native precedence', () => {
  const calls = [];
  const cleanups = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => cleanups.push(name);
  };
  const paper = pickerPaperSlots(
    { layout: 'section', mobilePaper: 'section' },
    {
      layout: (state) => {
        calls.push(['layout', state.range, state.values.length]);

        return { id: 'layout-id', className: 'layout', ref: ref('layout-ref'), style: { padding: 2 } };
      },
      mobilePaper: (state) => {
        calls.push(['mobile', state.pickerVariant]);

        return { id: 'range-paper', className: 'paper', ref: ref('paper-ref'), style: { padding: 4 } };
      },
      desktopPaper: () => {
        throw new Error('Inactive desktop paper must not resolve');
      },
    },
    owner,
  );

  assert.equal(paper.component, 'section');
  assert.equal(paper.props.id, 'range-paper');
  assert.equal(paper.props.style.padding, 4);
  assert.deepEqual(new Set(paper.props.className.split(/\s+/)), new Set(['layout', 'paper']));

  const node = { id: 'native-paper' };
  const cleanup = paper.props.ref(node);

  cleanup();
  assert.deepEqual(calls, [
    ['layout', true, 2],
    ['mobile', 'mobile'],
    ['layout-ref', node],
    ['paper-ref', node],
  ]);
  assert.deepEqual(cleanups, ['layout-ref', 'paper-ref']);
  assert.throws(() => pickerPaperSlots({ layout: 'section', mobilePaper: 'article' }, {}, owner), /same native part/);
});

test('DRPS-S06 actual modal range month navigation and input view preserve semantics and action order', () => {
  const text = dateEntryLocale('en-US');
  const month = start.with({ day: 1 });
  const state = {
    value: [start, end],
    current: [start, end],
    viewValue: [start, end],
    error: null,
    epoch: 0,
    open: true,
    change() {},
    cancel() {},
    accept() {},
  };
  const html = renderToStaticMarkup(
    createElement(DatePickerPanelContent, {
      state,
      presentation: DateRangePicker({}).props.presentation,
      ownerState: owner,
      slots: {
        monthNavigation: 'nav',
        previousMonthsButton: 'button',
        nextMonthsButton: 'button',
        actionBar: 'footer',
      },
      slotProps: {
        monthNavigation: { 'aria-label': 'Quarter navigation', 'className': 'consumer-navigation' },
        previousMonthsButton: { 'aria-label': 'Previous quarter', 'disabled': false, 'className': 'consumer-previous' },
        nextMonthsButton: { 'aria-label': 'Next quarter', 'disabled': false, 'className': 'consumer-next' },
        previousMonthsIcon: { 'className': 'consumer-previous-icon', 'aria-hidden': false, 'tabIndex': 0 },
        nextMonthsIcon: { className: 'consumer-next-icon' },
        inputView: { className: 'consumer-input', hidden: false, inert: false },
      },
      rules: { today: '2024-02-29' },
      fieldProps: {},
      calendarFits: true,
      rangeMonth: month,
      firstRangeMonth: month,
      lastRangeMonth: month,
      changeRangeMonth() {},
      changeCalendar() {},
      setMode() {},
      title: 'Select dates',
      titleId: 'range-picker-title',
      text,
      headlineFormat: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }),
      bodyRef: { current: null },
      focusRef: { current: null },
    }),
  );

  assert.match(html, /<nav[^>]*aria-label="Quarter navigation"[^>]*data-picker-month-actions=""/);

  const buttons = html.match(/<button\b[^>]*>/g) ?? [];

  for (const name of ['Previous quarter', 'Next quarter']) {
    const button = buttons.find((tag) => tag.includes(`aria-label="${name}"`));

    assert.ok(button);
    assert.match(button, /\sdisabled=""/);
  }

  assert.match(html, /<svg[^>]*tabindex="-1"[^>]*aria-hidden="true"|<svg[^>]*aria-hidden="true"[^>]*tabindex="-1"/);

  const inputView = html.match(/<div\b[^>]*data-picker-input=""[^>]*>/)?.[0];

  assert.ok(inputView);
  assert.match(inputView, /\shidden=""/);
  assert.match(inputView, /\sinert=""/);
  assert.equal((html.match(/data-md3-range-calendar=""/g) ?? []).length, 1);

  const footer = html.indexOf('<footer');

  assert.ok(html.indexOf(text.clear, footer) < html.indexOf(text.cancel, footer));
  assert.ok(html.indexOf(text.cancel, footer) < html.indexOf(text.accept, footer));

  for (const [key, tag, consumer] of [
    ['monthNavigation', 'nav', 'consumer-navigation'],
    ['previousMonthsButton', 'button', 'consumer-previous'],
    ['nextMonthsButton', 'button', 'consumer-next'],
    ['previousMonthsIcon', 'svg', 'consumer-previous-icon'],
    ['nextMonthsIcon', 'svg', 'consumer-next-icon'],
    ['inputView', 'div', 'consumer-input'],
  ]) {
    const part = html.match(new RegExp(`<${tag}[^>]*class="[^"]*${dateRangePickerClasses[key]}[^"]*"[^>]*>`))?.[0];

    assert.ok(part, key);
    assert.ok(part.includes(consumer), key);
  }

  for (const key of ['toolbar', 'toolbarLabel', 'headlineRow', 'headline', 'content', 'actionBar', 'clearAction']) {
    assert.ok(html.includes(dateRangePickerClasses[key]), key);
  }

  assert.equal((html.match(new RegExp(dateRangePickerClasses.textField, 'g')) ?? []).length, 2);
});

test('DRP-CSS-01/06 Picker fullWidth is own state and unavailable range clear parts have no phantom classes', () => {
  const own = render({ fullWidth: true, disabled: true, clearable: true, defaultValue: [start, end] });
  const nested = render({ slotProps: { textField: { fullWidth: true } } });

  assert.ok(own.includes(dateRangePickerClasses.fullWidth));
  assert.ok(!nested.includes(dateRangePickerClasses.fullWidth));
  assert.ok(!own.includes(dateRangePickerClasses.clearButton));
  assert.ok(!own.includes(dateRangePickerClasses.clearIcon));

  const opener = own.match(new RegExp(`<button[^>]*class="[^"]*${dateRangePickerClasses.openPickerButton}[^>]*>`))?.[0];

  assert.ok(opener);
  assert.match(opener, /\sdisabled=/);
});

test('DRPS-S07 range callbacks retain endpoint formatting and model ownership outside native slot props', () => {
  const calls = [];
  const context = { validationError: null, source: 'field' };
  const panel = DateRangePicker({
    today: '2024-02-29',
    valueFormat: 'iso',
    value: [start, end],
    onChange: (value, details) => calls.push(['change', value, details]),
    onAccept: (value, details) => calls.push(['accept', value, details]),
    onError: (error, value) => calls.push(['error', error, value]),
  });

  panel.props.onChange([start, end], context);
  panel.props.onAccept([start, null], context);
  panel.props.onError('incompleteRange', [start, null]);
  assert.deepEqual(calls, [
    ['change', ['2024-02-29', '2024-03-10'], context],
    ['accept', ['2024-02-29', null], context],
    ['error', 'incompleteRange', ['2024-02-29', null]],
  ]);
  assert.throws(() => DateRangePicker({ value: [start] }), /exactly two endpoints/);
});
