# Card slots

Card exposes one semantic `root` slot on its actual Surface element. The default tag follows
`component` (`div` by default); `slots.root` takes precedence. CardContent, CardActions, CardMedia
and CardActionArea remain independent public composition parts supplied through children, rather
than implicit interior wrappers. Their own slot contracts are documented separately.

```tsx
<Card
  component="article"
  variant="elevated"
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ variant, dragged }) => ({
      'id': 'trip-card',
      'aria-labelledby': 'trip-heading',
      'className': `trip-card-${variant}`,
      'data-dragging': dragged,
      'style': { padding: 16 },
    }),
  }}
>
  <h2 id="trip-heading">Mountain escape</h2>
</Card>
```

Own props are `component`, `variant`, `shape`, `dragged`, `children`, `slots` and `slotProps`.
Native attributes, ARIA/data attributes, `id`, `dir`, generic DOM events, `className`, `style` and
`ref` belong in `slotProps.root`. Card does not inherit the whole native element prop interface.
Card retains control of color/elevation/clipping through its MD3 variant; use Surface when these
need independent control.

`CardSlots`, `CardSlotProps` and `CardOwnerState` describe the slot API. `CardProps<C>` and
`CardSlotProps<C>` retain native event/ref types for the selected structural `component`, following
Surface's existing native tag union. A `slots.root` replacement retains that default prop contract;
its extra required props and polymorphic ref types are not inferred. Consumer adapters must forward
native props, children and ref to the actual element.

The root callback resolves once per render with `{ component, variant, shape, dragged }`. Defaults
are `{ component: 'div', variant: 'filled', shape: 'medium', dragged: false }`. It receives Card's
`elevated` variant rather than Surface's underlying `filled` presentation. Owner state and slot
configuration never become DOM attributes. Children and raw HTML are excluded from slot props.

Card classes merge with root classes, while native styles/events/ref flow through Surface to the
same node. Required Card and Surface data selectors stay component-owned. Default filled/elevated/
outlined color and elevation, clipping, medium shape, controlled dragged appearance and default DOM
remain unchanged. Root replacement must preserve valid HTML and can deliberately alter appearance;
its own styles are the replacement author's responsibility.

Card is registered with the private native-slot composition bridge. A primitive or passive parent
can inject native decorations into its root while retaining the Card own API, child content,
consumer-first handler composition and both React 19 ref cleanup functions. Registered strict
own-prop-only root replacements receive native decorations through their own registered target.

No hook, client directive, event controller or runtime styling system is added. Static Card remains
RSC-compatible; native handlers and callback refs belong in consumer client code. Slot callbacks do
not use hooks, but functions must still respect server/client serialization boundaries.

## Official counterparts and adaptations

Accessed 2026-12-03:

- [MUI Card API](https://mui.com/material-ui/api/card/), reporting Material UI v9.6.0, describes a
  root part with Paper inheritance. It has no explicit interior slot table. This migration applies
  MUI's general root-slot convention to the existing Card container.
- [MUI structural customization](https://mui.com/material-ui/customization/overriding-component-structure/)
  guides replacement naming, slot callbacks and default-element prop typing. This package's explicit
  own-prop-only policy intentionally replaces MUI's additional top-level native forwarding.
- The API's exact linked [v9.6.0 Card implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Card/Card.js)
  and [versioned types](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Card/Card.d.ts)
  were requested but unavailable through the source browser. Implementation-source inspection is
  UNVERIFIED; no upstream code was copied and no source-level parity is claimed.
- [The Card design contract](../components/card.md) retains official MD3 sources, exact AndroidX
  revisions and the web adaptations for variant/state appearance and independent actions.

MUI `raised`, Paper elevation variants, `sx`, theme overrides, `.MuiCard-*` selectors and identical
DOM are outside this API. No action, content or media feature is invented solely to add a slot.

## Focused evidence

Initial discovery is retained in
`test-results/ui-review/all-slots-2026-12-02/card/invariants-initial-2026-12-03.md`.
Source type tests cover own-prop exclusion, callback state, replacement names and native ref typing.
Five focused source SSR/runtime tests cover one-root variant composition, native attributes,
protected selectors, replacement/child ordering, callbacks and composed handlers/ref cleanup.
Their source bundle substitutes class-name strings for style modules and does not establish CSS
extraction or visual conformance. Production builds, hydration, real browser input/image/motion,
forced colors, RTL and independent QA remain UNVERIFIED pending parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `cardClasses` from the component's public entry or the package root.

| Key    | Stable class     | Target and purpose                                                           |
| ------ | ---------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Card-root` | The component-owned native root; exact forwarding follows the slot contract. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
