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

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table describes the actual native targets; aliases
share existing elements and add no wrappers.
Import `buttonClasses` from the component's public entry or the package root.

| Key                | Stable class                   | Target and purpose                                                                                                  |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Button-root`             | Native root props; custom button roots stay composed through Base UI. Existing guarded anchor behavior is retained. |
| `startIcon`        | `md3e-Button-startIcon`        | Existing decorative startIcon wrapper; rendered only when startIcon is supplied.                                    |
| `endIcon`          | `md3e-Button-endIcon`          | Existing decorative endIcon wrapper; rendered only when endIcon is supplied.                                        |
| `loadingIndicator` | `md3e-Button-loadingIndicator` | Existing centered loading wrapper; rendered while loading; retains spinner fallback.                                |
| `label`            | `md3e-Button-label`            | Library-specific text wrapper preserving MD3 content layout.                                                        |

`buttonClasses.loadingSpinner` (`md3e-Button-loadingSpinner`) identifies the built-in decorative
spinner, present only when loading without a custom indicator. It is a styling part, not a new slot.

The root respects the native boolean `hidden` attribute, including forwarded non-button hosts.
The browser retains control of `hidden="until-found"`; no additional state class or token is needed.

The native root also carries these render-known state classes:

| Keys                                                                       | Condition                                                                  |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `filled`, `tonal`, `outlined`, `text`, `elevated`                          | The resolved `variant`; exactly one is present.                            |
| `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` | The resolved `size`; exactly one is present.                               |
| `round`, `square`                                                          | The resolved `shape`; exactly one is present.                              |
| `selected`, `unselected`                                                   | `selected === true` / `selected === false`; neither on an ordinary button. |
| `disabled`                                                                 | Activation is unavailable through `disabled` or `loading`.                 |
| `loading`                                                                  | `loading === true`.                                                        |
| `fullWidth`                                                                | `fullWidth === true`.                                                      |

All values follow `md3e-Button-<key>`. Existing diagnostic data markers and native/ARIA semantics
remain in the DOM. Focus, hover, press and reduced/forced-color behavior stay CSS-driven. The private
ripple controller's transient ink marker remains an internal state input, not a styling API.

### Component tokens

Import `buttonTokens` and `ButtonTokenKey` alongside `buttonClasses` and `ButtonClassKey` from
`@flaut-travel/react-md3e/button` or the package root. Token values use `--md-comp-button-<property>`;
the exact strings are exported so consumers need not duplicate them.

| Keys                                                                                                                                                             | Effect and unchanged fallback                                                                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `height`, `minWidth`, `paddingInline`, `contentGap`, `iconSize`, `outlineWidth`                                                                                  | Container/content geometry. Existing per-size MD3 values remain the fallback; minimum width is 48px. The icon token also sizes the built-in loading spinner.                                                    |
| `containerShape`, `squareShape`, `pressedShape`                                                                                                                  | Resting corner override, square/selected corner role, and active corner override. Existing round/selection/size morphs remain the fallback. `pressedShape` takes precedence over `containerShape` while active. |
| `labelFontFamily`, `labelFontSize`, `labelLineHeight`, `labelFontWeight`, `labelLetterSpacing`                                                                   | Typography; existing per-size system-role values remain the fallback.                                                                                                                                           |
| `containerColor`, `labelColor`, `outlineColor`, `elevation`                                                                                                      | General container, foreground, outline and shadow values across variants/states; existing color roles, transparent outline/background and elevation remain the fallback.                                        |
| `focusIndicatorColor`, `focusIndicatorWidth`, `focusIndicatorOffset`                                                                                             | Focus ring; defaults to secondary, 3px and 3px respectively.                                                                                                                                                    |
| `disabledContainerColor`, `disabledLabelColor`, `disabledOutlineColor`                                                                                           | Unavailable-state overrides, then general color tokens, then the existing disabled role/opacity defaults. Text/outlined disabled containers still default to transparent.                                       |
| `tonalContainerColor`, `tonalColor`, `textColor`, `filledUnselectedContainerColor`, `filledUnselectedColor`, `tonalSelectedContainerColor`, `tonalSelectedColor` | Existing variant/selection tokens retain their original names and behavior. An explicitly set specific token takes precedence over its corresponding general color token.                                       |

Public tokens are consumed through CSS fallbacks on the root, never assigned public defaults inline
or on descendants, so declarations on ancestors work as well as root-local declarations. In forced
colors, native system-color treatment intentionally takes precedence over author palette overrides.
`slotProps.<part>.className` remains the independent local override path through CSS layer priority.
<!-- customization-contract:end -->
