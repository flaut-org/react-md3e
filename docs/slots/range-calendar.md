# RangeCalendar slots

Implemented 2026-12-03. RangeCalendar still composes Calendar for every grid. Temporal/Intl date
handling, ordered endpoint selection, hover preview, mouse/pen drag editing, one shared roving day
tab stop, transparent wrapping layout, compiled styles and the existing client boundary remain.

## Parts and native targets

| Slot                                   | Default native target  | Routing                                                                                         |
| -------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------- |
| `root`                                 | `div`                  | The single outer range group; native id, dir, ref, classes, styles, events and accessible name. |
| `monthContainer`                       | Calendar's `div`       | Each Calendar panel root, without adding a wrapper around its header/grid.                      |
| `calendarHeader`                       | `div`                  | Each panel's existing header wrapper and calendar-owned navigation/heading.                     |
| `previousIconButton`, `nextIconButton` | `button`               | Existing standard IconButton defaults; Base UI Button remains the interaction primitive.        |
| `leftArrowIcon`, `rightArrowIcon`      | `svg`                  | Decorative navigation arrows with required hidden/arrow markers.                                |
| `day`                                  | CalendarDay's `button` | Existing semantic day replacement/decorations, localized children and range/preview flags.      |
| `grid`                                 | `div`                  | Each day grid, with its heading association and range-owned `aria-multiselectable`.             |
| `viewTransitionContainer`              | `div`                  | Each existing page viewport, preserving transition classes/data and presentation role.          |

`calendarHeader`, navigation buttons/arrows and `day` match applicable MUI DateRangeCalendar slot
names. `root`, `monthContainer`, `grid` and `viewTransitionContainer` are explicit library extensions.
`monthContainer` replaces Calendar's existing root; the range `root` never routes to child panels.

```tsx
<RangeCalendar
  defaultValue={['2024-02-27', '2024-03-04']}
  slots={{ root: 'section', monthContainer: 'article', calendarHeader: 'header' }}
  slotProps={{
    root: { 'id': 'travel-dates', 'aria-label': 'Travel dates', 'dir': 'rtl', 'ref': rangeRef },
    monthContainer: ({ calendarIndex, currentMonth }) => ({
      'data-panel-index': calendarIndex,
      'title': currentMonth.toString(),
    }),
    nextIconButton: ({ rangePosition }) => ({ title: `Choose ${rangePosition} date next month` }),
    day: ({ day, selected, isHighlighting }) => ({ title: `${day}: ${selected}/${isHighlighting}` }),
  }}
/>
```

`slotProps.root` accepts an object or a `RangeCalendarOwnerState` callback. Its normalized `value`
is a pair of nullable Temporal.PlainDate endpoints; `currentMonth` is the displayed anchor at
`currentMonthCalendarPosition` and `firstMonth` is the first visible month. State also includes
`view`, `calendars`, `currentMonthCalendarPosition`, `rangePosition`, `disabled`, `readOnly`,
`loading`, `reduceAnimations`, `showDaysOutsideCurrentMonth`, `displayWeekNumber`,
`disableAutoMonthSwitching`, `disableDragEditing` and `dragging`. Multi-panel outside days remain
hidden, so the resolved `showDaysOutsideCurrentMonth` is false when `calendars` exceeds one.

The other non-day callbacks receive `RangeCalendarMonthState`, which adds zero-based `calendarIndex`
and reports that panel's actual `currentMonth`. Each callback resolves once per panel render.
Day callbacks retain their `CalendarDayState` signature, including actual endpoint selection and
range/preview flags before resolving consumer decorations. Range-owned selection/highlight flags
remain authoritative. Static/function legacy day props, extra day disabling and children still work.
`CalendarDaySlotProps` is the specialized native-button decoration contract; it remains distinct
from CalendarDay's own `slotProps.root`. See [CalendarDay slots](calendar-day.md).

Classes/styles merge with existing defaults. Root, panel and control refs retain internal focus
and drag bookkeeping. Consumer handlers run before internal handlers; `preventDefault()` vetoes
the corresponding action. Group/grid semantics, multiselectable state, heading associations,
transition markers, date identity, validation-disabled state and active tab stops stay owned.
Availability belongs in `shouldDisableDate`/`Month`/`Year`, so keyboard searches use the same rules.
Replacing a wrapper retains its compiled layout class. Replacing an icon/button may deliberately
replace its appearance. Custom components must forward supplied native props/ref to their actual
element; registered own-prop library components receive native props through their own native slot.

## Own props and migration

The default native-prop target is **`slotProps.root`**. Move top-level native id, dir, ref, className,
style, raw ARIA and generic DOM handlers there. Use `slotProps.monthContainer` for individual panels,
`slotProps.grid` for grid decorations, and `slotProps.day` for native day decorations. RangeCalendar
does not inherit a native HTML interface, forward undeclared top-level attributes or accept children.

