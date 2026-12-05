# Typography slots

Typography has one semantic slot: `root`. It defaults to `component`, or `span` when omitted.
`slots.root` takes precedence over `component`. The replacement receives the compiled typography
class, resolved MD3 styling attributes, native props/ref and the unchanged children. A custom root
must forward those decorations to its DOM element.

```tsx
<Typography
  component="h2"
  variant="titleLarge"
  emphasized
  slotProps={{
    root: (state) => ({
      'id': 'trip-heading',
      'dir': 'rtl',
      'className': state.emphasized ? 'featured-heading' : 'heading',
      'aria-describedby': 'trip-description',
    }),
  }}
>
  Plan your trip
</Typography>
```

## Own props and native target

Own props are `component`, `variant`, `emphasized`, `color`, `align`, `noWrap`, `children`, `slots`
and `slotProps`. Every native/custom attribute, `id`, `dir`, raw ARIA/data attribute, `className`,
`style`, generic DOM event and `ref` belongs to `slotProps.root`. Typography no longer inherits
native props or forwards them from the top level. TypeScript JSX accepts unknown dashed attribute
names; that language behavior does not provide a top-level ARIA/data forwarding API.

```tsx
<Typography
  component="a"
  variant="labelLarge"
  slotProps={{ root: { href: '/trips', target: '_blank', rel: 'noreferrer', className: 'trip-link' } }}
>
  Explore trips
</Typography>
```

`TypographyProps<C>` and `TypographySlotProps<C>` preserve native/custom attribute, event and ref
types selected by `component`. Required custom props must be supplied through `slotProps.root`;
when the custom root has required props, the `slotProps` object and its `root` entry are required.
`TypographySlots`, `TypographySlotProps` and `TypographyOwnerState` are exported from the Typography
entry. `slots.root` alone does not infer replacement-specific prop types; use `component` to select
their type. Children and `dangerouslySetInnerHTML` are excluded from native slot props because the
component owns its content through `children`.

`slotProps.root` accepts a static object or an owner-state callback, resolved once per render.
`TypographyOwnerState` contains resolved `component`, `variant`, `emphasized`, `color`, `align` and
`noWrap`; defaults are `span`, `bodyLarge`, `false`, `inherit`, `inherit` and `false`. The component
state describes the own `component` prop even when `slots.root` replaces it. Slot configuration
and owner state are not forwarded as native DOM attributes.

Classes merge with the compiled class. Native styles/events/refs reach the selected root. The
`data-md3-typography`, variant, emphasized, color, align and no-wrap attributes remain owned by
Typography so the selected MD3 appearance stays coherent. The component registers its root with
the internal composition bridge: parents can inject native classes, ARIA relationships, events
and refs when using Typography as another slot or primitive render element. Composition retains
consumer-first handler order, both refs and React 19 cleanup.

## Official counterpart and adaptations

Accessed 2026-12-02 UTC / 2026-12-03 Europe/Kyiv:

