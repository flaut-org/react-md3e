# Date pickers and date entry

`DatePicker` and `DateRangePicker` pair a field with a [calendar](calendar.md) in a popup or
dialog. For the same entry and validation behavior without an overlay, use `DateField` or
`DateRangeField`. All four render fields on the server and hydrate for interaction. Picker
overlays mount after hydration.

See [DateField slots](../slots/date-field.md), [DateRangeField slots](../slots/date-range-field.md),
[DatePicker slots](../slots/date-picker.md), and [DateRangePicker slots](../slots/date-range-picker.md).
The picker's `root` and `field` slots target the field wrapper. Use `calendarRoot` for the embedded grid.

```tsx
import { DateField, DatePicker, DateRangePicker } from '@flaut-travel/react-md3e';

<DatePicker label="Departure date" defaultValue="2026-11-26" />;
<DatePicker variant="modal" defaultMode="input" label="Date" />;
<DatePicker label="Arrival" variant="docked" slotProps={{ textField: { variant: 'filled' } }} />;
<DateRangePicker label="Travel dates" fieldType="multi-input" name="trip" />;
<DateField label="Birthday" format="yyyy-MM-dd" />;
```

Each component also has its own subpath: `/date-field`, `/date-range-field`, `/date-picker`,
`/date-range-picker`. CSS loads automatically. The matching `/styles.css` subpaths are compatibility
entries. DateField's CSS does not load Calendar, Dialog, Popover or the other picker components.

## Dates, formats and localization

