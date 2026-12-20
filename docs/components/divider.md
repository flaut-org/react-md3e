# Divider

`Divider` separates content with a horizontal or vertical rule. Import it from the package root or `/divider`.
It renders a native `hr` on the server without hydration.

```tsx
<>
  <Divider variant="middle" />
  <Divider orientation="vertical" flexItem />
</>
```

The default divider is horizontal and spans the available width. Set `variant` to `inset` for a 16px
gap at the logical start or `middle` for a 16px gap at each end. Use `fullWidth` to remove both gaps.

Set `orientation="vertical"` for a vertical rule. In a flex row, add `flexItem` to stretch the rule
to the row height. Otherwise, give the containing block a definite height.

The root exposes `role="separator"` and `aria-orientation`. Set `decorative` to hide the rule from
assistive technology. Pass native attributes, styles, and the ref through `slotProps.root`.
See [Divider slots](../slots/divider.md) for root replacement.

The 1px rule uses `outlineVariant` or `CanvasText` in forced colors. Dimensions follow the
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
