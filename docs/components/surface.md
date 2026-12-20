# Surface

`Surface` renders a structural HTML element with themed corners, paired background and content
colors, and Material 3 elevation. Its precompiled CSS needs no client boundary. For decorative
silhouettes, use [Shape](shape.md). For content about one subject, use [Card](card.md).

The name follows Google's Material 3 Compose container. The React API uses this library's theme tokens.

```tsx
import { Surface } from '@flaut-travel/react-md3e/surface';

export function TripSummary() {
  return (
    <Surface component="section" shape="largeIncreased" color="secondaryContainer" elevation={1}>
      <h2>Trip summary</h2>
      <p>Two passengers, one checked bag.</p>
    </Surface>
  );
}
```

Import `Surface` and its types from the package root or `/surface`. Both load compiled styles.
The example works in a Server Component and in streamed content. Surface adds no padding.
Pass a layout class, native attributes, and refs through [`slotProps.root`](../slots/surface.md).

## API

| Prop                         | Behavior                                                                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `component`                  | Structural native tag; default div. Also span, article, section, aside, figure, header, footer or main                           |
| `shape`                      | none, extraSmall, small, medium, large, largeIncreased, extraLarge, extraLargeIncreased, extraExtraLarge or full; default medium |
| `color`                      | A named MD3 container role with its paired content color; default surface                                                        |
| `elevation`                  | MD3 level 0–5; default 0                                                                                                         |
| `variant`                    | filled or outlined; default filled. Outlined adds a 1px outlineVariant border                                                    |
| `clip`                       | Clip descendants to the corner shape; false by default                                                                           |
| `children`, `slotProps.root` | Forwarded to the chosen native element; the ref type follows component                                                           |

Supported color roles are surface, surfaceDim, surfaceBright, surfaceContainerLowest,
surfaceContainerLow, surfaceContainer, surfaceContainerHigh, surfaceContainerHighest, inverseSurface,
primary, primaryContainer, secondary, secondaryContainer, tertiary, tertiaryContainer, error and
errorContainer. Surface roles pair with onSurface; accents pair with their corresponding onColor;
inverseSurface pairs with inverseOnSurface. No colors are calculated during rendering.

Resting corner defaults are 0, 4, 8, 12, 16, 20, 28, 32 and 48px, with full using the theme's pill
radius. createTheme shape overrides affect the matching corners via CSS variables. none is fixed
at zero; full remains the existing pill token. Expressive's largeIncreased, extraLargeIncreased and
extraExtraLarge are configurable theme roles as well.

Elevation levels use precompiled CSS shadows based on the theme shadow role. They do not apply
an old MD2 surface-tint overlay or silently change the requested background. Choose the appropriate
container role separately. These shadows are a web adaptation of MD3 levels, not Android shadow
rasterization. Outlined and elevation can be combined deliberately.

Surface adds no role or tab stop. Use `component="section"` or `component="article"` with a heading
when those semantics fit. Put event handlers in a Client Component. For a clickable card, use
`CardActionArea` instead of adding keyboard handling to a `div`.

The default `clip={false}` keeps outside focus rings, shadows, and positioned content visible.
Card clips its own media. Forced colors use `Canvas` and `CanvasText` and remove shadows.

## Verification and references

Colocated tests check all corner roles, custom theme overrides, paired light/dark colors, outline,
clipping, six distinct shadows, DOM refs and structural semantics, SSR without JS, streaming,
Storybook and forced colors. Package validation imports Surface under react-server conditions and
rejects style/color-generation helpers in the UI graph.

Read on 2026-11-15:

- [Google Material 3 Surface API](https://developer.android.com/reference/kotlin/androidx/compose/material3/Surface.composable):
  terminology and foundation responsibilities.
- [MD3 corner radius scale](https://m3.material.io/styles/shape/corner-radius-scale) and
  [shape principles](https://m3.material.io/styles/shape/overview-principles).
- [MD3 elevation](https://m3.material.io/styles/elevation/overview) and the existing
  [theme contract](../theming.md).
- [AndroidX ShapeTokens.kt, revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ShapeTokens.kt),
  token version 14_1_0: corner scale, including the three Expressive additions.

No upstream surface implementation code is copied. Browser checks cover Chromium; Figma parity
and other engines are not claimed.

The component and public entry were renamed from Paper to Surface, following MD3 terminology.
Update imports to Surface and `/surface`, public Surface* type names and the Components/Surface
Storybook group. No Paper compatibility alias is retained. Dialog's unrelated scroll="paper" value
continues to describe its existing scrolling mode.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Surface

Export: `surfaceClasses`. [Authoritative slot and class contract](../slots/surface.md).

| Key                            | Stable class                                | Target, state or fallback                                                           |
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

Export: `surfaceTokens`.

| Key                      | CSS custom property                          | Target, state or fallback                                                                   |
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

<!-- customization-contract:end -->
