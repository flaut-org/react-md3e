# Divider

Native DOM props belong in the relevant `slotProps` entry. See the
[slot API and Material UI compatibility notes](../slots/divider.md) for replacement parts,
owner-state callbacks, native routing and the explicit own-prop contract.

A server-compatible MD3 separator, exported from the root and `/divider`.

```tsx
<Divider variant="middle" />
<Divider orientation="vertical" flexItem />
```

`variant`: `fullWidth` (default), `inset` (16px at the logical start), `middle` (16px on both ends).
`orientation`: `horizontal` (default) or `vertical`. `flexItem` stretches a vertical divider across
its flex row. Without flexItem, give a vertical divider a containing block with a definite height.
Native hr attributes, style and ref are supported through `slotProps.root`. `decorative` removes separator semantics.

The one-pixel rule uses `outlineVariant`; semantic dividers expose `aria-orientation`. No JS or
hydration is required. Forced colors uses CanvasText. Dimensions are web adaptations of the
[MD3 Divider specifications](https://m3.material.io/components/divider/specs).

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Divider

Export: `dividerClasses`. [Authoritative slot and class contract](../slots/divider.md).

| Key          | Stable class              | Target, state or fallback                                                   |
| ------------ | ------------------------- | --------------------------------------------------------------------------- |
| `root`       | `md3e-Divider-root`       | Every root; native separator attributes, styles, events and ref             |
| `horizontal` | `md3e-Divider-horizontal` | Root when `orientation="horizontal"` (default)                              |
| `vertical`   | `md3e-Divider-vertical`   | Root when `orientation="vertical"`                                          |
| `fullWidth`  | `md3e-Divider-fullWidth`  | Root when `variant="fullWidth"` (default)                                   |
| `inset`      | `md3e-Divider-inset`      | Root when `variant="inset"`                                                 |
| `middle`     | `md3e-Divider-middle`     | Root when `variant="middle"`                                                |
| `flexItem`   | `md3e-Divider-flexItem`   | Root when `flexItem` is true; stretching geometry applies to vertical rules |
| `decorative` | `md3e-Divider-decorative` | Root when `decorative` is true; no visual difference is imposed             |

Export: `dividerTokens`.

| Key         | CSS custom property            | Target, state or fallback                                                                               |
| ----------- | ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `color`     | `--md-comp-divider-color`      | Root background color; existing `outlineVariant` system color fallback. This existing name is retained. |
| `thickness` | `--md-comp-divider-thickness`  | Root block size horizontally and inline size vertically; `1px` fallback.                                |
| `insetSize` | `--md-comp-divider-inset-size` | Inset/middle margin along the rule's length; `16px` fallback. Unused for `fullWidth`.                   |

<!-- customization-contract:end -->