- [MUI Typography API](https://mui.com/material-ui/api/typography/), Material UI v9.6.0, and
  [versioned Typography source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Typography/Typography.js):
  root-only anatomy, component selection independent of appearance, and truncation requiring a
  constrained block or inline-block box. Its current API does not expose explicit slots/slotProps;
  this component applies MUI's general slot composition pattern to that root.
- [MUI component structure guidance](https://mui.com/material-ui/customization/overriding-component-structure/):
  semantic root replacement, owner-state callbacks, merged class/style decorations and default
  prop types independent from replacement slots. The requested nested-only native prop API is an
  intentional difference from MUI's top-level native forwarding.
- [Android Material3 Typography](https://developer.android.com/reference/kotlin/androidx/compose/material3/Typography)
  documents the MD3 role families and independent emphasized styles. The existing
  [Typography design document](../components/typography.md) retains exact token revisions and
  numerical adaptations. [MD3 applying type](https://m3.material.io/styles/typography/applying-type)
  required JavaScript in the available web reader; no Figma access is claimed.

No upstream implementation code was copied. Typography retains its 15 MD3 roles plus `inherit`,
separate `emphasized`, named MD3 colors and logical alignment. HTML heading semantics remain an
independent `component` choice. MUI's MD2 h1/body1/caption variants, variantMapping, gutterBottom,
sx, classes, provider requirements and `.MuiTypography-*` class contract are not added.

Typography remains a passive server-compatible component with no hooks, client directive, theme
calculation or runtime CSS insertion. Existing font/token behavior, default DOM and stylesheet
are preserved. Handlers, refs and non-serializable callbacks used across a server/client boundary
still require appropriate consumer client ownership; slots do not automatically create that boundary.

## Focused evidence and limits

Pre-test invariants are recorded in
`test-results/ui-review/all-slots-2026-12-02/typography/invariants.md`. Colocated source type tests
cover own-only props, static/callback slots, polymorphic native/custom props, required custom props,
events, refs and component-owned children. `typography-slots.test.mjs` covers SSR anatomy/rich text,
MD3 data selectors, root replacements, callback state, native decorations and registered event/ref
composition.

The focused source typecheck and six source-transpiled runtime checks passed. The runtime check
used the existing unchanged compiled class module; it did not rebuild CSS or establish visual
parity. Built package exports, browser visuals, real input/ref attachment, hydration, RSC streaming,
RTL geometry, forced colors, reduced motion, independent QA and Figma parity remain UNVERIFIED
until aggregate verification. No visual baselines were generated or approved.

<!-- customization-contract:start -->

## CSS customization

Typography exports `typographyClasses` / `TypographyClassKey` and `typographyTokens` /
`TypographyTokenKey` from `/typography` and the package root. They are readonly literal objects;
there is no CSS or React runtime in the contract modules. The native root carries its private
compiled class plus the documented stable classes. Replacements and owner-state callbacks keep
consumer classes/styles and normal slot forwarding. Existing diagnostic data attributes remain,
but own variant, emphasis, color, alignment and truncation CSS selectors use stable class constants.

| Key                            | Stable class                                   | Target and condition                                                                        |
| ------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `root`                         | `md3e-Typography-root`                         | The existing native or forwarding custom root.                                              |
| `displayLarge`                 | `md3e-Typography-displayLarge`                 | The root when variant=displayLarge; visual style remains independent from HTML semantics.   |
| `displayMedium`                | `md3e-Typography-displayMedium`                | The root when variant=displayMedium; visual style remains independent from HTML semantics.  |
| `displaySmall`                 | `md3e-Typography-displaySmall`                 | The root when variant=displaySmall; visual style remains independent from HTML semantics.   |
| `headlineLarge`                | `md3e-Typography-headlineLarge`                | The root when variant=headlineLarge; visual style remains independent from HTML semantics.  |
| `headlineMedium`               | `md3e-Typography-headlineMedium`               | The root when variant=headlineMedium; visual style remains independent from HTML semantics. |
| `headlineSmall`                | `md3e-Typography-headlineSmall`                | The root when variant=headlineSmall; visual style remains independent from HTML semantics.  |
| `titleLarge`                   | `md3e-Typography-titleLarge`                   | The root when variant=titleLarge; visual style remains independent from HTML semantics.     |
| `titleMedium`                  | `md3e-Typography-titleMedium`                  | The root when variant=titleMedium; visual style remains independent from HTML semantics.    |
| `titleSmall`                   | `md3e-Typography-titleSmall`                   | The root when variant=titleSmall; visual style remains independent from HTML semantics.     |
| `bodyLarge`                    | `md3e-Typography-bodyLarge`                    | The root when variant=bodyLarge; visual style remains independent from HTML semantics.      |
| `bodyMedium`                   | `md3e-Typography-bodyMedium`                   | The root when variant=bodyMedium; visual style remains independent from HTML semantics.     |
| `bodySmall`                    | `md3e-Typography-bodySmall`                    | The root when variant=bodySmall; visual style remains independent from HTML semantics.      |
| `labelLarge`                   | `md3e-Typography-labelLarge`                   | The root when variant=labelLarge; visual style remains independent from HTML semantics.     |
| `labelMedium`                  | `md3e-Typography-labelMedium`                  | The root when variant=labelMedium; visual style remains independent from HTML semantics.    |
| `labelSmall`                   | `md3e-Typography-labelSmall`                   | The root when variant=labelSmall; visual style remains independent from HTML semantics.     |
| `inherit`                      | `md3e-Typography-inherit`                      | The root when variant=inherit; visual style remains independent from HTML semantics.        |
| `emphasized`                   | `md3e-Typography-emphasized`                   | The root when emphasized=true; inherit variant still inherits its metrics.                  |
| `noWrap`                       | `md3e-Typography-noWrap`                       | The root when noWrap=true; complete DOM/accessibility text is retained.                     |
| `colorInherit`                 | `md3e-Typography-colorInherit`                 | The root when color=inherit.                                                                |
| `colorPrimary`                 | `md3e-Typography-colorPrimary`                 | The root when color=primary.                                                                |
| `colorOnPrimary`               | `md3e-Typography-colorOnPrimary`               | The root when color=onPrimary.                                                              |
| `colorPrimaryContainer`        | `md3e-Typography-colorPrimaryContainer`        | The root when color=primaryContainer.                                                       |
| `colorOnPrimaryContainer`      | `md3e-Typography-colorOnPrimaryContainer`      | The root when color=onPrimaryContainer.                                                     |
| `colorInversePrimary`          | `md3e-Typography-colorInversePrimary`          | The root when color=inversePrimary.                                                         |
| `colorSecondary`               | `md3e-Typography-colorSecondary`               | The root when color=secondary.                                                              |
| `colorOnSecondary`             | `md3e-Typography-colorOnSecondary`             | The root when color=onSecondary.                                                            |
| `colorSecondaryContainer`      | `md3e-Typography-colorSecondaryContainer`      | The root when color=secondaryContainer.                                                     |
| `colorOnSecondaryContainer`    | `md3e-Typography-colorOnSecondaryContainer`    | The root when color=onSecondaryContainer.                                                   |
| `colorTertiary`                | `md3e-Typography-colorTertiary`                | The root when color=tertiary.                                                               |
| `colorOnTertiary`              | `md3e-Typography-colorOnTertiary`              | The root when color=onTertiary.                                                             |
| `colorTertiaryContainer`       | `md3e-Typography-colorTertiaryContainer`       | The root when color=tertiaryContainer.                                                      |
| `colorOnTertiaryContainer`     | `md3e-Typography-colorOnTertiaryContainer`     | The root when color=onTertiaryContainer.                                                    |
| `colorError`                   | `md3e-Typography-colorError`                   | The root when color=error.                                                                  |
| `colorOnError`                 | `md3e-Typography-colorOnError`                 | The root when color=onError.                                                                |
| `colorErrorContainer`          | `md3e-Typography-colorErrorContainer`          | The root when color=errorContainer.                                                         |
| `colorOnErrorContainer`        | `md3e-Typography-colorOnErrorContainer`        | The root when color=onErrorContainer.                                                       |
| `colorSurface`                 | `md3e-Typography-colorSurface`                 | The root when color=surface.                                                                |
| `colorOnSurface`               | `md3e-Typography-colorOnSurface`               | The root when color=onSurface.                                                              |
| `colorSurfaceDim`              | `md3e-Typography-colorSurfaceDim`              | The root when color=surfaceDim.                                                             |
| `colorSurfaceBright`           | `md3e-Typography-colorSurfaceBright`           | The root when color=surfaceBright.                                                          |
| `colorSurfaceContainerLowest`  | `md3e-Typography-colorSurfaceContainerLowest`  | The root when color=surfaceContainerLowest.                                                 |
| `colorSurfaceContainerLow`     | `md3e-Typography-colorSurfaceContainerLow`     | The root when color=surfaceContainerLow.                                                    |
| `colorSurfaceContainer`        | `md3e-Typography-colorSurfaceContainer`        | The root when color=surfaceContainer.                                                       |
| `colorSurfaceContainerHigh`    | `md3e-Typography-colorSurfaceContainerHigh`    | The root when color=surfaceContainerHigh.                                                   |
| `colorSurfaceContainerHighest` | `md3e-Typography-colorSurfaceContainerHighest` | The root when color=surfaceContainerHighest.                                                |
| `colorOnSurfaceVariant`        | `md3e-Typography-colorOnSurfaceVariant`        | The root when color=onSurfaceVariant.                                                       |
| `colorOutline`                 | `md3e-Typography-colorOutline`                 | The root when color=outline.                                                                |
| `colorOutlineVariant`          | `md3e-Typography-colorOutlineVariant`          | The root when color=outlineVariant.                                                         |
| `colorInverseSurface`          | `md3e-Typography-colorInverseSurface`          | The root when color=inverseSurface.                                                         |
| `colorInverseOnSurface`        | `md3e-Typography-colorInverseOnSurface`        | The root when color=inverseOnSurface.                                                       |
| `colorShadow`                  | `md3e-Typography-colorShadow`                  | The root when color=shadow.                                                                 |
| `colorScrim`                   | `md3e-Typography-colorScrim`                   | The root when color=scrim.                                                                  |
| `colorSurfaceTint`             | `md3e-Typography-colorSurfaceTint`             | The root when color=surfaceTint.                                                            |
| `colorPrimaryFixed`            | `md3e-Typography-colorPrimaryFixed`            | The root when color=primaryFixed.                                                           |
| `colorPrimaryFixedDim`         | `md3e-Typography-colorPrimaryFixedDim`         | The root when color=primaryFixedDim.                                                        |
| `colorOnPrimaryFixed`          | `md3e-Typography-colorOnPrimaryFixed`          | The root when color=onPrimaryFixed.                                                         |
| `colorOnPrimaryFixedVariant`   | `md3e-Typography-colorOnPrimaryFixedVariant`   | The root when color=onPrimaryFixedVariant.                                                  |
| `colorSecondaryFixed`          | `md3e-Typography-colorSecondaryFixed`          | The root when color=secondaryFixed.                                                         |
| `colorSecondaryFixedDim`       | `md3e-Typography-colorSecondaryFixedDim`       | The root when color=secondaryFixedDim.                                                      |
| `colorOnSecondaryFixed`        | `md3e-Typography-colorOnSecondaryFixed`        | The root when color=onSecondaryFixed.                                                       |
| `colorOnSecondaryFixedVariant` | `md3e-Typography-colorOnSecondaryFixedVariant` | The root when color=onSecondaryFixedVariant.                                                |
| `colorTertiaryFixed`           | `md3e-Typography-colorTertiaryFixed`           | The root when color=tertiaryFixed.                                                          |
| `colorTertiaryFixedDim`        | `md3e-Typography-colorTertiaryFixedDim`        | The root when color=tertiaryFixedDim.                                                       |
| `colorOnTertiaryFixed`         | `md3e-Typography-colorOnTertiaryFixed`         | The root when color=onTertiaryFixed.                                                        |
| `colorOnTertiaryFixedVariant`  | `md3e-Typography-colorOnTertiaryFixedVariant`  | The root when color=onTertiaryFixedVariant.                                                 |
| `alignInherit`                 | `md3e-Typography-alignInherit`                 | The root when align=inherit; start/end use native direction.                                |
| `alignLeft`                    | `md3e-Typography-alignLeft`                    | The root when align=left; start/end use native direction.                                   |
| `alignCenter`                  | `md3e-Typography-alignCenter`                  | The root when align=center; start/end use native direction.                                 |
| `alignRight`                   | `md3e-Typography-alignRight`                   | The root when align=right; start/end use native direction.                                  |
| `alignJustify`                 | `md3e-Typography-alignJustify`                 | The root when align=justify; start/end use native direction.                                |
| `alignStart`                   | `md3e-Typography-alignStart`                   | The root when align=start; start/end use native direction.                                  |
| `alignEnd`                     | `md3e-Typography-alignEnd`                     | The root when align=end; start/end use native direction.                                    |

### Component tokens

Every token may be set on the root or inherited from an ancestor; defaults are CSS fallbacks,
never public-variable assignments on the component. General overrides apply to all 15 roles,
their emphasized styles, and `variant="inherit"`. Native em/i italic styling stays untouched.

| Key             | CSS variable                          | Fallback                                                               |
| --------------- | ------------------------------------- | ---------------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-typography-font-family`    | Selected baseline/emphasized system font; inherit for variant=inherit. |
| `fontSize`      | `--md-comp-typography-font-size`      | Selected system size; inherit for variant=inherit.                     |
| `lineHeight`    | `--md-comp-typography-line-height`    | Selected system line height; inherit for variant=inherit.              |
| `fontWeight`    | `--md-comp-typography-font-weight`    | Selected system weight; inherit for variant=inherit.                   |
| `letterSpacing` | `--md-comp-typography-letter-spacing` | Selected system tracking; inherit for variant=inherit.                 |
| `color`         | `--md-comp-typography-color`          | Selected MD3 color role, otherwise inherit.                            |
| `textAlign`     | `--md-comp-typography-text-align`     | Selected alignment, otherwise inherit.                                 |

The [customization contract](../customization.md) defines the `md3e` cascade layer and explicit
reset/library/app ordering. An ordinary consumer class overrides library state declarations without
selector repetition. Font files remain application-owned; no callbacks resolve styling in the browser.
A native state class describes the selected prop; it is not a request to change semantics or ARIA.

```tsx
import { Typography, typographyClasses, typographyTokens } from '@flaut-travel/react-md3e/typography';

<Typography variant="titleLarge" emphasized slotProps={{ root: { className: 'trip-heading' } }}>
  Plan your trip
</Typography>;
```

```css
@layer reset, md3e, app;

@layer app {
  .trip-heading {
    --md-comp-typography-font-size: 20px;
    --md-comp-typography-font-weight: 600;
  }
}
```

<!-- customization-contract:end -->
