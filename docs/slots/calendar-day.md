# CalendarDay slots

Implemented 2026-12-03. CalendarDay retains its Base UI Button, existing client boundary, compiled
calendar styles and default button markup. Its only visual part is the interactive date root;
the day number or consumer children stay directly inside that root.

| Slot   | Default native target | Contract                                                            |
| ------ | --------------------- | ------------------------------------------------------------------- |
| `root` | `button`              | Native attributes, ARIA, id, dir, className, style, events and ref. |

`CalendarDaySlots` selects replacements. `CalendarDayComponentSlotProps` is CalendarDay's root-prop
map; its `root` accepts a static object or a callback receiving the current `CalendarDayState`.
No state object, `slots` or `slotProps` is forwarded to HTML. Root replacements must forward native
button props, children and the ref. Base UI remains the interaction primitive, including for
non-button native replacements; registered library roots receive decorations in their own native slot.

```tsx
<CalendarDay
  day={Temporal.PlainDate.from('2024-02-29')}
  selected
  today
  outsideCurrentMonth={false}
  disabled={false}
  slots={{ root: 'button' }}
  slotProps={{
    root: ({ day, selected }) => ({
      'aria-label': `Departure ${day}`,
      'title': selected ? 'Selected departure' : 'Choose departure',
      'className': 'departure-day',
      'ref': dayRef,
    }),
  }}
>
  29
</CalendarDay>
```

Root classes merge with the compiled day class. Root styles may intentionally customize presentation.
The date identity, selected/today/outside/range/preview data markers and `type="button"` remain owned.
Native root decorations cannot enable a semantically disabled day; they may disable an additional
day. Use Calendar validation predicates for availability so keyboard searches also skip that date.
The default 48px hit target, 40px circle/range bands, keyboard focus styling and range geometry are
unchanged. Browser appearance and geometry still require the aggregate QA described below.

## Calendar integration and forwarding wrappers

`CalendarDayProps` contains only `CalendarDayState`, `children`, `slots` and `slotProps`. Required
semantic props are `day`, `selected`, `today`, `outsideCurrentMonth` and `disabled`. Optional semantic
props are `isHighlighting`, `isStartOfHighlighting`, `isEndOfHighlighting`, `isPreviewing`,
`isStartOfPreviewing` and `isEndOfPreviewing`. Its default native-prop target is **`slotProps.root`**.
Move top-level native attributes, generic events, className, style and ref there.

**`CalendarDaySlotProps` retains a separate meaning:** it is Calendar/RangeCalendar's specialized
native-button day-decoration contract, including partial semantic flags and children. Continue
using `Calendar slotProps.day` for those decorations. It does not become CalendarDay's root map.
Calendar supplies semantic props and localized children separately, then routes native decorations
through CalendarDay's registered `root`. Parent handlers, ARIA, tabIndex and refs survive that bridge.
Consumer root handlers run before Calendar handlers; `preventDefault()` can veto Calendar's action.

An unregistered consumer replacement receives native decorations directly. A wrapper composing
CalendarDay must split those from the semantic props and forward them to `slotProps.root`.
This example owns its root customization, so its wrapper type omits additional nested slot APIs:

```tsx
import { CalendarDay } from '@flaut-travel/react-md3e/calendar';
import type { CalendarDayProps, CalendarDaySlotProps } from '@flaut-travel/react-md3e/calendar';

type DecoratedDayProps = Omit<CalendarDayProps & CalendarDaySlotProps, 'slots' | 'slotProps'>;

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
}: DecoratedDayProps) {
  const semantic = {
    day,
    selected,
    today,
    outsideCurrentMonth,
    disabled,
    ...(isHighlighting === undefined ? {} : { isHighlighting }),
    ...(isStartOfHighlighting === undefined ? {} : { isStartOfHighlighting }),
    ...(isEndOfHighlighting === undefined ? {} : { isEndOfHighlighting }),
    ...(isPreviewing === undefined ? {} : { isPreviewing }),
    ...(isStartOfPreviewing === undefined ? {} : { isStartOfPreviewing }),
    ...(isEndOfPreviewing === undefined ? {} : { isEndOfPreviewing }),
  };

  return (
    <CalendarDay {...semantic} slotProps={{ root: (owner) => ({ ...native, 'data-departure': owner.day.toString() }) }}>
      {children}
      {day.day === 20 && <span aria-hidden="true"> ·</span>}
    </CalendarDay>
  );
}
```

