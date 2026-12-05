# CardMedia slots

CardMedia keeps its image-only contract and exposes one semantic `root` slot, defaulting to `img`.
Its own props are `alt`, `src`, `srcSet`, `slots` and `slotProps`. `alt` stays required, including an
empty string for decorative images. Native dimensions, loading/decoding hints, sizes, ARIA/data
attributes, events, className, style and ref belong in `slotProps.root`.

```tsx
<CardMedia
  alt="An alpine lake"
  src="/lake.jpg"
  srcSet="/lake@2x.jpg 2x"
  slots={{ root: ForwardingImage }}
  slotProps={{
    root: ({ src }) => ({
      'loading': 'lazy',
      'sizes': '(max-width: 600px) 100vw, 400px',
      'width': 400,
      'height': 200,
      'data-source': src,
    }),
  }}
/>
```

`CardMediaOwnerState` contains the current supplied `{ alt, src, srcSet }`; omitted sources are
`undefined`. It represents configuration rather than native loading/error state. A root callback
resolves once per render without hooks. Explicit own `src`/`srcSet` values take precedence over
corresponding native slot defaults; native slot source attributes remain usable when the own value
is omitted. Own `alt` and the structural media marker remain protected. The root slot type excludes
alt, children and raw HTML so the explicit image content contract stays clear.

`CardMediaSlots` accepts element/component replacements; `CardMediaSlotProps` retains native img
prop/ref types. Replacements must forward image props, alt and ref to an actual semantically
compatible image node. Custom required props and polymorphic refs are not inferred. Registered
own-prop-only image adapters receive native decorations through their native root. There is no
wrapper around the default image. Existing full-width/cover CSS remains compiled, classes merge,
and consumer style values retain normal precedence. Native handlers and React 19 ref cleanup pass
through; no owned keyboard target, image load state, motion or additional interaction is installed.

Static configuration remains server-compatible. Event callbacks and callback refs belong in
consumer client components. Slot functions follow ordinary RSC serialization rules; they do not
introduce a client directive or runtime styling dependency.

## MUI references and intentional differences

Read 2026-12-03:

- [MUI CardMedia API](https://mui.com/material-ui/api/card-media/), reporting v9.6.0: the root is the
  matching existing part. The API exposes root/image/media CSS rules, without a separate slots table;
  image/media rule names do not become invented child slots in this component.
- [MUI structural override guide](https://mui.com/material-ui/customization/overriding-component-structure/):
  semantic root replacements, object/callback slot props and valid native forwarding contracts.
- Exact version [CardMedia.js](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/CardMedia/CardMedia.js)
  and [CardMedia.d.ts](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/CardMedia/CardMedia.d.ts)
  requests were inaccessible during this task; source inspection for those files is UNVERIFIED.
  No implementation source was copied.

MUI background `image`, polymorphic `component`, video/audio/picture/iframe modes, children,
classes/sx/theme integration and identical DOM/CSS are outside this existing image-only API.
Unlike MUI, generic native props are intentionally absent at the top level. Existing MD3 Card
sources and browser adaptations remain in the [Card design document](../components/card.md).
New Figma parity is not claimed.

## Verification

The dated pre-test inventory and focused source type/SSR/composition evidence are under
`test-results/ui-review/all-slots-2026-12-02/card-media/`. These checks cover content precedence,
callback state, native decorations, custom-root forwarding and composed handlers/ref cleanup.
Source style stubs do not verify CSS extraction. Browser image/load behavior, geometry, actual DOM
ref lifecycle, automatic CSS, built RSC/hydration and independent QA remain the parent integration
checks and are UNVERIFIED until executed there.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `cardMediaClasses`, `CardMediaClassKey`,
`cardMediaTokens` and `CardMediaTokenKey` from `/card` or the package root.

| Key    | Stable class          | Target and purpose                                                                                                      |
| ------ | --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-CardMedia-root` | Actual native image, including forwarding and registered replacement roots; private and consumer classes remain merged. |

`cardMediaClasses` is a readonly literal map. CardMedia has no owned loading, error, selection or
disabled state classes. The compatibility `data-md3-card-media` marker remains protected, but is
not a styling API. CardActionArea uses this stable root class to dim images inside a disabled
primary action; its `disabledMediaOpacity` token owns that unavailable-state treatment. This does
not disable the image, introduce a wrapper or change the image's alternative text.

`cardMediaTokens` is a readonly literal map consumed on the same native root:

| Key         | CSS custom property               | Target and fallback                  |
| ----------- | --------------------------------- | ------------------------------------ |
| `width`     | `--md-comp-card-media-width`      | Logical inline size; `100%`.         |
| `maxWidth`  | `--md-comp-card-media-max-width`  | Logical maximum inline size; `100%`. |
| `objectFit` | `--md-comp-card-media-object-fit` | Native image object fit; `cover`.    |

The image remains `display: block`. The three tokens inherit through the physical DOM from any
ancestor, or can be set directly through `slotProps.root.style`/`className`. CardMedia does not
write token defaults inline or redeclare public variables on a child. Native dimensions and
consumer inline styles retain their existing semantics and precedence. Sources (`src`, `srcSet`,
`sizes`) remain native image attributes, never CSS background-image values. Replacements must
forward classes and styles to the same semantically compatible image; there are no separate
picture, audio, video, iframe, background-media or `component` branches in this image-only API.

```tsx
<CardMedia
  alt="An alpine lake"
  src="/lake.jpg"
  slotProps={{
    root: {
      className: 'trip-image',
      style: { [cardMediaTokens.objectFit]: 'contain', [cardMediaTokens.maxWidth]: '32rem' },
    },
  }}
/>
```

An ordinary application class in `@layer app` or unlayered CSS can override native image
properties without generated hashes or `!important`, independent of library stylesheet order.
The dated customization invariants and scoped evidence live in
`test-results/ui-review/css-customization/card-media/`. Fresh extracted-CSS/browser/RSC and
independent visual QA stay UNVERIFIED until parent integration runs them.
<!-- customization-contract:end -->
