# Button slots

Sources checked 2026-12-02:

- https://mui.com/material-ui/api/button/
- https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/Button.js
- https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/Button.d.ts
- https://mui.com/material-ui/customization/overriding-component-structure/

MUI's current Button API exposes `component`, `startIcon`, `endIcon` and `loadingIndicator` rather
than a public Button `slots`/`slotProps` API. This implementation makes those existing anatomy parts
available using MUI's semantic source names and general slot composition convention. No MUI source
was copied and there is no MUI runtime/type dependency.

| Slot             | Default             | Contract                                                                                                            |
| ---------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------- |
| root             | button; a with href | Native root props; custom button roots stay composed through Base UI. Existing guarded anchor behavior is retained. |
| startIcon        | span                | Existing decorative startIcon wrapper; rendered only when startIcon is supplied.                                    |
| endIcon          | span                | Existing decorative endIcon wrapper; rendered only when endIcon is supplied.                                        |
| loadingIndicator | span                | Existing centered loading wrapper; rendered while loading; retains spinner fallback.                                |
| label            | span                | Library-specific text wrapper preserving MD3 content layout.                                                        |

Every slot accepts static native props or a callback of `ButtonOwnerState`, containing resolved
variant, size, shape, disabled, loading, fullWidth, disableRipple and selected. Component-owned
children and raw HTML are excluded from slot props. Native attributes, styles, DOM event handlers,
form attributes and refs belong in `slotProps.root`; they are not exposed on Button's top level.
The intentional navigation prop `href` remains component-owned. Classes/styles merge with defaults,
event handlers compose, and the root-slot ref preserves React 19 cleanup.
`slots.root` takes precedence over `component`. Native props remain typed
for the selected component/default slot; custom components must forward props/ref.

Required MD3 data markers, toggle/loading state, unavailable behavior and decorative aria-hidden
remain component-owned. Styling alone introduces no additional client entry; Button retains its
existing interactive client boundary and automatic CSS dependency graph.

This own-prop-only top level intentionally differs from MUI's native root forwarding, as required
by the package's slot migration contract. Migrate `onClick`, `className`, `style`, `ref`, `type`,
`target`, `rel`, ARIA/data and form attributes into `slotProps.root`.

`loadingWrapper` and `loadingIconPlaceholder` from MUI's CSS anatomy are absent because this MD3
implementation has a centered indicator and does not implement MUI loadingPosition modes. No new
default wrappers are inserted merely to expose inert customization points. Ripple is private.
MD3 variants/sizes remain native; there is no contained alias or MUI styling runtime.

```tsx
<Button
  startIcon={<AddIcon />}
  slotProps={{
    root: { className: 'checkout-action' },
    startIcon: { className: 'checkout-icon' },
    label: (state) => ({ title: state.loading ? 'Working' : 'Continue' }),
  }}
>
  Continue
</Button>
```
