# Button slots

The root is a button unless you supply `href` or change the root component.
Use `slotProps.root` for `onClick`, `className`, `style`, `ref`, `type`, `target`, `rel`, ARIA attributes, and form attributes.
Keep `href` and the appearance props on Button.

| Slot               | Default         | Target                                                                            |
| ------------------ | --------------- | --------------------------------------------------------------------------------- |
| `root`             | `button` or `a` | Base UI button or navigation link. A disabled or loading link has no `href`.      |
| `startIcon`        | `span`          | Decorative wrapper for a supplied `startIcon`.                                    |
| `endIcon`          | `span`          | Decorative wrapper for a supplied `endIcon`.                                      |
| `loadingIndicator` | `span`          | Centered indicator while loading. An omitted indicator uses the built-in spinner. |
| `label`            | `span`          | Label content.                                                                    |

Every slot accepts an object or a callback. `ButtonOwnerState` provides `variant`, `size`, `shape`, `disabled`,
`loading`, `fullWidth`, `disableRipple`, and `selected`. The button controls its children, toggle state, busy state,
activation, and decorative `aria-hidden` markers. Classes and styles merge. Event handlers compose.
The root ref supports React 19 cleanup.

`slots.root` overrides `component` without changing the inferred prop types.
Custom roots must forward the native props, children, and ref.

The root uses the size's standard height as a minimum. The label wraps when the action cannot
fit on one line. Keep the label in the flex layout so the root can grow with its content.
See [constrained labels](../components/button.md#constrained-labels).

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

## MUI compatibility

The [MUI Button API](https://mui.com/material-ui/api/button/) reviewed on 2026-12-02 exposes `component`,
`startIcon`, `endIcon`, and `loadingIndicator` but no public slot map.
The [Button source](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/Button.js)
and [type declarations](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/Button.d.ts)
informed the names. This package follows the [MUI slot convention](https://mui.com/material-ui/customization/overriding-component-structure/)
without copying MUI code or importing MUI types. The centered indicator does not use `loadingPosition`,
`loadingWrapper`, or `loadingIconPlaceholder`. The ripple is private.
The [MD3 variants](../components/button.md) do not include `contained`.

<!-- customization-contract:start -->

## CSS customization

See the [customization contract](../customization.md) for layer order and token inheritance.
Import `buttonClasses` from the component's public entry or the package root.

| Key                | Stable class                   | Target and purpose                                                                                |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Button-root`             | Button or anchor, including a custom root.                                                        |
| `startIcon`        | `md3e-Button-startIcon`        | Decorative wrapper when `startIcon` is set.                                                       |
| `endIcon`          | `md3e-Button-endIcon`          | Decorative wrapper when `endIcon` is set.                                                         |
| `loadingIndicator` | `md3e-Button-loadingIndicator` | Centered wrapper while loading.                                                                   |
| `label`            | `md3e-Button-label`            | Label wrapper.                                                                                    |
| `loadingSpinner`   | `md3e-Button-loadingSpinner`   | Built-in decorative spinner when no custom indicator is supplied. This is not a replacement slot. |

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
