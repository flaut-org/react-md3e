# Calendar slots

Implemented 2026-12-03. Calendar retains Temporal/Intl date values, its MD3 geometry and compiled
styles, Base UI button behavior, inline layout and existing client boundary. It renders HTML on
the server. No date adapter, LocalizationProvider or runtime styling dependency was added.

Native roots retain a minimum 360px footprint, or 408px with the optional week-number column,
so days keep their 48px interaction targets. Use an authored `overflowX: 'auto'` container for
narrower inline layouts; roving focus reveals its target inside horizontal scroll ancestors.
Root replacement preserves this minimum through the owned calendar marker. See the
[minimum-footprint adaptation](../components/calendar.md#material-appearance-motion-and-accessibility).

## Parts and native targets

| Slot                                   | Default native target  | Routing                                                                                         |
| -------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------- |
| `root`                                 | `div`                  | Calendar group; native id, dir, ref, classes, styles, events and group accessible name.         |
| `calendarHeader`                       | `div`                  | Existing header wrapper with its calendar-owned heading and controls.                           |
| `previousIconButton`, `nextIconButton` | `button`               | Existing standard IconButton defaults; replacement roots retain Base UI Button behavior.        |
| `leftArrowIcon`, `rightArrowIcon`      | `svg`                  | Decorative navigation icons; required arrow marker/hidden semantics remain owned.               |
| `switchViewButton`                     | `button`               | Heading/view switch through Base UI Button; rendered when multiple views are available.         |
| `switchViewIcon`                       | `svg`                  | Decorative indicator inside the view switch.                                                    |
| `day`                                  | CalendarDay's `button` | Existing semantic day replacement/decorations, including range/preview state.                   |
| `monthButton`, `yearButton`            | `button`               | Individual Base UI radio choices; selection, validation and roving keyboard state remain owned. |
| `grid`                                 | `div`                  | Day-grid ARIA, including `aria-multiselectable`; also wraps the active month/year view.         |
| `viewTransitionContainer`              | `div`                  | Existing page viewport; CSS class, transition state and presentation role remain owned.         |

`root`, `grid` and `viewTransitionContainer` are explicit library extensions. The other names match
all current MUI DateCalendar slots. `calendarHeader` replaces the composed native wrapper here;
MUI replaces an adapter-aware PickersCalendarHeader component. Its content and navigation stay
calendar-owned, so arbitrary adapter header APIs are not accepted or implied.

```tsx
<Calendar
  defaultValue="2024-02-29"
  slots={{ root: 'section', calendarHeader: 'header' }}
  slotProps={{
    root: { 'aria-label': 'Departure date', 'dir': 'rtl', 'ref': calendarRef },
    nextIconButton: ({ currentMonth }) => ({ title: `After ${currentMonth}` }),
    monthButton: ({ date, selected }) => ({ 'data-month': date.month, 'title': selected ? 'Selected' : 'Choose' }),
  }}
/>
```

All ordinary slot props support a static object or an owner-state callback. CalendarOwnerState
contains the normalized selected `value`, displayed `currentMonth`, `view`, `disabled`, `readOnly`,
`loading`, `reduceAnimations`, `showDaysOutsideCurrentMonth` and `displayWeekNumber`. Individual
month/year callbacks also receive their `date`, `selected` and actual validation `disabled` state.
Day callbacks retain CalendarDayState. Callbacks resolve without passing state to native HTML.

Classes/styles merge with defaults. Consumer handlers run first and `preventDefault()` vetoes the
corresponding built-in action. Root and day refs survive internal composition. Required group/grid/
radio semantics, heading associations, navigation bounds, validation-disabled state, day identities,
active tab stops and transition data stay coherent. A slot may disable a control additionally;
`shouldDisableDate`/`Month`/`Year` remain the availability APIs for date traversal.

Replacements must forward supplied native props and refs to their actual element. Button-slot
forwarding components should render a native button; native non-button replacements are adapted by
Base UI. Registered library components receive native decorations through their own native slot.
Replacing a button or icon intentionally replaces its visual implementation; default MD3 appearance
remains on the default components. The header wrapper retains its compiled layout class.

The legacy `slots.day`, static/function `slotProps.day`, semantic range flags, day children and
`classes.root/header/viewTransitionContainer/day` remain supported. Native day decorations route to
CalendarDay's button, including when CalendarDay itself uses `slotProps.root`. Native string day
replacements receive button decorations without leaking Temporal or semantic state to HTML.

## Own props and migration

Calendar's default native-prop target is **`slotProps.root`**. Move native `id`, `dir`, `className`,
`style`, `ref`, generic DOM events and group ARIA there. Move `aria-multiselectable` to
`slotProps.grid`. Calendar no longer inherits a native HTML interface or forwards undeclared top-level
attributes. Public children are not accepted: Calendar owns its views and header.

Own props remain: `value`, `defaultValue`, `valueFormat`, `onChange`, `views`, `view`, `openTo`,
`onViewChange`, `onYearChange`, `onMonthChange`, `onFocusedViewChange`, `focusedDate`,
`onFocusedDateChange`, `currentMonth`, `locale`, `localeText`, `timezone`, `today`, `referenceDate`,
`minDate`, `maxDate`, `disablePast`, `disableFuture`, `shouldDisableDate`, `shouldDisableMonth`,
`shouldDisableYear`, `disableHighlightToday`, `disabled`, `readOnly`, `autoFocus`, `reduceAnimations`,
`loading`, `renderLoading`, `showDaysOutsideCurrentMonth`, `fixedWeekNumber`, `displayWeekNumber`,
`weekStartsOn`, `dayOfWeekFormatter`, `monthsPerRow`, `yearsPerRow`, `yearsOrder`, `classes`, `slots`
and `slotProps`.

## Sources and limits

Official sources accessed 2026-12-03:

- [MUI X DateCalendar API](https://mui.com/x/api/date-pickers/date-calendar/), v9.18.0 at access:
  slot names, view choices and customization contract.
- [PickersCalendarHeader API](https://mui.com/x/api/date-pickers/pickers-calendar-header/): header
  navigation, switch button/icon and grid-label association.
- [MonthCalendar API](https://mui.com/x/api/date-pickers/month-calendar/) and
  [YearCalendar API](https://mui.com/x/api/date-pickers/year-calendar/): individual choice-button slots.
- [Android Material date-picker guidance](https://developer.android.com/develop/ui/compose/components/datepickers):
  date selection anatomy. Exact AndroidX tokens, source revisions and web geometry/motion adaptations
  remain recorded in [Calendar design](../components/calendar.md).
- [APG date-picker example](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/):
  applicable keyboard/grid relationships; Calendar itself is inline.

No MUI implementation was copied. No MD2 appearance, `.Mui*` selectors, MUI adapter/provider context,
theme overrides, `sx`, MUI DateCalendar focused-view control, full replacement-header adapter props,
or arbitrary internal DOM compatibility is promised. The weekday row, table and loading renderer
retain their existing anatomy; `renderLoading` remains the loading-content API. DatePicker owns its
separate popup/dialog/actions anatomy. Figma parity is **UNVERIFIED**.

The initial invariant inventory and scoped evidence are under
`test-results/ui-review/all-slots-2026-12-02/calendar/`. Parent integration owns aggregate builds,
real-browser/visual/motion checks and independent QA; unexecuted checks remain **UNVERIFIED**.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `calendarClasses` from the component's public entry or the package root.

| Key                       | Stable class                            | Target and purpose                                                                      |
| ------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------- |
| `root`                    | `md3e-Calendar-root`                    | Calendar group; native id, dir, ref, classes, styles, events and group accessible name. |
| `calendarHeader`          | `md3e-Calendar-calendarHeader`          | Existing header wrapper with its calendar-owned heading and controls.                   |
| `switchViewButton`        | `md3e-Calendar-switchViewButton`        | Heading/view switch through Base UI Button; rendered when multiple views are available. |
| `switchViewIcon`          | `md3e-Calendar-switchViewIcon`          | Decorative indicator inside the view switch.                                            |
| `day`                     | `md3e-Calendar-day`                     | Existing semantic day replacement/decorations, including range/preview state.           |
| `grid`                    | `md3e-Calendar-grid`                    | Day-grid ARIA, including aria-multiselectable; also wraps the active month/year view.   |
| `viewTransitionContainer` | `md3e-Calendar-viewTransitionContainer` | Existing page viewport; CSS class, transition state and presentation role remain owned. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
