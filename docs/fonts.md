# Fonts

The application loads fonts. The theme selects a font stack for each typography role.
Roboto is the default first choice, not a required download. No font package or client provider is required.
See [theming](theming.md), [Typography](components/typography.md), and [CSS loading](css-loading.md).

The source review on 2026-12-08 used Next.js 16.4.6. The recipes use placeholder files that you
supply in your application. They are not browser measurements or tested deployment configurations.

## Choose a loading strategy

| Strategy                                                         | When to use it                                  | What to check                                                                        |
| ---------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------ |
| [Local WOFF2 and `@font-face`](#local-static-and-variable-woff2) | Portable CSS for React, Vite, and Next.js       | Prepare licensed subsets and fallback metrics. Version URLs and configure caching.   |
| [`next/font/local`](#local-variable-fonts-in-app-router)         | Next.js with your own files or an offline build | Next.js emits the files you supply. It does not shrink them or remove unused glyphs. |
| [`next/font/google`](#google-fonts-alternative)                  | Self-host Google Fonts through Next.js          | The build needs network access. Choose preloads and verify the font license.         |
| [Fontsource](#optional-fontsource)                               | Versioned npm assets with CSS for a bundler     | Pin the package and choose faces. Keep CSS imports out of native Node.js.            |
| [System fonts](#system-fonts-without-requests)                   | No font file requests                           | Test metrics and glyphs on representative operating systems.                         |
| [External service](#external-font-services)                      | A provider hosts the stylesheet and files       | Check availability, caching, CSP, CORS, licensing, and fees.                         |

[Fontsource installation](https://fontsource.org/docs/getting-started/install) explains its CSS/bundler
requirements. [MDN's `@font-face` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face)
recommends WOFF2 for modern web delivery. The actual saving depends on the compared files, glyphs,
styles, and axes. Changing the filename extension does not convert a font.

Google Fonts are open-source, but usage and redistribution still follow each font's license; see
[the official FAQ](https://developers.google.com/fonts/faq). A Fontsource package or library wrapper
does not replace that license. Proprietary fonts may distinguish hosted-service use, self-hosting,
redistribution, and modification/subsetting rights. Check the license of the actual files selected.

## What the theme API controls

[`TypographyOptions` and `TypeStyle`](../packages/react-md3e/src/theme/theme.types.ts) support two
shared family stacks and independent overrides for all 30 styles:

| Setting                              | Applies to                                                                                |
| ------------------------------------ | ----------------------------------------------------------------------------------------- |
| `brandFontFamily`                    | All display and headline roles, plus `titleLarge`, including emphasized counterparts.     |
| `plainFontFamily`                    | `titleMedium`, `titleSmall`, all body and label roles, including emphasized counterparts. |
| A role such as `bodyLarge`           | Only that baseline role.                                                                  |
| A role such as `bodyLargeEmphasized` | Only that emphasized role.                                                                |

```ts
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({
  typography: {
    brandFontFamily: '"App Display", Georgia, serif',
    plainFontFamily: '"App Text", system-ui, sans-serif',
    bodyLarge: { fontSize: 18, lineHeight: 28 },
    bodyLargeEmphasized: { fontSize: 18, lineHeight: 28, fontWeight: 600 },
    labelLarge: { fontFamily: '"App Compact", system-ui, sans-serif' },
    labelLargeEmphasized: {
      fontFamily: '"App Compact", system-ui, sans-serif',
      fontWeight: 700,
    },
  },
});
```

Supply the font files separately. Individual roles and fallback stacks can reference more than two families.

Each role accepts `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, and `letterSpacing`.
Specify size, line height, and tracking as finite numbers in CSS pixels. The generator converts them to
`rem` using a 16px reference. Size and line height must be positive. Use weights between 1 and 1000
and nonempty family strings. Unknown roles, unknown properties, and invalid metrics throw `TypeError`.

Baseline and emphasized overrides are independent: changing `bodyLarge` does not change
`bodyLargeEmphasized`. Shared brand/plain stacks apply to both sets. The resolver does not inspect
font files or verify that a family, glyph, or weight exists. See
[`createTypography`](../packages/react-md3e/src/theme/create-typography.ts).

### CSS variables and API limits

A family can reference an application CSS variable:

```ts
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({
  typography: {
    brandFontFamily: 'var(--app-font-brand, Georgia, serif)',
    plainFontFamily: 'var(--app-font-plain, system-ui, sans-serif)',
  },
});
```

[`createTheme`](../packages/react-md3e/src/theme/create-theme.ts) preserves these family strings in
tokens such as `--md-sys-typescale-body-large-font` and
`--md-sys-typescale-emphasized-body-large-font`. The browser resolves the variables.
Brand/plain options are expanded into role tokens, not exposed as separate shared family CSS tokens.
Application variables provide that indirection when needed.

The numeric theme options do not accept strings such as `fontSize: 'var(--text-size)'`.
For CSS-driven values, override the documented system/component tokens in application CSS instead.
`fontStyle`, `fontVariationSettings`, `fontOpticalSizing`, and OpenType features are not fields of
`TypeStyle`; use native slot styles or application CSS for them. See [customization](customization.md).

## Where components read fonts

The shared [build-time typography helper](../packages/react-md3e/src/styles/theme-tokens.ts) emits
CSS variable references with default fallbacks. Component rendering does not resolve font files.

| Component/part                                                                                                                                                                                                                                   | Default typography source                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Typography](../packages/react-md3e/src/components/typography/typography.styles.ts)                                                                                                                                                              | Its selected baseline/emphasized role; default `bodyLarge`. `variant="inherit"` inherits the five font metrics, subject to component token overrides.    |
| [Button](../packages/react-md3e/src/components/button/button.styles.ts)                                                                                                                                                                          | Extra-small/small: `labelLarge`; medium: `titleMedium`; large: `headlineSmall`; extra-large: `headlineLarge`. Component label tokens can override these. |
| [TextField](../packages/react-md3e/src/components/text-field/text-field.styles.ts)                                                                                                                                                               | Input/adornments: `bodyLarge`; resting/floating label: `bodyLarge`/`bodySmall`; helper: `bodySmall`.                                                     |
| [List content](../packages/react-md3e/src/components/list-item-content/list-item-content.styles.ts)                                                                                                                                              | Primary: `bodyLarge`; secondary: `bodyMedium`; overline/trailing: `labelSmall`.                                                                          |
| [SearchBar](../packages/react-md3e/src/components/search/search-bar/search-bar.styles.ts)                                                                                                                                                        | `bodyLarge`, with component token overrides.                                                                                                             |
| [DialogTitle](../packages/react-md3e/src/components/dialog/dialog-title/dialog-title.styles.ts), [DialogContentText](../packages/react-md3e/src/components/dialog/dialog-content/dialog-content-text/dialog-content-text.styles.ts)              | `headlineSmall` and `bodyMedium`, respectively, with component token overrides.                                                                          |
| [Popover](../packages/react-md3e/src/components/popover/popover.styles.ts), [Tooltip](../packages/react-md3e/src/components/tooltip/tooltip.styles.ts), [BottomSheet](../packages/react-md3e/src/components/bottom-sheet/bottom-sheet.styles.ts) | System roles with component token overrides; their DOM scope determines inherited token values.                                                          |

Avatar, Chip, Menu, navigation, tabs, and the other text-bearing components likewise consume role
tokens or compose existing text/control components. Individual [slot guides](slots/README.md)
document their component tokens and native customization targets.

Large and extra-large buttons use the brand family. Changing `plainFontFamily` alone does not affect them. An unlayered reset such as
`button, input { font: inherit; }` can also override library typography; put broad resets in the
`reset` layer, following [the cascade contract](customization.md#cascade-guarantee).

### Defaults do not load Roboto

Both default stacks are `Roboto, system-ui, sans-serif`. Button also contains literal Roboto
fallbacks behind system tokens; other compiled defaults originate in the theme generator.
These are replaceable CSS fallbacks, not an unconditional family applied over a custom theme.

The published UI source graph contains no font-face registration, remote font import, `FontFace`
loader, or `document.fonts` loading effect. If Roboto is not installed or supplied by the application,
the browser selects a later available fallback. The separate [Storybook preview](../.storybook/preview.tsx)
imports Roboto 400/500/600/700 from the workspace's development-only Fontsource dependency; that is
not a consumer loading requirement. See the [package runtime dependencies](../packages/react-md3e/package.json).

## CSS scopes, nested themes, and portals

### Defining a variable is different from applying a family

Setting `font-family` on `body` or a Next.js font's `className` on an ancestor does not change role tokens.
A descendant that specifies its own font family does not inherit the ancestor's family.

[`ThemeProvider`](../packages/react-md3e/src/theme/theme-provider/theme-provider.component.tsx) renders
a native CSS scope without React theme context, hooks, or a client directive. Its scope's own
`font-family` uses the body role, or `themeProviderTokens.fontFamily` if overridden. That component
token changes the scope's property, not every descendant role's family.

Declare application font variables on the ThemeProvider root or an ancestor, such as `html`.
Custom properties resolve references in their values **before inheritance**, as specified by
[CSS Variables](https://www.w3.org/TR/css-variables-1/#cycles). A role token declared on a provider cannot use a font variable defined only on a descendant.
Changing the alias below the provider does not change the inherited role token.

Use a fallback inside the family reference, such as
`var(--app-font-plain, system-ui, sans-serif)`. It handles a missing variable, not missing glyphs;
glyph fallback still follows the resulting font-family stack.

### A nested ThemeProvider is a complete scope

The [compiled scope styles](../packages/react-md3e/src/theme/theme-provider/theme-provider.styles.ts)
declare a full default token set. A provider without `theme` resets system tokens to those defaults
rather than transparently inheriting the parent's custom typography. A newly generated theme is
also complete, not a partial merge with an ancestor's theme.

For nested themes, pass the desired typography options again, or reuse the same generated theme
when its tokens should stay identical. A CSS-exported nested theme must put its intended role values
on that nested scope. `colorScheme="inherit"` applies only to the native color scheme, not typography.

### Portals follow the physical DOM

Dialog, Popover, Tooltip, and modal BottomSheet use the shared
[portal-container resolver](../packages/react-md3e/src/internal/hooks/use-portal-container.hook.ts).
It resolves the nearest theme or existing portal host, falling back to `body`, after hydration.
BottomSheet delegates to [Sheet](../packages/react-md3e/src/components/sheet/sheet.component.tsx).
The default destination therefore retains the enclosing theme's CSS ancestry without copying
computed styles. The application can load fonts before the overlay mounts.

Variables on an unrelated trigger, field, or intermediate wrapper do not automatically reach a
popup mounted elsewhere. An explicit `container` outside the original theme needs its own correct
theme/ancestor token scope. A Next.js font variable on `html` makes the alias available throughout the document.
It does not apply a theme's role overrides outside that scope.
See [physical DOM inheritance](customization.md).

## Next.js

### How Next.js loads fonts

The [official font reference](https://nextjs.org/docs/app/api-reference/components/font) documents
the CSS exports, loading options, and route-dependent preloading. For Next.js 16.4.6:

- `next/font/google` fetches Google CSS and its font files during compilation and serves the assets
  from the application, so visitors do not request those fonts from Google. The loader requests
  modern-browser responses intended to provide WOFF2. Google supplies the prepared subsets and
  `unicode-range` declarations. See the [Google loader](https://github.com/vercel/next.js/blob/v16.4.6/packages/font/src/google/loader.ts)
  and [CSS fetcher](https://github.com/vercel/next.js/blob/v16.4.6/packages/font/src/google/fetch-css-from-google-fonts.ts).
- Google's `subsets` option selects files to **preload**, not all files to retain. The
  [CSS file parser](https://github.com/vercel/next.js/blob/v16.4.6/packages/font/src/google/find-font-files-in-css.ts)
  finds the response's font files and marks matching subsets for preload. Other emitted subsets can
  still be fetched when matching text is rendered. This is not application-text-based subsetting.
- Selected Google weights/styles and additional variable axes affect the requested assets.
  By default, the loader keeps the weight axis. Request extra axes explicitly.
  The loader does not analyze application strings to remove unused glyphs.
- `next/font/local` generates font-face CSS and publishes the supplied files. It does **not**
  automatically convert TTF to WOFF2, subset glyphs, or trim variable axes. The
  [Webpack loader](https://github.com/vercel/next.js/blob/v16.4.6/packages/font/src/local/loader.ts)
  emits the input buffer; the [Turbopack implementation](https://github.com/vercel/next.js/blob/v16.4.6/crates/next-core/src/next_font/local/mod.rs)
  also uses the original file contents. Prepare suitable webfonts before calling it.

Both loaders generate family/style exports and support `display`, `preload`, fallback families,
and fallback metric adjustment. Both default to `display: 'swap'` and `preload: true`.
The Google loader defaults to `adjustFontFallback: true`. The local loader defaults to `'Arial'`
and also accepts `'Times New Roman'` or `false`. Metric adjustment does not prevent every layout shift.

Preloading follows the page/layout using the font: a root layout can preload it on every route.
All files in one local loader call share its preload setting, so a long static face list can
preload more than the first screen needs. Define each loader once and reuse its exported object;
repeated calls create font instances rather than being the recommended sharing mechanism.

The emitted static URLs support cache reuse. Next's normal immutable-asset handling uses hashed
filenames and long-lived headers; see [Cache-Control](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers#cache-control).
Verify actual response headers on the chosen deployment, including any CDN/proxy configuration.

### Local variable fonts in App Router

These hypothetical files each contain normal faces with a weight axis covering 100–900. Change the
range, paths, fallback choice, and preload policy to match the files and routes actually used.

Define the loaders once in the application's `app/fonts.ts`:

```ts
import localFont from 'next/font/local';

export const brand = localFont({
  src: './fonts/Brand-VF.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--app-font-brand',
  display: 'swap',
  fallback: ['serif'],
  adjustFontFallback: 'Times New Roman',
});

export const plain = localFont({
  src: './fonts/Plain-VF.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--app-font-plain',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});
```

In `app/layout.tsx`, keep generation on the server and expose both variables on `html`:

```tsx
import './globals.css';

import type { ReactNode } from 'react';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { brand, plain } from './fonts';

const theme = createTheme({
  typography: {
    brandFontFamily: 'var(--app-font-brand, serif)',
    plainFontFamily: 'var(--app-font-plain, system-ui, sans-serif)',
  },
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk" className={`${brand.variable} ${plain.variable}`}>
      <body>
        <ThemeProvider theme={theme}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

Start `app/globals.css` with `@layer reset, md3e, app;` before any library stylesheet establishes
layer order. The component subpaths avoid requiring a Next Webpack root-import optimization setting.
Component CSS remains precompiled; `theme` supplies serializable custom-property values in the
server-rendered style attribute, not runtime rule insertion. No client wrapper is needed for fonts.

Next generates the family names. Consume `brand.variable`/`plain.variable` and the configured CSS
variables, or pass `brand.style.fontFamily`/`plain.style.fontFamily` to the theme on the server.
Do not hard-code guessed generated names, or assume the literal string `Inter` refers to Next's face.

For local static fonts, use a `src` array with an accurate `path`, `weight`, and `style` for each
supplied file. Do not label a regular static file with a variable weight range. Include real italic
files if the application needs italic rather than relying unintentionally on synthesis.

### Google Fonts alternative

Replace the loader definitions with the following; the layout and theme mapping stay the same:

```ts
import { Inter, Manrope } from 'next/font/google';

export const brand = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--app-font-brand',
  display: 'swap',
});

export const plain = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--app-font-plain',
  display: 'swap',
});
```

These are optional example families, not library defaults. Select supported subsets/axes for the
chosen font and check actual glyph coverage. Latin/Cyrillic preload choices do not establish that
every currency symbol or other script is covered. Build-time Google access is still necessary.

## React/Vite and other CSS-aware applications

### Local static and variable WOFF2

In the application's `src/fonts.css`, reference font files relative to that stylesheet:

```css
@layer reset, md3e, app;

@font-face {
  font-family: 'App Brand';
  src: url('./fonts/Brand-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'App Brand';
  src: url('./fonts/Brand-Medium.woff2') format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'App Plain';
  src: url('./fonts/Plain-VF.woff2') format('woff2');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
```

Here the brand has two static faces and the plain font is variable. These declarations describe the
files; they do not create missing weights or glyphs. Add faces if role overrides need other weights.

Generate the theme as static CSS before Vite builds. For example, run this application-owned
`scripts/generate-theme.mjs` from the application's root before its dev/build commands:

```js
import { writeFile } from 'node:fs/promises';
import { createTheme, themeToCss } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({
  typography: {
    brandFontFamily: '"App Brand", Georgia, serif',
    plainFontFamily: '"App Plain", system-ui, sans-serif',
  },
});

await writeFile('src/theme.generated.css', themeToCss(theme, { selector: '.app-theme' }));
```

Import both stylesheets and apply the class to the provider's native root:

```tsx
import './fonts.css';
import './theme.generated.css';

import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { Typography } from '@flaut-travel/react-md3e/typography';
import { Button } from '@flaut-travel/react-md3e/button';

export function App() {
  return (
    <ThemeProvider slotProps={{ root: { className: 'app-theme' } }}>
      <Typography component="h1" variant="displaySmall">
        Подорожі
      </Typography>
      <Button>Продовжити</Button>
    </ThemeProvider>
  );
}
```

The generated class writes the theme values on the same scope as the library defaults. Its ordinary
unlayered declarations override the library's `md3e` layer. The theme generator stays outside the
browser graph. This technique also works in Next.js if all theme values should be build-time CSS.

[Vite's asset handling](https://vite.dev/guide/assets) processes CSS `url()` references, includes their
assets in the build graph, and generates hashed names. Small assets may be inlined according to
the application's asset configuration. Files in `public` are copied without hashing: version their
URLs explicitly if they need immutable caching. The production server/CDN supplies cache headers.
For a non-root deployment, use the application's supported base-path handling rather than assuming
every root-relative font URL remains correct.

For SSR, include the emitted CSS through the framework/bundler's HTML or asset-manifest integration
before rendering needs it. Do not substitute a browser-only `new URL(..., import.meta.url)` recipe
for SSR asset integration. No font-related client effect or hydration boundary is required.

### Optional Fontsource

Add the font package to your application. Import its CSS once in the application entry or global stylesheet.
For example, [Storybook](../.storybook/preview.tsx) uses these static weights from `@fontsource/roboto`:

```ts
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/600.css';
import '@fontsource/roboto/700.css';
```

Import only the weights and styles you use. Normal faces do not include italic.
For a variable font such as Inter, install `@fontsource-variable/inter` and import it in the application entry.
Use its CSS family name in the theme, for example `plainFontFamily: '"Inter Variable", system-ui, sans-serif'`.
Set the brand family too if both stacks should use Inter. Do not import font CSS in a Node.js theme script.

Fontsource's `unicode-range` rules let the browser select subset files, not individual glyph bytes.
See the
[installation](https://fontsource.org/docs/getting-started/install),
[variable-font](https://fontsource.org/docs/getting-started/variable), and
[subset](https://fontsource.org/docs/getting-started/subsets) guides for the selected package.

### System fonts without requests

Generate a theme with both stacks set explicitly and omit font-face/font-package imports:

```ts
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({
  typography: {
    brandFontFamily: 'system-ui, sans-serif',
    plainFontFamily: 'system-ui, sans-serif',
  },
});
```

Use this in server/build code and apply it through either integration above. System fonts need no
font file downloads, but identical CSS does not guarantee identical rendering on different devices.

### External font services

Add the service's stylesheet link to the application document/head, then reference its documented
family names through the same typography options. Choose requested styles and delivery policy using
the service's own controls; see, for example, [Google's CSS API](https://developers.google.com/fonts/docs/css2).
This is different from `next/font/google`: a direct service link can make visitor-side requests to
the provider. Do not assume a font cached for another website eliminates those requests.

## Weights, language coverage, and layout stability

### Real faces and variable axes

The default scale requests weights 400/500 and emphasized weights 500/700; custom styles can request
others. [The numerical scale](../packages/react-md3e/src/tokens/material-tokens.ts) does not ensure a
matching file exists. With static fonts, missing weights can cause nearest-face selection or browser
synthesis; with variable fonts, declare the real supported range and use `font-weight` for `wght`.

Do not globally pin `"wght"` through `font-variation-settings` if role weights should remain distinct.
Other axes and features can be configured in application CSS where appropriate. The library does
not configure or animate them automatically. A variable file can replace several static faces,
but is not necessarily smaller than the one or two static faces a particular screen needs.

The application's [font-synthesis policy](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-synthesis)
determines whether browsers may synthesize unavailable styles. `font-synthesis: none` does not add a
real medium, bold, or italic face. Inspect the rendered text, including nested `strong` and `em`.

### Scripts and currency symbols

WOFF2 is a delivery format, not a language-coverage guarantee. Check the selected files for the
application's actual text: Latin accents, Ukrainian `Ґґ Єє Іі Її`, other required scripts, and currency
symbols such as `₴ € $ £ ¥ ₹ ₺ ₾ ₸`. Test combining marks, shaping, and mixed-script strings where used.
A generic subset name alone is not evidence that a particular symbol exists.

`unicode-range` chooses which face/subset file may be used; it does not subset a full binary by
itself. Prepare actual subsets with licensed tooling if needed, and provide script-appropriate
fallback families. Do not preload every script merely because it exists in the catalog.

### Fallbacks, `font-display`, and cumulative layout shift (CLS)

Choose fallback families for both readability and compatible metrics: glyph widths, x-height,
ascender/descender, and line gap can change wrapping and alignment. The
[`@font-face` descriptors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face)
include `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` for measured
fallback adjustments; do not copy unexplained percentages from another font.

`font-display: swap` allows early fallback rendering and a later replacement; that replacement may
shift layout. `optional` can leave the fallback in use for the current navigation if the font is late.
Preload only genuinely critical faces with matching URLs and request/CORS modes. Preloading every
weight, script, and family can consume bandwidth without benefiting the current screen. See
[font delivery guidance](https://web.dev/articles/font-best-practices).

Neither `font-display`, matching line height, nor Next.js fallback adjustment guarantees zero CLS.
Measure the actual transition from fallback to font, including TextField labels/notches, narrow
buttons, multiline content, and already-open overlays.

### Material 3 and Expressive customization

[Material's type-scale guidance](https://m3.material.io/styles/typography/type-scale-tokens) permits
replacing Roboto, using brand/plain families, and customizing baseline/emphasized styles independently.
Its scale contains 15 baseline and 15 emphasized roles. Expressive does not require a mandatory
Roboto Flex download. The [font guidance](https://m3.material.io/styles/typography/fonts) distinguishes
default faces from optional variable-font expression.

Choose expressive faces for suitable display/headline content; preserve readability for body and
small labels. Adjust line-height and tracking for the selected font rather than assuming Roboto's
metrics fit every family. See [applying type](https://m3.material.io/styles/typography/applying-type).

The guidance reviewed in December 2026 includes language-height categories introduced in August 2026.
react-md3e does not automatically select script-height categories or expand fixed-height components
by language. Its role metrics and relevant component geometry can be overridden explicitly. A font with all required glyphs can still need taller lines or controls.

## Measure package size, build output, and network transfers

These measurements answer different questions:

| Measure          | What to include                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------------------------- |
| npm distribution | The tarball and unpacked contents, including unused files. Count optional font packages separately.  |
| Build output     | Every emitted font file, including faces and subsets unused on the current route.                    |
| Network transfer | Font and CSS bytes transferred for a specific route, text, weights, preload policy, and cache state. |

Record unique URLs, file formats, response sizes, transferred bytes, and cache outcomes. Compare
TTF and WOFF2 with equivalent family/version, glyph coverage, styles, and axes before attributing a
difference solely to format. Measure any claimed transfer or Lighthouse improvement in the application.

## Integration verification checklist

Before component checks, record dated, source-derived invariants following [UI quality assurance](testing/ui-quality.md).
Define readable glyph bounds, permitted wrapping/truncation, label/notch relationships, and overlay
scope expectations before examining screenshots or results. If font arrival overlaps motion, define
and inspect the required intermediate geometry as well as settled states.

| Check                     | Evidence and expected outcome                                                                                                                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No implicit loader        | An isolated consumer without font imports makes no font requests caused by react-md3e. Do not use the font-loading Storybook preview as this control.                                                                                       |
| Family and role selection | All 30 styles, button sizes, input/labels/helpers, and representative composed components use the configured families. Check actual rendered fonts/glyphs, not only computed `font-family`.                                                 |
| Faces and scripts         | Exercise static and variable fonts, baseline/emphasized, custom weights, italic, Ukrainian/currency specimens, and required complex scripts. Record fallback or synthesis explicitly.                                                       |
| SSR/RSC and streaming     | CSS/tokens are available with server HTML; generation and font-loading effects are absent from the UI client graph. Inspect static content with JavaScript disabled separately from interactive overlays.                                   |
| Variable scope            | Test aliases on `html`, on the provider root, missing, and only below the declaring provider. Correct placement selects the intended family; missing aliases use the documented fallback.                                                   |
| Nested themes and portals | Use two distinct typography themes with Dialog, Popover, Tooltip, and BottomSheet. Check default destinations, a custom external container with its own theme, repeated opening, and the documented reset from an unthemed nested provider. |
| Loading and geometry      | Capture cold-cache, delayed/failed fonts, fallback-to-font swaps, narrow layouts, text zoom, RTL, and tall scripts. Measure layout shifts and actually inspect resulting images; retain anomalies.                                          |
| Cache and deduplication   | Compare cold/warm navigations, client routing, lazy imports, and repeated overlay mounting. Separate repeated request entries, revalidation, cached responses, and repeated network byte transfers.                                         |
| Build/deployment          | Exercise the supported Next Webpack/Turbopack and Vite CSR/SSR setups. Verify emitted font formats, correct asset/base URLs, stylesheet inclusion, preload URL matching, MIME/CORS, and production cache headers.                           |

For Next loaders, define fonts once and check emitted URLs rather than assuming repeated calls
deduplicate everything. Use browser Network/HAR or equivalent protocol evidence for transfers;
cross-origin Resource Timing can hide size details without the appropriate timing permissions.
The CSS Font Loading API can help wait for a face, but does not by itself prove that every visible
glyph came from the intended file or that no synthetic style was used.

Cross-browser rendering, network transfers, and cumulative layout shift (CLS) remain **UNVERIFIED**
until you test the application's own fonts and deployment.