The [Calendar date contract](calendar.md#values-and-time-zones) also applies to fields and pickers.
Supply ISO strings or supported Temporal objects. Callbacks return `Temporal.PlainDate` by default.
Set `valueFormat="iso"` for ISO strings. Use `null` for an empty date or `[null, null]` for an empty
range. The components reject native `Date` objects and date-library adapters.

The runtime needs Temporal and Temporal-aware Intl. The library does not bundle a polyfill.
The published declarations use TypeScript 6's `esnext.temporal` types.

Locale defaults to en-US. Intl supplies Gregorian date order, separators and localized digits;
`format` can specify numeric `yyyy`, `MM`, `dd`, exactly once each, with punctuation separators.
`YYYY` and `DD` are accepted spellings for migration. Named months, two-digit years, time sections
and arbitrary date-library format languages are unsupported. Focusing an empty field shows a mask
such as `mm/dd/yyyy` and selects its first section. Digits replace that section and advance to the
next when complete; separators are inserted automatically. A single unambiguous month/day digit
also advances, so typing `3` yields `03/dd/yyyy`. Section order and separators follow locale/format,
including year-first formats. Single-input ranges advance through both endpoints.

Eight uninterrupted digits also work on numeric mobile keyboards. Paste accepts formatted dates,
uninterrupted digits, and replacement digits for a selected section. Backspace/Delete clears the
selected section; selecting all and deleting clears the date. Empty masks disappear on blur;
incomplete/invalid sections remain editable and never roll over to another date. Single-input ranges
use `date – date`; spaced hyphens and em dashes also separate endpoints. Multi-input fields use
separate native textboxes with the same mask.

English and Ukrainian UI/error strings are included. Other locales get localized date formatting
with English controls; override `localeText` to translate picker labels/actions, start/end labels,
Calendar navigation, and `error(code, expectedFormat)`. `weekStartsOn` uses ISO weekday 1–7 and otherwise
comes from Intl.Locale. `dir="rtl"` or an inherited direction controls the popup and calendar arrows.

Keep dates as PlainDate for date-only business data. Instants/offset timestamps require an explicit
IANA `timezone`; ZonedDateTime converts only when requested. `today` is captured at mount. Supply
`today` and `referenceDate` as application-created ISO strings across RSC or when server/client clocks
can differ. Formatting and arithmetic are independent of DST and the host time zone.

## Public API

| Props                                                                  | Contract                                                                                            |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `value`, `defaultValue`, `valueFormat`                                 | Controlled/uncontrolled dates; same inputs and callback representation as Calendar                  |
| `onChange(value, context)`                                             | Reports field or calendar drafts, clearing and cancellation restoration                             |
| `onAccept(value, context)`                                             | Pickers only; reports final valid acceptance                                                        |
| `onError(error, value)`                                                | Reports validation-code changes, including recovery to null                                         |
| `context`                                                              | validationError, source (`field`, `calendar`, `clear`, `cancel`, `accept`), optional selectionState |
| `variant`                                                              | Pickers: responsive (default), docked, modal; standalone fields use filled/outlined                 |
| `open`, `defaultOpen`, `onOpen`, `onClose`                             | Controlled/uncontrolled picker visibility; onClose receives a reason                                |
| `closeOnSelect`                                                        | Defaults to true for docked, false for modal; false shows Cancel/OK in docked panels                |
| `defaultMode`                                                          | calendar (default) or input; modal header switches modes                                            |
| `fullScreen`                                                           | Overrides automatic modal full-screen layout; calendar fit still controls mode                      |
| `label`, `required`, `disabled`, `readOnly`, `autoFocus`               | TextField conventions; readOnly permits calendar navigation                                         |
| `error`, `helperText`, `placeholder`, `inputRef`, `slotProps.root.ref` | TextField presentation/native input ref; ref targets the field wrapper                              |
| `slotProps.textField`                                                  | TextField own appearance/adornments; native input props use its slotProps.htmlInput                 |
| `format`, `locale`, `localeText`, `timezone`, `today`                  | Entry/localization/date interpretation described above                                              |
| `minDate`, `maxDate`                                                   | Inclusive; Calendar defaults of 1900-01-01 and 2099-12-31                                           |
| `disablePast`, `disableFuture`                                         | Compared with the captured or supplied today                                                        |
| `shouldDisableDate`, `shouldDisableMonth`, `shouldDisableYear`         | Shared synchronous validation; coarse predicates receive first-of-month/year                        |
| `clearable`                                                            | Shows a localized clear action; required empty values cannot be accepted                            |
| `name`, `form`                                                         | Native form association; values submit as ISO strings                                               |
| `container`                                                            | Portal host for the underlying Dialog or Popover                                                    |
| `reduceAnimations`                                                     | Calendar and mode-entry opt-out; reduced-motion preferences also apply                              |

DatePicker forwards Calendar's `views`, `view`, `openTo`, `onViewChange`, `onMonthChange`,
`onYearChange`, `monthsPerRow`, `yearsPerRow`, `yearsOrder`, day `slots`/`slotProps.day`, week
configuration, outside days, today highlighting and loading presentation. The Calendar day slot
still must forward button refs, events, ARIA and tabIndex. Field slots do not replace the grid. Native picker-part adaptations and popup/layout aliases are
documented in the slot APIs; they do not imply MUI X's whole-component protocols.

DateRangePicker and DateRangeField take two nullable endpoints. `fieldType` is single-input by default
or multi-input. `startLabel`/`endLabel` override localized field labels. RangeCalendar's `rangePosition`,
`defaultRangePosition`, `onRangePositionChange`, day slots, loading, week props,
`disableAutoMonthSwitching` and `disableDragEditing` are available on DateRangePicker. `calendars` selects
1–3 docked panels; range modals use three vertically stacked months with previous/next windows.
`shouldDisableDate(day, position)` validates endpoints independently. Equal endpoints are valid;
disabled interior days do not invalidate a range. Partial or reversed manual ranges remain visible
with an error until corrected. Calendar selection of an end before the start begins a new partial
range, following RangeCalendar's established behavior.

## Drafts, confirmation and forms

Open pickers keep a saved opening value, a current draft, and the field's raw text/parser state
separately. `onChange` publishes draft changes; `onAccept` publishes final confirmation. Only valid,
complete values can be accepted. Cancel, Escape and outside dismissal restore the saved value;
when a controlled parent has echoed a draft, cancellation emits `onChange(saved, { source: 'cancel',
validationError: ... })` so the parent restores it too. Cancellation never calls onAccept. Direct
controlled prop updates do not synthesize open/close callbacks. An external value change that is
not an echo of onChange resets the session's draft and saved baseline.

```tsx
'use client';
import { useState } from 'react';
import { DatePicker } from '@flaut-travel/react-md3e';

export function Departure() {
  const [date, setDate] = useState<string | null>(null);

  return (
    <DatePicker
      label="Departure"
      value={date}
      valueFormat="iso"
      onChange={setDate}
      onAccept={(accepted) => console.log('Confirmed', accepted)}
      variant="modal"
    />
  );
}
```

Calendar/month/year changes do not erase partial field text on every render. Choosing a date resets
the raw entry to that valid date. Switching modal modes preserves the current valid draft and retains
incomplete text in the hidden, inert input panel. The grid retains the last parsable draft while
text is incomplete/invalid; acceptance stays disabled until the input is corrected or a day is chosen. Hidden inputs are excluded from keyboard navigation.

Visible fields use localized text; hidden controls supply ISO form values. Single values use `name`;
ranges use `name.start` and `name.end`, independently overridable by `startName`/`endName`. Standalone
fields submit their current canonical value. Pickers submit their saved value while editing an
uncontrolled overlay; on acceptance it updates. A controlled parent's echoed value is authoritative
for form serialization. Native custom validity blocks invalid, incomplete or required empty entry.
A native form reset restores `defaultValue` for uncontrolled fields and pickers. Controlled values
stay with the caller. If you call `preventDefault()` on the reset event, fields and pickers keep
their edits, validation errors, and submitted values. Reset never calls `onChange` or `onAccept`.

## Presentation and accessibility

Responsive selection uses pointer/hover capability and available viewport size, never User-Agent.
Docked behavior needs a fine hover-capable pointer, at least the default sm breakpoint (600px)
and 480px height; other environments use modal. SSR uses a stable modal snapshot, then subscribes
to matchMedia after hydration. The width condition uses the shared default breakpoint
scale; runtime theme CSS overrides do not rewrite behavioral media conditions. Explicit variant
overrides the pointer-based choice. A docked panel also needs room for every requested
360px-wide month (408px with `displayWeekNumber`) and the full 416px calendar height, actions when
present, and viewport gutters. Calendar-mode paper uses the same single-month footprint; a docked
range retains the requested horizontal panel count.
If that space is unavailable, even an explicit docked variant falls back to a modal.

A range modal fills a compact viewport. A short viewport uses a full-screen modal; if even that
cannot fit a full calendar plus its header/actions, the picker uses input mode and disables the
calendar switch until space returns. `fullScreen` can override the automatic modal layout, but a
constrained non-full-screen modal still uses input mode when its calendar cannot fit. These fit
checks use the standard component dimensions and matchMedia, without measuring or scaling days.
The modal fit query also accounts for Dialog's existing default-scale 24–56px gutters. A viewport
narrower than a complete month uses input mode even with `fullScreen={true}`; the fullscreen surface
still fills the viewport, including with week-number columns. Explicitly retaining
a non-full-screen modal never permits its calendar to spill through the paper. Input-mode paper
keeps the existing 360px default and native available-width cap.

Popover owns positioning, viewport collision, scrolling updates, focus return and dismissal.
Docked pickers use its shift strategy: the full panel moves within the viewport and can overlap
its anchor when neither side has enough room. The single-month grid never becomes a scroll area
or shrinks to the space between the field and a screen edge, including inside Dialog.
Dialog owns modal focus containment, background inertness, scroll locking and dynamic viewport layout.
Both use their existing themed portal hierarchy, including nested dialogs. No second positioning
engine or calendar focus trap exists. The picker role is dialog rather than an alert. Alt+ArrowDown
on the field opens it; its icon uses native Enter/Space activation. Focusing the icon does not focus
the input or float an empty field's label. Calendar retains roving day focus,
arrows, Home/End, PageUp/Down, Shift+PageUp/Down, Enter/Space and polite month announcements. Mode
switching moves focus to the active input/grid. Native textbox selection, deletion, paste and
replacement work; left/right arrows select adjacent numeric sections and up/down adjust a valid
section without changing other sections: February 29 with a non-leap year remains invalid until
corrected. This remains a native textbox, rather than MUI's multi-spinbutton section DOM.

Modal ranges have a task header, selected endpoints, a scrollable vertical three-month window,
previous/next-window controls, input-mode switch and persistent Cancel/OK actions. Scrolling belongs
to this month list, while each individual month grid retains its full layout. Navigation can
cross years; keyboard navigation shares RangeCalendar's coordinated focus. This bounded web layout
does not implement Android's unbounded lazy month list or touch-fling physics. Screen-keyboard
behavior relies on Dialog's dynamic viewport support; real mobile keyboard testing is not claimed.

The panel uses `surfaceContainerHigh`, `onSurface`, and `extraLarge` corners. Dialog and Popover
supply elevation and spring transitions. Calendar supplies 48px targets, 40px day circles, primary
endpoints, `secondaryContainer` range bands, day states, and the page slide. Header and entry insets
are 24px. Actions use 12px insets. The header is at least 120px high.

Use `datePickerTokens` or `dateRangePickerTokens` for the panel's colors, shape, width, toolbar height,
and headline color. The [CSS customization table](#css-customization) lists each control.
The legacy `--md-date-picker-container-color`, `--md-date-picker-container-shape`,
`--md-date-picker-container-width`, `--md-date-picker-header-height`, and
`--md-date-picker-headline-color` properties remain fallbacks.

## MUI X migration and limits

Replace the MUI X import and remove the adapter and `LocalizationProvider`. Convert adapter values
to ISO strings or `Temporal.PlainDate`. Keep `onChange={setValue}` for draft edits. Use `onAccept`
for persistence and handle the change that restores the saved value on cancel.

A picker's `variant` selects the presentation. Set the field appearance in `slotProps.textField.variant`.
For date ranges, set `fieldType` on `DateRangeField` instead of importing separate single-input and
multi-input components.

`onClose` receives a reason, not a MUI event. Invalid typed dates produce `null` and a validation
code because Temporal has no invalid date value. The components do not support MUI adapter format
languages, `sx`, theme overrides, section DOM and `selectedSections`, replacement transition or focus
trap components, shortcuts, alternate calendars, time selection, or Android lazy-list gestures.

## References and evidence

Reviewed 2026-11-26:

- Google [overview](https://m3.material.io/components/date-pickers/overview),
  [guidelines](https://m3.material.io/components/date-pickers/guidelines),
  [specs](https://m3.material.io/components/date-pickers/specs) and
  [accessibility](https://m3.material.io/components/date-pickers/accessibility) require JavaScript in
  the text browser. Their content was not treated as inspected measurements.
- Readable [official Compose guidance](https://developer.android.com/develop/ui/compose/components/datepickers)
  and [Material Components Android DatePicker documentation](https://github.com/material-components/material-components-android/blob/master/docs/components/DatePicker.md):
  docked, modal/input/range anatomy, draft confirmation and input toggle.
- [AndroidX DatePickerModalTokens v0_210](https://android.googlesource.com/platform/frameworks/support/%2B/562af10d597c12bedfed92fa489ccaea56309999/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DatePickerModalTokens.kt)
  and the [previous Calendar sources](calendar.md#sources-and-verification): numeric measurements and
  semantic role references. The web index exposed token excerpts; the full pinned file was not
  available for the 2026-11-26 review. No Android or MUI implementation source was copied.
- MUI X v9.18 documentation: [DatePicker](https://mui.com/x/react-date-pickers/date-picker/),
  [DateRangePicker](https://mui.com/x/react-date-pickers/date-range-picker/),
  [DateField](https://mui.com/x/react-date-pickers/date-field/),
  [range fields](https://mui.com/x/react-date-pickers/date-range-field/),
  [Calendar](https://mui.com/x/react-date-pickers/date-calendar/),
  [validation](https://mui.com/x/react-date-pickers/validation/),
  [lifecycle](https://mui.com/x/react-date-pickers/lifecycle/),
  [picker API](https://mui.com/x/api/date-pickers/date-picker/) and
  [range API](https://mui.com/x/api/date-pickers/date-range-picker/): API/behavior references only.
- WAI-ARIA [datepicker dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/)
  and [grid pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/): grid/focus/keyboard semantics.

Follow-up behavior reviewed 2026-11-27: the supplied m3e field screenshot and both screen recordings,
MUI's [field editing documentation](https://mui.com/x/react-date-pickers/fields/), and
[Base UI Popover](https://base-ui.com/react/components/popover) with version 1.9.0 positioning
types/source. The native-textbox section mask and the full-panel shift/modal fallback are independent
web adaptations. No upstream mask or positioning implementation was copied.

Colocated tests and `/date-pickers` cover entry, validation, controlled/uncontrolled selection,
confirmation/cancellation, form values/reset, viewport behavior, nested overlays, focus, SSR,
streaming, light/dark, localization and accessibility. Storybook has separate groups for all four
components and keeps standalone Calendar/RangeCalendar examples. Screenshot artifacts check local
layout only. Figma access/parity, other browser engines, physical touch keyboards and exhaustive
assistive-technology combinations remain unverified.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### DateField

Export: `dateFieldClasses`. [Authoritative slot and class contract](../slots/date-field.md).

| Key           | Stable class                 | Target, state or fallback                                                                   |
| ------------- | ---------------------------- | ------------------------------------------------------------------------------------------- |
| `root`        | `md3e-DateField-root`        | Existing outer DateEntry scope, including its text field and hidden canonical form value    |
| `textField`   | `md3e-DateField-textField`   | Actual field component with owned value, mask, validation and refs                          |
| `clearButton` | `md3e-DateField-clearButton` | Existing native clear button, when clearable and neither disabled nor readOnly              |
| `clearIcon`   | `md3e-DateField-clearIcon`   | Existing clear glyph; hidden from assistive technology                                      |
| `fullWidth`   | `md3e-DateField-fullWidth`   | Outer root when DateField's own `fullWidth` is true; does not track a nested field override |

### DateRangeField

Export: `dateRangeFieldClasses`. [Authoritative slot and class contract](../slots/date-range-field.md).

| Key           | Stable class                      | Target, state or fallback                                                               |
| ------------- | --------------------------------- | --------------------------------------------------------------------------------------- |
| `root`        | `md3e-DateRangeField-root`        | Existing shared DateEntry scope around the text field(s) and canonical hidden values    |
| `textField`   | `md3e-DateRangeField-textField`   | One logical field in single-input mode, two in multi-input mode                         |
| `clearButton` | `md3e-DateRangeField-clearButton` | Existing button that clears the entire range, when clearable and editable               |
| `clearIcon`   | `md3e-DateRangeField-clearIcon`   | Existing decorative clear glyph                                                         |
| `fullWidth`   | `md3e-DateRangeField-fullWidth`   | Outer root when the own `fullWidth` prop is true, independent of nested field overrides |

Export: `dateRangeFieldTokens`.

| Key        | CSS custom property                    | Target, state or fallback                                                                            |
| ---------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `fieldGap` | `--md-comp-date-range-field-field-gap` | Outer native root's flex gap; `16px` fallback, visibly separating the two fields in multi-input mode |

### DatePicker

Export: `datePickerClasses`. [Authoritative slot and class contract](../slots/date-picker.md).

| Key                | Stable class                       | Target, state or fallback                                                                              |
| ------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `root`             | `md3e-DatePicker-root`             | Same existing outer DateEntry scope; both aliases are present.                                         |
| `field`            | `md3e-DatePicker-field`            | Same existing outer DateEntry scope; both aliases are present.                                         |
| `textField`        | `md3e-DatePicker-textField`        | Every actual TextField root, including the modal input view.                                           |
| `clearButton`      | `md3e-DatePicker-clearButton`      | Existing field clear button / decorative SVG, when available.                                          |
| `clearIcon`        | `md3e-DatePicker-clearIcon`        | Existing field clear button / decorative SVG, when available.                                          |
| `openPickerButton` | `md3e-DatePicker-openPickerButton` | Existing opener native button / decorative SVG.                                                        |
| `openPickerIcon`   | `md3e-DatePicker-openPickerIcon`   | Existing opener native button / decorative SVG.                                                        |
| `popper`           | `md3e-DatePicker-popper`           | Active docked positioner / modal portal-root div.                                                      |
| `dialog`           | `md3e-DatePicker-dialog`           | Active docked positioner / modal portal-root div.                                                      |
| `layout`           | `md3e-DatePicker-layout`           | Actual active popup paper, not an extra wrapper.                                                       |
| `desktopPaper`     | `md3e-DatePicker-desktopPaper`     | Same active paper as layout, according to resolved presentation.                                       |
| `mobilePaper`      | `md3e-DatePicker-mobilePaper`      | Same active paper as layout, according to resolved presentation.                                       |
| `toolbar`          | `md3e-DatePicker-toolbar`          | Modal header.                                                                                          |
| `toolbarLabel`     | `md3e-DatePicker-toolbarLabel`     | Existing modal title, headline row and headline text; CSS-only parts, not replacement slots.           |
| `headlineRow`      | `md3e-DatePicker-headlineRow`      | Existing modal title, headline row and headline text; CSS-only parts, not replacement slots.           |
| `headline`         | `md3e-DatePicker-headline`         | Existing modal title, headline row and headline text; CSS-only parts, not replacement slots.           |
| `switchModeButton` | `md3e-DatePicker-switchModeButton` | Modal mode-switch native button / decorative SVG.                                                      |
| `switchModeIcon`   | `md3e-DatePicker-switchModeIcon`   | Modal mode-switch native button / decorative SVG.                                                      |
| `content`          | `md3e-DatePicker-content`          | Scroll/focus body / modal input-view wrapper, retaining native hidden/inert semantics.                 |
| `inputView`        | `md3e-DatePicker-inputView`        | Scroll/focus body / modal input-view wrapper, retaining native hidden/inert semantics.                 |
| `actionBar`        | `md3e-DatePicker-actionBar`        | Existing action row / its optional Clear Button root; clearAction is CSS-only.                         |
| `clearAction`      | `md3e-DatePicker-clearAction`      | Existing action row / its optional Clear Button root; clearAction is CSS-only.                         |
| `calendarRoot`     | `md3e-DatePicker-calendarRoot`     | Embedded Calendar native root, alongside Calendar's own classes.                                       |
| `fullWidth`        | `md3e-DatePicker-fullWidth`        | Outer entry only when DatePicker's own fullWidth is true; nested TextField overrides do not select it. |
| `modal`            | `md3e-DatePicker-modal`            | Active paper's resolved presentation, not merely the requested variant.                                |
| `docked`           | `md3e-DatePicker-docked`           | Active paper's resolved presentation, not merely the requested variant.                                |
| `calendarMode`     | `md3e-DatePicker-calendarMode`     | Active paper's resolved mode.                                                                          |
| `inputMode`        | `md3e-DatePicker-inputMode`        | Active paper's resolved mode.                                                                          |
| `fullScreen`       | `md3e-DatePicker-fullScreen`       | Paper when resolved fullscreen / calendar week numbers / explicit reduceAnimations applies.            |
| `weekNumbers`      | `md3e-DatePicker-weekNumbers`      | Paper when resolved fullscreen / calendar week numbers / explicit reduceAnimations applies.            |
| `reduceAnimations` | `md3e-DatePicker-reduceAnimations` | Paper when resolved fullscreen / calendar week numbers / explicit reduceAnimations applies.            |

Export: `datePickerTokens`.

| Key                 | CSS custom property                         | Target, state or fallback                                                                                                                            |
| ------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`    | `--md-comp-date-picker-container-color`     | Active paper; legacy --md-date-picker-container-color, then surfaceContainerHigh.                                                                    |
| `color`             | `--md-comp-date-picker-color`               | Paper foreground; onSurface.                                                                                                                         |
| `containerShape`    | `--md-comp-date-picker-container-shape`     | Paper corners; legacy --md-date-picker-container-shape, then system extra-large / 28px; fullscreen retains its zero-corner layout.                   |
| `containerWidth`    | `--md-comp-date-picker-container-width`     | Paper width; legacy --md-date-picker-container-width, then 360px, or 408px for calendar mode with week numbers. Fullscreen remains viewport-filling. |
| `toolbarMinHeight`  | `--md-comp-date-picker-toolbar-min-height`  | Modal header; legacy --md-date-picker-header-height, then 120px.                                                                                     |
| `toolbarPadding`    | `--md-comp-date-picker-toolbar-padding`     | Modal header; 16px 24px 12px.                                                                                                                        |
| `headlineColor`     | `--md-comp-date-picker-headline-color`      | Modal headline; general picker color, then legacy --md-date-picker-headline-color / onSurface.                                                       |
| `labelColor`        | `--md-comp-date-picker-label-color`         | Modal title; general picker color, then onSurfaceVariant.                                                                                            |
| `headlineGap`       | `--md-comp-date-picker-headline-gap`        | Existing headline row; 8px / 48px.                                                                                                                   |
| `headlineMinHeight` | `--md-comp-date-picker-headline-min-height` | Existing headline row; 8px / 48px.                                                                                                                   |
| `inputPadding`      | `--md-comp-date-picker-input-padding`       | Modal input-view wrapper; 24px.                                                                                                                      |
| `actionGap`         | `--md-comp-date-picker-action-gap`          | Existing action row; 8px / 8px 12px 12px.                                                                                                            |
| `actionPadding`     | `--md-comp-date-picker-action-padding`      | Existing action row; 8px / 8px 12px 12px.                                                                                                            |

### DateRangePicker

Export: `dateRangePickerClasses`. [Authoritative slot and class contract](../slots/date-range-picker.md).

| Key                    | Stable class                                | Target, state or fallback                                                                               |
| ---------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `root`                 | `md3e-DateRangePicker-root`                 | Same outer DateEntry scope; both aliases are present.                                                   |
| `field`                | `md3e-DateRangePicker-field`                | Same outer DateEntry scope; both aliases are present.                                                   |
| `textField`            | `md3e-DateRangePicker-textField`            | Every actual TextField root, including both modal input-mode fields.                                    |
| `clearButton`          | `md3e-DateRangePicker-clearButton`          | Existing range-clearing native button / decorative SVG when editable and clearable.                     |
| `clearIcon`            | `md3e-DateRangePicker-clearIcon`            | Existing range-clearing native button / decorative SVG when editable and clearable.                     |
| `openPickerButton`     | `md3e-DateRangePicker-openPickerButton`     | Existing opener native button / decorative SVG.                                                         |
| `openPickerIcon`       | `md3e-DateRangePicker-openPickerIcon`       | Existing opener native button / decorative SVG.                                                         |
| `popper`               | `md3e-DateRangePicker-popper`               | Active docked positioner / modal portal-root div.                                                       |
| `dialog`               | `md3e-DateRangePicker-dialog`               | Active docked positioner / modal portal-root div.                                                       |
| `layout`               | `md3e-DateRangePicker-layout`               | Same active paper; layout plus the resolved desktop/mobile alias, never another wrapper.                |
| `desktopPaper`         | `md3e-DateRangePicker-desktopPaper`         | Same active paper; layout plus the resolved desktop/mobile alias, never another wrapper.                |
| `mobilePaper`          | `md3e-DateRangePicker-mobilePaper`          | Same active paper; layout plus the resolved desktop/mobile alias, never another wrapper.                |
| `toolbar`              | `md3e-DateRangePicker-toolbar`              | Existing modal header.                                                                                  |
| `toolbarLabel`         | `md3e-DateRangePicker-toolbarLabel`         | Existing modal title, endpoint-headline row and headline text; CSS-only parts, not replacement slots.   |
| `headlineRow`          | `md3e-DateRangePicker-headlineRow`          | Existing modal title, endpoint-headline row and headline text; CSS-only parts, not replacement slots.   |
| `headline`             | `md3e-DateRangePicker-headline`             | Existing modal title, endpoint-headline row and headline text; CSS-only parts, not replacement slots.   |
| `switchModeButton`     | `md3e-DateRangePicker-switchModeButton`     | Existing modal mode-switch native button / decorative SVG.                                              |
| `switchModeIcon`       | `md3e-DateRangePicker-switchModeIcon`       | Existing modal mode-switch native button / decorative SVG.                                              |
| `content`              | `md3e-DateRangePicker-content`              | Existing scroll/focus body / modal input wrapper; hidden/inert semantics remain.                        |
| `inputView`            | `md3e-DateRangePicker-inputView`            | Existing scroll/focus body / modal input wrapper; hidden/inert semantics remain.                        |
| `actionBar`            | `md3e-DateRangePicker-actionBar`            | Existing action row / optional Clear Button root; clearAction is CSS-only.                              |
| `clearAction`          | `md3e-DateRangePicker-clearAction`          | Existing action row / optional Clear Button root; clearAction is CSS-only.                              |
| `monthNavigation`      | `md3e-DateRangePicker-monthNavigation`      | Existing modal month-window navigation row, only while calendar mode is active.                         |
| `previousMonthsButton` | `md3e-DateRangePicker-previousMonthsButton` | Existing previous/next three-month-window native buttons.                                               |
| `nextMonthsButton`     | `md3e-DateRangePicker-nextMonthsButton`     | Existing previous/next three-month-window native buttons.                                               |
| `previousMonthsIcon`   | `md3e-DateRangePicker-previousMonthsIcon`   | Their existing decorative SVGs, mirrored in RTL.                                                        |
| `nextMonthsIcon`       | `md3e-DateRangePicker-nextMonthsIcon`       | Their existing decorative SVGs, mirrored in RTL.                                                        |
| `calendarRoot`         | `md3e-DateRangePicker-calendarRoot`         | Embedded RangeCalendar native root / every actual semantic day button, alongside their owner's classes. |
| `day`                  | `md3e-DateRangePicker-day`                  | Embedded RangeCalendar native root / every actual semantic day button, alongside their owner's classes. |
| `fullWidth`            | `md3e-DateRangePicker-fullWidth`            | Outer entry only when this picker's own fullWidth is true, not a nested TextField override.             |
| `modal`                | `md3e-DateRangePicker-modal`                | Active paper's resolved presentation, not only its requested variant.                                   |
| `docked`               | `md3e-DateRangePicker-docked`               | Active paper's resolved presentation, not only its requested variant.                                   |
| `calendarMode`         | `md3e-DateRangePicker-calendarMode`         | Active paper's resolved mode.                                                                           |
| `inputMode`            | `md3e-DateRangePicker-inputMode`            | Active paper's resolved mode.                                                                           |
| `fullScreen`           | `md3e-DateRangePicker-fullScreen`           | Paper when resolved fullscreen / week numbers / explicit reduceAnimations applies.                      |
| `weekNumbers`          | `md3e-DateRangePicker-weekNumbers`          | Paper when resolved fullscreen / week numbers / explicit reduceAnimations applies.                      |
| `reduceAnimations`     | `md3e-DateRangePicker-reduceAnimations`     | Paper when resolved fullscreen / week numbers / explicit reduceAnimations applies.                      |

Export: `dateRangePickerTokens`.

| Key                            | CSS custom property                                           | Target, state or fallback                                                                                                                                                                                      |
| ------------------------------ | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`               | `--md-comp-date-range-picker-container-color`                 | Paper: legacy --md-date-picker-container-color, then surfaceContainerHigh.                                                                                                                                     |
| `color`                        | `--md-comp-date-range-picker-color`                           | Paper foreground: onSurface; also a general title/headline color fallback.                                                                                                                                     |
| `containerShape`               | `--md-comp-date-range-picker-container-shape`                 | Paper: legacy --md-date-picker-container-shape, then extra-large / 28px; fullscreen retains zero corners.                                                                                                      |
| `containerWidth`               | `--md-comp-date-range-picker-container-width`                 | Modal/input paper: legacy --md-date-picker-container-width, then 360px; calendar mode with week numbers 408px. Docked range: fit-content inline size / max-content width. Fullscreen remains viewport-filling. |
| `toolbarMinHeight`             | `--md-comp-date-range-picker-toolbar-min-height`              | Modal header: legacy --md-date-picker-header-height, then 120px.                                                                                                                                               |
| `toolbarPadding`               | `--md-comp-date-range-picker-toolbar-padding`                 | Modal header: 16px 24px 12px.                                                                                                                                                                                  |
| `headlineColor`                | `--md-comp-date-range-picker-headline-color`                  | Headline: general picker color, then legacy --md-date-picker-headline-color / onSurface.                                                                                                                       |
| `labelColor`                   | `--md-comp-date-range-picker-label-color`                     | Title: general picker color, then onSurfaceVariant.                                                                                                                                                            |
| `headlineGap`                  | `--md-comp-date-range-picker-headline-gap`                    | Headline row: 8px / 48px.                                                                                                                                                                                      |
| `headlineMinHeight`            | `--md-comp-date-range-picker-headline-min-height`             | Headline row: 8px / 48px.                                                                                                                                                                                      |
| `inputPadding`                 | `--md-comp-date-range-picker-input-padding`                   | Modal input wrapper: 24px.                                                                                                                                                                                     |
| `actionGap`                    | `--md-comp-date-range-picker-action-gap`                      | Existing action row: 8px / 8px 12px 12px.                                                                                                                                                                      |
| `actionPadding`                | `--md-comp-date-range-picker-action-padding`                  | Existing action row: 8px / 8px 12px 12px.                                                                                                                                                                      |
| `monthNavigationPaddingInline` | `--md-comp-date-range-picker-month-navigation-padding-inline` | Modal month-window row: 12px.                                                                                                                                                                                  |
| `fieldGap`                     | `--md-comp-date-range-picker-field-gap`                       | Actual outer entry and private modal input entry: 16px; visible only with multiple fields.                                                                                                                     |

<!-- customization-contract:end -->
