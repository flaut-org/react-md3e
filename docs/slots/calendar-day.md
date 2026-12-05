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
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `calendarDayClasses` from the component's public entry or the package root.

| Key    | Stable class            | Target and purpose                                                  |
| ------ | ----------------------- | ------------------------------------------------------------------- |
| `root` | `md3e-CalendarDay-root` | Native attributes, ARIA, id, dir, className, style, events and ref. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
