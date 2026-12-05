# Calendar slots

Implemented 2026-12-03. Calendar retains Temporal/Intl date values, its MD3 geometry and compiled
styles, Base UI button behavior, inline layout and existing client boundary. It renders HTML on
the server. No date adapter, LocalizationProvider or runtime styling dependency was added.

Native roots retain a minimum 360px footprint, or 408px with the optional week-number column,
so days keep their 48px interaction targets. Use an authored `overflowX: 'auto'` container for
narrower inline layouts; roving focus reveals its target inside horizontal scroll ancestors.
Root replacement preserves this minimum through its stable root class. See the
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

Legacy semantic day decorations continue to accept reusable React `CSSProperties` objects as well
as the custom-property-capable `ComponentStyle`; adding tokens does not narrow existing native styles.

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import readonly `calendarClasses` / `CalendarClassKey` and
`calendarTokens` / `CalendarTokenKey` from `/calendar` or the package root. Every class value is
`md3e-Calendar-<key>` and targets an existing native element; no styling wrappers are added.

| Keys                                                                                     | Native target / condition                                                                                                         |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `root`                                                                                   | Calendar group, including a replacement root.                                                                                     |
| `calendarHeader`, `heading`, `headingLabel`                                              | Header wrapper, its existing heading wrapper and live heading span.                                                               |
| `previousIconButton`, `nextIconButton`                                                   | Actual navigation buttons, including IconButton and replacement roots.                                                            |
| `leftArrowIcon`, `rightArrowIcon`, `switchViewIcon`                                      | Actual decorative SVG/replacement icon roots.                                                                                     |
| `switchViewButton`                                                                       | Actual heading/view-switch button when multiple views are configured.                                                             |
| `day`                                                                                    | Actual day action, including CalendarDay, native and forwarding day replacements. CalendarDay owns its separate skin.             |
| `grid`                                                                                   | Existing day-grid wrapper, also present for month/year views; absent while loading.                                               |
| `weekdays`, `weekdayLabel`                                                               | Stationary weekday row and each weekday columnheader.                                                                             |
| `weekNumber`                                                                             | Optional week-number columnheader and rowheaders.                                                                                 |
| `table`, `tableBody`, `weekRow`, `dayCell`                                               | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `cellInRange`, `cellRangeStart`, `cellRangeEnd`                                          | Day cells with the corresponding semantic range flag.                                                                             |
| `previewRow`, `previewStart`, `previewEnd`, `previewStartSelected`, `previewEndSelected` | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `choices`, `monthButton`, `yearButton`                                                   | Existing month/year radiogroup and its actual choice buttons, including replacements.                                             |
| `fourColumns`                                                                            | Month/year radiogroup configured with four columns.                                                                               |
| `viewTransitionContainer`, `currentView`, `previousView`, `dayView`                      | Existing transition viewport, interactive frame, inert outgoing frame (when mounted), and six-week day frame.                     |
| `transitionForward`, `transitionBackward`, `transitionActive`, `reduceAnimations`        | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `loading`                                                                                | Existing status region replacing the grid while loading.                                                                          |
| `weekNumbers`                                                                            | Root, weekday row and table when their optional eighth column is enabled.                                                         |

### Tokens and scope

Tokens inherit through the physical inline DOM. Put coupled geometry/typography on the Calendar root
or a containing scope. Slot-local overrides affect only that subtree; a day-only geometry override
cannot resize sibling table cells or range bands. Defaults are CSS fallbacks, never public custom
property declarations. The following keys map to `--md-comp-calendar-<kebab-case-key>`:

| Token keys                                                                                                               | Control / original fallback                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerInlineSize`, `padding`                                                                                         | Width/minimum width and single-length padding. Width otherwise derives from seven/eight `cellSize` columns plus twice the 12px padding (360px/408px). An explicit width remains consumer-owned and does not compress the targets.               |
| `cellSize`, `cellIndicatorSize`                                                                                          | Shared 48px target and 40px date/range/preview geometry. `CalendarDay.targetSize` / `indicatorSize` tokens are more specific than these Calendar controls. Six target rows reserve the day frame; seven reserve month/year choices and loading. |
| `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, `letterSpacing`, `color`                                           | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `headerMinBlockSize`, `headerPaddingInlineStart`, `headerGap`                                                            | 56px header minimum, 12px heading inset, 4px grid gap. Navigation columns share `cellSize`; IconButton owns its control skin/tokens.                                                                                                            |
| `headingFontFamily`, `headingFontSize`, `headingLineHeight`, `headingFontWeight`, `headingLetterSpacing`, `headingColor` | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `switchViewGap`, `switchViewShape`, `switchViewHoverColor`                                                               | 8px switch content gap, 20px shape and original 8% onSurfaceVariant hover layer.                                                                                                                                                                |
| `iconSize`, `weekdayColor`, `weekNumberColor`                                                                            | 24px header icons; weekday onSurface and week-number onSurfaceVariant, with general color fallback.                                                                                                                                             |
| `choiceColumnGap`, `choiceRowGap`, `choicePadding`                                                                       | 8px column gap, 4px row gap and 8px choice-grid padding.                                                                                                                                                                                        |
| `choiceIndicatorWidth`, `choiceIndicatorHeight`, `choiceIndicatorShape`                                                  | 72×36px capsule, with half-height shape by default; target height shares `cellSize`.                                                                                                                                                            |
| `choiceColor`, `choiceSelectedColor`, `choiceSelectedContainerColor`, `choiceHoverColor`, `choiceHoverContainerColor`    | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `disabledOpacity`, `focusRingColor`, `focusRingWidth`                                                                    | 0.38 switch/choice disabled opacity and secondary/3px focus outline. Native disabled behavior and forced-color replacements remain intact.                                                                                                      |
| `rangeContainerColor`, `previewColor`                                                                                    | secondaryContainer range bands and outline preview dashes. Band/cap sizes share the effective day indicator geometry; forced colors retain system colors.                                                                                       |
| `slideDuration`, `slideEasing`                                                                                           | Full-width opaque paging timing; fall back through existing `--md-calendar-slide-duration` / `--md-calendar-slide-easing`, then 375ms / cubic-bezier(0.35, 0.8, 0.4, 1). Reduced motion still removes motion.                                   |

The system reduced-motion preference always removes incoming page animation and hides the inert
outgoing frame, including while the viewport has its active-transition class or custom slide timing.
Explicit `reduceAnimations` retains the same opt-out without a system preference. Neither opt-out
changes the full-width adjacent-page choreography in normal motion.

More-specific public tokens precede general public controls and then the original defaults. No
computed styles, added observers or new client boundaries copy tokens. Native/ARIA semantics and
compatibility markers remain intact; stable class constants, not markers or generated hashes,
identify structural CSS targets. Ordinary application classes in `app` or unlayered CSS override
library rules with either stylesheet order. RangeCalendar owns its multi-panel arrangement.

The dated independent customization invariants are retained under
`test-results/ui-review/css-customization/calendar/`; built browser, motion, RSC and independent QA
remain parent-owned until executed against the integrated build.
<!-- customization-contract:end -->
