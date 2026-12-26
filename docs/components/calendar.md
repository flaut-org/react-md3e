# Calendar and RangeCalendar

`Calendar` selects a date and `RangeCalendar` selects a pair of dates. Both render inline with
native Temporal date arithmetic and Intl localization. For fields, popups, and confirmation
actions, use [DatePicker or DateRangePicker](date-pickers.md).

The server renders the calendar HTML. Selection, focus, and navigation hydrate on the client.
Neither component needs a date adapter or a client theme provider.

See [Calendar slots](../slots/calendar.md), [CalendarDay slots](../slots/calendar-day.md), and
[RangeCalendar slots](../slots/range-calendar.md) for native attributes and replacements.

```tsx
import { Calendar, RangeCalendar } from '@flaut-travel/react-md3e';

<Calendar defaultValue="2026-11-18" locale="uk-UA" />;
<RangeCalendar defaultValue={['2026-11-18', '2026-12-04']} calendars={2} />;
```

Import the components from the package root, `/calendar`, or `/range-calendar`.
The `/calendar` entry also exports `CalendarDay`. Component imports load CSS automatically.
If you load styles explicitly, `/range-calendar/styles.css` includes the styles for Calendar,
IconButton, and ripple. [ThemeProvider](../theming.md) loads its own scope.

## Values and time zones

Inputs accept ISO strings, Temporal.PlainDate, PlainDateTime, ZonedDateTime and Instant. Date-only
inputs use the Gregorian/ISO calendar; other Temporal calendar annotations are converted to the
equivalent ISO date. Native Date, numeric timestamps and arbitrary date-like objects are rejected.
Invalid ISO dates throw rather than rolling into another month.

Callbacks return Temporal.PlainDate by default. Set `valueFormat="iso"` to receive ISO date strings:

```tsx
'use client';

import { useState } from 'react';
import { Calendar, RangeCalendar } from '@flaut-travel/react-md3e';
import type { RangeCalendarValue } from '@flaut-travel/react-md3e';

export function Dates() {
  const [date, setDate] = useState<string | null>(null);
  const [range, setRange] = useState<RangeCalendarValue<'iso'>>([null, null]);

  return (
    <>
      <Calendar value={date} valueFormat="iso" onChange={setDate} />
      <RangeCalendar value={range} valueFormat="iso" onChange={setRange} />
    </>
  );
}
```

Every callback date is normalized to a date, even when its input contains a time. A PlainDate or
PlainDateTime keeps its date regardless of `timezone`. A ZonedDateTime keeps its own date by default;
an explicit IANA `timezone` converts it first. Instant and offset/Z ISO timestamp strings require an
explicit timezone because their calendar date is otherwise ambiguous. For example,
`value="2024-03-01T01:30Z" timezone="America/Los_Angeles"` selects February 29. `UTC` is supported;
MUI's adapter-specific `default`/`system` aliases are not interpreted.

Date arithmetic and Intl.DateTimeFormat operate directly on PlainDate, with no Date bridge, UTC
conversion or default formatting timezone. The default `today` is the system's current local date,
captured at mount; an explicit timezone is used for this clock lookup when supplied. Provide `today`
and `referenceDate` as ISO strings from the application when server/client clocks or local dates may
differ. For RSC boundaries, pass ISO strings: Temporal instances are not React-serializable props.
Calendar's empty controlled value is `null`; RangeCalendar's is `[null, null]`.

Native Temporal, Temporal-aware Intl.DateTimeFormat and Intl.Locale.getWeekInfo are required.
The pinned Node 26 runtime and tested Chromium support them. Applications targeting older runtimes
must install a compatible global Temporal/Intl polyfill before rendering; imports never patch globals
or bundle a polyfill. Published types preserve the TypeScript `esnext.temporal` lib reference and are
verified with TypeScript 6 under NodeNext and Bundler resolution.

## Calendar API

The selection/validation names follow MUI DateCalendar where they fit this library:

