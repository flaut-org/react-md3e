import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DatePicker, datePickerClasses } from '@flaut-travel/react-md3e/date-picker';
import { Calendar } from '@flaut-travel/react-md3e/calendar';

const { pickerCalendarSlots, pickerCalendarSlotProps, pickerPaperSlots, pickerAccessibleName } = await import(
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
const { datePickerPanel } = await import(
  new URL('../../../../dist/node/components/date-picker/date-picker.styles.js', import.meta.url)
);
const presentation = { ...datePickerClasses, panel: datePickerPanel };
const render = (props = {}) => renderToStaticMarkup(createElement(DatePicker, { today: '2024-02-29', ...props }));
const date = Temporal.PlainDate.from('2024-02-29');
const owner = {
  value: date,
  values: [date],
  open: false,
  range: false,
  variant: 'docked',
  modal: false,
  fullScreen: false,
  mode: 'calendar',
  disabled: false,
  readOnly: false,
  required: false,
  clearable: true,
  closeOnSelect: true,
  reduceAnimations: false,
  validationError: null,
};

test('DPS-S01 default Picker retains masked input, canonical form value and named opener without server portal', () => {
  const html = render({ label: 'Departure', name: 'departure', form: 'journey', defaultValue: '2024-02-29' });
  const inputs = html.match(/<input\b[^>]*>/g) ?? [];

  assert.equal(inputs.length, 3);
  assert.match(inputs[0], /value="02\/29\/2024"/);
  assert.doesNotMatch(inputs[0], /\sname=/);
  assert.match(inputs[2], /type="hidden"/);
  assert.match(inputs[2], /name="departure"/);
  assert.match(inputs[2], /value="2024-02-29"/);
  assert.match(inputs[2], /form="journey"/);
  assert.match(html, /<button[^>]*aria-label="Choose date, /);
  assert.doesNotMatch(html, /role="dialog"|ownerState=|slots=|slotProps=/);
  assert.match(html, new RegExp(`class="[^"]*${datePickerClasses.root}[^"]*${datePickerClasses.field}`));
  assert.match(html, new RegExp(`<div[^>]*class="[^"]*${datePickerClasses.textField}`));
  assert.match(html, new RegExp(`<button[^>]*class="[^"]*${datePickerClasses.openPickerButton}`));
  assert.match(html, new RegExp(`<svg[^>]*class="[^"]*${datePickerClasses.openPickerIcon}`));
});

test('DPS-S02 root field and native input callbacks reach distinct parts with coherent IDs', () => {
  const calls = [];
  const Root = (props) => createElement('section', props);
  const html = render({
    label: 'Departure',
    defaultValue: '2024-02-29',
    slots: { root: Root, field: Root, openPickerButton: 'button' },
    slotProps: {
      root: (state) => {
        calls.push(['root', state.value]);

        return { id: 'entry-scope', className: 'root-class' };
      },
      field: (state) => {
        calls.push(['field', state.open]);

        return { className: 'field-class', dir: 'rtl' };
      },
      textField: ({ position }) => {
        calls.push(['textField', position]);

        return { helperText: 'Departure help', slotProps: { htmlInput: { id: 'departure-input' } } };
      },
      openPickerButton: (state) => ({ 'title': state.mode, 'data-picker-button': '' }),
    },
  });

  assert.match(html, /^<section[^>]*id="entry-scope"/);

  const classes = html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

  assert.ok(classes.includes('root-class'));
  assert.ok(classes.includes('field-class'));
  assert.ok(classes.includes(datePickerClasses.root));
  assert.ok(classes.includes(datePickerClasses.field));
  assert.match(html, /dir="rtl"/);
  assert.match(html, /<input[^>]*id="departure-input"/);
  assert.match(html, /for="departure-input"/);
  assert.match(html, /aria-describedby="departure-input-helper"/);
  assert.match(html, /id="departure-input-helper"/);
  assert.match(html, /data-picker-button=""/);
  assert.deepEqual(
    calls.map(([part]) => part),
    ['root', 'field', 'textField'],
  );
  assert.ok(calls[0][1].equals(date));
  assert.equal(calls[1][1], false);
  assert.equal(calls[2][1], 'start');
  assert.throws(() => render({ slots: { root: 'section', field: 'article' } }), /same native part/);
});

test('DPS-S03 nested input adornments preserve clear, consumer content and picker opener', () => {
  const html = render({
    label: 'Departure',
    defaultValue: '2024-02-29',
    clearable: true,
    slotProps: {
      textField: {
        slotProps: { input: { endAdornment: createElement('span', { 'data-consumer-adornment': '' }, 'suffix') } },
      },
    },
  });
  const clear = html.indexOf('aria-label="Clear"');
  const consumer = html.indexOf('data-consumer-adornment=""');
  const opener = html.indexOf('aria-label="Choose date, ');

  assert.ok(clear >= 0, html);
  assert.ok(consumer > clear, html);
  assert.ok(opener > consumer, html);
  assert.equal((html.match(/aria-label="Choose date, /g) ?? []).length, 1);
  assert.match(html, new RegExp(`<button[^>]*class="[^"]*${datePickerClasses.clearButton}`));
  assert.match(html, new RegExp(`<svg[^>]*class="[^"]*${datePickerClasses.clearIcon}`));
});

test('DPS-S04 calendarRoot and legacy calendar parts retain their own callback domain', () => {
  const calls = [];
  const Root = (props) => createElement('article', props);
  const slots = pickerCalendarSlots({ root: 'section', calendarRoot: Root, calendarHeader: 'header' });
  const slotProps = pickerCalendarSlotProps(
    {
      root: () => {
        throw new Error('Picker root must not be resolved as a calendar root');
      },
      calendarRoot: (state) => {
        calls.push(state.view);

        return { 'data-calendar-native': state.currentMonth.toString() };
      },
      day: (state) => ({ 'data-calendar-day-value': state.day.toString() }),
    },
    datePickerClasses.calendarRoot,
  );
  const html = renderToStaticMarkup(createElement(Calendar, { today: '2024-02-29', value: date, slots, slotProps }));

  assert.match(html, /^<article/);
  assert.match(html, /data-calendar-native="2024-02-01"/);
  assert.match(html, /<header[^>]*data-calendar-header=""/);
  assert.match(html, /data-calendar-day-value="2024-02-29"/);
  assert.deepEqual(calls, ['day']);
  assert.equal('field' in slots, false);
  assert.equal('textField' in slotProps, false);
  assert.match(html, new RegExp(`<article[^>]*class="[^"]*${datePickerClasses.calendarRoot}`));
});

test('DPS-S05 active paper layout aliases merge once, preserve both refs and reject conflicting replacements', () => {
  const calls = [];
  const cleanups = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => cleanups.push(name);
  };
  const paper = pickerPaperSlots(
    { layout: 'section', desktopPaper: 'section' },
    {
      layout: (state) => {
        calls.push(['layout-state', state.modal]);

        return { className: 'layout', style: { padding: 2 }, ref: ref('layout-ref') };
      },
      desktopPaper: (state) => {
        calls.push(['desktop-state', state.open]);

        return { id: 'desktop-paper', className: 'paper', style: { padding: 4 }, ref: ref('paper-ref') };
      },
      mobilePaper: () => {
        throw new Error('Inactive modal paper must not resolve');
      },
    },
    owner,
  );

  assert.equal(paper.component, 'section');
  assert.equal(paper.props.id, 'desktop-paper');
  assert.deepEqual(new Set(paper.props.className.split(/\s+/)), new Set(['layout', 'paper']));
  assert.equal(paper.props.style.padding, 4);

  const node = { id: 'native-paper' };
  const cleanup = paper.props.ref(node);

  cleanup();
  assert.deepEqual(calls, [
    ['layout-state', false],
    ['desktop-state', false],
    ['layout-ref', node],
    ['paper-ref', node],
  ]);
  assert.deepEqual(cleanups, ['layout-ref', 'paper-ref']);
  assert.throws(() => pickerPaperSlots({ layout: 'section', desktopPaper: 'article' }, {}, owner), /same native part/);
});

test('DPS-S06 actual modal toolbar content and action bar retain owned order and visibility', () => {
  const text = dateEntryLocale('en-US');
  const state = {
    value: [date],
    current: [date],
    viewValue: [date],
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
      presentation,
      ownerState: { ...owner, open: true, modal: true, pickerVariant: 'mobile', mode: 'input', closeOnSelect: false },
      slots: { toolbar: 'header', actionBar: 'footer', content: 'section' },
      slotProps: {
        toolbar: { className: 'consumer-toolbar' },
        actionBar: { className: 'consumer-actions' },
        content: { className: 'consumer-content' },
        inputView: { className: 'consumer-input-view', hidden: true, inert: true },
        switchModeButton: { className: 'consumer-mode-button' },
        switchModeIcon: { 'className': 'consumer-mode-icon', 'aria-hidden': false, 'tabIndex': 0 },
      },
      rules: { today: '2024-02-29' },
      fieldProps: {},
      calendarFits: true,
      rangeMonth: date.with({ day: 1 }),
      firstRangeMonth: Temporal.PlainDate.from('1900-01-01'),
      lastRangeMonth: Temporal.PlainDate.from('2099-10-01'),
      changeRangeMonth() {},
      changeCalendar() {},
      setMode() {},
      title: 'Enter date',
      titleId: 'picker-title',
      text,
      headlineFormat: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }),
      bodyRef: { current: null },
      focusRef: { current: null },
    }),
  );

  assert.match(html, /<header[^>]*data-picker-header=""/);
  assert.match(html, /<h2[^>]*id="picker-title"/);
  assert.match(html, /<section[^>]*data-picker-content=""[^>]*tabindex="-1"/);

  const inputView = html.match(/<div\b[^>]*data-picker-input=""[^>]*>/)?.[0];

  assert.ok(inputView);
  assert.doesNotMatch(inputView, /\s(?:hidden|inert)=/);
  assert.match(html, /<svg[^>]*aria-hidden="true"[^>]*tabindex="-1"|<svg[^>]*tabindex="-1"[^>]*aria-hidden="true"/);

  const footer = html.indexOf('<footer');

  assert.ok(footer > html.indexOf('data-picker-content=""'));
  assert.ok(html.indexOf(text.clear, footer) < html.indexOf(text.cancel, footer));
  assert.ok(html.indexOf(text.cancel, footer) < html.indexOf(text.accept, footer));

  for (const [key, tag, consumer] of [
    ['toolbar', 'header', 'consumer-toolbar'],
    ['content', 'section', 'consumer-content'],
    ['inputView', 'div', 'consumer-input-view'],
    ['actionBar', 'footer', 'consumer-actions'],
    ['switchModeButton', 'button', 'consumer-mode-button'],
    ['switchModeIcon', 'svg', 'consumer-mode-icon'],
  ]) {
    const part = html.match(new RegExp(`<${tag}[^>]*class="[^"]*${datePickerClasses[key]}[^"]*"[^>]*>`))?.[0];

    assert.ok(part, key);
    assert.ok(part.includes(consumer), key);
  }

  for (const key of ['toolbarLabel', 'headlineRow', 'headline', 'clearAction', 'textField']) {
    assert.ok(html.includes(datePickerClasses[key]), key);
  }
});

