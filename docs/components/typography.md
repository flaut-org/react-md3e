# Typography

`Typography` applies Material 3 text styles to a native element or a custom React component.
A static Server Component needs no hydration. In a Client Component, you can also use native
events and React 19 refs.

Pass native attributes and refs through `slotProps.root`. See [Typography slots](../slots/typography.md).

```tsx
import { Typography } from '@flaut-travel/react-md3e/typography';

export function TripHeading() {
  return (
    <>
      <Typography component="h1" variant="displaySmall">
        Plan your trip
      </Typography>
      <Typography component="h2" variant="titleLarge">
        Destinations
      </Typography>
      <Typography component="p" variant="bodyLarge">
        Fly <strong>direct</strong> and leave <em>today</em>.
      </Typography>
      <Typography component="span" variant="labelLarge" emphasized>
        Recommended
      </Typography>
    </>
  );
}
```

Import `Typography` and its types from the package root or `/typography`. Both load precompiled CSS.

## API

| Prop                         | Default     | Meaning                                                                   |
| ---------------------------- | ----------- | ------------------------------------------------------------------------- |
| `variant`                    | `bodyLarge` | One of 15 MD3 roles below, or `inherit`                                   |
| `component`                  | `span`      | HTML tag or custom React component; independent of visual variant         |
| `emphasized`                 | false       | Select the role's emphasized token set; has no effect for variant inherit |
| `color`                      | `inherit`   | Any named MD3 ColorRole or inherited content color                        |
| `align`                      | `inherit`   | start, end, left, right, center, justify, inherit                         |
| `noWrap`                     | false       | white-space nowrap, hidden overflow and ellipsis                          |
| `children`, `slotProps.root` | —           | Forwarded to the chosen component; native attributes/ref types follow it  |

Each of the display, headline, title, body, and label families has large, medium, and small roles.
Use names such as `displayLarge` or `labelSmall`. MUI's `h1`, `body1`, and `caption` variants are
not aliases. Set `emphasized` separately.

Typography resets margins to zero. It does not infer heading levels, paragraph spacing, ARIA roles,
or tab stops. Select a heading element that fits the document hierarchy. For a form label, use
`component="label"` with `slotProps.root.htmlFor`. A custom component must forward `className`,
native attributes, and the ref.

The visual role sets the font family, size, line height, weight, and tracking.
`variant="inherit"` inherits all five. A `strong` or `b` root does not override the role's weight.
Use `emphasized` to change the visual style. Nested `strong`, `b`, `em`, and `i` elements keep
their native bold or italic behavior. An `em` or `i` root keeps its font style.

`noWrap` preserves the complete text in the DOM. Ellipsis needs a constrained block or inline-block
box. For example, use `component="p"` with a class that sets `inline-size`. The prop does not set
a width or change a `span` into a block. Logical alignment follows text direction. Font sizes in
`rem` follow the document's root size. Browsers retain native forced-color adjustment.

## Theme and all 30 styles

`createTheme` returns 30 immutable styles in `theme.typography`. Each of the 15 baseline keys has
an emphasized counterpart, such as `bodyLargeEmphasized`. `TypeScaleRole` names the 15 visual roles.
`TypographyTokenRole` includes all 30 keys. Import `TypographyOptions` from the root or `/theme`.

```tsx
import { createTheme, themeToCss } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({
  typography: {
    brandFontFamily: 'Georgia, serif',
    plainFontFamily: 'Arial, sans-serif',
    bodyLarge: { fontSize: 18, lineHeight: 28 },
    bodyLargeEmphasized: { fontSize: 18, lineHeight: 28, fontWeight: 600 },
  },
});

const css = themeToCss(theme, { selector: '.brand' });
```

