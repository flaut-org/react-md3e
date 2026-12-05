# Link slots

Link has one semantic slot, `root`. It defaults to `a`; `component` changes the native/custom root
and its prop types, while `slots.root` takes precedence over the rendered root without changing
those types. A replacement forwards native attributes, children, compiled classes and ref.

Own props are `component`, `underline`, `variant`, `emphasized`, `color`, `align`, `noWrap`,
`children`, `slots` and `slotProps`. Native navigation attributes, generic DOM events, raw ARIA/data
attributes, `className`, `style` and `ref` belong in `slotProps.root`. Top-level native prop forwarding
is deliberately absent. Children and dangerouslySetInnerHTML are excluded from native slot props.

```tsx
<Link
  underline="hover"
  slotProps={{
    root: (state) => ({
      'href': '/destinations',
      'className': state.underline === 'hover' ? 'navigation-link' : undefined,
      'aria-describedby': 'destination-help',
    }),
  }}
>
  Explore destinations
</Link>
```

`LinkProps<C>` and `LinkSlotProps<C>` preserve native/custom attributes, events and ref types.
Required custom props must appear inside `slotProps.root`; the containing objects become required
when the custom component has required native props. `slots.root` alone retains the default anchor
types; select `component` to configure custom root types.

`LinkOwnerState` includes resolved `component`, `underline`, `variant`, `emphasized`, `color`, `align`
and `noWrap`. Their defaults are `a`, `always`, `inherit`, false, `primary`, `inherit` and false.
Callbacks resolve once per Link render and are not forwarded to the DOM. The state describes the
own `component` even when `slots.root` replaces it.

Classes merge with the Link and Typography compiled classes. Link owns `data-md3-link` and
`data-underline`; Typography owns its typography selectors. The private composition registration
lets other library primitives inject native classes, events, ARIA relationships and refs into
Link's root while preserving consumer handlers and React 19 ref cleanup.

```tsx
<Link component="button" slotProps={{ root: { disabled: unavailable, onClick: showDetails } }}>
  Show route details
</Link>
```

Static Link remains server-compatible; native anchor navigation requires no JavaScript. Function
props/ref callbacks and custom client adapters still follow React serialization boundaries.

## Official counterpart and differences

The [MUI Link API](https://mui.com/material-ui/api/link/) (v9.6.0, accessed 2026-12-04) supplies the
familiar naming/defaults. Its API does not currently expose a Link slots pair; this library applies
the repository's uniform native slot contract. Native props therefore move from MUI's top level
into the root slot. MD3 typography roles, named colors and separate emphasis follow Typography.
MUI's MD2 aliases, Emotion sx/classes and `.MuiLink-*` contract are absent. No upstream implementation
code was copied. See [Link](../components/link.md) for Material source provenance, native semantics
and verification limits.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import readonly `linkClasses` / `LinkClassKey` and
`linkTokens` / `LinkTokenKey` from `/link` or the package root. Every class below targets the same
native root, including custom routing roots and `slots.root` replacements; no wrapper is added.

| Key               | Stable class                | Target and purpose                        |
| ----------------- | --------------------------- | ----------------------------------------- |
| `root`            | `md3e-Link-root`            | Always on the native root.                |
| `underlineAlways` | `md3e-Link-underlineAlways` | Root when `underline="always"` (default). |
| `underlineHover`  | `md3e-Link-underlineHover`  | Root when `underline="hover"`.            |
| `underlineNone`   | `md3e-Link-underlineNone`   | Root when `underline="none"`.             |

The composed native root also carries Typography's documented classes and consumes its font and
alignment tokens. Underline-hover activation, keyboard focus, native button disabled state and
forced colors remain CSS-driven, without new hooks or styling state. Compatibility `data-md3-link`
and `data-underline` attributes remain in markup but are not the structural styling API.

### Tokens

All tokens inherit from a root or ancestor; Link never writes their defaults into native `style`
or redeclares them on descendants. Each key below maps to the exact property shown.

| Key                  | CSS custom property                   | Default/fallback behavior                                                                    |
| -------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------- |
| `color`              | `--md-comp-link-color`                | Typography's `color` token, then the selected theme color role; `color="inherit"` inherits.  |
| `underlineColor`     | `--md-comp-link-underline-color`      | `currentColor`, including hover/focus activation.                                            |
| `underlineThickness` | `--md-comp-link-underline-thickness`  | `from-font`, including hover/focus activation.                                               |
| `underlineOffset`    | `--md-comp-link-underline-offset`     | `0.15em`, including hover/focus activation.                                                  |
| `focusOutlineColor`  | `--md-comp-link-focus-outline-color`  | Theme secondary color.                                                                       |
| `focusOutlineWidth`  | `--md-comp-link-focus-outline-width`  | `3px`; supply an explicit CSS length.                                                        |
| `focusOutlineOffset` | `--md-comp-link-focus-outline-offset` | `3px`; supply an explicit CSS length.                                                        |
| `disabledColor`      | `--md-comp-link-disabled-color`       | General Link `color` token, then theme on-surface color. Applies only to native `:disabled`. |
| `disabledOpacity`    | `--md-comp-link-disabled-opacity`     | `0.38`. Applies only to native `:disabled`.                                                  |

The general `color` control remains effective for every selected role, inherited color, underline
mode and native disabled button unless `disabledColor` overrides it. Without Link-specific color
tokens, all prior Typography color defaults and the native disabled-button on-surface default remain
unchanged. Forced-colors mode intentionally uses native `LinkText`, `ButtonText`, `GrayText` and
`Highlight` in place of author color tokens; disabled opacity becomes `1` to preserve legibility.
Underline tokens alter its appearance, not whether the chosen mode displays it. Use an ordinary
`slotProps.root.className` for local CSS property overrides in the app layer or unlayered CSS.
<!-- customization-contract:end -->
