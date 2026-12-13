# Fonts

react-md3e controls **which font a typography role uses**, not **how that font is loaded**.
Applications can use their own static or variable fonts, multiple families, system fonts, Fontsource,
or a font service. Roboto is a replaceable default, not a required download.

The existing theme and CSS APIs are sufficient for these integrations. No Next.js dependency,
client font loader, additional provider, or font package is required by the library. Theme generation
stays in server/build code; component CSS is precompiled. See [theming](theming.md),
[Typography](components/typography.md), and [CSS loading](css-loading.md).

Source review: **2026-12-08**. Next.js implementation details below are pinned to **16.4.6**.
The recipes are integration examples, not executed fixtures or performance measurements. Font files
shown in examples are application-owned placeholders and are not included in this repository.

## Choose a loading strategy

| Strategy                                    | Convenience and performance                                                                                                                              | SSR/RSC and bundlers                                                                                                        | Caching, licensing, and maintenance                                                                                                                       |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local WOFF2 with ordinary `@font-face`      | Full control over faces, subsets, preload, and fallback metrics; the application prepares its files.                                                     | CSS-only; works with Next.js, React/Vite, CSR, and SSR.                                                                     | Use versioned asset URLs and appropriate hosting headers. The application owns web-embedding/self-hosting rights and asset maintenance.                   |
| `next/font/google`                          | Downloads Google-provided font assets for self-hosting; generates CSS, preload, and fallback adjustments. Requires Google access during the build.       | Next.js integration, including RSC; not a portable Vite API.                                                                | Assets are served by the application. Preserve each font's license; behavior follows the selected Next.js version.                                        |
| `next/font/local`                           | Convenient for custom files and offline builds; does not automatically shrink or subset those files.                                                     | Next.js integration, including RSC and Webpack/Turbopack.                                                                   | Emits static assets. The application supplies licensed files and remains responsible for their preparation and updates.                                   |
| Fontsource                                  | Versioned npm packages with ready-made CSS; select static faces or a variable package. Installed package contents are not the same as browser downloads. | Needs a CSS/assets-aware bundler such as Vite, Webpack, or Next.js. Native Node SSR must not directly evaluate CSS imports. | Normal application asset caching. Pin package versions and preserve the selected font's license. Adds application dependencies, not library requirements. |
| System fonts                                | No font assets or font network requests; appearance and metrics vary by platform.                                                                        | No loading integration; works in CSR, SSR, and RSC.                                                                         | No redistributed font files or font cache configuration. Lowest maintenance, but test representative operating systems.                                   |
| External font/CDN service                   | Convenient catalog or commercial service; additional connections and external availability can affect delivery.                                          | A stylesheet link can be emitted in server HTML; a JavaScript loader is not inherently required.                            | Service-controlled caching and updates; account for CSP/CORS, service terms, font embedding rights, and any fees.                                         |
| Separate react-md3e font package or adapter | Would currently duplicate font loaders or distribution packages.                                                                                         | Framework adapters add a compatibility matrix; mandatory integration would compromise framework independence.               | Font binaries, subsets, licenses, and framework versions add maintenance. Not needed for the scenarios in this guide.                                     |

The portable starting point is application-owned WOFF2 plus `@font-face`. In a Next.js application,
`next/font/local` is a convenient wrapper around prepared local files; `next/font/google` is useful
when the selected family is in Google's catalog and build-time network access is acceptable.
Fontsource is an optional asset-distribution choice. System fonts are a valid zero-download choice.

