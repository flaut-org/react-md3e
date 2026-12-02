# Creating a Material 3 theme

`createTheme` implements the token-based workflow described in Google's
[Material Theme Builder article](https://m3.material.io/blog/material-theme-builder) and the
[official builder repository](https://github.com/material-foundation/material-theme-builder).
Components reference semantic roles instead of hard-coded palette values. One configuration produces
light and dark schemes, tonal palettes, typography, shape tokens, and application breakpoints.

## Create and apply

Call the generator in server code or a build script:

```tsx
import { Button, ThemeProvider } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({
  sourceColor: '#386a20',
  typography: {
    brandFontFamily: 'Georgia, serif',
    plainFontFamily: 'Arial, sans-serif',
  },
});

export default function Page() {
  return (
    <ThemeProvider theme={theme} colorScheme="system">
      <Button variant="filled">Continue</Button>
      <Button variant="tonal">Learn more</Button>
    </ThemeProvider>
  );
}
```

By default, `ThemeProvider` renders a div with a CSS scope. It has no hooks, context, client directive,
effect, or style insertion registry. In an RSC it renders HTML and CSS-variable values with no
provider hydration. Passing a different `theme` into a client-rendered scope updates ordinary React
style properties, not CSS rules.

`colorScheme` accepts `light`, `dark`, or `system` (default). CSS `color-scheme` and `light-dark()`
choose the corresponding values, including changes to the system preference. Nested providers reset
the theme and select their own scheme. A provider without `theme` uses the compiled default Material
theme.

## ThemeProvider slots

ThemeProvider exposes only `children`, `theme`, `colorScheme`, `slots` and `slotProps` at the top
level. Pass native attributes, `className`, `style`, event handlers and `ref` through `slotProps.root`:

```tsx
<ThemeProvider
  theme={theme}
  colorScheme="light"
  slotProps={{ root: { id: 'app-theme', className: 'app-theme', dir: 'rtl' } }}
>
  {children}
</ThemeProvider>
```

The default root is a `div`. `slots.root` can replace it with a compatible HTML element or a React
component accepting div-compatible props. A custom component must forward its props, children and
ref to the actual scope element. Slot props retain the default div types; replacement-specific props
and automatic polymorphic ref inference are not supported. For example, `slots={{ root: 'section' }}`
changes the wrapper without adding a client boundary.

The compiled theme class is retained alongside `slotProps.root.className`. Generated theme variables
merge with `slotProps.root.style`, whose values take precedence. The component owns `data-md3-theme`,
`data-color-scheme` and children. Slot prop types exclude children and raw HTML. Static slot
objects work in RSC; handlers and callback refs belong in consumer client components. No React context,
hooks or runtime CSS insertion are added by slot composition.

Migration: move existing top-level DOM props into `slotProps.root`, including `className`, `style`,
`id`, `dir`, `aria-*`, `data-*` and `ref`. Top-level DOM props are no longer accepted or forwarded.
The `ThemeProviderSlots` and `ThemeProviderSlotProps` types are exported from the package root and
`/theme-provider` alongside `ThemeProviderProps`.

The color generator is exported separately from `/theme`; importing Button or ThemeProvider does not
import it. Do not call `createTheme` in a client render or on each button render. Storybook receives
precomputed JSON themes rather than running color generation in the browser.

## Options

| Option                          | Meaning                                                                                                               |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `sourceColor`                   | Opaque `#rrggbb` seed; default `#6750a4`                                                                              |
| `variant`                       | Google's `tonalSpot` (default) or `expressive` palette algorithm                                                      |
| `contrastLevel`                 | System-scheme contrast level from -1 to 1; default 0                                                                  |
| `keyColors`                     | Optional primary, secondary, tertiary, neutral, neutralVariant, and error key colors                                  |
| `schemes.light`, `schemes.dark` | Explicit overrides of recognized MD3 semantic color roles                                                             |
| `customColors`                  | Named extra colors with optional harmonization, enabled by default                                                    |
| `typography`                    | Brand/plain font stacks and per-role baseline/emphasized TypeStyle overrides                                          |
| `shape`                         | MD3 extraSmall, small, medium, large, largeIncreased, extraLarge, extraLargeIncreased and extraExtraLarge radii in px |

The `expressive` color algorithm is a palette choice; it is not what makes the Button an Expressive
component. Button shape, size, selection, states, and motion are implemented separately.

```ts
const theme = createTheme({
  sourceColor: '#6750a4',
  keyColors: { secondary: '#006c4c', tertiary: '#845400' },
  customColors: {
    success: { value: '#008544', harmonize: true },
  },
  shape: { medium: 18 },
});
```

Custom color names are lower-case kebab-case. For example:

```ts
const theme = createTheme({
  sourceColor: '#6750a4',
  customColors: {
    'success': { value: '#008544' },
    'brand-fixed': { value: '#123456', harmonize: false },
  },
});
```

Key colors generate tonal palettes; they are not assigned directly to the primary/secondary role.
For exact role values, use a scheme override and keep the matching foreground roles readable. Only
generated, unmodified role pairs inherit the generator's contrast behavior.

The generator uses Google's Material Color Utilities 0.4.0 and the 2025 color specification. It
includes current tone-based surface containers and fixed accents. It does not recreate the older
Surface 1–5 elevation overlay export from the 2021 article.

## Motion schemes

`motionScheme: 'expressive' | 'standard'` selects the independent MD3 spring scheme; expressive is
used by default. It does not follow the color `variant`. The theme includes `motion.fast/default/slow`
spatial/effects springs and their precompiled CSS variables. Components inherit these through the
normal CSS scope, including portals and nested themes. See [Motion](motion.md) for parameters,
component mapping, reduced motion, and the limits of CSS spring approximations.

## Layout breakpoints

`createTheme({ breakpoints: { sm: 640, md: 1024 } })` configures the shared xs/sm/md/lg/xl scale.
Apply it with `<ThemeProvider theme={theme}>` or export it using `themeToCss`. Every width has an
inheritable `--md-breakpoint-<name>` CSS variable. Dialog reads these variables for named maxWidth
values, including inside its portal. See [Breakpoints](breakpoints.md) for defaults, validation,
CSS overrides, and build-time media queries. These are library layout conventions rather than Google MD3 tokens.

## Returned tokens

The result is an immutable, JSON-serializable object containing `schemes.light`, `schemes.dark`,
`palettes`, `customColors`, `typography`, `shape`, `breakpoints`, `motionScheme`, `motion`, and `cssVariables`. Palettes expose standard tone
samples; scheme roles are resolved independently for light and dark mode by Google's algorithm.

Typography includes 15 baseline MD3 roles and 15 paired emphasized roles, such as bodyLarge and
bodyLargeEmphasized. Brand fonts apply to display/headline/titleLarge; plain fonts apply to other
roles in both sets. Each role can override fontFamily, fontSize, lineHeight, fontWeight and
letterSpacing through options.typography. Baseline/emphasized overrides are independent. Dimensions
are px in the object and emitted as rem tokens; emphasized CSS names use
--md-sys-typescale-emphasized-<role>-<property>. Font assets remain consumer-owned; variable-font axes
are outside this implementation. See [Typography](components/typography.md) for examples, validation
and source provenance.

Example CSS references:

```css
.callout {
  color: var(--md-sys-color-on-primary-container);
  background: var(--md-sys-color-primary-container);
  border-radius: var(--md-sys-shape-corner-medium);
  font-family: var(--md-sys-typescale-body-large-font);
}
.success {
  color: var(--md-custom-color-success-on-color);
  background: var(--md-custom-color-success-color);
}
```

There are no MUI palette aliases, spacing system, component style overrides, runtime `sx`
resolver, or context-based `useTheme` API.

## Export a custom theme as build-time CSS

`ThemeProvider theme={theme}` supports server-created themes using style attributes. To deliver
custom token values entirely as CSS, generate a stylesheet in the consumer's build:

```js
import { writeFile } from 'node:fs/promises';
import { createTheme, themeToCss } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({ sourceColor: '#386a20' });
await writeFile('app/brand.css', themeToCss(theme, { selector: '.brand' }));
```

Import that CSS after the library stylesheet, then use
`<ThemeProvider slotProps={{ root: { className: 'brand' } }} colorScheme="system">`. No theme object or color utility needs to
reach the browser. The Next.js fixture exercises this path as well as a server-created inline theme.

Modern browsers with CSS `light-dark()`, `color-mix()`, and `linear()` support are required. Browser
behavior is currently verified in Chromium; other engines need their own coverage.

Surface and Card use the corner scale directly. The Expressive additions largeIncreased (20px),
extraLargeIncreased (32px) and extraExtraLarge (48px) can be overridden through createTheme alongside
the existing radii. Shape's 35 decorative silhouettes use their fixed official geometry; they inherit
theme colors rather than the container corner scale. See components/surface.md and components/shape.md.
