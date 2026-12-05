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

Consumer classes merge with the compiled and stable semantic classes, and styles/events/refs reach
the native root. Diagnostic `data-md3-surface`, shape/color/elevation/variant/clip markers stay
component-owned for compatibility; library appearance selectors use semantic class constants. Surface is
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

Import `surfaceClasses` / `SurfaceClassKey` and `surfaceTokens` / `SurfaceTokenKey` from `/surface`
or the package root. Every class is attached to the existing native root, including polymorphic
and replacement roots; no wrappers or client behavior are introduced. Diagnostic data markers
remain for compatibility but own styling selectors use class constants. Native `[hidden]` keeps
its normal removal behavior, including the distinct `until-found` exception.

| Key                            | Stable class                                | Target and condition                                                                |
| ------------------------------ | ------------------------------------------- | ----------------------------------------------------------------------------------- |
| `root`                         | `md3e-Surface-root`                         | Native root; retains the structural tag and consumer class.                         |
| `shapeNone`                    | `md3e-Surface-shapeNone`                    | Root when shape=none.                                                               |
| `shapeExtraSmall`              | `md3e-Surface-shapeExtraSmall`              | Root when shape=extraSmall.                                                         |
| `shapeSmall`                   | `md3e-Surface-shapeSmall`                   | Root when shape=small.                                                              |
| `shapeMedium`                  | `md3e-Surface-shapeMedium`                  | Root when shape=medium.                                                             |
| `shapeLarge`                   | `md3e-Surface-shapeLarge`                   | Root when shape=large.                                                              |
| `shapeLargeIncreased`          | `md3e-Surface-shapeLargeIncreased`          | Root when shape=largeIncreased.                                                     |
| `shapeExtraLarge`              | `md3e-Surface-shapeExtraLarge`              | Root when shape=extraLarge.                                                         |
| `shapeExtraLargeIncreased`     | `md3e-Surface-shapeExtraLargeIncreased`     | Root when shape=extraLargeIncreased.                                                |
| `shapeExtraExtraLarge`         | `md3e-Surface-shapeExtraExtraLarge`         | Root when shape=extraExtraLarge.                                                    |
| `shapeFull`                    | `md3e-Surface-shapeFull`                    | Root when shape=full.                                                               |
| `colorSurface`                 | `md3e-Surface-colorSurface`                 | Root when color=surface; pairs container and content system colors.                 |
| `colorSurfaceDim`              | `md3e-Surface-colorSurfaceDim`              | Root when color=surfaceDim; pairs container and content system colors.              |
| `colorSurfaceBright`           | `md3e-Surface-colorSurfaceBright`           | Root when color=surfaceBright; pairs container and content system colors.           |
| `colorSurfaceContainerLowest`  | `md3e-Surface-colorSurfaceContainerLowest`  | Root when color=surfaceContainerLowest; pairs container and content system colors.  |
| `colorSurfaceContainerLow`     | `md3e-Surface-colorSurfaceContainerLow`     | Root when color=surfaceContainerLow; pairs container and content system colors.     |
| `colorSurfaceContainer`        | `md3e-Surface-colorSurfaceContainer`        | Root when color=surfaceContainer; pairs container and content system colors.        |
| `colorSurfaceContainerHigh`    | `md3e-Surface-colorSurfaceContainerHigh`    | Root when color=surfaceContainerHigh; pairs container and content system colors.    |
| `colorSurfaceContainerHighest` | `md3e-Surface-colorSurfaceContainerHighest` | Root when color=surfaceContainerHighest; pairs container and content system colors. |
| `colorInverseSurface`          | `md3e-Surface-colorInverseSurface`          | Root when color=inverseSurface; pairs container and content system colors.          |
| `colorPrimary`                 | `md3e-Surface-colorPrimary`                 | Root when color=primary; pairs container and content system colors.                 |
| `colorPrimaryContainer`        | `md3e-Surface-colorPrimaryContainer`        | Root when color=primaryContainer; pairs container and content system colors.        |
| `colorSecondary`               | `md3e-Surface-colorSecondary`               | Root when color=secondary; pairs container and content system colors.               |
| `colorSecondaryContainer`      | `md3e-Surface-colorSecondaryContainer`      | Root when color=secondaryContainer; pairs container and content system colors.      |
| `colorTertiary`                | `md3e-Surface-colorTertiary`                | Root when color=tertiary; pairs container and content system colors.                |
| `colorTertiaryContainer`       | `md3e-Surface-colorTertiaryContainer`       | Root when color=tertiaryContainer; pairs container and content system colors.       |
| `colorError`                   | `md3e-Surface-colorError`                   | Root when color=error; pairs container and content system colors.                   |
| `colorErrorContainer`          | `md3e-Surface-colorErrorContainer`          | Root when color=errorContainer; pairs container and content system colors.          |
| `elevation0`                   | `md3e-Surface-elevation0`                   | Root when elevation=0.                                                              |
| `elevation1`                   | `md3e-Surface-elevation1`                   | Root when elevation=1.                                                              |
| `elevation2`                   | `md3e-Surface-elevation2`                   | Root when elevation=2.                                                              |
| `elevation3`                   | `md3e-Surface-elevation3`                   | Root when elevation=3.                                                              |
| `elevation4`                   | `md3e-Surface-elevation4`                   | Root when elevation=4.                                                              |
| `elevation5`                   | `md3e-Surface-elevation5`                   | Root when elevation=5.                                                              |
| `filled`                       | `md3e-Surface-filled`                       | Root when variant=filled.                                                           |
| `outlined`                     | `md3e-Surface-outlined`                     | Root when variant=outlined.                                                         |
| `clip`                         | `md3e-Surface-clip`                         | Root while clip=true; clips descendants without adding wrappers.                    |

