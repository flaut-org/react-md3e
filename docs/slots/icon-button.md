# IconButton slots

Accessed 2026-12-03:

- [Official Material UI IconButton API](https://mui.com/material-ui/api/icon-button/).
- [Material UI 9.6.0 IconButton source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/IconButton/IconButton.js)
  and [current master source](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/IconButton/IconButton.js).
- [Base UI Button 1.9.0](https://base-ui.com/react/components/button).
- [WAI-ARIA button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/).

Only MUI's `root` part applies to this component's current anatomy. MUI's `loadingIndicator` and
`loadingWrapper` accompany a loading feature that this IconButton does not implement; there are no
inert loading slots. The MD3 visual container, icon wrapper and ripple surface remain private.
No MUI source is copied, no `.Mui*` classes are generated, and MUI's MD2 dimensions, size values,
negative-margin edge behavior and ButtonBase/native prop inheritance are not compatibility promises.

| Slot   | Default                           | Props / behavior                                                                                                                        |
| ------ | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `root` | Base UI Button rendering `button` | Native button props, data attributes, class/style, events, ref, and required accessible name. Replaced with Base UI render composition. |

```tsx
<IconButton
  variant="tonal"
  selected={favorite}
  slots={{ root: CustomButton }}
  slotProps={{
    root: (state) => ({
      'aria-label': 'Favorite',
      'className': state.selected ? 'selected-action' : 'action',
      'onClick': () => setFavorite(!favorite),
      'ref': buttonRef,
    }),
  }}
>
  <FavoriteIcon />
</IconButton>
```

`slotProps` and its named `root` entry are required. Both a static object and an owner-state callback
must provide `aria-label` or `aria-labelledby`; resolved values are also checked for nonempty text
at runtime. `aria-labelledby` must reference existing meaningful text. Children stay decorative.

Own props are `children`, `variant`, `size`, `shape`, `width`, `selected`, `disabled`, `disableRipple`,
`slots`, and `slotProps`. Every native decoration goes to `slotProps.root`: accessible name and other
ARIA attributes, `id`, `dir`, `type`, `name`, `value`, `form`, `className`, `style`, events and ref.
The default native `type` stays `button`; use `slotProps.root.type="submit"` for form submission.

Owner state contains resolved `variant`, `size`, `shape`, `width`, `disabled`, `disableRipple`, and
the current optional `selected`. A root callback resolves once per render. Classes and styles merge;
consumer event handlers compose before internal ripple handlers. Selected/disabled semantics, button
role and required visual data attributes remain component-owned even if slot props conflict.

Custom roots must forward native props and ref to their actual control and retain supplied children.
A forwarding native button preserves the existing native disabled visuals and form behavior. Other
intrinsic tags use Base UI's nonnative button behavior; anchor navigation is not an IconButton feature.
Default slot prop types describe a button; replacing the root does not introduce unrestricted props
or promise a different ref type. Registered own-prop-only library replacements receive native props
through the internal slot bridge. The bridge also routes primitive-injected native decorations into
IconButton's root while retaining its own size/variant and translating injected `aria-pressed` to
the controlled `selected` state.

The existing client boundary, precompiled CSS, decorative anatomy and ripple measurement surface are
preserved. No new animation or styling runtime is added. See [the existing design adaptations](../components/icon-button.md)
for MD3 dimensions and token sources; fresh Figma parity is not claimed.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `iconButtonClasses` from the component's public entry or the package root.

| Key    | Stable class           | Target and purpose                                                                                                                      |
| ------ | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-IconButton-root` | Native button props, data attributes, class/style, events, ref, and required accessible name. Replaced with Base UI render composition. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
