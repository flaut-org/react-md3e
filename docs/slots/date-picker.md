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

Documented before implementation, 2026-12-05. Import `datePickerClasses`, `DatePickerClassKey`,
`datePickerTokens` and `DatePickerTokenKey` from the component entry or package root. All values are
readonly literals; the [customization contract](../customization.md) defines cascade-layer ordering.

| Key                                               | Stable class                                                                                      | Actual native target / condition                                                                       |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `root` / `field`                                  | `md3e-DatePicker-root` / `md3e-DatePicker-field`                                                  | Same existing outer DateEntry scope; both aliases are present.                                         |
| `textField`                                       | `md3e-DatePicker-textField`                                                                       | Every actual TextField root, including the modal input view.                                           |
| `clearButton` / `clearIcon`                       | `md3e-DatePicker-clearButton` / `md3e-DatePicker-clearIcon`                                       | Existing field clear button / decorative SVG, when available.                                          |
| `openPickerButton` / `openPickerIcon`             | `md3e-DatePicker-openPickerButton` / `md3e-DatePicker-openPickerIcon`                             | Existing opener native button / decorative SVG.                                                        |
| `popper` / `dialog`                               | `md3e-DatePicker-popper` / `md3e-DatePicker-dialog`                                               | Active docked positioner / modal portal-root div.                                                      |
| `layout`                                          | `md3e-DatePicker-layout`                                                                          | Actual active popup paper, not an extra wrapper.                                                       |
| `desktopPaper` / `mobilePaper`                    | `md3e-DatePicker-desktopPaper` / `md3e-DatePicker-mobilePaper`                                    | Same active paper as layout, according to resolved presentation.                                       |
| `toolbar`                                         | `md3e-DatePicker-toolbar`                                                                         | Modal header.                                                                                          |
| `toolbarLabel` / `headlineRow` / `headline`       | `md3e-DatePicker-toolbarLabel` / `md3e-DatePicker-headlineRow` / `md3e-DatePicker-headline`       | Existing modal title, headline row and headline text; CSS-only parts, not replacement slots.           |
| `switchModeButton` / `switchModeIcon`             | `md3e-DatePicker-switchModeButton` / `md3e-DatePicker-switchModeIcon`                             | Modal mode-switch native button / decorative SVG.                                                      |
| `content` / `inputView`                           | `md3e-DatePicker-content` / `md3e-DatePicker-inputView`                                           | Scroll/focus body / modal input-view wrapper, retaining native hidden/inert semantics.                 |
| `actionBar` / `clearAction`                       | `md3e-DatePicker-actionBar` / `md3e-DatePicker-clearAction`                                       | Existing action row / its optional Clear Button root; clearAction is CSS-only.                         |
| `calendarRoot`                                    | `md3e-DatePicker-calendarRoot`                                                                    | Embedded Calendar native root, alongside Calendar's own classes.                                       |
| `fullWidth`                                       | `md3e-DatePicker-fullWidth`                                                                       | Outer entry only when DatePicker's own fullWidth is true; nested TextField overrides do not select it. |
| `modal` / `docked`                                | `md3e-DatePicker-modal` / `md3e-DatePicker-docked`                                                | Active paper's resolved presentation, not merely the requested variant.                                |
| `calendarMode` / `inputMode`                      | `md3e-DatePicker-calendarMode` / `md3e-DatePicker-inputMode`                                      | Active paper's resolved mode.                                                                          |
| `fullScreen` / `weekNumbers` / `reduceAnimations` | `md3e-DatePicker-fullScreen` / `md3e-DatePicker-weekNumbers` / `md3e-DatePicker-reduceAnimations` | Paper when resolved fullscreen / calendar week numbers / explicit reduceAnimations applies.            |

The field skin belongs to [TextField](text-field.md); field clear, opener and mode-switch skins
belong to [IconButton](icon-button.md). Calendar, action Buttons, Divider and Typography retain
their own public classes/tokens. No duplicate field or calendar token family is introduced.

| Token key                           | CSS custom property                                                                | Existing fallback / scope                                                                                                                            |
| ----------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`                    | `--md-comp-date-picker-container-color`                                            | Active paper; legacy --md-date-picker-container-color, then surfaceContainerHigh.                                                                    |
| `color`                             | `--md-comp-date-picker-color`                                                      | Paper foreground; onSurface.                                                                                                                         |
| `containerShape`                    | `--md-comp-date-picker-container-shape`                                            | Paper corners; legacy --md-date-picker-container-shape, then system extra-large / 28px; fullscreen retains its zero-corner layout.                   |
| `containerWidth`                    | `--md-comp-date-picker-container-width`                                            | Paper width; legacy --md-date-picker-container-width, then 360px, or 408px for calendar mode with week numbers. Fullscreen remains viewport-filling. |
| `toolbarMinHeight`                  | `--md-comp-date-picker-toolbar-min-height`                                         | Modal header; legacy --md-date-picker-header-height, then 120px.                                                                                     |
| `toolbarPadding`                    | `--md-comp-date-picker-toolbar-padding`                                            | Modal header; 16px 24px 12px.                                                                                                                        |
| `headlineColor`                     | `--md-comp-date-picker-headline-color`                                             | Modal headline; general picker color, then legacy --md-date-picker-headline-color / onSurface.                                                       |
| `labelColor`                        | `--md-comp-date-picker-label-color`                                                | Modal title; general picker color, then onSurfaceVariant.                                                                                            |
| `headlineGap` / `headlineMinHeight` | `--md-comp-date-picker-headline-gap` / `--md-comp-date-picker-headline-min-height` | Existing headline row; 8px / 48px.                                                                                                                   |
| `inputPadding`                      | `--md-comp-date-picker-input-padding`                                              | Modal input-view wrapper; 24px.                                                                                                                      |
| `actionGap` / `actionPadding`       | `--md-comp-date-picker-action-gap` / `--md-comp-date-picker-action-padding`        | Existing action row; 8px / 8px 12px 12px.                                                                                                            |

Explicit picker tokens precede delegated Dialog/Popover paper tokens, which precede composition
fallbacks for the same color/shape/width property. Typography's public color/typography controls
remain effective before picker title/headline composition defaults. No public defaults are declared
inline or on descendants; all defaults are var() consumption fallbacks.

Tokens follow physical DOM inheritance. A field-root token does not cross the Popover/Dialog portal.
Place popup tokens on a shared physical theme/portal-container ancestor, or in the active
desktopPaper/mobilePaper/layout class/style. Field-owner tokens belong on the entry root or its
ancestor. The library does not copy computed variables between these scopes. Native replacements
and both aliases retain their public classes and consumer className, refs and events. Compatibility
data markers remain; structural selectors use semantic constants, while primitive/native state
inputs and existing behavior queries retain their original meaning.
<!-- customization-contract:end -->