[Fontsource installation](https://fontsource.org/docs/getting-started/install) explains its CSS/bundler
requirements. [MDN's `@font-face` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face)
recommends WOFF2 for modern web delivery. The actual saving depends on the compared files, glyphs,
styles, and axes; changing the filename extension does not convert a font.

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

This example assigns families; it does not load any of them. Supply their font faces separately.
There is no two-family limit: individual roles and fallback stacks can reference additional families.

Each role accepts `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, and `letterSpacing`.
Size, line-height, and tracking are finite numbers in CSS px, emitted as rem using a 16px reference;
size and line-height must be positive. Weight must be within 1–1000. A family must be a nonempty
string. Unknown roles/properties and invalid metrics throw during generation.

Baseline and emphasized overrides are independent: changing `bodyLarge` does not change
`bodyLargeEmphasized`. Shared brand/plain stacks apply to both sets. The resolver does not inspect
font files or verify that a family, glyph, or weight exists. See
[`createTypography`](../packages/react-md3e/src/theme/create-typography.ts).

### CSS variables and API limits

A family can reference an application CSS variable:

```ts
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

Large and extra-large buttons therefore use the **brand** family by default. Setting only
`plainFontFamily` is not a universal control-font override. An unlayered reset such as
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

Setting `font-family` on `body` does not rewrite the library's role tokens. The same applies to a
Next.js font's `className` on an ancestor: descendants that explicitly select role families do not
simply inherit that ancestor's `font-family`.

[`ThemeProvider`](../packages/react-md3e/src/theme/theme-provider/theme-provider.component.tsx) renders
a native CSS scope without React theme context, hooks, or a client directive. Its scope's own
`font-family` uses the body role, or `themeProviderTokens.fontFamily` if overridden. That component
token changes the scope's property, not every descendant role's family.

Declare application font variables on the ThemeProvider root or an ancestor, such as `html`.
Custom properties resolve references in their values **before inheritance**, as specified by
[CSS Variables](https://www.w3.org/TR/css-variables-1/#cycles). A role token declared on a provider
cannot use a font variable that exists only on a descendant. Likewise, redefining only the alias
below an ancestor's already-resolved role token does not re-resolve that inherited token.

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
on that nested scope. `colorScheme="inherit"` inherits only the native color scheme; it does not
enable theme merging or typography inheritance.

### Portals follow the physical DOM

Dialog, Popover, Tooltip, and modal BottomSheet use the shared
[portal-container resolver](../packages/react-md3e/src/internal/hooks/use-portal-container.hook.ts).
It resolves the nearest theme or existing portal host, falling back to `body`, after hydration.
BottomSheet delegates to [Sheet](../packages/react-md3e/src/components/sheet/sheet.component.tsx).
The default destination therefore retains the enclosing theme's CSS ancestry without copying
computed styles. Interactive overlays mounting after hydration is not a font-loading requirement.

Variables on an unrelated trigger, field, or intermediate wrapper do not automatically reach a
popup mounted elsewhere. An explicit `container` outside the original theme needs its own correct
theme/ancestor token scope. Merely declaring a Next.js font variable on `html` makes the alias
available there, but does not supply missing role-token overrides outside the original theme.
See [physical DOM inheritance](customization.md).

## Next.js

### What next/font actually does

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
  Extra axes are opt-in; the documented default keeps the weight axis without requesting every
  possible additional axis. There is no promise to analyze an application's strings or remove all
  unused glyphs automatically.
- `next/font/local` generates font-face CSS and publishes the supplied files. It does **not**
  automatically convert TTF to WOFF2, subset glyphs, or trim variable axes. The
  [Webpack loader](https://github.com/vercel/next.js/blob/v16.4.6/packages/font/src/local/loader.ts)
  emits the input buffer; the [Turbopack implementation](https://github.com/vercel/next.js/blob/v16.4.6/crates/next-core/src/next_font/local/mod.rs)
  also uses the original file contents. Prepare suitable webfonts before calling it.

Both loaders generate family/style exports and support `display`, `preload`, fallback families,
and fallback metric adjustment. The documented display default is `swap`; preload defaults to true.
Google adjustment defaults to true; local adjustment defaults to Arial, with Times New Roman or
false available. Adjustment uses available metrics; it is not a guarantee of zero layout shift.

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

After adding the selected Fontsource package to the application's dependencies, import its CSS once
from the application entry or framework-approved global stylesheet location:

```ts
import '@fontsource-variable/inter';
```

In the separate server/build theme configuration, set the desired families to its actual CSS name,
for example `plainFontFamily: '"Inter Variable", system-ui, sans-serif'`. Set the brand family too if
it should use the same font. Do not import the CSS package into a plain Node theme-generation script.

For static packages, import the weights/styles used, such as `@fontsource/inter/400.css` and
`@fontsource/inter/500.css`, plus 700/italic faces when required. Normal imports do not include italic
automatically. Fontsource's generated `unicode-range` rules let the browser select subset files;
they do not imply that it downloads only individual glyph bytes. Check the
[installation](https://fontsource.org/docs/getting-started/install),
[variable-font](https://fontsource.org/docs/getting-started/variable), and
[subset](https://fontsource.org/docs/getting-started/subsets) guides for the selected package.

### System fonts without requests

Generate a theme with both stacks set explicitly and omit font-face/font-package imports:

```ts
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

### Fallbacks, font-display, and CLS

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

Neither `font-display`, matching line-height, nor Next's fallback adjustment guarantees zero CLS.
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

The current official guidance also includes language-height categories introduced in August 2026.
react-md3e does not automatically select script-height categories or expand fixed-height components
by language. Its role metrics and relevant component geometry can be overridden explicitly. A font
with all required glyphs can still need taller lines or controls; automatic script-height adaptation
would be a separate feature, not a reason to add a font loader.

## Measure three different sizes

Keep these results separate:

1. **npm distribution/install size:** the package tarball and unpacked contents, including files an
   application never imports. Account for optional application font dependencies separately.
2. **Emitted asset size:** all font files in a production build, including faces/subsets not used by
   the current route. A file copied to the output is not necessarily downloaded by every visitor.
3. **Actual browser transfer:** font/CSS bytes transferred for a specified route, text, weights,
   preload policy, and cache state. An unused font-face normally differs from an explicit preload.

Record unique URLs, file formats, response sizes, transferred bytes, and cache outcomes. Compare
TTF and WOFF2 with equivalent family/version, glyph coverage, styles, and axes before attributing a
difference solely to format. A consumer choosing full TTF files does not establish a library defect.
No numerical download reduction or Lighthouse improvement is claimed without measurements.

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

This guide records source-supported behavior and proposed checks. The placeholder recipes,
cross-browser rendering, font transfers, and CLS outcomes remain **UNVERIFIED** until exercised with
the application's real files and deployment. It makes no new Figma-parity or benchmark claim.