| Props                                                          | Contract/default                                                                           |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `value`, `defaultValue`, `onChange`                            | Controlled/uncontrolled date; `onChange(value, selectionState, selectedView)`              |
| `valueFormat`                                                  | temporal (default) or iso; affects callback representation                                 |
| `views`, `view`, `openTo`, `onViewChange`                      | day/month/year views; defaults to `['year', 'day']` and day                                |
| `onYearChange`, `onMonthChange`                                | Normalized PlainDate; month changes report its first day                                   |
| `minDate`, `maxDate`                                           | Inclusive bounds, default 1900-01-01 through 2099-12-31                                    |
| `disablePast`, `disableFuture`                                 | Limit selection relative to today                                                          |
| `shouldDisableDate`, `shouldDisableMonth`, `shouldDisableYear` | Synchronous PlainDate predicates; month/year receive their first day                       |
| `readOnly`, `disabled`                                         | readOnly permits navigation and focus; disabled prevents interaction                       |
| `autoFocus`                                                    | Focus the current view's active enabled date on mount                                      |
| `onFocusedViewChange`                                          | `(view, hasFocus)` when focus enters/leaves the calendar                                   |
| `locale`                                                       | Intl locale; deterministic en-US default                                                   |
| `localeText`                                                   | Override previousMonth, nextMonth, calendarLabel, loading, weekNumber and switchView(view) |
| `weekStartsOn`                                                 | ISO weekday 1–7; defaults to Intl.Locale's first day                                       |
| `dayOfWeekFormatter`                                           | `(PlainDate) => string`; Intl narrow weekday by default                                    |
| `showDaysOutsideCurrentMonth`                                  | false; display adjacent dates in complete weeks when true                                  |
| `fixedWeekNumber`                                              | Minimum row count 1–6; always retain every day in the month                                |
| `displayWeekNumber`                                            | Show ISO week numbers, based on the Thursday in each row                                   |
| `disableHighlightToday`                                        | Remove the visual today outline; aria-current remains accurate                             |
| `loading`, `renderLoading`                                     | Replace the view with a status region; preserve the navigation header                      |
| `reduceAnimations`                                             | Disable month/view transitions; CSS reduced-motion preferences always take priority        |
| `monthsPerRow`, `yearsPerRow`, `yearsOrder`                    | 3/4 columns, default 3; ascending/descending years                                         |
| `currentMonth`                                                 | Optional controlled displayed month for application composition                            |
| `focusedDate`, `onFocusedDateChange`                           | Optional controlled grid focus for coordinated calendars                                   |
| `slots.day`, `slotProps.day`                                   | Replace/decorate a day; static props or function of CalendarDayState                       |
| `classes`                                                      | root, header, viewTransitionContainer and day class names                                  |

The root div receives ref, native attributes, style and className through `slotProps.root`. Its `aria-label` names the calendar
group; the grid is named by its live month heading. `aria-multiselectable`, when supplied, belongs to
the grid. Buttons have localized full-date names, and weekday headers expose their full names.
Use `dir="rtl"` or an inherited RTL direction for layout and keyboard mirroring.

Selecting a year/month retains the selected day where possible (February 29 becomes February 28
in a common year), finds a valid date within that choice, emits `partial`, and advances to the next
enabled finer view. The final configured view emits `finish`. If the final view is a month or year
chooser, keyboard focus stays in that chooser after selection. Arrow keys move focus without
changing the selected value. Navigating or focusing a day never changes the value.
Disabled-day predicates may be called repeatedly for rendering and focus searches;
keep them inexpensive and use month/year predicates for coarse restrictions.

A custom day receives the normalized day, selection, current date, outside-month state, disabled
state, and any range or preview flags. Forward the ref, event handlers, `tabIndex`, and ARIA
attributes to the button. See [CalendarDay slots](../slots/calendar-day.md) for the button contract.
Handlers in `slotProps.day` run before built-in handlers. Call `event.preventDefault()` to cancel.
A slot cannot enable a date that validation disables. Use `shouldDisableDate` for availability
so keyboard navigation skips unavailable dates.

## RangeCalendar API

RangeCalendar renders Calendar instances and supplies their shared controlled display, focus,
selection and day-slot decoration. It does not maintain a second calendar grid implementation.
It shares Calendar's date bounds, localization, loading, motion and day customization props,
including shouldDisableMonth/shouldDisableYear. Calendar and date-entry fields use the same validation
functions; grid focus and field errors agree about date availability.

| Props                                                            | Contract/default                                                                       |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `value`, `defaultValue`, `onChange`                              | Two nullable endpoints; `onChange(range, selectionState, 'day')`                       |
| `calendars`                                                      | 1, 2 (default), or 3 panels; wrap to the available width                               |
| `currentMonthCalendarPosition`                                   | 1 (default), 2 or 3; must fit the panel count                                          |
| `rangePosition`, `defaultRangePosition`, `onRangePositionChange` | Controlled/uncontrolled start/end editing; start default                               |
| `availableRangePositions`                                        | Editable endpoints; `['start', 'end']` by default                                      |
| `shouldDisableDate`                                              | `(day, 'start' \| 'end') => boolean`                                                   |
| `disableAutoMonthSwitching`                                      | false; choosing a start can reveal an existing offscreen end                           |
| `disableDragEditing`                                             | false; mouse/pen dragging edits existing endpoints; touch uses day taps                |
| `referenceDate`                                                  | A date or pair of reference dates; the first non-null reference anchors an empty range |
| `currentMonth`                                                   | Optional controlled anchor month, positioned by currentMonthCalendarPosition           |
| `view`, `views`, `openTo`                                        | day only                                                                               |

Choosing a start advances to end with `partial`. A valid end completes the range with `finish` and
returns editing to start. An end before the start begins a new partial range, with that date as its
start. Equal endpoints are a valid one-day range. Choosing a start after an existing end clears the
end. A single available endpoint finishes that edit immediately. Reversed externally supplied ranges
are rejected. shouldDisableDate validates selectable endpoints; disabled interior days do not split
or invalidate an otherwise valid range, matching MUI's endpoint-validation convention.

The interior uses secondaryContainer/onSecondaryContainer and endpoints use primary/onPrimary.
Hover previews use one continuous dashed outline per week, with rounded endpoint caps. The pattern
does not restart at each day or change column widths at fractional calendar sizes. Dragging commits on pointerup and cancels on pointercancel;
dragging across the other endpoint follows the same ordered-range rules as a click. Range edits and
previews respect readOnly/disabled. Multi-panel calendars hide duplicate outside days and expose one
roving day tab stop across the group. Arrow keys move between already-visible panels before shifting
the displayed window. Header navigation leaves a day available for subsequent keyboard entry.

