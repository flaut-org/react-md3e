# Skeleton slots

Skeleton exposes one real part: `root` (default `span`). `slots.root` replaces that element;
`slotProps.root` decorates it with native span attributes, generic events, `className`, `style` and
`ref`. Those native props are no longer accepted at the component level. Explicit own props are
`variant`, `animation`, `width`, `height` and `children`, plus `slots`/`slotProps`.

```tsx
<Skeleton
  variant="rounded"
  width="100%"
  height={120}
  slots={{ root: 'div' }}
  slotProps={{
    root: (state) => ({
      'id': 'trip-placeholder',
      'data-animation-kind': state.animation,
      'className': 'trip-placeholder',
      'style': { maxWidth: 480 },
    }),
  }}
/>
```

Root callbacks receive `SkeletonOwnerState`: resolved `variant` (`text` by default), `animation`
(`pulse` by default), current `width`/`height`, and `hasChildren` (`Boolean(children)`, following
MUI's owner-state convention). The callback runs once per render. The compiled root class merges
with consumer classes. Root style merges with width/height defaults, so a root style can intentionally
override sizing. `role="presentation"`, `aria-hidden`, `inert` and the Skeleton data selectors remain
owned by Skeleton. Sizing children remain component-owned and are preserved through root replacement.

Replacement components must forward native props, children and ref to their actual DOM root.
Registered library replacements receive native decorations through the shared slot bridge. Skeleton
also registers its own native root for composition. Slot typing remains based on the default span;
replacement-specific required props and inferred polymorphic refs are not supported. There is no
separate content or wave slot: existing descendants supply size and the wave is a CSS pseudo-element.

Skeleton remains server-compatible: no hooks, client directive or styling runtime is added. Events,
refs and callback slot props need the consumer's appropriate server/client usage; they are not
serializable props to pass across a client boundary. Existing compiled variants, animation,
reduced-motion and forced-colors rules are unchanged. An inert decorative placeholder does not
become an interactive loading control because an event prop was supplied.

## Official counterpart and adaptations

Inspected on 2026-12-03:

- [MUI Skeleton API](https://mui.com/material-ui/api/skeleton/): single root, variant/animation
  choices, sizing children and root ref/component convention.
- [MUI overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/):
  root replacement, slot props, owner-state callbacks and class/style merging.
- [MUI Skeleton source, v7.3.4](https://github.com/mui/material-ui/blob/v7.3.4/packages/mui-material/src/Skeleton/Skeleton.js),
  accessed through its [raw source](https://raw.githubusercontent.com/mui/material-ui/v7.3.4/packages/mui-material/src/Skeleton/Skeleton.js):
  one styled span and `Boolean(children)` owner-state convention. The live API links v9.6.0; that
  current GitHub/raw source was unavailable through the web tool, so current-source parity is
  UNVERIFIED. No source code was copied.

The inspected Skeleton API documents `component`, rather than a component-specific slots table;
this library applies MUI's general root-slot convention to its existing single-root anatomy. It
does not add `component`, `sx`, `.Mui*` classes, theme override machinery or MUI's runtime styling.
Top-level native inheritance is intentionally removed under this library's component API policy.
MD3 does not define a separate Skeleton catalog; tint/corners and decorative accessibility follow
the existing [Skeleton web contract](../components/skeleton.md). No Figma parity is claimed.

## Verification

Pre-test inventory: `test-results/ui-review/all-slots-2026-12-02/skeleton/invariants-2026-12-03.md`.
Colocated source type checks cover own props, default span slot typing and callbacks. Runtime tests
cover SSR, structural semantics, all variants/animations, sizing and style merging, content,
custom/registered roots, event forwarding and ref cleanup. Browser geometry, native intermediate
motion, image inspection, hydration and built RSC/CSS validation require the parent's integration
run and remain UNVERIFIED until that evidence exists. No visual baselines are changed or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `skeletonClasses` from the component's public entry or the package root.

| Key    | Stable class         | Target and purpose                                                           |
| ------ | -------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Skeleton-root` | The component-owned native root; exact forwarding follows the slot contract. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
