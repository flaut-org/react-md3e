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
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `dividerClasses` from the component's public entry or the package root.

| Key    | Stable class        | Target and purpose                                                           |
| ------ | ------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Divider-root` | Separator attributes, id, dir, ARIA labels, className, style, events and ref |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