This is a deliberately bounded MUI-style API. It does not include sx, MUI theme overrides,
adapter/LocalizationProvider APIs or focusedView control. The [Calendar slot contract](../slots/calendar.md)
and [RangeCalendar slot contract](../slots/range-calendar.md) expose the existing header, navigation
and choice parts; adapter-aware replacement APIs are not implied.
The separate DatePicker/DateRangePicker and DateField/DateRangeField APIs compose these grids. Callback values are normalized dates, rather than adapter-specific objects.

## Material appearance, motion and accessibility

Calendar has a minimum 360px layout with 12px horizontal padding and no background, elevation or rounded
container. RangeCalendar is likewise transparent. Applications choose their own enclosing Surface,
Card, plain page background or custom styles. The explicit WithSurface Storybook examples demonstrate
that composition; the default examples have no wrapper surface. The controls use 56px navigation,
48px day targets, 40px circular dates, bodyLarge labels, primary selected dates and
a 1px primary today outline. Month/year choices use 72×36px visual capsules inside at least 48px
targets. The day view reserves six weeks of space so month transitions do not resize the surface;
month/year choices reserve the same 336px as the day grid and weekday header combined.
fixedWeekNumber controls the actual rendered rows. It omits the modal-only title, headline, elevation and action areas.
When you select a day or move a range endpoint, the numeral and circle change color together
so the date stays readable. Hover and press feedback still animates unless you prefer reduced motion.
Range bands are 40px high and join through each week; month columns are a web adaptation of the
native range calendar's layout. Month selection is an additional MUI-style web view.

The calendar does not compress its day targets to fit a smaller parent. `displayWeekNumber`
reserves an eighth 48px column, giving a minimum 408px footprint. In a narrower inline layout,
provide a native horizontal scroller around Calendar, for example a container with
`maxInlineSize: '100%'` and `overflowX: 'auto'`. Roving date focus reveals the focused column inside
horizontal scroll ancestors without moving the whole document. RangeCalendar retains its wrapping
panels. This minimum-footprint/scrolling rule is a web adaptation, not a promise that MUI uses the
same dimensions. Explicit consumer geometry overrides remain consumer-owned.

Single-calendar headings align at the inline start; both navigation buttons align at the inline end.
In multi-panel ranges, each heading is centered above its own grid. Only the first panel exposes the
previous button at its outer edge, and only the last exposes the next button at its outer edge.
A one-panel range uses the ordinary single-calendar header.

Month changes follow the supplied MUI recording and m3e's full-width page-slide choreography.
The outgoing and incoming date grids stay opaque and adjacent, moving by 100% of one calendar's
viewport. Weekday headings and navigation remain stationary. Timing matches MUI's 375ms complex
duration with cubic-bezier(0.35, 0.8, 0.4, 1), rather than a short fade or an overshooting spring.
This paging behavior is an exception to the generic theme spring mapping.
Override `--md-calendar-slide-duration` and `--md-calendar-slide-easing` together for custom timing.
The slide reads the viewport direction at the start of each page change. This preserves inherited RTL
even if a bundler rewrites direction selectors as language selectors. No animation engine or rule generation runs in the browser.
One outgoing frame is absolutely positioned, inert, aria-hidden and removed after the slide;
it does not contribute height when switching year/month/day views. Rapid navigation replaces it. The incoming
frame alone accepts focus and interaction. The system reduced-motion preference and `reduceAnimations` both
discard the outgoing frame, even during a slide. Enabling motion again affects only future navigation.
Hover/press state layers use compiled CSS. Interrupted motion does not preserve physical velocity,
consistent with the existing motion contract.

The calendar grid follows APG navigation: arrows move days/weeks (horizontal direction mirrors in
RTL), Home/End move to the locale week's boundaries, PageUp/Down move months, Shift+PageUp/Down move
years, and Enter/Space select. Disabled dates are skipped. Month/year choices have radio semantics
and arrow/Home/End navigation. Focus is visible in ordinary and forced-color modes; there is no
focus trap. Forced colors retain distinct endpoint selection, range bands, preview boundaries and
today/focus outlines.

## Sources and verification