The native object includes the original callback/object ref and event handlers. Passing it intact
preserves their identities. If a wrapper also accepts independent root decorations, compose classes,
styles, handlers and both refs, including React 19 cleanup, instead of replacing one source.
Calendar's native-string `day` replacements continue through Base UI Button and never receive
Temporal dates or semantic day flags as HTML attributes.

## Sources and compatibility limits

Official sources accessed 2026-12-03:

- [MUI X PickerDay API](https://mui.com/x/api/date-pickers/picker-day/), v9.18.0 at access:
  current name and day-button semantic API. It has no separate documented slots table; CalendarDay's
  `root` is an explicit library extension.
- [MUI X PickersDay API](https://v8.mui.com/x/api/date-pickers/pickers-day/), v8.29.2, and its
  [versioned source](https://github.com/mui/mui-x/blob/v8.29.2/packages/x-date-pickers/src/PickersDay/PickersDay.tsx):
  root button, day content and ref/event forwarding reference. The unversioned former API and the
  current API's [v9.18.1 source link](https://github.com/mui/mui-x/blob/v9.18.1/packages/x-date-pickers/src/PickerDay/PickerDay.tsx)
  were inaccessible in this session; current-source inspection remains UNVERIFIED.
- [Official Android date-picker guidance](https://developer.android.com/develop/ui/compose/components/datepickers)
  and [APG date-grid keyboard example](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/):
  date-selection purpose and applicable inline grid behavior. Exact AndroidX token revisions and
  web adaptations remain in [Calendar design](../components/calendar.md).

No MUI implementation was copied. Native top-level inheritance, MUI adapters/context, `sx`,
`.Mui*` classes, ButtonBase/TouchRipple APIs, MD2 geometry and arbitrary internal DOM compatibility
are not promised. Calendar owns validation, roving focus, localization, outside-day placeholders
and range state. This change adds neither a second grid implementation nor a styling runtime.

The dated initial inventory and focused evidence are under
`test-results/ui-review/all-slots-2026-12-02/calendar-day/`. Scoped source type and SSR/runtime checks
cover the own-prop boundary, root callbacks, semantic markers, registered replacements, native ref/
handler composition and Calendar day integration. CSS stubs in source SSR cannot verify extraction
or appearance. Parent integration owns built-package checks, real-browser keyboard/touch, hydration,
viewed images, geometry, normal/reduced motion and independent QA. Unexecuted checks and Figma parity
remain **UNVERIFIED**.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import readonly `calendarDayClasses` / `CalendarDayClassKey`
and `calendarDayTokens` / `CalendarDayTokenKey` from `/calendar` or the package root. The root and
all state classes below target the actual Base UI day action, including native/custom replacements
and Calendar composition. No wrapper, child-number part or focus/pressed React state is added.

| Key                                        | Stable class / condition                                                                                    | Target and purpose                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `root`                                     | `md3e-CalendarDay-root`                                                                                     | Actual day button/replacement; native props, children and ref.          |
| `selected`, `today`, `outsideCurrentMonth` | `md3e-CalendarDay-<key>` when the corresponding semantic prop is true.                                      | The same root.                                                          |
| `disabled`                                 | `md3e-CalendarDay-disabled` when semantic `disabled` or the resolved root decoration disables the action.   | The same root; native disabled semantics remain authoritative.          |
| `inRange`, `rangeStart`, `rangeEnd`        | `md3e-CalendarDay-<key>` for `isHighlighting`, `isStartOfHighlighting`, `isEndOfHighlighting` respectively. | The same root; range bands belong to Calendar's cells.                  |
| `preview`, `previewStart`, `previewEnd`    | `md3e-CalendarDay-<key>` for `isPreviewing`, `isStartOfPreviewing`, `isEndOfPreviewing` respectively.       | The same root; the continuous dashed outline belongs to Calendar's row. |

The existing data markers remain for compatibility. Browser/primitive focus, active and disabled
selectors remain internal inputs; their native semantics are not replaced by styling classes.

| Token key                                                             | Public custom property                                                                                                                                                                        | Control and original fallback                                                                                                       |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `targetSize`                                                          | `--md-comp-calendar-day-target-size`                                                                                                                                                          | Day block-size and target radius; Calendar's `cellSize`, inherited Calendar geometry, then 48px.                                    |
| `indicatorSize`                                                       | `--md-comp-calendar-day-indicator-size`                                                                                                                                                       | Both date-circle/state-layer dimensions and centered inset; Calendar's `cellIndicatorSize`, inherited Calendar geometry, then 40px. |
| `indicatorShape`                                                      | `--md-comp-calendar-day-indicator-shape`                                                                                                                                                      | Date-circle/state-layer radius; system full corner / 9999px.                                                                        |
| `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, `letterSpacing` | `--md-comp-calendar-day-font-family`, `--md-comp-calendar-day-font-size`, `--md-comp-calendar-day-line-height`, `--md-comp-calendar-day-font-weight`, `--md-comp-calendar-day-letter-spacing` | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `color`                                                               | `--md-comp-calendar-day-color`                                                                                                                                                                | General foreground, then Calendar `color`, then onSurface.                                                                          |
| `containerColor`                                                      | `--md-comp-calendar-day-container-color`                                                                                                                                                      | General circle fill; transparent.                                                                                                   |
| `outsideMonthColor`                                                   | `--md-comp-calendar-day-outside-month-color`                                                                                                                                                  | Outside-month foreground; general Day/Calendar color, then onSurfaceVariant.                                                        |
| `inRangeColor`                                                        | `--md-comp-calendar-day-in-range-color`                                                                                                                                                       | Highlighted range foreground; general Day/Calendar color, then onSecondaryContainer.                                                |
| `todayColor`                                                          | `--md-comp-calendar-day-today-color`                                                                                                                                                          | Today's foreground; general Day/Calendar color, then primary.                                                                       |
| `todayOutlineColor`                                                   | `--md-comp-calendar-day-today-outline-color`                                                                                                                                                  | Today circle outline; `todayColor`, general Day/Calendar color, then primary.                                                       |
| `todayOutlineWidth`                                                   | `--md-comp-calendar-day-today-outline-width`                                                                                                                                                  | Today circle outline width; 1px.                                                                                                    |
| `selectedColor`                                                       | `--md-comp-calendar-day-selected-color`                                                                                                                                                       | Selected foreground; general Day/Calendar color, then onPrimary.                                                                    |
| `selectedContainerColor`                                              | `--md-comp-calendar-day-selected-container-color`                                                                                                                                             | Selected circle fill/border; general `containerColor`, then primary.                                                                |
| `disabledColor`                                                       | `--md-comp-calendar-day-disabled-color`                                                                                                                                                       | Unavailable foreground, overriding ordinary selected/today/range controls; general Day/Calendar color, then 38% onSurface.          |
| `disabledSelectedContainerColor`                                      | `--md-comp-calendar-day-disabled-selected-container-color`                                                                                                                                    | Unavailable selected fill, overriding `selectedContainerColor`; general `containerColor`, then 12% onSurface.                       |
| `stateLayerColor`                                                     | `--md-comp-calendar-day-state-layer-color`                                                                                                                                                    | Hover/press circle; currentColor.                                                                                                   |
| `hoverOpacity`, `pressedOpacity`                                      | `--md-comp-calendar-day-hover-opacity`, `--md-comp-calendar-day-pressed-opacity`                                                                                                              | Enabled hover/press layer alpha; 0.08 / 0.12.                                                                                       |
| `focusRingColor`                                                      | `--md-comp-calendar-day-focus-ring-color`                                                                                                                                                     | Focus-visible outline; general Day color, Calendar focus/general color, then secondary.                                             |
| `focusRingWidth`                                                      | `--md-comp-calendar-day-focus-ring-width`                                                                                                                                                     | Focus-visible width and matching negative offset; Calendar focus width, then 3px.                                                   |

Public specific Day values precede general Day values, then applicable Calendar controls and the
original system/literal fallback. Disabled foreground/fill controls win over ordinary semantic-state
controls; forced-colors mode retains system-color overrides. Public defaults are never declared on
library roots or descendants. Private effective Day geometry aliases do not redeclare the inherited
Calendar aliases, avoiding custom-property cycles.

Geometry follows physical DOM inheritance. Put `targetSize` / `indicatorSize` on Calendar's root or
a common ancestor to resize the cells, weekday/header spacing, range bands and reserved views
together. A token on one Day changes that Day only: it cannot resize ancestor/sibling cells or the
parent-owned range/preview bands and can therefore overflow an unchanged cell. The root's inline
size remains 100% of its column/containing block, as before. For standalone use, its containing block
owns inline sizing. `indicatorShape` changes the Day circles only, not parent range-end geometry.
Use ordinary slot `className` for local overrides; no generated hash, repeated class or important
declaration is needed. Existing keyboard, refs, event order, ARIA, RTL and reduced-motion behavior
remain unchanged. Browser/visual evidence is recorded separately; source checks do not establish it.
<!-- customization-contract:end -->
