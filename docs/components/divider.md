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

See [the accepted CSS contract](../customization.md) for component tokens, the `md3e` layer,
reset ordering and local overrides. The semantic classes below are versioned API; private hashes
and diagnostic data markers are not. Each class targets the corresponding existing native part.

### Divider

Export: `dividerClasses`. [Complete slot and class contract](../slots/divider.md).

| Key    | Stable class        | Target and purpose                                                           |
| ------ | ------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Divider-root` | Separator attributes, id, dir, ARIA labels, className, style, events and ref |

<!-- customization-contract:end -->
