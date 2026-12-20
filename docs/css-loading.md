# Automatic component CSS

In a CSS-aware bundler, import components from the package root or their subpaths.
Both forms load precompiled CSS. You need no manual stylesheet imports, compiler plugin, or source scanning.
For example, a Next.js Server Component can render the following page:

```tsx
import { Button, Checkbox, ThemeProvider } from '@flaut-travel/react-md3e';

export default function Page() {
  return (
    <ThemeProvider colorScheme="light">
      <label>
        <Checkbox name="terms" /> Accept terms
      </label>
      <Button>Continue</Button>
    </ThemeProvider>
  );
}
```

`import { Button } from '@flaut-travel/react-md3e/button'` loads the same button styles.
The package root has no stylesheet imports. The [manifest](../packages/react-md3e/package.json)
declares `"sideEffects": ["**/*.css"]` so a bundler can remove unused JavaScript and its CSS
while preserving the styles of retained modules.

`ThemeProvider` loads its scope, color scheme, and default variables. Components outside a provider
use token fallbacks. The `/theme` generator imports no CSS. The optional
[`InitColorSchemeScript`](theming.md#restore-a-saved-preference-before-first-paint) loads document
scheme selectors, not the full provider defaults. Its explicit stylesheet is `/init-color-scheme-script/styles.css`.

## Dependencies and ordering

Declare `@layer reset, md3e, app;` before the first library stylesheet, including styles that can stream.
Put broad resets in `reset` and application overrides in `app` or leave overrides unlayered.
All automatic, explicit, and aggregate library assets use `md3e`. See [CSS customization](customization.md)
for specificity, inline styles, transitions, and `!important`.

Put `themeToCss` output in `app` or outside layers. Apply the generated class to `slotProps.root.className`
on `ThemeProvider`. A `theme` prop instead sets inline system variables. To change them, update the
theme rather than trying to override inline values with a class. Component tokens remain independent.

### Where styles come from

Ordinary JavaScript imports bring their own styles. Button imports loading and ripple styles.
Checkbox shares selection control and indicator styles. Autocomplete uses TextField, Chip, and menu presentation.
The imports point to the same assets, so the bundler can deduplicate shared styles.

Parts passed as children can be absent from the owner's JavaScript imports.
The [build configuration](../vite.library.config.ts) records those dependencies in `compositionCssDependencies`.
For example, AppBar also needs Search styles and Toolbar needs Fab and Divider styles.
Record CSS-only dependencies there instead of importing an interaction implementation for its styles.

### Build and source maps

1. WyW and Linaria extract styles with Vite's `cssCodeSplit` and `preserveModules` enabled.
   The [compiler configuration](decisions/0006-component-customization.md) disables legacy prefix generation
   but retains explicit WebKit tap-highlight and text-fill declarations.
2. PostCSS wraps the original rules in `@layer md3e` before Vite hashes assets.
   Wrapping emitted files later could reuse an immutable URL for different content.
   The original rule locations remain available for source maps.
3. After Vite removes CSS-only chunks, `componentCss()` reads `viteMetadata.importedCss`.
   It inserts static relative imports into each owning module, placing declared composition dependencies first.
   It does not add every transitive stylesheet to public barrels.
4. The plugin keeps `'use client'` before imports and adds unmapped lines for the new imports.
   It adjusts paths in the parallel Node.js source maps. Package checks compare original source locations.

## Next.js Webpack root imports

In Next.js 16.4.6, Webpack traverses all exports of an RSC barrel before pruning unused CSS. A plain
root import consequently collects unrelated component CSS even with `sideEffects` set correctly.
Rewriting the emitted barrel as direct re-exports does not change that behavior. Enable Next's
package-import optimization in `next.config.ts` for root named imports:

```ts
export default {
  experimental: {
    optimizePackageImports: ['@flaut-travel/react-md3e'],
  },
};
```

This is a Next experimental setting and is required for the verified Webpack root-import CSS
isolation. The fixture and CI exercise that configuration. Turbopack and Vite prune root imports
without this setting. See [Next's package-import documentation](https://nextjs.org/docs/app/api-reference/config/next-config-js/optimizePackageImports)
and [its documented RSC barrel limitation](https://nextjs.org/blog/next-14-2).

Alternatively, use only component subpaths, including the `/theme-provider` entry. This works
in Webpack without `optimizePackageImports` and without importing any CSS manually:

```tsx
import { Button } from '@flaut-travel/react-md3e/button';
import { Checkbox } from '@flaut-travel/react-md3e/checkbox';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
```

`npm run build:webpack-subpaths` verifies this independent production configuration. Avoid mixing
a root UI import into that composition when using Webpack without the optimization.

## Native Node and SSR compatibility

Native Node rejects `.css` imports with `ERR_UNKNOWN_FILE_EXTENSION`. To preserve ordinary Node
imports and the existing native `--conditions=react-server` checks without a loader, the same build
also emits a CSS-free ESM graph under `dist/node`. Its implementation, relative imports and client
directives are identical. Only automatic CSS imports are absent. Source maps point to the same
original files. This duplicates the UI JavaScript in the package archive, not the application bundle.

UI export conditions are ordered `types`, `module`, `browser`, `node`, `import`, `default`:

- Vite, Next Webpack and Next Turbopack select the styled `module`/`browser` graph. Both the server
  and browser builds can collect static CSS without changing React's server/client boundaries.
- Native Node, including `react-server`, selects the CSS-free `node` graph. Native Node.js does not interpret React client references.
  The `react-server` checks import server-compatible modules. Next.js checks mixed compositions and the root.
- Other CSS-aware bundlers use the styled `import`/`default` graph. A bundler that includes `node`
  but neither `module` nor `browser` must enable `module` during dependency resolution to collect
  automatic CSS. Do not enable `module` in native Node without a CSS loader.

Node.js can import `/theme` directly. An externalized SSR
Node dependency intentionally selects the CSS-free graph. Its paired client build must process the
styled graph to emit CSS. An HTML-only Node renderer without any CSS-aware bundling step must use
explicit CSS exports or its own asset pipeline. Native Node cannot deliver styles by itself.

References: [Node conditional exports](https://nodejs.org/api/packages.html#conditional-exports),
[Vite SSR conditions and externalization](https://vite.dev/config/ssr-options).

## Migrating explicit styles

In applications with a CSS-aware build, remove manual library CSS imports from routes, layouts, and
shared components. `ThemeProvider` already loads the assets in `/theme/styles.css`.

For compatibility and HTML-only asset pipelines, `/<component>/styles.css` includes dependencies
and `/styles.css` includes the full catalog. Avoid mixing them with automatic imports.
The aggregate disables component-level CSS tree-shaking. Explicit wrappers can also repeat a shared
layer block when a bundler inlines the same `@import` in multiple files.
[CSS import processing](https://www.w3.org/TR/css-cascade-5/#import-processing) treats each import
as a separate stylesheet instance even if the URL is identical.

Next.js can prefetch linked routes and retain styles after navigation. Test initial requests,
client navigation, streaming, and lazy imports separately. The library cannot force the framework
to unload route CSS.

## Verification

After `npm run build`, run `npm run check:package` to check packed files, import graphs,
source maps, and native Node.js imports. Run `npm run build:vite-fixture` to reproduce the
[production fixture measurements](../scripts/build-vite-fixture.mjs).

For the Button, Checkbox, and ThemeProvider fixture on 2026-12-20, Vite emitted:

| Import strategy                     | CSS bytes | Gzipped CSS bytes | Application JS bytes |
| ----------------------------------- | --------: | ----------------: | -------------------: |
| Automatic root imports              |    42,180 |             6,517 |              252,006 |
| Automatic subpath imports           |    42,180 |             6,445 |              252,006 |
| Explicit CSS with the Node.js graph |    43,021 |             6,443 |              252,006 |

JavaScript sizes include React and hydration. The explicit case uses the same markup and imports
theme, Button, and Checkbox stylesheets separately. The check compares deduplicated layer blocks
for equivalence but reports the actual emitted bytes. Root and subpath imports must have equal
raw CSS sizes. The script also checks deterministic rebuilds, CSS budgets, dynamic chunks,
consumer Linaria extraction, and imports of class and token constants without component CSS.

`npm run check` also builds Next.js with Turbopack and Webpack and runs HTTP and Chromium checks.
The fixtures test styles without browser JavaScript, portals, client navigation, and streaming.
They check for duplicated shared styles and reject unrelated Shape, Calendar, Slider, Menu,
and AppBar styles on the Button and Checkbox routes.
