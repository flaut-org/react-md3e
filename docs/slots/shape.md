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
Consumer classes merge with the extracted and semantic classes; styles, events and refs reach the
selected root. Required shape, variant, morph, size and color data markers remain component-owned
for compatibility; they are not the styling API.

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
`shape-slots.test.mjs` covers source-rendered SSR anatomy/classes/content, names/decorative defaults,
callbacks, root replacement, event/ref forwarding, registered composition and every finite styling
choice. CSS customization adds inherited property controls without changing geometry generators or
path data. Source checks do not establish browser visual/input, actual DOM ref attachment,
hydration/RSC distribution, motion/reduced-motion, forced-colors, RTL or independent QA claims;
these remain UNVERIFIED pending aggregate validation. No visual baselines were updated or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, inherited component
tokens and semantic classes. Import `shapeClasses`, `ShapeClassKey`, `shapeTokens` and
`ShapeTokenKey` from `@flaut-travel/react-md3e/shape`.
Every class below targets the same actual root, including native/custom replacements. Shape adds
no interior slots, class-only wrappers or styling state.

| Keys                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Stable class / condition                               | Target and purpose                                                          |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------- |
| `root`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `md3e-Shape-root`                                      | The sole native illustration/decorative root.                               |
| `variantCircle`, `variantSquare`, `variantSlanted`, `variantArch`, `variantFan`, `variantArrow`, `variantSemiCircle`, `variantOval`, `variantPill`, `variantTriangle`, `variantDiamond`, `variantClamShell`, `variantPentagon`, `variantGem`, `variantSunny`, `variantVerySunny`, `variantCookie4Sided`, `variantCookie6Sided`, `variantCookie7Sided`, `variantCookie9Sided`, `variantCookie12Sided`, `variantGhostish`, `variantClover4Leaf`, `variantClover8Leaf`, `variantBurst`, `variantSoftBurst`, `variantBoom`, `variantSoftBoom`, `variantFlower`, `variantPuffy`, `variantPuffyDiamond`, `variantPixelCircle`, `variantPixelTriangle`, `variantBun`, `variantHeart` | `md3e-Shape-<key>`; exactly one, selected by `variant` | Existing compiled silhouette; `variantCookie9Sided` by default.             |
| `sizeSmall`, `sizeMedium`, `sizeLarge`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `md3e-Shape-<key>`; exactly one, selected by `size`    | Existing 40/80/120px root size; medium by default.                          |
| `colorSurface`, `colorSurfaceDim`, `colorSurfaceBright`, `colorSurfaceContainerLowest`, `colorSurfaceContainerLow`, `colorSurfaceContainer`, `colorSurfaceContainerHigh`, `colorSurfaceContainerHighest`, `colorInverseSurface`, `colorPrimary`, `colorPrimaryContainer`, `colorSecondary`, `colorSecondaryContainer`, `colorTertiary`, `colorTertiaryContainer`, `colorError`, `colorErrorContainer`                                                                                                                                                                                                                                                                         | `md3e-Shape-<key>`; exactly one, selected by `color`   | Existing Surface container/content color pair; primaryContainer by default. |
| `morphEnabled`, `morphDisabled`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `md3e-Shape-<key>`; exactly one, selected by `morph`   | Compatible polygon morph or exact static SVG mask. Enabled by default.      |

Finite prop selectors use these constants; compatibility `data-*` markers remain in markup.
Reduced motion, feature support and forced colors remain native CSS conditions. Direct `img` and
`svg` rules intentionally describe caller-owned content types, not hidden library structural slots;
their existing fill/center behavior is preserved without cloning or decorating children.

### Tokens and inheritance

All public names below are consumed with `var()` fallbacks on actual CSS properties. Shape never
assigns public defaults inline or on descendants. Set tokens on `slotProps.root.style`, a root class,
or a physical DOM ancestor; nested scopes and normal CSS inheritance work without a provider.
Dimensions need CSS units. Normal application classes can override library rules in `app` or
unlayered CSS without hash selectors or `!important`.

| Token key        | CSS custom property                | Default / scope                                                                                                                                                    |
| ---------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `size`           | `--md-comp-shape-size`             | Root inline size: 40px, 80px or 120px according to `size`; applies to all three sizes. The aspect ratio remains 1:1 unless native consumer CSS changes dimensions. |
| `containerColor` | `--md-comp-shape-container-color`  | Root background: selected Surface role, primaryContainer by default.                                                                                               |
| `color`          | `--md-comp-shape-color`            | Root foreground: selected paired role, onPrimaryContainer by default; direct SVG fill follows currentColor.                                                        |
| `imageObjectFit` | `--md-comp-shape-image-object-fit` | Direct caller-owned `img` object-fit: cover; image box remains 100% in both axes.                                                                                  |
| `iconSize`       | `--md-comp-shape-icon-size`        | Direct caller-owned `svg` inline/block size: 40% of the Shape box.                                                                                                 |
| `morphDuration`  | `--md-comp-shape-morph-duration`   | Enabled supported morph duration: legacy `--md3e-shape-morph-duration`, then the theme default-spatial duration.                                                   |
| `morphEasing`    | `--md-comp-shape-morph-easing`     | Enabled supported morph easing: legacy `--md3e-shape-morph-easing`, then the theme default-spatial spring easing.                                                  |

The two existing documented `--md3e-shape-morph-*` names remain supported, including inherited
values; canonical component tokens win when both are supplied. Reduced motion disables transitions
even when duration/easing tokens are set. Static mode always retains exact SVG masks. Forced colors
intentionally uses CanvasText/Canvas and forced-color-adjust none instead of custom fill/foreground.
Contour data is not a token: choose `variant` and `morph`, or apply deliberate consumer CSS yourself.

```tsx
<section className="illustration-scope">
  <Shape
    variant="flower"
    slotProps={{ root: { className: 'illustration', style: { [shapeTokens.color]: 'white' } } }}
  />
</section>
```

```css
.illustration-scope {
  --md-comp-shape-size: 96px;
  --md-comp-shape-container-color: rebeccapurple;
}
```

Initial CSS pre-test discovery is retained at
`test-results/ui-review/css-customization/shape/invariants-initial-2026-12-05.md`.
Fresh-build browser, extraction/layer, RSC and independent visual QA evidence remains separate from
the source SSR/type checks; no browser presentation claim follows from source checks alone.
<!-- customization-contract:end -->
