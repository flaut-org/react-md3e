# Shape slots

Shape exposes its one actual wrapper as `root`, a `div` by default. `slots.root` accepts a native
tag or custom component forwarding native props, children and ref. It adds no wrapper or interior
part. Existing compiled masks, morphing CSS, size/color choices and server compatibility remain.

```tsx
<Shape
  variant="flower"
  color="tertiaryContainer"
  slots={{ root: 'span' }}
  slotProps={{
    root: (state) => ({
      'aria-label': 'Mountain lake illustration',
      'className': `illustration-${state.size}`,
      'style': { width: 160, height: 160 },
    }),
  }}
>
  <img src="/lake.jpg" alt="" />
</Shape>
```

## Own props and native target

Own props are `variant`, `morph`, `size`, `color`, `children`, `slots` and `slotProps`. Native
attributes, raw ARIA/data attributes, `id`, `dir`, `className`, `style`, generic events and `ref`
belong to `slotProps.root`. For example, move `aria-label="Lake illustration"` to
`slotProps={{ root: { 'aria-label': 'Lake illustration' } }}`. There is no whole native-prop
inheritance or top-level native forwarding. TypeScript JSX permits unknown dashed names, which
does not create a supported top-level ARIA/data API.

`ShapeSlots`, `ShapeSlotProps` and `ShapeOwnerState` are exported with the existing Shape types.
The root props are typed to the default `div`; custom replacement-specific props/ref types are
not inferred. Children and inner HTML are excluded from root slot props: content belongs to
Shape's `children` prop.

A root slot can be a static object or a callback, resolved once per render. `ShapeOwnerState`
contains resolved `variant`, `morph`, `size` and `color`, defaulting to `cookie9Sided`, `true`,
`medium` and `primaryContainer`. Owner state and slot configuration do not reach native DOM.
Consumer classes merge with the extracted class; styles, events and refs reach the selected
root. Required shape, variant, morph, size and color data selectors remain component-owned.

Shape preserves automatic semantics. A nonblank `aria-label` or `aria-labelledby` on the root
makes the wrapper `role="img"`; unnamed shapes have no role and are hidden by default. An explicit
root `aria-hidden` retains its previous override behavior. Root `role` cannot override Shape's
decision. No new `decorative` prop or behavior is introduced. Supply a concise meaningful name
for illustrations and empty alt text on child images when the wrapper provides that name.

Shape is registered with the shared native-slot bridge, supporting native decorations injected
by passive slot owners or primitive render composition and registered own-prop-only replacement
components. The bridge preserves both refs and their React 19 cleanup. Shape remains passive and
server-compatible; native event handlers and refs belong in consumer client code. Custom roots
must choose valid noninteractive semantics and forward props/ref/content to the actual element.

## Official sources and adaptations

Accessed 2026-12-03:

- [MUI SvgIcon API](https://mui.com/material-ui/api/svg-icon/) and
  [current SvgIcon source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/SvgIcon/SvgIcon.js):
  nearest single-root decorative/named-image pattern. Shape is an HTML mask wrapper with no SVG,
  path or title part to expose. No upstream source was copied.
- [MUI Box API](https://mui.com/material-ui/api/box/): nearest passive root replacement convention.
- [MUI component structure](https://mui.com/material-ui/customization/overriding-component-structure/),
  current Material UI v9.6.0: semantic root replacement, owner-state callbacks, merged classes/styles
  and limits on custom-slot type inference. Shape adapts these general slot conventions rather
  than claiming a direct MUI decorative MaterialShapes counterpart.
- [Shape design contract](../components/shape.md) retains exact MD3 and pinned AndroidX contour
  provenance. The [MaterialShapes reference](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes)
  was also accessible; no Figma parity was verified.

Shape does not implement MUI SvgIcon/Box props, top-level native forwarding, SVG viewBox/titleAccess,
sx, classes, theme-provider behavior or `.Mui*` DOM/class compatibility. There is only one real
slot; consumer visual children do not create additional owned image/icon slots.

## Evidence and limits

Pre-test discovery is saved at
`test-results/ui-review/all-slots-2026-12-02/shape/invariants-initial-2026-12-03.md`.
Colocated source type checks cover own props, root native props/ref, callbacks and excluded content.
`shape-slots.test.mjs` covers SSR anatomy/selectors/content, names/decorative defaults, callbacks,
root replacement, event/ref forwarding and registered composition. No styles or geometry generator
was changed. Source checks do not establish browser visual/input, actual DOM ref attachment,
hydration/RSC distribution, motion/reduced-motion, forced-colors, RTL or independent QA claims;
these remain UNVERIFIED pending aggregate validation. No visual baselines were updated or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `shapeClasses` from the component's public entry or the package root.

| Key    | Stable class      | Target and purpose                                                           |
| ------ | ----------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Shape-root` | The component-owned native root; exact forwarding follows the slot contract. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
