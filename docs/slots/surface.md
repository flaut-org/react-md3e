# Surface slots

Surface exposes one semantic slot, `root`. Its default is the structural tag selected by `component`
(`div` by default). `slots.root` takes precedence over `component` and supports native tags or custom
components forwarding native props, children and refs. Surface retains its compiled class and required
appearance data on the root. No wrapper, client directive, hook, runtime style insertion or visual
token change is introduced.

Ordinary native `hidden` removes the surface from layout and paint, including when it is a
kept-mounted overlay slot. The surface's default block display does not override that state.
`hidden="until-found"` retains its distinct native find-in-page behavior.

```tsx
<Surface
  component="section"
  color="primaryContainer"
  shape="largeIncreased"
  slotProps={{
    root: (state) => ({
      'id': 'trip-summary',
      'aria-labelledby': 'trip-heading',
      'className': state.clip ? 'clipped-summary' : 'summary',
      'style': { padding: 16 },
    }),
  }}
>
  <h2 id="trip-heading">Trip summary</h2>
</Surface>
```

## Own props and native targets

Own props are `component`, `shape`, `color`, `elevation`, `variant`, `clip`, `children`, `slots` and
`slotProps`. All native attributes, `id`, `dir`, ARIA/data attributes, `className`, `style`, generic
events and `ref` belong to `slotProps.root`. Whole native prop inheritance and top-level native
forwarding are removed. For example, migrate `className="summary"` to
`slotProps={{ root: { className: 'summary' } }}`. TypeScript JSX permits unknown dashed attribute names;
that language behavior does not create a top-level ARIA/data forwarding API.

`SurfaceSlots`, `SurfaceSlotProps`, `SurfaceOwnerState` and `SurfaceProps` are exported from the Surface
entry. `SurfaceProps<C>` and `SurfaceSlotProps<C>` preserve the chosen `component` native attribute,
event and ref types. `slots.root` replacement-specific props/ref types are not inferred; its default
prop contract still follows `component`. Native `component` choices retain the documented structural
tag union; arbitrary custom components use `slots.root`.

`slotProps.root` accepts a static object or a callback resolving once per render. `SurfaceOwnerState`
contains resolved `component`, `shape`, `color`, `elevation`, `variant` and `clip`. Defaults are `div`,
`medium`, `surface`, `0`, `filled` and `false`; `component` describes that own prop, even when
`slots.root` selects a different root. Owner state and slot configuration never reach the native DOM.
Children remain owned by the top-level `children` prop.

Consumer classes merge with the compiled class, and styles/events/refs reach the native root. Required
`data-md3-surface`, shape/color/elevation/variant/clip selectors stay component-owned. Surface is
registered with the internal native-slot bridge so a Dialog/Popover paper slot, a passive parent, or
a Base UI render owner can inject native classes, ARIA, handlers and refs into `slotProps.root` while
preserving Surface own appearance choices and child content. Generic composition merges both refs
with React 19 cleanup and retains primitive identity/ARIA relationships.

Surface remains passive and server-compatible. Native handlers and refs belong in consumer client
code; slot configuration itself does not add a client boundary. Custom roots remain responsible for
valid HTML semantics and forwarding native props/ref to the real element.

## Official counterparts and adaptations

Accessed 2026-12-03:

- [MUI Paper API](https://mui.com/material-ui/api/paper/), current Material UI v9.6.0: the nearest MUI
  surface counterpart has one styled root, a component override and native root ref. Its current API
  has no explicit `slots`/`slotProps` table; Surface applies the general MUI root-slot convention.
- [MUI overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/),
  current Material UI v9.6.0: semantic root replacement, owner-state slot callbacks, class/style
  merging and limits on replacement-specific TypeScript inference.
- The [Surface design contract](../components/surface.md) retains MD3 source URLs and AndroidX revision
  provenance for shape, colors and elevation. No upstream implementation code was copied here.

This is a composition convention adaptation, not MUI Paper prop or DOM compatibility: Surface keeps
MD3 elevation 0–5, filled/outlined variants, named shape/color roles and its RSC/CSS architecture.
MUI's top-level native forwarding, square, sx, classes, 0–24 elevations, elevation variant, theme
provider and `.MuiPaper-*` class contracts are absent. Surface has no interior slot to expose.

## Focused evidence and remaining verification

Pre-test discovery is saved under
`test-results/ui-review/all-slots-2026-12-02/surface/invariants-initial-2026-12-03.md`. Colocated
`surface-slots.types.tsx` checks own-only props, callback state, replacement/native roots, nested native
props/ref typing and component-owned children. `surface-slots.test.mjs` checks SSR anatomy, native
attributes, protected selectors, callback resolution, root replacement and primitive composition.

Focused source checks do not establish browser visual, real input/ref attachment, hydration, forced
colors, RTL, reduced-motion, built package or independent QA claims. Those remain UNVERIFIED until
the parent completes aggregate validation. No Figma parity or visual baseline approval is claimed.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `surfaceClasses` from the component's public entry or the package root.

| Key    | Stable class        | Target and purpose                                                           |
| ------ | ------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Surface-root` | The component-owned native root; exact forwarding follows the slot contract. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