test('DP-CSS-01/07 Picker entry fullWidth is own state and unavailable controls have no phantom classes', () => {
  const own = render({ fullWidth: true, disabled: true, clearable: true, defaultValue: '2024-02-29' });
  const nested = render({ slotProps: { textField: { fullWidth: true } } });

  assert.ok(own.includes(datePickerClasses.fullWidth));
  assert.ok(!nested.includes(datePickerClasses.fullWidth));
  assert.ok(!own.includes(datePickerClasses.clearButton));
  assert.ok(!own.includes(datePickerClasses.clearIcon));

  const opener = own.match(new RegExp(`<button[^>]*class="[^"]*${datePickerClasses.openPickerButton}[^>]*>`))?.[0];

  assert.ok(opener);
  assert.match(opener, /\sdisabled=/);
});

test('DPS-S07 native naming normalization preserves explicit precedence without undefined required-name keys', () => {
  const ref = () => {};
  const onClick = () => {};
  const label = pickerAccessibleName({ 'aria-labelledby': undefined, ref, onClick }, 'Choose date');
  const relation = pickerAccessibleName(
    { 'aria-label': 'Fallback', 'aria-labelledby': 'visible-label', ref },
    'Choose date',
  );

  assert.equal(label['aria-label'], 'Choose date');
  assert.equal(Object.hasOwn(label, 'aria-labelledby'), false);
  assert.equal(label.ref, ref);
  assert.equal(label.onClick, onClick);
  assert.equal(relation['aria-labelledby'], 'visible-label');
  assert.equal(relation['aria-label'], 'Fallback');
});