Constrained-target follow-up checked 2026-12-03 against
[Android's minimum touch-target guidance](https://developer.android.com/develop/ui/compose/accessibility/api-defaults#minimum-touch-target-sizes),
[MUI X DateCalendar v9.18.0 API](https://mui.com/x/api/date-pickers/date-calendar/) and
[APG calendar keyboard guidance](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/).
The 48dp Android recommendation informs this library's existing 48CSSpx web target contract;
7 or 8 columns plus the existing padding determine the 360px/408px minimum footprints. No new
Figma inspection or exact platform pixel parity was established.

Read on 2026-11-18:

- User-supplied `Screen Recording 2026-11-18 at 21.11.40.mov`, inspected through extracted video frames:
  opaque neighboring month grids slide horizontally while navigation and weekday headings stay fixed.
- [MUI PickersSlideTransition](https://github.com/mui/mui-x/blob/7b70c2f4579d26d171441d54a09b22872eedfda1/packages/x-date-pickers/src/DateCalendar/PickersSlideTransition.tsx):
  100% entry/exit, no opacity transition, and cubic-bezier(0.35, 0.8, 0.4, 1).
- [MUI DayCalendar](https://github.com/mui/mui-x/blob/da5b9d3c4f8100047f3117d2d859de4813359ad6/packages/x-date-pickers/src/DateCalendar/DayCalendar.tsx)
  keeps weekday headings outside the slide; [MUI createTransitions](https://github.com/mui/material-ui/blob/422ac96720b78e518581095b6806d958003fdb3f/packages/mui-material/src/styles/createTransitions.js)
  defines the complex duration as 375ms.
- [m3e CalendarElement](https://github.com/matraic/m3e/blob/cc92803fec273d686f041a0e406a8017fb4a6f39/packages/web/src/calendar/CalendarElement.ts)
  and [live calendar](https://matraic.github.io/m3e/#/components/calendar.html): adjacent full-width
  views using logical -100% / 0 / 100% positions and monotonic timing. These are choreography and
  numerical references; no upstream implementation code was copied or bundled.

- [Google date picker overview](https://m3.material.io/components/date-pickers/overview),
  [specifications](https://m3.material.io/components/date-pickers/specs) and
  [official Android date picker guidance](https://developer.android.com/develop/ui/compose/components/datepickers).
  Material's website requires JavaScript; the readable Android guidance and pinned tokens provide
  the implementation references for the embedded calendar anatomy.
- [AndroidX DatePickerModalTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DatePickerModalTokens.kt),
  token version v0_210, and [DatePicker.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/DatePicker.kt)
  at the same revision. Numerical dimensions/color/typography roles only; no AndroidX implementation
  code was copied. Expressive motion uses the already-pinned sources in [motion.md](../motion.md).
- [Google Material 3 Figma kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit):
  direct access was denied by robots.txt. No Figma-node inspection or pixel-perfect parity is claimed.
- MUI [DateCalendar](https://mui.com/x/react-date-pickers/date-calendar/),
  [API](https://mui.com/x/api/date-pickers/date-calendar/),
  [DateRangeCalendar](https://mui.com/x/react-date-pickers/date-range-calendar/) and
  [API](https://mui.com/x/api/date-pickers/date-range-calendar/): API/behavior reference only; no
  MUI X source, including its commercial range implementation, was copied.
- [Temporal PlainDate](https://tc39.es/proposal-temporal/docs/plaindate.html) and
  [APG calendar grid keyboard guidance](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/).
  Only the grid navigation applies; these components do not implement a modal dialog.
- The 2026-11-18 review used Base UI Button 1.9.0 and the library's IconButton for button semantics.
  That release of Base UI had no public date calendar. Calendar handles date arithmetic, grid semantics,
  and roving date focus.

`/calendars`, `/streaming` and the Components/Calendar and Components/RangeCalendar Storybook entries
exercise the built public package and granular CSS. Colocated unit/type/browser checks cover date
validation, leap/DST/zone boundaries, ISO and Temporal values, locale weeks, selection, keyboard
focus, range composition/dragging, motion, reduced motion, forced colors, server HTML, refs and
accessibility. Package validation checks the CSS dependency closure and preserved client boundaries.
Browser verification is Chromium; other engines and assistive-technology combinations remain unverified.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Calendar

Export: `calendarClasses`. [Authoritative slot and class contract](../slots/calendar.md).

| Key                       | Stable class                            | Target, state or fallback                                                                                                         |
| ------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-Calendar-root`                    | `div` — Calendar group; native id, dir, ref, classes, styles, events and group accessible name.                                   |
| `calendarHeader`          | `md3e-Calendar-calendarHeader`          | `div` — Existing header wrapper with its calendar-owned heading and controls.                                                     |
| `heading`                 | `md3e-Calendar-heading`                 | Header wrapper, its existing heading wrapper and live heading span.                                                               |
| `headingLabel`            | `md3e-Calendar-headingLabel`            | Header wrapper, its existing heading wrapper and live heading span.                                                               |
| `previousIconButton`      | `md3e-Calendar-previousIconButton`      | `button` — Existing standard IconButton defaults; replacement roots retain Base UI Button behavior.                               |
| `nextIconButton`          | `md3e-Calendar-nextIconButton`          | `button` — Existing standard IconButton defaults; replacement roots retain Base UI Button behavior.                               |
| `leftArrowIcon`           | `md3e-Calendar-leftArrowIcon`           | `svg` — Decorative navigation icons; required arrow marker/hidden semantics remain owned.                                         |
| `rightArrowIcon`          | `md3e-Calendar-rightArrowIcon`          | `svg` — Decorative navigation icons; required arrow marker/hidden semantics remain owned.                                         |
| `switchViewButton`        | `md3e-Calendar-switchViewButton`        | `button` — Heading/view switch through Base UI Button; rendered when multiple views are available.                                |
| `switchViewIcon`          | `md3e-Calendar-switchViewIcon`          | `svg` — Decorative indicator inside the view switch.                                                                              |
| `day`                     | `md3e-Calendar-day`                     | CalendarDay's `button` — Existing semantic day replacement/decorations, including range/preview state.                            |
| `grid`                    | `md3e-Calendar-grid`                    | `div` — Day-grid ARIA, including `aria-multiselectable`; also wraps the active month/year view.                                   |
| `weekdays`                | `md3e-Calendar-weekdays`                | Stationary weekday row and each weekday columnheader.                                                                             |
| `weekdayLabel`            | `md3e-Calendar-weekdayLabel`            | Stationary weekday row and each weekday columnheader.                                                                             |
| `weekNumber`              | `md3e-Calendar-weekNumber`              | Optional week-number columnheader and rowheaders.                                                                                 |
| `table`                   | `md3e-Calendar-table`                   | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `tableBody`               | `md3e-Calendar-tableBody`               | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `weekRow`                 | `md3e-Calendar-weekRow`                 | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `dayCell`                 | `md3e-Calendar-dayCell`                 | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `cellInRange`             | `md3e-Calendar-cellInRange`             | Day cells with the corresponding semantic range flag.                                                                             |
| `cellRangeStart`          | `md3e-Calendar-cellRangeStart`          | Day cells with the corresponding semantic range flag.                                                                             |
| `cellRangeEnd`            | `md3e-Calendar-cellRangeEnd`            | Day cells with the corresponding semantic range flag.                                                                             |
| `previewRow`              | `md3e-Calendar-previewRow`              | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `previewStart`            | `md3e-Calendar-previewStart`            | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `previewEnd`              | `md3e-Calendar-previewEnd`              | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `previewStartSelected`    | `md3e-Calendar-previewStartSelected`    | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `previewEndSelected`      | `md3e-Calendar-previewEndSelected`      | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `choices`                 | `md3e-Calendar-choices`                 | Existing month/year radiogroup and its actual choice buttons, including replacements.                                             |
| `monthButton`             | `md3e-Calendar-monthButton`             | `button` — Individual Base UI radio choices; selection, validation and roving keyboard state remain owned.                        |
| `yearButton`              | `md3e-Calendar-yearButton`              | `button` — Individual Base UI radio choices; selection, validation and roving keyboard state remain owned.                        |
| `fourColumns`             | `md3e-Calendar-fourColumns`             | Month/year radiogroup configured with four columns.                                                                               |
| `viewTransitionContainer` | `md3e-Calendar-viewTransitionContainer` | `div` — Existing page viewport; CSS class, transition state and presentation role remain owned.                                   |
| `currentView`             | `md3e-Calendar-currentView`             | Existing transition viewport, interactive frame, inert outgoing frame (when mounted), and six-week day frame.                     |
| `previousView`            | `md3e-Calendar-previousView`            | Existing transition viewport, interactive frame, inert outgoing frame (when mounted), and six-week day frame.                     |
| `dayView`                 | `md3e-Calendar-dayView`                 | Existing transition viewport, interactive frame, inert outgoing frame (when mounted), and six-week day frame.                     |
| `transitionForward`       | `md3e-Calendar-transitionForward`       | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `transitionBackward`      | `md3e-Calendar-transitionBackward`      | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `transitionActive`        | `md3e-Calendar-transitionActive`        | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `reduceAnimations`        | `md3e-Calendar-reduceAnimations`        | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `loading`                 | `md3e-Calendar-loading`                 | Existing status region replacing the grid while loading.                                                                          |
| `weekNumbers`             | `md3e-Calendar-weekNumbers`             | Root, weekday row and table when their optional eighth column is enabled.                                                         |

Export: `calendarTokens`.

| Key                            | CSS custom property                                  | Target, state or fallback                                                                                                                                                                                                                       |
| ------------------------------ | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerInlineSize`          | `--md-comp-calendar-container-inline-size`           | Width/minimum width and single-length padding. Width otherwise derives from seven/eight `cellSize` columns plus twice the 12px padding (360px/408px). An explicit width remains consumer-owned and does not compress the targets.               |
| `padding`                      | `--md-comp-calendar-padding`                         | Width/minimum width and single-length padding. Width otherwise derives from seven/eight `cellSize` columns plus twice the 12px padding (360px/408px). An explicit width remains consumer-owned and does not compress the targets.               |
| `cellSize`                     | `--md-comp-calendar-cell-size`                       | Shared 48px target and 40px date/range/preview geometry. `CalendarDay.targetSize` / `indicatorSize` tokens are more specific than these Calendar controls. Six target rows reserve the day frame; seven reserve month/year choices and loading. |
| `cellIndicatorSize`            | `--md-comp-calendar-cell-indicator-size`             | Shared 48px target and 40px date/range/preview geometry. `CalendarDay.targetSize` / `indicatorSize` tokens are more specific than these Calendar controls. Six target rows reserve the day frame; seven reserve month/year choices and loading. |
| `fontFamily`                   | `--md-comp-calendar-font-family`                     | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `fontSize`                     | `--md-comp-calendar-font-size`                       | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `lineHeight`                   | `--md-comp-calendar-line-height`                     | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `fontWeight`                   | `--md-comp-calendar-font-weight`                     | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `letterSpacing`                | `--md-comp-calendar-letter-spacing`                  | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `color`                        | `--md-comp-calendar-color`                           | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `headerMinBlockSize`           | `--md-comp-calendar-header-min-block-size`           | 56px header minimum, 12px heading inset, 4px grid gap. Navigation columns share `cellSize`; IconButton owns its control skin/tokens.                                                                                                            |
| `headerPaddingInlineStart`     | `--md-comp-calendar-header-padding-inline-start`     | 56px header minimum, 12px heading inset, 4px grid gap. Navigation columns share `cellSize`; IconButton owns its control skin/tokens.                                                                                                            |
| `headerGap`                    | `--md-comp-calendar-header-gap`                      | 56px header minimum, 12px heading inset, 4px grid gap. Navigation columns share `cellSize`; IconButton owns its control skin/tokens.                                                                                                            |
| `headingFontFamily`            | `--md-comp-calendar-heading-font-family`             | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingFontSize`              | `--md-comp-calendar-heading-font-size`               | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingLineHeight`            | `--md-comp-calendar-heading-line-height`             | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingFontWeight`            | `--md-comp-calendar-heading-font-weight`             | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingLetterSpacing`         | `--md-comp-calendar-heading-letter-spacing`          | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingColor`                 | `--md-comp-calendar-heading-color`                   | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `switchViewGap`                | `--md-comp-calendar-switch-view-gap`                 | 8px switch content gap, 20px shape and original 8% onSurfaceVariant hover layer.                                                                                                                                                                |
| `switchViewShape`              | `--md-comp-calendar-switch-view-shape`               | 8px switch content gap, 20px shape and original 8% onSurfaceVariant hover layer.                                                                                                                                                                |
| `switchViewHoverColor`         | `--md-comp-calendar-switch-view-hover-color`         | 8px switch content gap, 20px shape and original 8% onSurfaceVariant hover layer.                                                                                                                                                                |
| `iconSize`                     | `--md-comp-calendar-icon-size`                       | 24px header icons; weekday onSurface and week-number onSurfaceVariant, with general color fallback.                                                                                                                                             |
| `weekdayColor`                 | `--md-comp-calendar-weekday-color`                   | 24px header icons; weekday onSurface and week-number onSurfaceVariant, with general color fallback.                                                                                                                                             |
| `weekNumberColor`              | `--md-comp-calendar-week-number-color`               | 24px header icons; weekday onSurface and week-number onSurfaceVariant, with general color fallback.                                                                                                                                             |
| `choiceColumnGap`              | `--md-comp-calendar-choice-column-gap`               | 8px column gap, 4px row gap and 8px choice-grid padding.                                                                                                                                                                                        |
| `choiceRowGap`                 | `--md-comp-calendar-choice-row-gap`                  | 8px column gap, 4px row gap and 8px choice-grid padding.                                                                                                                                                                                        |
| `choicePadding`                | `--md-comp-calendar-choice-padding`                  | 8px column gap, 4px row gap and 8px choice-grid padding.                                                                                                                                                                                        |
| `choiceIndicatorWidth`         | `--md-comp-calendar-choice-indicator-width`          | 72×36px capsule, with half-height shape by default; target height shares `cellSize`.                                                                                                                                                            |
| `choiceIndicatorHeight`        | `--md-comp-calendar-choice-indicator-height`         | 72×36px capsule, with half-height shape by default; target height shares `cellSize`.                                                                                                                                                            |
| `choiceIndicatorShape`         | `--md-comp-calendar-choice-indicator-shape`          | 72×36px capsule, with half-height shape by default; target height shares `cellSize`.                                                                                                                                                            |
| `choiceColor`                  | `--md-comp-calendar-choice-color`                    | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `choiceSelectedColor`          | `--md-comp-calendar-choice-selected-color`           | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `choiceSelectedContainerColor` | `--md-comp-calendar-choice-selected-container-color` | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `choiceHoverColor`             | `--md-comp-calendar-choice-hover-color`              | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `choiceHoverContainerColor`    | `--md-comp-calendar-choice-hover-container-color`    | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `disabledOpacity`              | `--md-comp-calendar-disabled-opacity`                | 0.38 switch/choice disabled opacity and secondary/3px focus outline. Native disabled behavior and forced-color replacements remain intact.                                                                                                      |
| `focusRingColor`               | `--md-comp-calendar-focus-ring-color`                | 0.38 switch/choice disabled opacity and secondary/3px focus outline. Native disabled behavior and forced-color replacements remain intact.                                                                                                      |
| `focusRingWidth`               | `--md-comp-calendar-focus-ring-width`                | 0.38 switch/choice disabled opacity and secondary/3px focus outline. Native disabled behavior and forced-color replacements remain intact.                                                                                                      |
| `rangeContainerColor`          | `--md-comp-calendar-range-container-color`           | secondaryContainer range bands and outline preview dashes. Band/cap sizes share the effective day indicator geometry; forced colors retain system colors.                                                                                       |
| `previewColor`                 | `--md-comp-calendar-preview-color`                   | secondaryContainer range bands and outline preview dashes. Band/cap sizes share the effective day indicator geometry; forced colors retain system colors.                                                                                       |
| `slideDuration`                | `--md-comp-calendar-slide-duration`                  | Full-width opaque paging timing; fall back through existing `--md-calendar-slide-duration` / `--md-calendar-slide-easing`, then 375ms / cubic-bezier(0.35, 0.8, 0.4, 1). Reduced motion still removes motion.                                   |
| `slideEasing`                  | `--md-comp-calendar-slide-easing`                    | Full-width opaque paging timing; fall back through existing `--md-calendar-slide-duration` / `--md-calendar-slide-easing`, then 375ms / cubic-bezier(0.35, 0.8, 0.4, 1). Reduced motion still removes motion.                                   |

### CalendarDay

Export: `calendarDayClasses`. [Authoritative slot and class contract](../slots/calendar-day.md).

| Key                   | Stable class                           | Target, state or fallback                                                                                                                                                       |
| --------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`                | `md3e-CalendarDay-root`                | Actual day button/replacement; native props, children and ref.                                                                                                                  |
| `selected`            | `md3e-CalendarDay-selected`            | `md3e-CalendarDay-<key>` when the corresponding semantic prop is true. — The same root.                                                                                         |
| `today`               | `md3e-CalendarDay-today`               | `md3e-CalendarDay-<key>` when the corresponding semantic prop is true. — The same root.                                                                                         |
| `outsideCurrentMonth` | `md3e-CalendarDay-outsideCurrentMonth` | `md3e-CalendarDay-<key>` when the corresponding semantic prop is true. — The same root.                                                                                         |
| `disabled`            | `md3e-CalendarDay-disabled`            | The same root; native disabled semantics remain authoritative.                                                                                                                  |
| `inRange`             | `md3e-CalendarDay-inRange`             | `md3e-CalendarDay-<key>` for `isHighlighting`, `isStartOfHighlighting`, `isEndOfHighlighting` respectively. — The same root; range bands belong to Calendar's cells.            |
| `rangeStart`          | `md3e-CalendarDay-rangeStart`          | `md3e-CalendarDay-<key>` for `isHighlighting`, `isStartOfHighlighting`, `isEndOfHighlighting` respectively. — The same root; range bands belong to Calendar's cells.            |
| `rangeEnd`            | `md3e-CalendarDay-rangeEnd`            | `md3e-CalendarDay-<key>` for `isHighlighting`, `isStartOfHighlighting`, `isEndOfHighlighting` respectively. — The same root; range bands belong to Calendar's cells.            |
| `preview`             | `md3e-CalendarDay-preview`             | `md3e-CalendarDay-<key>` for `isPreviewing`, `isStartOfPreviewing`, `isEndOfPreviewing` respectively. — The same root; the continuous dashed outline belongs to Calendar's row. |
| `previewStart`        | `md3e-CalendarDay-previewStart`        | `md3e-CalendarDay-<key>` for `isPreviewing`, `isStartOfPreviewing`, `isEndOfPreviewing` respectively. — The same root; the continuous dashed outline belongs to Calendar's row. |
| `previewEnd`          | `md3e-CalendarDay-previewEnd`          | `md3e-CalendarDay-<key>` for `isPreviewing`, `isStartOfPreviewing`, `isEndOfPreviewing` respectively. — The same root; the continuous dashed outline belongs to Calendar's row. |

Export: `calendarDayTokens`.

| Key                              | CSS custom property                                        | Target, state or fallback                                                                                                           |
| -------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `targetSize`                     | `--md-comp-calendar-day-target-size`                       | Day block-size and target radius; Calendar's `cellSize`, inherited Calendar geometry, then 48px.                                    |
| `indicatorSize`                  | `--md-comp-calendar-day-indicator-size`                    | Both date-circle/state-layer dimensions and centered inset; Calendar's `cellIndicatorSize`, inherited Calendar geometry, then 40px. |
| `indicatorShape`                 | `--md-comp-calendar-day-indicator-shape`                   | Date-circle/state-layer radius; system full corner / 9999px.                                                                        |
| `fontFamily`                     | `--md-comp-calendar-day-font-family`                       | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `fontSize`                       | `--md-comp-calendar-day-font-size`                         | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `lineHeight`                     | `--md-comp-calendar-day-line-height`                       | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `fontWeight`                     | `--md-comp-calendar-day-font-weight`                       | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `letterSpacing`                  | `--md-comp-calendar-day-letter-spacing`                    | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `color`                          | `--md-comp-calendar-day-color`                             | General foreground, then Calendar `color`, then onSurface.                                                                          |
| `containerColor`                 | `--md-comp-calendar-day-container-color`                   | General circle fill; transparent.                                                                                                   |
| `outsideMonthColor`              | `--md-comp-calendar-day-outside-month-color`               | Outside-month foreground; general Day/Calendar color, then onSurfaceVariant.                                                        |
| `inRangeColor`                   | `--md-comp-calendar-day-in-range-color`                    | Highlighted range foreground; general Day/Calendar color, then onSecondaryContainer.                                                |
| `todayColor`                     | `--md-comp-calendar-day-today-color`                       | Today's foreground; general Day/Calendar color, then primary.                                                                       |
| `todayOutlineColor`              | `--md-comp-calendar-day-today-outline-color`               | Today circle outline; `todayColor`, general Day/Calendar color, then primary.                                                       |
| `todayOutlineWidth`              | `--md-comp-calendar-day-today-outline-width`               | Today circle outline width; 1px.                                                                                                    |
| `selectedColor`                  | `--md-comp-calendar-day-selected-color`                    | Selected foreground; general Day/Calendar color, then onPrimary.                                                                    |
| `selectedContainerColor`         | `--md-comp-calendar-day-selected-container-color`          | Selected circle fill/border; general `containerColor`, then primary.                                                                |
| `disabledColor`                  | `--md-comp-calendar-day-disabled-color`                    | Unavailable foreground, overriding ordinary selected/today/range controls; general Day/Calendar color, then 38% onSurface.          |
| `disabledSelectedContainerColor` | `--md-comp-calendar-day-disabled-selected-container-color` | Unavailable selected fill, overriding `selectedContainerColor`; general `containerColor`, then 12% onSurface.                       |
| `stateLayerColor`                | `--md-comp-calendar-day-state-layer-color`                 | Hover/press circle; currentColor.                                                                                                   |
| `hoverOpacity`                   | `--md-comp-calendar-day-hover-opacity`                     | Enabled hover/press layer alpha; 0.08 / 0.12.                                                                                       |
| `pressedOpacity`                 | `--md-comp-calendar-day-pressed-opacity`                   | Enabled hover/press layer alpha; 0.08 / 0.12.                                                                                       |
| `focusRingColor`                 | `--md-comp-calendar-day-focus-ring-color`                  | Focus-visible outline; general Day color, Calendar focus/general color, then secondary.                                             |
| `focusRingWidth`                 | `--md-comp-calendar-day-focus-ring-width`                  | Focus-visible width and matching negative offset; Calendar focus width, then 3px.                                                   |

### RangeCalendar

Export: `rangeCalendarClasses`. [Authoritative slot and class contract](../slots/range-calendar.md).

| Key                       | Stable class                                 | Target, state or fallback                                                                       |
| ------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-RangeCalendar-root`                    | The single outer range group; native id, dir, ref, classes, styles, events and accessible name. |
| `monthContainer`          | `md3e-RangeCalendar-monthContainer`          | Each Calendar panel root, without adding a wrapper around its header/grid.                      |
| `calendarHeader`          | `md3e-RangeCalendar-calendarHeader`          | Each panel's existing header wrapper and calendar-owned navigation/heading.                     |
| `previousIconButton`      | `md3e-RangeCalendar-previousIconButton`      | Each panel's actual previous navigation button, including visually hidden inner controls.       |
| `nextIconButton`          | `md3e-RangeCalendar-nextIconButton`          | Each panel's actual next navigation button, including visually hidden inner controls.           |
| `leftArrowIcon`           | `md3e-RangeCalendar-leftArrowIcon`           | The previous button's actual decorative SVG.                                                    |
| `rightArrowIcon`          | `md3e-RangeCalendar-rightArrowIcon`          | The next button's actual decorative SVG.                                                        |
| `day`                     | `md3e-RangeCalendar-day`                     | Existing semantic day replacement/decorations, localized children and range/preview flags.      |
| `grid`                    | `md3e-RangeCalendar-grid`                    | Each day grid, with its heading association and range-owned aria-multiselectable.               |
| `viewTransitionContainer` | `md3e-RangeCalendar-viewTransitionContainer` | Each existing page viewport, preserving transition classes/data and presentation role.          |
| `multipleCalendars`       | `md3e-RangeCalendar-multipleCalendars`       | Outer root only when `calendars` is 2 or 3; enables centered multi-panel headers.               |
| `dragging`                | `md3e-RangeCalendar-dragging`                | Outer root only during the existing mouse/pen endpoint drag; disables text selection.           |

Export: `rangeCalendarTokens`.

| Key                        | CSS custom property                                    | Target, state or fallback                                                                                                                                                                            |
| -------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                      | `--md-comp-range-calendar-gap`                         | General inter-panel gap, 0px; root or ancestor.                                                                                                                                                      |
| `columnGap`                | `--md-comp-range-calendar-column-gap`                  | Inline panel gap, then `gap`, then 0px; root or ancestor.                                                                                                                                            |
| `rowGap`                   | `--md-comp-range-calendar-row-gap`                     | Wrapped-panel block gap, then `gap`, then 0px; root or ancestor.                                                                                                                                     |
| `maxInlineSize`            | `--md-comp-range-calendar-max-inline-size`             | Outer group maximum inline size, 100%; root or ancestor. Panels retain their own minimum size and may need a consumer scroller.                                                                      |
| `headerControlSize`        | `--md-comp-range-calendar-header-control-size`         | Multi-panel header's equal outer grid-column widths, then CalendarDay `targetSize`, Calendar `cellSize`, inherited effective Calendar target size, then 48px. Does not resize the IconButton itself. |
| `headerPaddingInlineStart` | `--md-comp-range-calendar-header-padding-inline-start` | Multi-panel header start padding, then Calendar `headerPaddingInlineStart`, then 0px. Single-panel headers remain Calendar-owned.                                                                    |

<!-- customization-contract:end -->
