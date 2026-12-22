# Creating a Material 3 theme

`createTheme` generates light and dark schemes, tonal palettes, typography, shape, motion, and layout tokens.
Components use semantic roles rather than palette indices. The color model follows Google's
[Material Theme Builder](https://m3.material.io/blog/material-theme-builder) and
[builder repository](https://github.com/material-foundation/material-theme-builder).

## Create and apply

Import the generator from `@flaut-travel/react-md3e/theme` in server code or a build script.
Do not call it in client rendering. For example, in a React Server Component:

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

`ThemeProvider` renders a `div` by default. It sets CSS variables without React context, hooks, or
runtime rule insertion. In a Server Component the provider needs no hydration. Changing `theme`
in a client-rendered scope updates inline style values.

A provider without `theme` uses the compiled defaults. Nested providers establish complete token scopes.
The `colorScheme` prop controls the native CSS `color-scheme` independently of those tokens:

| Value              | Behavior                                                                     |
| ------------------ | ---------------------------------------------------------------------------- |
| `system` (default) | Follows the operating system even when an ancestor forces a different scheme |
| `inherit`          | Follows the nearest ancestor's scheme, including a saved document preference |
| `light` or `dark`  | Forces that scheme within the scope                                          |

CSS `light-dark()` selects the corresponding role colors. `inherit` does not merge typography, shape,
motion, or breakpoint values from the parent.

### Alpha migration: callback scheme types

In [alpha.6](../packages/react-md3e/CHANGELOG.md#100-alpha6), `ThemeProviderOwnerState.colorScheme`
changed to `ColorSchemeScope`. Even if your provider never uses `inherit`, the callback type includes it.
Change scope-local annotations and helper parameters from `ColorSchemePreference` to `ColorSchemeScope`.
Before storing a preference, exclude `inherit`:

```tsx
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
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

Only `light`, `dark`, and `system` are stored preferences. Resolve an inherited scheme through its
ancestor or document controller. Do not map `inherit` to `system`.

## Portal containers

Overlays inherit CSS variables and the color scheme from their portal host. By default, the host
is the nearest theme scope or parent portal, or the document body if neither exists.

Pass an element to `container` to choose a different host. If the host uses a ref, pass
`container={() => hostRef.current}`. Return an existing element or `null` for the default host.
Don't create a new element in the callback. The overlay checks the host after refs attach
and again when it opens. Retained overlays can also check the host while closed, before
focus moves into the popup. You can reuse the same callback if the host changes between openings.

## Restore a saved preference before first paint

Server code cannot read browser `localStorage`. Render `InitColorSchemeScript` once in the persistent
root layout, before visible content and outside deferred Suspense boundaries. It sets the document's
`data-color-scheme` attribute and `style.colorScheme` before React hydrates.

Start `globals.css` with `@layer reset, md3e, app;` and import it first.
The script entry also loads a stylesheet. A later layer declaration cannot reorder existing layers.

```tsx
import './globals.css';
import type { ReactNode } from 'react';
import { InitColorSchemeScript } from '@flaut-travel/react-md3e/init-color-scheme-script';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

export default function RootLayout({ children }: { children: ReactNode }) {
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

Use `inherit` for the application scope. Explicit `light`, `dark`, or `system` scopes can opt out.
An inline `slotProps.root.style.colorScheme` also overrides the provider's scheme CSS.

### Script options and content security policy

| Prop          | Meaning                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------- |
| `storageKey`  | String key in `localStorage`. Defaults to `md3e-mode`.                                            |
| `defaultMode` | Fallback for absent, invalid, or blocked storage. Accepts `light`, `dark`, or `system` (default). |
| `nonce`       | Optional per-response nonce for a content security policy (CSP) that restricts inline scripts.    |

The script escapes HTML-sensitive characters in its configuration. Use a fresh nonce for each response.
Browsers [hide the nonce attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/nonce#accessing_nonces_and_nonce_hiding)
but retain the script's `nonce` property. Older React 19 versions can compare the hidden attribute
during hydration. The component uses [`suppressHydrationWarning`](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors)
only on its own script when a nonce is present. Without a nonce, configuration mismatches still
produce diagnostics. Keep the server and client options identical.

The example applies a separate suppression to `html` because the script changes its attributes before
hydration. Do not render a second owner for these attributes, such as a `ThemeProvider` with an `html` root.

### Document styles and preference changes

Keep document scheme rules under the script's control. A consumer compiler can translate `light-dark()`
into compatibility variables. In that case, an inline native scheme alone cannot update the generated selectors.
The [document stylesheet](../packages/react-md3e/src/theme/init-color-scheme-script/init-color-scheme-script.styles.ts)
provides matching selectors only when the script element is present. Importing the aggregate stylesheet
alone does not opt in. Place resets below `md3e` and remove competing document `color-scheme` rules.

On mount, read the initialized document. Do not overwrite the saved choice with temporary client state.
When the user selects a preference, update both document fields and storage in a Client Component:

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

Use the same key and default in both places. To retain a previous MUI preference, configure both with
`mui-mode`. For `system`, `light dark` lets CSS track OS changes without a media query subscription.
If JavaScript is disabled or CSP blocks the bootstrap, CSS or the server determines the initial scheme.
A server-readable cookie is an alternative to browser storage.

The [fixture](../apps/next-fixture/app/theme-initialization/) demonstrates nested scopes, controls, and streamed
content. See the [initial requirements](testing/theme-initialization-invariants.md) for verification limits.

## ThemeProvider slots

The top-level props are `children`, `theme`, `colorScheme`, `slots`, and `slotProps`.
Move native attributes, events, `className`, `style`, and `ref` to `slotProps.root`:

```tsx
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

<ThemeProvider colorScheme="light" slotProps={{ root: { id: 'app-theme', className: 'app-theme', dir: 'rtl' } }}>
  <p lang="ar">مرحبا</p>
</ThemeProvider>;
```

`slots.root` can replace the `div` with a compatible element or a component that forwards props, children,
and the ref. For example, `slots={{ root: 'section' }}` changes the wrapper without adding a client boundary.
The [slot types](slots/theme-provider.md) still describe a `div`. They do not infer replacement-specific props or refs.

The root keeps the compiled class alongside your class. Your `slotProps.root.style` values override generated
inline variables with the same names. The provider controls `data-md3-theme`, `data-color-scheme`, and children.
Slot props exclude children and raw HTML. Use static objects across client boundaries and keep event handlers
and callback refs in a Client Component.

The root entry and `/theme-provider` export `ThemeProviderProps`, `ThemeProviderSlots`,
`ThemeProviderSlotProps`, and `ThemeProviderOwnerState`.

## Options

[`createTheme`](../packages/react-md3e/src/theme/create-theme.ts) accepts a [`ThemeOptions` object](../packages/react-md3e/src/theme/theme.types.ts).
Use opaque, six-digit hexadecimal colors. The generator rejects invalid colors with `TypeError`.

| Option                          | Meaning                                                                                              |
| ------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `sourceColor`                   | Seed color. Defaults to `#6750a4`.                                                                   |
| `variant`                       | Palette algorithm: `tonalSpot` (default) or `expressive`.                                            |
| `contrastLevel`                 | Finite number between -1 and 1 inclusive. Defaults to 0. Invalid values throw `RangeError`.          |
| `keyColors`                     | Optional `primary`, `secondary`, `tertiary`, `neutral`, `neutralVariant`, and `error` palette seeds. |
| `schemes.light`, `schemes.dark` | Exact overrides for known semantic color roles.                                                      |
| `customColors`                  | Named colors with optional harmonization, enabled by default.                                        |
| `typography`                    | Brand and plain font stacks plus per-role metrics.                                                   |
| `shape`                         | Nonnegative finite corner radii in CSS pixels. The `full` radius is fixed.                           |
| `motionScheme`                  | `expressive` (default) or `standard`, independent of the palette.                                    |
| `breakpoints`                   | Partial overrides of the [layout scale](breakpoints.md).                                             |

```ts
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({
  sourceColor: '#6750a4',
  keyColors: { secondary: '#006c4c', tertiary: '#845400' },
  customColors: {
    'success': { value: '#008544' },
    'brand-fixed': { value: '#123456', harmonize: false },
  },
  shape: { medium: 18 },
});
```

Use lowercase kebab-case for custom color names. Key colors generate tonal palettes, not exact role values.
For an exact value, override the role in the relevant scheme and check the contrast of its foreground.
The generator cannot guarantee contrast after manual overrides.

The generator uses Material Color Utilities 0.4.0 and the 2025 color specification.
It includes tone-based surface containers and fixed accents instead of the 2021 article's elevation overlays.

## Motion schemes

The `variant` option affects colors, not motion. `theme.motion` has fast, default, and slow springs
for spatial and visual effects. For example, `theme.motion.fast.spatial` controls fast geometry changes.
See [motion](motion.md) for parameters, fixed-timing exceptions, and reduced motion.

## Layout breakpoints

`createTheme({ breakpoints: { sm: 640, md: 1024 } })` overrides two widths.
Dialog reads `--md-breakpoint-<name>` for named `maxWidth` values, including inside its portal.
See [breakpoints](breakpoints.md) for validation and build-time media queries.

## Returned tokens

The immutable, JSON-serializable result includes the source color, palette variant, contrast level,
`schemes.light`, `schemes.dark`, `palettes`, `customColors`, `typography`, `shape`, `breakpoints`,
`motionScheme`, `motion`, and `cssVariables`.

[Typography](components/typography.md) pairs 15 baseline roles with 15 emphasized roles.
Brand fonts apply to display and headline roles and `titleLarge`. Plain fonts apply to the rest.
Override `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, and `letterSpacing` independently
for each role, including `bodyLarge` and `bodyLargeEmphasized`. The generator converts dimensions
in CSS pixels to `rem` using a 16px reference. Emphasized variables use
`--md-sys-typescale-emphasized-<role>-<property>`. The [application loads the fonts](fonts.md).

[Surface](components/surface.md) and [Card](components/card.md) use the theme's corner scale.
The defaults in CSS pixels are `extraSmall` 4, `small` 8, `medium` 12, `large` 16, `largeIncreased` 20,
`extraLarge` 28, `extraLargeIncreased` 32, and `extraExtraLarge` 48. The generator sets `full` to 9999.
[Shape](components/shape.md) uses fixed contours rather than these corner values.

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

Import the generated file and apply the selector to the scope:

```tsx
import './brand.css';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

export function BrandScope({ children }: { children: ReactNode }) {
  return <ThemeProvider slotProps={{ root: { className: 'brand' } }}>{children}</ThemeProvider>;
}
```

Use unlayered CSS or the [application layer](customization.md#cascade-guarantee).
Omit the inline `theme` prop so it does not override the stylesheet. No color utilities enter the browser bundle.
The styles require modern CSS, including `light-dark()`, `color-mix()`, and `linear()`.