### Component tokens

Public tokens are CSS custom-property names, not runtime values. Declare them on the Surface root
or an ancestor; Surface only consumes them and does not redeclare public defaults on descendants.
For outlined surfaces, outlined-specific color tokens take precedence over their general tokens.
For shadows, the selected elevation-specific token takes precedence over `boxShadow`. All omitted
tokens preserve the pre-existing MD3 role/corner/shadow defaults. Forced colors intentionally uses
Canvas/CanvasText and no shadow so platform contrast remains perceivable.

| Key                      | CSS custom property                          | Consumption and fallback                                                                    |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `containerColor`         | `--md-comp-surface-container-color`          | Container color for every color role; role-specific MD3 container fallback.                 |
| `color`                  | `--md-comp-surface-color`                    | Content foreground paired with the selected container role.                                 |
| `outlinedContainerColor` | `--md-comp-surface-outlined-container-color` | Outlined-only container override, then containerColor, then the selected role.              |
| `outlinedColor`          | `--md-comp-surface-outlined-color`           | Outlined-only foreground override, then color, then the paired role.                        |
| `outlineColor`           | `--md-comp-surface-outline-color`            | Border color; transparent for filled and outlineVariant for outlined by default.            |
| `outlineWidth`           | `--md-comp-surface-outline-width`            | Border width; 0px for filled and 1px for outlined by default.                               |
| `borderRadius`           | `--md-comp-surface-border-radius`            | Corner radius overriding the selected shape; falls back to the exact shape role.            |
| `boxShadow`              | `--md-comp-surface-box-shadow`               | General shadow override used at every elevation level.                                      |
| `elevation0Shadow`       | `--md-comp-surface-elevation-0-shadow`       | Selected elevation 0 shadow override, then boxShadow, then the existing MD3 level 0 shadow. |
| `elevation1Shadow`       | `--md-comp-surface-elevation-1-shadow`       | Selected elevation 1 shadow override, then boxShadow, then the existing MD3 level 1 shadow. |
| `elevation2Shadow`       | `--md-comp-surface-elevation-2-shadow`       | Selected elevation 2 shadow override, then boxShadow, then the existing MD3 level 2 shadow. |
| `elevation3Shadow`       | `--md-comp-surface-elevation-3-shadow`       | Selected elevation 3 shadow override, then boxShadow, then the existing MD3 level 3 shadow. |
| `elevation4Shadow`       | `--md-comp-surface-elevation-4-shadow`       | Selected elevation 4 shadow override, then boxShadow, then the existing MD3 level 4 shadow. |
| `elevation5Shadow`       | `--md-comp-surface-elevation-5-shadow`       | Selected elevation 5 shadow override, then boxShadow, then the existing MD3 level 5 shadow. |

`outlineWidth` and `outlineColor` may intentionally add a border to a filled surface.
`borderRadius` intentionally overrides even `shape="none"` or `shape="full"`; omit it to use the
requested shape. General shadow overrides remain effective at every level unless a level-specific
override is set. All values follow normal CSS cascade/layer and inheritance rules.

````css
@layer app {
  .trip-summary {
    --md-comp-surface-container-color: #f2ecff;
    --md-comp-surface-color: #27134a;
    --md-comp-surface-border-radius: 18px;
    --md-comp-surface-elevation-2-shadow: 0 4px 12px #27134a33;
  }
}n```

Use an ordinary `slotProps.root.className` for local CSS or the stable root/state classes for
scoped application rules. Do not target generated hashes or repeat a class for specificity. See
[the layer and customization contract](../customization.md).

<!-- customization-contract:end -->
````
