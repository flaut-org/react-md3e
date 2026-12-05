# PopoverClose slots

Read 2026-12-03: the official [MUI Button API](https://mui.com/material-ui/api/button/),
[MUI Popover API](https://mui.com/material-ui/api/popover/) and
[structural slot guide](https://mui.com/material-ui/customization/overriding-component-structure/),
reporting Material UI v9.6.0, plus [Base UI Popover Close](https://base-ui.com/react/components/popover#close)
and installed Base UI 1.9.0 Close/useButton source. These MUI references list no separate
PopoverClose component. This is the library's existing Button-based close composition, using
Button's anatomy and MUI's general slot convention.

The API-linked [v9.6.0 Button implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Button/Button.js)
and [Popover implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Popover/Popover.js)
were inaccessible through the documentation tool; inspection of those exact sources is UNVERIFIED.
No MUI source was copied, and no MUI runtime/type dependency is added.

| Slot             | Default            | Purpose                                                                   |
| ---------------- | ------------------ | ------------------------------------------------------------------------- |
| root             | button; a for href | Actual native close control, composed with Base UI Close and Button       |
| startIcon        | span               | Existing decorative leading wrapper, when startIcon is supplied           |
| endIcon          | span               | Existing decorative trailing wrapper, when endIcon is supplied            |
| label            | span               | Existing MD3 content wrapper; an extension beyond MUI's formal Button API |
| loadingIndicator | span               | Existing centered loading wrapper and fallback, while loading             |

`PopoverCloseSlots`, `PopoverCloseSlotProps` and `PopoverCloseOwnerState` expose the same supported
parts and normalized state as Button. Each slot accepts native props or a state callback. The state
contains variant, size, shape, disabled, loading, fullWidth, disableRipple and selected; disabled
reflects the effective primitive restriction, including loading. Callback props resolve through
Button's normal rendering path rather than being passed to native DOM.

Own props are `children`, `component`, `href`, `variant`, `size`, `shape`, `selected`, `startIcon`,
`endIcon`, `loading`, `loadingIndicator`, `fullWidth`, `disabled`, `disableRipple`, `slots` and
`slotProps`. Generic native attributes, `id`, `dir`, raw ARIA/data, `className`, `style`, `ref`, form
attributes and DOM events belong to `slotProps.root`. This intentionally differs from MUI's native
props at the top level. The root slot takes precedence over `component`; nested native prop/ref
types follow the selected component, while arbitrary slot replacements retain default slot types.

```tsx
<PopoverClose
  variant="text"
  startIcon={<DoneIcon />}
  slotProps={{
    root: { 'id': 'done-options', 'aria-describedby': 'done-help' },
    label: (state) => ({ title: state.loading ? 'Working' : 'Finish options' }),
  }}
>
  Done
</PopoverClose>
```

Base UI Close remains the actual close primitive. Its native handlers and refs are routed into the
registered Button root, preserving both consumer handlers and React 19 ref cleanup. Root click
handlers run before the close request; calling `event.preventDefault()` cancels that request.
The parent Popover still owns open/controlled state, dismissal cancellation, transition presence and
focus restoration. Disabled/loading controls cannot activate. Default type is button; a consumer may
explicitly set native form attributes in root slot props. Existing href navigation remains available,
with guarded unavailable link semantics.

Replacement roots must forward native props, children and ref to the semantically matching button
or link. Content, MD3 state/data markers, loading behavior and decorative aria-hidden stay owned by
Button. Classes/styles merge, and no additional host wrapper or stylesheet is introduced. Keep
callback props/events/refs in consumer client code across RSC boundaries; this component retains its
existing client directive for actual interaction, without a styling runtime or mandatory provider.

Popup root/paper/backdrop/transition parts belong to Popover rather than this close control. No inert
transition slot, MUI classes/sx/theme registry, loadingPosition variants, MD2 contained alias or new
popup behavior is introduced. See [Button slots](button.md) and [Popover slots](popover.md) for the
anatomy differences and supported parent slots.

Focused source types and five SSR/adapter tests cover slot forwarding, exact callback counts,
owned contents, unavailable/link/form semantics, consumer-first default-prevention and ref cleanup.
Source SSR uses class stubs and establishes no CSS extraction or visual/motion claim. Actual browser
activation, focus restoration, controlled parent behavior, normal/reduced intermediate motion,
production hydration/RSC, CSS loading, accessibility scans, images and independent QA remain
UNVERIFIED for parent integration. The dated invariant inventory and executed evidence are under
`test-results/ui-review/all-slots-2026-12-02/popover-close/`.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `popoverCloseClasses`, `PopoverCloseClassKey`,
`popoverCloseTokens` and `PopoverCloseTokenKey` from `/popover` or the package root.
Each class is attached to the existing native Button slot alongside its Button class and merged
consumer class, including callback slot props, replacement roots and link/loading branches.

| Key                | Stable class                         | Target and purpose                                                        |
| ------------------ | ------------------------------------ | ------------------------------------------------------------------------- |
| `root`             | `md3e-PopoverClose-root`             | Actual native close control, composed with Base UI Close and Button       |
| `startIcon`        | `md3e-PopoverClose-startIcon`        | Existing decorative leading wrapper, when startIcon is supplied           |
| `endIcon`          | `md3e-PopoverClose-endIcon`          | Existing decorative trailing wrapper, when endIcon is supplied            |
| `label`            | `md3e-PopoverClose-label`            | Existing MD3 content wrapper; an extension beyond MUI's formal Button API |
| `loadingIndicator` | `md3e-PopoverClose-loadingIndicator` | Existing centered loading wrapper and fallback, while loading             |

PopoverClose is a transparent behavior composition with no independent visual skin:
`popoverCloseTokens` is an empty readonly map and `PopoverCloseTokenKey` is `never`. Use
[Button's classes and tokens](button.md#css-customization) for appearance, finite variant/size/shape,
selected/disabled/loading/full-width states, focus and ripple. No duplicate PopoverClose state
classes or unused `--md-comp-popover-close-*` controls are introduced. The built-in loading spinner
is Button-owned and retains `buttonClasses.loadingSpinner` rather than adding a new close slot.

Button tokens inherit physically from the close control or its DOM ancestors; declare them on
`slotProps.root.style`, a class on that root, or the actual portal container/theme ancestor.
A portaled close control does not inherit from an unrelated trigger. No public defaults are
redeclared and no computed styles are copied. [Popover](popover.md#css-customization) separately
owns popup, positioning, backdrop and fallback-dismiss appearance.

Browser/primitive state attributes remain internal CSS inputs, not consumer structural selectors.
Ordinary app-layer or unlayered slot classes override the delegated layered Button skin without
selector repetition or `!important`. Existing native semantics, cancellation, handlers, refs and
client boundaries are unaffected; no extra host wrapper or stylesheet is added.
<!-- customization-contract:end -->