Own props remain: `value`, `defaultValue`, `valueFormat`, `onChange`, `calendars`,
`currentMonthCalendarPosition`, `referenceDate`, `rangePosition`, `defaultRangePosition`,
`availableRangePositions`, `onRangePositionChange`, `shouldDisableDate`, `disableAutoMonthSwitching`,
`disableDragEditing`, `currentMonth`, `view`, `views`, `openTo`, `onViewChange`, `locale`, `localeText`,
`timezone`, `today`, `minDate`, `maxDate`, `disablePast`, `disableFuture`, `shouldDisableMonth`,
`shouldDisableYear`, `disableHighlightToday`, `disabled`, `readOnly`, `autoFocus`, `reduceAnimations`,
`loading`, `renderLoading`, `showDaysOutsideCurrentMonth`, `fixedWeekNumber`, `displayWeekNumber`,
`weekStartsOn`, `dayOfWeekFormatter`, `onMonthChange`, `onFocusedViewChange`, `classes`, `slots`
and `slotProps`. `classes.root` continues to target the range wrapper; the other legacy classes
continue to decorate their corresponding Calendar parts.

## Sources and limits

Official sources accessed 2026-12-03:

- [MUI X DateRangeCalendar API](https://mui.com/x/api/date-pickers/date-range-calendar/): applicable
  slot names, day-only views, edited endpoint, multiple calendars, outside-day suppression and drag API.
- [Current MUI X DateRangeCalendar source](https://github.com/mui/mui-x/blob/master/packages/x-date-pickers-pro/src/DateRangeCalendar/DateRangeCalendar.tsx):
  current composition and per-day range-state customization reference. No MUI implementation was copied.
- [MUI picker customization](https://mui.com/x/react-date-pickers/custom-components/): slot and day
  decoration convention.
- [APG date-picker grid guidance](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/):
  applicable keyboard/grid relationships; this component remains inline.

RangeCalendar deliberately allows only the day view. MUI's switch-view button/icon names have no
rendered anatomy here and are omitted, along with month/year buttons. The header slot replaces a
native wrapper with calendar-owned content; it does not implement adapter-aware replacement-header
props. Field/form input, action bar, popup and modal anatomy belong to DateRangeField/DateRangePicker.
No MUI adapter/provider, `sx`, theme overrides, `.Mui*` selectors or arbitrary MUI DOM compatibility is
promised. Existing Material numerical sources and page-slide adaptations remain recorded in
[Calendar design](../components/calendar.md). Figma parity is **UNVERIFIED**.

Initial invariants and scoped evidence are under
`test-results/ui-review/all-slots-2026-12-02/range-calendar/`. Source type checks and server-rendered
slot/state tests do not establish CSS extraction, browser layout, motion, hydration or visual parity.
Parent integration owns built-package browser checks, images, intermediate motion, aggregate builds
and independent QA; unexecuted checks remain **UNVERIFIED**.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import readonly `rangeCalendarClasses` / `RangeCalendarClassKey`
and `rangeCalendarTokens` / `RangeCalendarTokenKey` from the component's public entry or the package
root. Every slot alias shares its actual native target with the corresponding Calendar class (and
CalendarDay's root for the default day); it does not add a wrapper.

| Key                       | Stable class                                 | Target and purpose                                                                              |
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

### Own layout tokens and delegation

RangeCalendar owns layout only; Calendar's `calendarTokens` and CalendarDay's `calendarDayTokens`
remain the visual owners for typography, cell/indicator geometry, colors, range bands, preview and
motion. Navigation appearance is owned by IconButton. Range aliases are additional stable targets,
not independent replacement skins or duplicate child token namespaces.

| Token key                  | CSS property                                           | Existing fallback / scope                                                                                                                                                                            |
| -------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                      | `--md-comp-range-calendar-gap`                         | General inter-panel gap, 0px; root or ancestor.                                                                                                                                                      |
| `columnGap`                | `--md-comp-range-calendar-column-gap`                  | Inline panel gap, then `gap`, then 0px; root or ancestor.                                                                                                                                            |
| `rowGap`                   | `--md-comp-range-calendar-row-gap`                     | Wrapped-panel block gap, then `gap`, then 0px; root or ancestor.                                                                                                                                     |
| `maxInlineSize`            | `--md-comp-range-calendar-max-inline-size`             | Outer group maximum inline size, 100%; root or ancestor. Panels retain their own minimum size and may need a consumer scroller.                                                                      |
| `headerControlSize`        | `--md-comp-range-calendar-header-control-size`         | Multi-panel header's equal outer grid-column widths, then CalendarDay `targetSize`, Calendar `cellSize`, inherited effective Calendar target size, then 48px. Does not resize the IconButton itself. |
| `headerPaddingInlineStart` | `--md-comp-range-calendar-header-padding-inline-start` | Multi-panel header start padding, then Calendar `headerPaddingInlineStart`, then 0px. Single-panel headers remain Calendar-owned.                                                                    |

Specific public controls precede general public controls and child public controls; inherited private
effective geometry is only a fallback before the exact original defaults. No public token defaults
are declared inline or on descendants. Put shared Calendar/Day size tokens on the range root or a
common ancestor to keep every panel, cell and range/preview band aligned; an individual day/header
slot override cannot resize its ancestors or siblings. A panel-local token scope affects that panel.
Nested range groups consume their nearest inherited values. Existing `classes` and slot classes
merge with all aliases in native, custom-component and registered-component replacement paths.

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The [initial independent CSS inventory](../../test-results/ui-review/css-customization/range-calendar/invariants-2026-12-05.md)
defines source-supported expectations; parent integration owns actual browser, motion and independent
QA evidence. Unexecuted checks remain **UNVERIFIED**.
<!-- customization-contract:end -->
