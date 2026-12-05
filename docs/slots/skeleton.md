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
tokens and stable semantic classes. Import `skeletonClasses`, `SkeletonClassKey`, `skeletonTokens`
and `SkeletonTokenKey` from `/skeleton` or the package root. Both maps are plain readonly constants.
These classes merge with the compiled and consumer classes on the actual native root, including
replacement and registered library roots; no extra native element is added.

| Key            | Stable class                 | Target and condition                                                      |
| -------------- | ---------------------------- | ------------------------------------------------------------------------- |
| `root`         | `md3e-Skeleton-root`         | Every native root.                                                        |
| `text`         | `md3e-Skeleton-text`         | Root with `variant="text"` (the default).                                 |
| `rectangular`  | `md3e-Skeleton-rectangular`  | Root with `variant="rectangular"`.                                        |
| `rounded`      | `md3e-Skeleton-rounded`      | Root with `variant="rounded"`.                                            |
| `circular`     | `md3e-Skeleton-circular`     | Root with `variant="circular"`.                                           |
| `pulse`        | `md3e-Skeleton-pulse`        | Root with `animation="pulse"` (the default).                              |
| `wave`         | `md3e-Skeleton-wave`         | Root with `animation="wave"`; its `::after` paints the wave.              |
| `withChildren` | `md3e-Skeleton-withChildren` | Root when `Boolean(children)` is true, matching `ownerState.hasChildren`. |

`animation={false}` emits neither animation class. `withChildren` describes React owner state, not
DOM child geometry: `0` is false, a text child is true, and fragments/custom components can render
different native shapes. CSS still detects actual direct element children to hide their paint and
infer block size; it does not use the class as a substitute for native child presence.
Compatibility data markers remain, but library variant and animation selectors use the stable classes.

| Token key           | CSS custom property                     | Consumed property and existing fallback                                                                                                                                      |
| ------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`    | `--md-comp-skeleton-container-color`    | Root `background-color`; `onSurface` mixed at 12% with transparent.                                                                                                          |
| `borderRadius`      | `--md-comp-skeleton-border-radius`      | Root `border-radius` in every variant; rectangular `0px`, text `--md-sys-shape-corner-extra-small` / `4px`, rounded `--md-sys-shape-corner-medium` / `12px`, circular `50%`. |
| `blockSize`         | `--md-comp-skeleton-block-size`         | Root `block-size`; `1em`, or `auto` when an actual direct element child supplies size.                                                                                       |
| `waveColor`         | `--md-comp-skeleton-wave-color`         | The middle color stop of the wave pseudo-element gradient; `onSurface` mixed at 8% with transparent.                                                                         |
| `animationDuration` | `--md-comp-skeleton-animation-duration` | Pulse and wave cycle duration; `1.8s`, preserving their existing easing and trajectories.                                                                                    |

Declare tokens on `slotProps.root.style`, a root class, or a physical DOM ancestor. Root defaults are
CSS `var()` fallbacks, not inline assignments or public defaults on descendants; the wave inherits
its controls from the root. A general radius applies to all variants, and block size remains effective
when direct element children infer the default size. Explicit `width`/`height` and native slot style
retain their existing inline precedence. Dimensions require CSS units. Animation tokens do not enable
motion when `animation={false}` or reduced motion disables it. Forced colors retains the Canvas fill
and GrayText boundary rather than promising an arbitrary tint override in that accessibility mode.

```tsx
<Skeleton
  variant="rounded"
  animation="wave"
  slotProps={{
    root: {
      className: 'trip-placeholder',
      style: { [skeletonTokens.blockSize]: '6rem', [skeletonTokens.borderRadius]: '20px' },
    },
  }}
/>
```

One ordinary consumer root class can override library skin through the documented `md3e` cascade
layer; pseudo-element overrides can use `.trip-placeholder::after` or the exported wave class.
Reduced motion, forced colors, inertness, hidden accessibility semantics and the server boundary
remain unchanged. The independent CSS pre-test inventory and scoped execution report are retained
under `test-results/ui-review/css-customization/skeleton/`; fresh-built browser/integration and
independent QA remain the parent's responsibility, not a source-check claim.
<!-- customization-contract:end -->
