# Divider slots

Accessed 2026-12-03: [MUI Divider API](https://mui.com/material-ui/api/divider/),
[Divider guidance](https://mui.com/material-ui/react-divider/),
[general slot convention](https://mui.com/material-ui/customization/overriding-component-structure/),
and [current Divider source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Divider/Divider.js).
These are naming/composition references; no MUI implementation was copied.

| Slot   | Default                    | Native-prop target                                                           |
| ------ | -------------------------- | ---------------------------------------------------------------------------- |
| `root` | `hr`, in both orientations | Separator attributes, id, dir, ARIA labels, className, style, events and ref |

Divider's own props are `orientation`, `variant`, `flexItem` and `decorative`, plus `slots` and
`slotProps`. Native HTML inheritance is removed. Divider continues to exclude children and the
`component` prop. `slots.root` selects a replacement tag or a component forwarding native hr props
and ref. `slotProps.root` accepts an object or a callback receiving `DividerOwnerState`, with the
four own props resolved to their defaults. Owner state is never forwarded to the DOM.

```tsx
<Divider
  orientation="vertical"
  flexItem
  slots={{ root: 'div' }}
  slotProps={{
    root: ({ decorative }) => ({
      'id': 'trip-separator',
      'dir': 'rtl',
      'className': 'trip-divider',
      'style': { blockSize: 80 },
      'aria-label': decorative ? undefined : 'Trip sections',
    }),
  }}
/>
```

The component owns `role`, `aria-hidden`, `aria-orientation` and its structural data attributes;
root overrides cannot contradict separator/decorative state or styling selectors. Other native
props reach the root, classes merge, and consumer styles can override presentation. Registered
library roots compose through the shared native-slot bridge. Custom roots must retain valid HTML
and forward their native props/ref. Slot props remain typed for the default hr; replacement-specific
required props and polymorphic ref inference are unsupported.

MUI names an interior `wrapper` for text dividers; this library has no text-divider/children feature,
so it does not advertise an inert wrapper slot. MUI's current Divider API does not list `slots` and
`slotProps`; this API deliberately applies its general slot convention to our existing root.
MUI's absolute positioning, text alignment, `sx`, classes API and MD2 inset dimensions are not added.
The existing MD3 variants, logical 16px insets, one-pixel rule, forced colors and bare default hr
remain unchanged. The component adds no hooks or client boundary. Event handlers, callback refs
and callback slot props must obey the consumer framework's server/client serialization rules.

Focused source types and SSR/event/ref/bridge checks cover the slot contract. The retained pre-test
inventory is `test-results/ui-review/all-slots-2026-12-02/divider/invariants.md`. Real-browser geometry,
image inspection, hydration, package/RSC distribution and aggregate checks are UNVERIFIED until
integration verification; this work does not claim Figma parity.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. The following contract was recorded before the CSS changes on
2026-12-05. Import `dividerClasses`, `DividerClassKey`, `dividerTokens` and `DividerTokenKey` from
the component's public entry or the package root. These are readonly literal maps and finite key types.

Every class is attached to the actual root separator, alongside its private extracted style and any
consumer class. Native, forwarding and registered library replacement roots retain the same classes;
no wrapper is added. State classes reflect resolved props, not user-supplied diagnostic attributes.

| Key          | Stable class              | Target and purpose                                                          |
| ------------ | ------------------------- | --------------------------------------------------------------------------- |
| `root`       | `md3e-Divider-root`       | Every root; native separator attributes, styles, events and ref             |
| `horizontal` | `md3e-Divider-horizontal` | Root when `orientation="horizontal"` (default)                              |
| `vertical`   | `md3e-Divider-vertical`   | Root when `orientation="vertical"`                                          |
| `fullWidth`  | `md3e-Divider-fullWidth`  | Root when `variant="fullWidth"` (default)                                   |
| `inset`      | `md3e-Divider-inset`      | Root when `variant="inset"`                                                 |
| `middle`     | `md3e-Divider-middle`     | Root when `variant="middle"`                                                |
| `flexItem`   | `md3e-Divider-flexItem`   | Root when `flexItem` is true; stretching geometry applies to vertical rules |
| `decorative` | `md3e-Divider-decorative` | Root when `decorative` is true; no visual difference is imposed             |

| Token key   | CSS custom property            | Property, fallback and scope                                                                            |
| ----------- | ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `color`     | `--md-comp-divider-color`      | Root background color; existing `outlineVariant` system color fallback. This existing name is retained. |
| `thickness` | `--md-comp-divider-thickness`  | Root block size horizontally and inline size vertically; `1px` fallback.                                |
| `insetSize` | `--md-comp-divider-inset-size` | Inset/middle margin along the rule's length; `16px` fallback. Unused for `fullWidth`.                   |

All three controls work on the root or a physical DOM ancestor. No public defaults are written
inline or redeclared on descendants. The closest token declaration wins through ordinary inheritance;
native slot styles/classes can also override presentation directly. Dimension token values require
CSS units. A horizontal inset is logical inline-start; middle uses both inline ends. A vertical
inset is block-start; middle uses both block ends. RTL therefore mirrors horizontal start insets.
The vertical `min-block-size: 1em`, definite-height requirement and flexItem stretching are unchanged.
Forced colors intentionally uses `CanvasText` instead of the color token; thickness/insets remain effective.

```tsx
<Divider
  variant="middle"
  slotProps={{
    root: {
      className: 'trip-divider',
      style: { [dividerTokens.color]: '#123456', [dividerTokens.thickness]: '2px' },
    },
  }}
/>
```

Browser/native state inputs remain internal CSS predicates. Compatibility data markers remain in
markup, but library structural styling uses the exported classes. The component adds no client
boundary, hooks, runtime styling or portal. The dated
[pre-test inventory](../../test-results/ui-review/css-customization/divider/invariants-2026-12-05.md)
and [verification report](../../test-results/ui-review/css-customization/divider/report.md) distinguish
source checks from the coordinator's fresh-built browser, image and packaged RSC verification.
<!-- customization-contract:end -->
