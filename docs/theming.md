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

`colorScheme` accepts `light`, `dark`, `system` (default), or `inherit`. CSS `color-scheme` and `light-dark()`
choose the corresponding values, including changes to the system preference. Nested providers reset
the theme and select their own scheme. A provider without `theme` uses the compiled default Material
theme. `inherit` follows the nearest ancestor's native `color-scheme`; unlike `system`, it does not
reset an explicitly selected document or parent scheme back to the OS preference. The
`ColorSchemePreference` type remains `light | dark | system` for stored user preferences;
`ColorSchemeScope` additionally includes `inherit` for provider scopes.

### Alpha migration: callback scheme types

**Source-breaking change from alpha.5:** `ThemeProviderOwnerState.colorScheme` now has type
`ColorSchemeScope`. This also affects existing `slotProps.root` callbacks whose providers only
use `light`, `dark`, or `system`: the shared owner-state type includes the new `inherit` case.
Change callback-local annotations and helper parameters from `ColorSchemePreference` to
`ColorSchemeScope`, or explicitly narrow the scope before treating it as a stored preference:

```tsx
import type { ColorSchemePreference, ColorSchemeScope } from '@flaut-travel/react-md3e/theme-provider';

<ThemeProvider
  slotProps={{
    root: (state) => {
      const scope: ColorSchemeScope = state.colorScheme;
      const preference: ColorSchemePreference | undefined = scope === 'inherit' ? undefined : scope;

      return { 'data-scope': scope, 'data-preference': preference };
    },
  }}
/>;
```

`inherit` is not a persisted user preference and is not an alias for `system`. Keep controller/storage
values typed as `ColorSchemePreference`; resolve inherited choices through their actual ancestor or
document controller when needed. There is no compatibility adapter that misreports an inherited scope.

## Restore a saved preference before first paint

RSC cannot read browser localStorage. The optional `InitColorSchemeScript` writes the document's
`data-color-scheme` attribute and native `style.colorScheme` before displayed content is parsed,
independently of React hydration. Both palettes are already in the CSS; no rules or theme tokens
are generated in the browser. Use it once in the persistent root layout, before content and outside
deferred Suspense boundaries:

```tsx
// Includes @layer reset, md3e, app; before any automatically loaded library CSS.
import './globals.css';
import { InitColorSchemeScript } from '@flaut-travel/react-md3e/init-color-scheme-script';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript storageKey="md3e-mode" defaultMode="system" />
        <ThemeProvider colorScheme="inherit">{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

The bootstrap is a server-compatible component, not a client provider. Its independent subpath
automatically imports CSS, so the application layer-order prelude must load **before that import**,
not only before visible components. In Next root layouts, import the stylesheet containing
`@layer reset, md3e, app;` first as shown above. Declaring that order after a layer has already
appeared cannot retroactively reorder it; a reset above `md3e` can mask component typography and
the document's lowered light/dark compatibility flags.

Its independent subpath
loads a tiny compiled document stylesheet, never the theme generator. Props are `storageKey` (default `md3e-mode`),
`defaultMode` (default `system`) and optional CSP `nonce`. Only saved `light`, `dark` and `system`
values are accepted. Missing/invalid/blocked storage falls back to defaultMode. Configuration is
serialized as data with HTML-sensitive characters escaped. Pass a per-response nonce from the
application when CSP requires one; never reuse a hard-coded nonce in production.

Browsers [hide the nonce content attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/nonce#accessing_nonces_and_nonce_hiding)
while preserving the script's `nonce` property. Older
supported React 19 releases can compare that hidden attribute during hydration. The bootstrap opts
only its own nonced script into React's [local hydration escape hatch](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors);
it adds no client boundary and does not
suppress the document or sibling content. Without a nonce, configuration mismatches still produce
normal hydration diagnostics. Keep the bootstrap's storage key and default mode consistent between
server rendering and hydration in all cases.

The global provider must use `inherit`: its existing default `system` deliberately establishes an
independent OS-following scope. A nested `colorScheme="light"`, `"dark"` or `"system"` can still opt
out of the document preference. Custom palette data is independent of this mode selection.
Reserve the document's `data-color-scheme`, `style.colorScheme` and scheme CSS rules for the bootstrap/controller;
do not separately control them with React state or a ThemeProvider rendered as the `html` element.
The bootstrap supplies document scheme selectors as ordinary precompiled CSS. This matters when
a consumer compiler lowers `light-dark()` into declarative compatibility variables: an inline
native scheme alone cannot update those generated selectors. Keep generic resets below library
styles (for example in a reset cascade layer), and remove duplicate document `color-scheme` rules
when adopting this owner. The provider declares `system` only on its explicit system selector so
an inheriting scope does not create local OS-driven compatibility variables. No private compiler
variable names are part of this API.
The document rules are gated by the bootstrap script's presence, so importing an aggregate stylesheet
without rendering the bootstrap does not opt the document into global scheme management.

An explicit `slotProps.root.style.colorScheme` on a scope also overrides its scheme CSS and is
therefore intentionally outside the inheritance recipe.

Keep preference interactions in a small consumer client component. Its initial state may be
unknown during SSR/hydration; mounting should only read the initialized document, never write a
temporary `system` value over it. On user input, update both document fields and storage:

```ts
function setPreference(mode: 'light' | 'dark' | 'system') {
  document.documentElement.dataset.colorScheme = mode;
  document.documentElement.style.colorScheme = mode === 'system' ? 'light dark' : mode;

  try {
    localStorage.setItem('md3e-mode', mode);
  } catch {
    // The selected appearance still works without persistence.
  }
}
```

Use the same key/default in the bootstrap and controller. To retain a previous MUI preference,
configure both with `mui-mode`. Updating only React state or only the data attribute does not update
this native document scheme. `system` stays `light dark`, so CSS follows OS changes without a JS
media-query subscription. With all JavaScript disabled or the bootstrap disallowed by CSP, stored
localStorage is unavailable: server-specified/system CSS remains the intentional fallback. A
cookie-based server strategy is an alternative, not a requirement of this protocol.

The fixture route `/theme-initialization` demonstrates the complete pattern with a server scope,
consumer controls, independent nested scopes and delayed RSC content. Regression requirements and
limits are recorded in [the initial invariant inventory](testing/theme-initialization-invariants.md).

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

See [font integration](fonts.md) for local WOFF2, Next.js, Fontsource, and system-font recipes.
Font loading stays application-owned. Each ThemeProvider establishes a complete token scope rather
than merging with its parent; `colorScheme="inherit"` does not inherit typography. Declare font aliases
on the scope or an ancestor, and preserve the intended theme at custom portal destinations.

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
