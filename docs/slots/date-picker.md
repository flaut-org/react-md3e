# DatePicker slots

Reviewed 2026-12-03 against the official [MUI X DatePicker API](https://mui.com/x/api/date-pickers/date-picker/)
(v9.18.0), [custom subcomponents](https://mui.com/x/react-date-pickers/custom-components/),
[opening-button guidance](https://mui.com/x/react-date-pickers/custom-opening-button/),
[Material Dialog](https://mui.com/material-ui/api/dialog/), [Popover](https://mui.com/material-ui/api/popover/)
and [structure guidance](https://mui.com/material-ui/customization/overriding-component-structure/)
(v9.6.0). The DatePicker API links to
[v9.18.1 implementation](https://github.com/mui/mui-x/blob/v9.18.1/packages/x-date-pickers/src/DatePicker/DatePicker.tsx),
which was inaccessible in this session: exact implementation inspection is UNVERIFIED. No MUI code,
adapter, theme provider or styling runtime was copied. Existing MD3/AndroidX provenance remains in
[the picker design document](../components/date-pickers.md).

## Real parts and MUI adaptations

| Slot                                | Default native target / purpose                                                                    |
| ----------------------------------- | -------------------------------------------------------------------------------------------------- |
| root / field                        | Same existing DateEntry div around the visible masked field and its hidden canonical value         |
| textField                           | Logical TextField component API; nested native input/container/label/helper slots remain available |
| clearButton / clearIcon             | Existing field clear button and decorative SVG                                                     |
| openPickerButton / openPickerIcon   | Existing standard IconButton's native button root and its SVG                                      |
| popper                              | Existing docked Popover positioner div                                                             |
| dialog                              | Existing modal Dialog portal/root div                                                              |
| desktopPaper / mobilePaper / layout | Same actual active popup paper div; layout is a native paper alias                                 |
| toolbar                             | Existing modal header div, with title, headline and input/calendar switch                          |
| actionBar                           | Existing action div with owned Clear/Cancel/Accept order                                           |
| content / inputView                 | Existing scroll/focus body div and modal input-mode wrapper div (MD3 extensions)                   |
| switchModeButton / switchModeIcon   | Existing modal input/calendar toggle button and SVG (MD3 extensions)                               |
| calendarRoot                        | Calendar's root div; other calendar slots retain their original names and types                    |

Calendar forwarding includes `calendarHeader`, `day`, `previousIconButton`, `nextIconButton`,
`leftArrowIcon`, `rightArrowIcon`, `switchViewButton`, `switchViewIcon`, `monthButton`, `yearButton`,
`viewTransitionContainer` and `grid`. Their callback states/props remain the
[Calendar contract](calendar.md), including semantic day decorations and actual choice dates.
Range-only month-window controls are absent from DatePicker's public slot map.

These adapters customize the existing native parts. MUI's complete DateField/Dialog/Popper/toolbar/
action-bar component protocols are not exposed through their matching names. The mask, date model,
Base UI primitive, focus scope and default action handlers remain owned by this library. `field`
changes the actual entry scope; `textField` replaces a logical TextField forwarding component.
`dialog` changes the modal portal node, while `mobilePaper` changes its surface. Native button-root
replacements continue through the actual IconButton/Base UI interaction primitive.

There is no extra layout wrapper by default: `layout` aliases the active paper. `root` and `field`
also alias one actual part. If two aliases specify different replacement types, rendering throws
instead of silently selecting one. Ordinary alias props merge with the more specific `field` or
active paper taking precedence; classes/styles/events and both refs compose. Only the active paper
callback resolves. A root or paper replacement must forward native props/ref and owned children to
a semantically compatible node. Replacement-specific required props are not inferred.

MUI transitions, replaceable focus-trap internals, shortcuts, editable-section DOM, action lists,
toolbar formatting and start-position opener options are outside the existing implementation.
TextField owns the existing adornment span, so there is no inert `inputAdornment` replacement.
The existing native textbox mask and responsive fallback remain the documented web adaptation.

## Own props and native routing

DatePicker retains explicit date/validation/localization/form choices from DateField, its own
`variant`, `open`, `defaultOpen`, `onOpen`, `onClose`, `onAccept`, `closeOnSelect`, `defaultMode`,
`fullScreen`, `container`, `reduceAnimations`, calendar view/navigation choices and `slots`/`slotProps`.
It has no generic native HTML inheritance or catch-all property index. `inputRef` still targets the
native input; scope refs belong in `slotProps.root` or `slotProps.field`.

Native scope attributes, className/style/dir/ref and root events go in `slotProps.root`/`field`.
Input IDs, ARIA/data attributes, constraints and raw DOM events go in
`slotProps.textField.slotProps.htmlInput`; the existing `inputProps` alias remains available.
The logical textField slot excludes mask-owned value/change/name/form/restriction props. Native
paths cannot replace canonical form values or the date model's restrictions.

```tsx
<DatePicker
  label="Departure"
  name="departure"
  clearable
  slots={{ root: 'section', calendarRoot: 'article' }}
  slotProps={{
    root: { id: 'departure-scope', dir: 'rtl' },
    textField: {
      helperText: 'Choose a departure date',
      slotProps: { htmlInput: { 'id': 'departure-input', 'aria-describedby': 'trip-help' } },
    },
    openPickerButton: { title: 'Open the departure calendar' },
    mobilePaper: ({ pickerVariant }) => ({ 'data-picker-variant': pickerVariant }),
    day: ({ day }) => ({ title: day.toString() }),
  }}
/>
```

**Root migration:** the earlier Picker implementation forwarded its ambiguous `slots.root` and
`slotProps.root` to Calendar. Those calendar customizations now use `calendarRoot`. The new `root`
consistently identifies the visible entry scope. Other existing calendar slot names stay unchanged.
TextField retains its own nested `slots`/`slotProps` through the logical `textField` configuration.

## State, callbacks and lifecycle

`DatePickerOwnerState` reports current scalar/array date values, actual open state, range flag,
requested library variant, resolved modal/fullScreen/mode, disabled/readOnly/required/clearable,
closeOnSelect/reduceAnimations and validationError. `pickerVariant` is `desktop` or `mobile` for
MUI's variant-dependent callback pattern. Values follow the existing picker controller's current
editable model; no extra mirrored selection or open state is introduced for slots.

Native entry/popup/toolbar/action/opener callbacks receive this picker state. `textField`/clear
callbacks receive the shared DateEntry per-field state, and calendar callbacks receive their actual
Calendar state. Callback results and ownerState never become native attributes. Root and active
paper configuration resolves once per panel render, including when needed to determine closed
popup IDs; inner popup part callbacks follow the actual rendered overlay content.

Native input consumers run before picker keyboard/mask handlers, and opener consumers run before
opening. Container/root events retain normal React capture and bubbling order. Explicit name/description relationships,
canonical values, restriction flags, trigger/popup IDs, required role/state attributes and hidden/inert
input-view state remain coherent. Both refs retain React 19 cleanup. A custom paper ID also becomes
the opener's control target. Explicit paper naming overrides inferred modal-title naming.

The opening control remains owner-supplied trailing content across all supported consumer adornment
paths. Its order stays clear control, consumer content, opener. The same native handler/ref merging
used by DateEntry preserves keyboard mask composition. Default CSS, native host anatomy, responsive
presentation and existing normal/reduced-motion behavior remain owned by their current components.
Events, refs and callback props are client functions and must respect RSC serialization rules.

## Verification

The pre-test inventory and retained findings are under
`test-results/ui-review/all-slots-2026-12-02/date-picker/`. Seven source SSR/composition checks cover
canonical submission, root/input associations, callback domains, native paper alias/ref composition,
actual modal toolbar/content/action markup, protected visibility and naming. A retained before-fix
regression shows a nested input adornment dropping the opener; the unchanged opener/order assertion
passes after the shared trailing-content fix. Unchanged DateField and DateRangeField source regressions
are rerun after that shared change.

Source smoke uses CSS class stubs. It does not establish actual CSS extraction, browser geometry,
real keyboard/mask/focus/reset behavior, touch, live portal IDs, hydration, RSC production boundaries,
intermediate normal/reduced motion, image inspection or independent QA. Those checks remain
UNVERIFIED for the parent integration. No visual baselines were changed or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `datePickerClasses` from the component's public entry or the package root.

| Key            | Stable class                   | Target and purpose                      |
| -------------- | ------------------------------ | --------------------------------------- |
| `textField`    | `md3e-DatePicker-textField`    | The corresponding semantic native slot. |
| `popper`       | `md3e-DatePicker-popper`       | The corresponding semantic native slot. |
| `dialog`       | `md3e-DatePicker-dialog`       | The corresponding semantic native slot. |
| `toolbar`      | `md3e-DatePicker-toolbar`      | The corresponding semantic native slot. |
| `actionBar`    | `md3e-DatePicker-actionBar`    | The corresponding semantic native slot. |
| `calendarRoot` | `md3e-DatePicker-calendarRoot` | The corresponding semantic native slot. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
