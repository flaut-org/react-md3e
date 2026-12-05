# DateRangePicker slots

Reviewed 2026-12-03 against the official [MUI X DateRangePicker API](https://mui.com/x/api/date-pickers/date-range-picker/)
(v9.18.0), [custom fields](https://mui.com/x/react-date-pickers/custom-field/),
[Material TextField API](https://mui.com/material-ui/api/text-field/) and
[structure guide](https://mui.com/material-ui/customization/overriding-component-structure/) (v9.6.0).
The range API links to [v9.18.1 implementation](https://github.com/mui/mui-x/blob/v9.18.1/packages/x-date-pickers-pro/src/DateRangePicker/DateRangePicker.tsx),
which was inaccessible: exact implementation inspection is UNVERIFIED. No MUI source, date adapter,
theme provider or styling runtime was copied. Existing MD3/AndroidX sources remain in the
[picker design document](../components/date-pickers.md).

## Real slots and compatibility

DateRangePicker reuses the [DatePicker native-part contract](date-picker.md), with RangeCalendar
callbacks and the actual modal month-window controls. These names follow the MUI range API where
parts match; complete MUI component protocols are not promised by the native adapters.

| Slot                                    | Actual default target                                                  |
| --------------------------------------- | ---------------------------------------------------------------------- |
| root / field                            | Same existing DateEntry div around the visible field(s)                |
| textField                               | Logical TextField forwarding component; applies to each visible field  |
| clearButton / clearIcon                 | Existing clear button / decorative SVG                                 |
| openPickerButton / openPickerIcon       | Actual opener's native button root / SVG                               |
| popper / dialog                         | Docked positioner div / modal portal-root div                          |
| desktopPaper / mobilePaper / layout     | Same active paper div, without an extra layout wrapper                 |
| toolbar / actionBar                     | Existing modal header div / owned action-row div                       |
| content / inputView                     | Existing scroll/focus body / modal text-input wrapper (MD3 extensions) |
| switchModeButton / switchModeIcon       | Existing calendar/text-mode button / SVG (MD3 extensions)              |
| monthNavigation                         | Existing modal three-month navigation div (MD3 extension)              |
| previousMonthsButton / nextMonthsButton | Existing modal month-window buttons (MD3 extensions)                   |
| previousMonthsIcon / nextMonthsIcon     | Their decorative SVGs (MD3 extensions)                                 |
| calendarRoot                            | Embedded RangeCalendar's root div                                      |
| calendarHeader / monthContainer         | Existing per-month header / panel div                                  |
| day                                     | Actual semantic day button                                             |
| previousIconButton / nextIconButton     | Existing per-month navigation button roots                             |
| leftArrowIcon / rightArrowIcon          | Their existing arrow slots                                             |
| viewTransitionContainer / grid          | Existing transition wrapper / date grid                                |

There are no month/year view buttons or view-switch parts in this day-only range calendar. MUI
transitions, replaceable focus-trap internals, shortcuts, editable-section DOM, custom action lists
and input-adornment components are not added. The shared TextField still owns its adornment span;
custom input adornment content remains available through its existing input slot. Multi-input fields
have no separate separator node to replace.

`root`/`field` identify one entry scope; `layout` and the active paper identify one paper. Matching
replacement types may be supplied through both aliases. Conflicting replacement types throw.
Ordinary alias props merge with field/active paper taking precedence; classes/styles/events and
both refs compose. Only the active paper's callback resolves. Replacements must forward native
props, children and ref to a semantically compatible node. Native-part slots keep the mask, date
controller, Base UI primitives and owned action/toolbar contents intact. The `textField` replacement
instead implements the logical TextField prop/ref protocol.

**Calendar-root migration:** earlier range Picker slots forwarded `root` directly to RangeCalendar.
That embedded root now uses `calendarRoot`; `root` consistently describes the visible entry scope.
Other existing range calendar keys remain unchanged and are forwarded through a separately typed
RangeCalendar map. Picker root/month-window configuration never leaks into calendar native props.

## Own props and native routing

DateRangePicker retains the explicit DateRangeField date/format/localization/form/restriction
choices; range values and change/error callbacks; `fieldType`, endpoint labels/names;
`variant`, `open`, `defaultOpen`, `onOpen`, `onClose`, `onAccept`, `closeOnSelect`, `defaultMode`,
`fullScreen`, `container`, `reduceAnimations`; existing range calendar count/position/drag/navigation
choices; and `slots`/`slotProps`. Generic native HTML inheritance and catch-all properties are absent.

Scope IDs, className/style/dir/ref and generic root events use `slotProps.root` or `field`.
Input IDs, ARIA/data attributes, constraints and DOM events use
`slotProps.textField.slotProps.htmlInput`; the existing `inputProps` alias remains available.
`inputRef` intentionally addresses the first native input. The mask-owned textField value/change/
name/form/restriction fields cannot replace the date model or canonical submitted endpoints.

```tsx
<DateRangePicker
  name="trip"
  fieldType="multi-input"
  clearable
  slots={{ root: 'section', calendarRoot: 'article' }}
  slotProps={{
    root: { id: 'trip-scope', dir: 'rtl' },
    textField: ({ position }) => ({
      label: position === 'start' ? 'Departure' : 'Return',
      slotProps: { htmlInput: { id: `trip-${position}` } },
    }),
    mobilePaper: ({ pickerVariant }) => ({ 'data-picker-variant': pickerVariant }),
    monthContainer: ({ calendarIndex }) => ({ 'data-panel': calendarIndex }),
    day: ({ day }) => ({ title: day.toString() }),
  }}
/>
```

Multi-input callbacks receive actual start/end positions. Explicit `startLabel`/`endLabel` retain
priority over their positional slot labels, then locale fallbacks apply. Input IDs receive the
existing `-0`/`-1` suffixes so common/static configuration cannot duplicate associations. The single
input uses the common label. Owned clear/user/opener order survives supported nested adornment paths.
Hidden inputs preserve ISO values under `startName`/`endName` or `name.start`/`name.end`; localized
textboxes do not add conflicting successful form values.

## State and lifecycle

`DateRangePickerOwnerState` is the common resolved panel state: current scalar first date plus
`values`, actual open state, range flag, requested variant, resolved modal/fullScreen/mode,
`pickerVariant` (`desktop`/`mobile`), restrictions, clearable/closeOnSelect/reduceAnimations and
validation error. Its range flag is true and editable values have two nullable endpoints. No extra
selection or open-state mirror is introduced for slots.

Scope, opener, paper, toolbar/action and modal month-window callbacks receive panel state.
TextField/clear callbacks receive per-field DateEntry state. Calendar callbacks receive the
[RangeCalendar state](range-calendar.md), including rangePosition, endpoint tuple and actual
per-panel month/index; day callbacks retain CalendarDay's range/preview flags. A one-month range
calendar may follow the active end endpoint into a different month. Callbacks resolve for their
actual part and ownerState never becomes a DOM attribute.

The current controller retains draft/accept/cancel/reset, range validation, endpoint formatting,
responsive dock/modal fallback, theme portal inheritance and normal/reduced motion. Native refs
retain React19 cleanup through the shared adapters. Static slot configuration adds no CSS runtime;
functions/events/refs respect React server/client serialization rules. No default host or CSS rule
is changed by this wrapper migration.

## Verification

The dated pre-test inventory, first failures, oracle amendments and source evidence are under
`test-results/ui-review/all-slots-2026-12-02/date-range-picker/`. Focused source types and seven
SSR/composition checks cover endpoint submission, two-field callbacks/associations, owner adornment
order, separate calendar callback domains, active paper refs/alias precedence, real modal navigation
anatomy and range callback formatting. Two initial new oracles assumed a start-month anchor despite
end position, and a particular HTML attribute order; retained evidence supports their correction.
No production assertion or threshold was weakened.

Source smoke stubs CSS classes. Actual extracted styles, browser geometry/images, mask keyboard/
focus/ref/reset behavior, live portals/ARIA, pointer/touch/RTL input, intermediate normal/reduced
motion, hydration, built RSC and independent QA remain UNVERIFIED for the parent integration.
No baseline images were generated, changed or approved. No shared implementation changes were
needed; existing DatePicker/DateEntry behavior is reused.

<!-- customization-contract:start -->

## CSS customization

Documented before CSS implementation, 2026-12-05. Import `dateRangePickerClasses`,
`DateRangePickerClassKey`, `dateRangePickerTokens` and `DateRangePickerTokenKey` from the component
entry or package root. Maps are readonly literals. The [customization contract](../customization.md)
defines the md3e layer and ordinary single-class override guarantee, independent of CSS arrival order.

Every class value is `md3e-DateRangePicker-<key>`:

| Key                                               | Actual native target / condition                                                                        |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `root` / `field`                                  | Same outer DateEntry scope; both aliases are present.                                                   |
| `textField`                                       | Every actual TextField root, including both modal input-mode fields.                                    |
| `clearButton` / `clearIcon`                       | Existing range-clearing native button / decorative SVG when editable and clearable.                     |
| `openPickerButton` / `openPickerIcon`             | Existing opener native button / decorative SVG.                                                         |
| `popper` / `dialog`                               | Active docked positioner / modal portal-root div.                                                       |
| `layout` / `desktopPaper` / `mobilePaper`         | Same active paper; layout plus the resolved desktop/mobile alias, never another wrapper.                |
| `toolbar`                                         | Existing modal header.                                                                                  |
| `toolbarLabel` / `headlineRow` / `headline`       | Existing modal title, endpoint-headline row and headline text; CSS-only parts, not replacement slots.   |
| `switchModeButton` / `switchModeIcon`             | Existing modal mode-switch native button / decorative SVG.                                              |
| `content` / `inputView`                           | Existing scroll/focus body / modal input wrapper; hidden/inert semantics remain.                        |
| `actionBar` / `clearAction`                       | Existing action row / optional Clear Button root; clearAction is CSS-only.                              |
| `monthNavigation`                                 | Existing modal month-window navigation row, only while calendar mode is active.                         |
| `previousMonthsButton` / `nextMonthsButton`       | Existing previous/next three-month-window native buttons.                                               |
| `previousMonthsIcon` / `nextMonthsIcon`           | Their existing decorative SVGs, mirrored in RTL.                                                        |
| `calendarRoot` / `day`                            | Embedded RangeCalendar native root / every actual semantic day button, alongside their owner's classes. |
| `fullWidth`                                       | Outer entry only when this picker's own fullWidth is true, not a nested TextField override.             |
| `modal` / `docked`                                | Active paper's resolved presentation, not only its requested variant.                                   |
| `calendarMode` / `inputMode`                      | Active paper's resolved mode.                                                                           |
| `fullScreen` / `weekNumbers` / `reduceAnimations` | Paper when resolved fullscreen / week numbers / explicit reduceAnimations applies.                      |

The field skin delegates to [TextField](text-field.md), field clear/opener/mode/window buttons to
[IconButton](icon-button.md), and calendar/day skin to [RangeCalendar](range-calendar.md) and
[Calendar](calendar.md). Button, Divider, Dialog, Popover and Typography keep their public controls.
DateRangeField is not mounted by this picker: its fieldGap token does not alias this picker's gap.
No duplicate field typography/day-state tokens are introduced.

| Token key                           | CSS custom property                                                                            | Exact fallback / scope                                                                                                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`                    | `--md-comp-date-range-picker-container-color`                                                  | Paper: legacy --md-date-picker-container-color, then surfaceContainerHigh.                                                                                                                                     |
| `color`                             | `--md-comp-date-range-picker-color`                                                            | Paper foreground: onSurface; also a general title/headline color fallback.                                                                                                                                     |
| `containerShape`                    | `--md-comp-date-range-picker-container-shape`                                                  | Paper: legacy --md-date-picker-container-shape, then extra-large / 28px; fullscreen retains zero corners.                                                                                                      |
| `containerWidth`                    | `--md-comp-date-range-picker-container-width`                                                  | Modal/input paper: legacy --md-date-picker-container-width, then 360px; calendar mode with week numbers 408px. Docked range: fit-content inline size / max-content width. Fullscreen remains viewport-filling. |
| `toolbarMinHeight`                  | `--md-comp-date-range-picker-toolbar-min-height`                                               | Modal header: legacy --md-date-picker-header-height, then 120px.                                                                                                                                               |
| `toolbarPadding`                    | `--md-comp-date-range-picker-toolbar-padding`                                                  | Modal header: 16px 24px 12px.                                                                                                                                                                                  |
| `headlineColor`                     | `--md-comp-date-range-picker-headline-color`                                                   | Headline: general picker color, then legacy --md-date-picker-headline-color / onSurface.                                                                                                                       |
| `labelColor`                        | `--md-comp-date-range-picker-label-color`                                                      | Title: general picker color, then onSurfaceVariant.                                                                                                                                                            |
| `headlineGap` / `headlineMinHeight` | `--md-comp-date-range-picker-headline-gap` / `--md-comp-date-range-picker-headline-min-height` | Headline row: 8px / 48px.                                                                                                                                                                                      |
| `inputPadding`                      | `--md-comp-date-range-picker-input-padding`                                                    | Modal input wrapper: 24px.                                                                                                                                                                                     |
| `actionGap` / `actionPadding`       | `--md-comp-date-range-picker-action-gap` / `--md-comp-date-range-picker-action-padding`        | Existing action row: 8px / 8px 12px 12px.                                                                                                                                                                      |
| `monthNavigationPaddingInline`      | `--md-comp-date-range-picker-month-navigation-padding-inline`                                  | Modal month-window row: 12px.                                                                                                                                                                                  |
| `fieldGap`                          | `--md-comp-date-range-picker-field-gap`                                                        | Actual outer entry and private modal input entry: 16px; visible only with multiple fields.                                                                                                                     |

Picker paper tokens precede Dialog/Popover public controls, then the old composition fallbacks.
Typography's public typography/color controls precede picker title/headline composition defaults.
Child-owner variables remain effective; no public defaults are declared on descendants or inline.

Tokens follow physical DOM inheritance: entry-root values do not cross portals. Put popup controls
on a physical theme/portal-container ancestor or active layout/desktopPaper/mobilePaper. fieldGap
on the entry root affects only that entry; on a popup paper it affects the modal input entry; a
shared physical ancestor can reach both. Replacements retain native public classes, both aliases,
consumer classes, refs and callbacks. Compatibility markers and behavior queries remain, but
library structural selectors use stable semantic constants or the shared private native entry class.
<!-- customization-contract:end -->