Each role accepts `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, and `letterSpacing`.
Specify dimensions and tracking in CSS pixels. The output tokens use `rem`. Font size and line
height must be positive. Weight must be between 1 and 1000. Tracking must be finite and can be
negative. Font families must not be empty. Invalid metrics, unknown roles, and unknown properties
throw during theme generation.

Overrides are independent. Setting `bodyLarge` does not change `bodyLargeEmphasized`. Shared brand
and plain font stacks apply to both sets.

Brand fonts apply to display/headline/titleLarge; plain fonts apply to the remaining roles, including
their emphasized counterparts. Emphasis has its own weight and tracking data, not a universal bold
weight added to the baseline. Existing components retain their baseline tokens unless their own
styles explicitly select emphasized typography.

Baseline CSS names remain unchanged, for example --md-sys-typescale-body-large-size. Emphasized names
use the canonical --md-sys-typescale-emphasized-body-large-size prefix, with the same font, size,
line-height, weight and tracking suffixes. ThemeProvider supplies either generated values as a CSS
scope or a consumer can export static themeToCss output. Nested providers and color schemes work
through ordinary CSS inheritance. Outside a provider, compiled default token fallbacks apply.

The CSS compiler expands every variant/emphasis/color/alignment selector at build time; UI JS only
forwards attributes and a class string. Color generation, token resolution and numerical tables stay
out of the component import graph. Font files remain application-owned; the package does not fetch
Roboto, synthesize custom font assets, or configure variable-font axes.

See [font integration](../fonts.md) for Next.js and React/Vite loading recipes, real static/variable
weights, language coverage, fallback metrics, CSS-variable scope, nested themes, and portal inheritance.
The existing family/role options work with these loaders; no font-specific client provider is required.

## Sources and verification

Reviewed on 2026-11-15:

- [MD3 applying type](https://m3.material.io/styles/typography/applying-type) and
  [type scale/tokens](https://m3.material.io/styles/typography/type-scale-tokens): five role families,
  three sizes, baseline/emphasized sets and theme-based metrics.
- [Google Material3 Typography](https://developer.android.com/reference/kotlin/androidx/compose/material3/Typography):
  role naming, independent text styles and their emphasized counterparts.
- [AndroidX TypeScaleTokens.kt, revision 160825094a81825468a95b115bfb1b541e549856](https://github.com/androidx/androidx/blob/160825094a81825468a95b115bfb1b541e549856/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt),
  token version v0_103, and sibling TypefaceTokens.kt: numerical emphasized metrics and font/weight
  families. The source labels its emphasized definitions as awaiting generated tokens; these values
  are pinned here rather than dynamically following AndroidX. Baseline metrics retain the library's
  existing measurements. Numerical token facts are transcribed; no upstream implementation is copied.

Tests cover all 30 computed styles, custom metrics/fonts, theme colors and inheritance, HTML heading
semantics and rich text, native/custom props and refs, truncation, RTL, root font sizing, native forced
colors, static exports, no-JS RSC rendering, streaming, Storybook and automated accessibility. Package
validation checks a react-server import and rejects generation code in the UI module graph. Chromium
is covered; Figma pixel parity and other browser engines are not claimed.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Typography

Export: `typographyClasses`. [Authoritative slot and class contract](../slots/typography.md).

| Key                            | Stable class                                   | Target, state or fallback                                                                   |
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

Export: `typographyTokens`.

| Key             | CSS custom property                   | Target, state or fallback                                              |
| --------------- | ------------------------------------- | ---------------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-typography-font-family`    | Selected baseline/emphasized system font; inherit for variant=inherit. |
| `fontSize`      | `--md-comp-typography-font-size`      | Selected system size; inherit for variant=inherit.                     |
| `lineHeight`    | `--md-comp-typography-line-height`    | Selected system line height; inherit for variant=inherit.              |
| `fontWeight`    | `--md-comp-typography-font-weight`    | Selected system weight; inherit for variant=inherit.                   |
| `letterSpacing` | `--md-comp-typography-letter-spacing` | Selected system tracking; inherit for variant=inherit.                 |
| `color`         | `--md-comp-typography-color`          | Selected MD3 color role, otherwise inherit.                            |
| `textAlign`     | `--md-comp-typography-text-align`     | Selected alignment, otherwise inherit.                                 |

<!-- customization-contract:end -->
