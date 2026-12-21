# Architecture

`@flaut-travel/react-md3e` defines the public React API and the Material 3 Expressive styles.
Base UI supplies interaction and accessibility behavior where applicable. The library uses familiar
Material UI conventions without a dependency on MUI, Emotion, or their theme providers.
The [component guides](../README.md#component-support) describe each family's behavior and design sources.

## Workspace

The [root manifest](../package.json) defines npm workspaces with one lockfile.
The [version file](../.tool-versions) pins Node.js for local development and CI.

| Location                                                     | Responsibility                                                                       |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| [packages/react-md3e](../packages/react-md3e/)               | The only publishable package, with React and React DOM 19 as peers                   |
| [apps/next-fixture](../apps/next-fixture/)                   | Next.js App Router, React Server Components (RSC), hydration, and streaming          |
| [apps/docs](../apps/docs/)                                   | Static Next.js documentation, live examples, search, and the theme builder           |
| [stories](../stories/) and [.storybook](../.storybook/)      | Storybook examples and precomputed themes                                            |
| [Vite consumer](../packages/react-md3e/tests/vite-consumer/) | Production CSS dependency, ordering, and size checks                                 |
| [scripts](../scripts/)                                       | Build steps, package checks, documentation generation, UI verification, and releases |

The consumers import the built package through its public exports. A source alias would bypass the
conditional exports, CSS imports, client directives, and declarations that applications receive.
Flaut's [homepage migration](migration/homepage.md) keeps routing, data fetching, search, prices,
analytics, and locale state outside the library.

The [documentation build](../CONTRIBUTING.md#update-the-documentation-site) renders repository Markdown
and extracts public prop types from the built declarations. Only the theme builder loads Material Color Utilities
in the browser for live color edits. The site's server code prepares motion curves and theme defaults.
The UI package does not import the builder.

## Ownership and boundaries

Within [the package source](../packages/react-md3e/src/), each directory has a distinct role:

| Directory                                                     | Responsibility                                                                 |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [tokens](../packages/react-md3e/src/tokens/README.md)         | Role names, palette tones, type metrics, and shape data                        |
| [theme](../packages/react-md3e/src/theme/README.md)           | Server and build utilities, the CSS scope, and the optional document bootstrap |
| [styles](../packages/react-md3e/src/styles/README.md)         | Typed CSS objects, token references, and build-time calculations               |
| [internal](../packages/react-md3e/src/internal/README.md)     | Private slot composition, hooks, and shared behavior                           |
| [components](../packages/react-md3e/src/components/README.md) | Public component families and private presentation shared across families      |

[Component ownership](component-structure.md) determines where an implementation lives, not whether the
package exports it. The [root module](../packages/react-md3e/src/index.ts) defines named UI exports.
The [package manifest](../packages/react-md3e/package.json) lists supported subpaths.
The [slot inventory](slots/components.json) maps each component with slots to its source file and guide.

### Server rendering and interaction

Styling never requires `'use client'`. A component needs a client boundary when it uses state, event handlers,
browser APIs, or interactive dependencies. Server rendering and hydration are separate decisions:

- [Typography](components/typography.md) and [Surface](components/surface.md) render without hydration in RSC.
  [Card](components/card.md) composes Surface. Only its interactive action area needs a client boundary.
- [Button](components/button.md) and [IconButton](components/icon-button.md) render HTML on the server.
  They hydrate for Base UI behavior and press feedback. A private controller measures the ripple origin,
  handles touch cancellation, and removes the ink. CSS animates it.
- [Avatar](components/avatar.md) can render initials without client state. Its image child tracks loading.
  [AppBar](components/app-bar.md) adds a browser observer only for scroll behavior.
- [Popover](components/popover.md) renders its trigger on the server. For [Dialog](components/dialog.md),
  the application supplies the opener and controls `open`. Both mount portal content after hydration.
  The [portal hook](../packages/react-md3e/src/internal/hooks/use-portal-container.hook.ts)
  selects a supplied host, the nearest theme or Base UI portal, or the document body, in that order.
  The actual host determines which CSS variables the content inherits.

Pass serializable props across RSC boundaries. Define browser handlers in consumer Client Components.
React can defer JSX passed through server composition. The [slot adapter](../packages/react-md3e/src/internal/slots/README.md)
resolves triggers before inspecting their props and routes native attributes to registered slots.

### Shared presentation and independent state

Reuse presentation without merging unrelated interaction models. For example:

- [Menu](components/menu.md) and [Autocomplete](components/autocomplete.md) share menu panels and item content.
  Base UI Menu moves focus among commands. Combobox keeps focus in the input and tracks a highlighted option.
  Autocomplete also composes [TextField](components/text-field.md) and [Chip](components/chip.md).
- [Checkbox](components/checkbox.md), [Radio](components/radio.md), and selectable [List](components/list.md)
  rows share an indicator, not form or selection state.
- [BottomSheet](components/bottom-sheet.md) and [SideSheet](components/side-sheet.md) share a private Drawer adapter.
  [Navigation](components/navigation.md) keeps selection outside the modal panel so it survives unmounting.
- [Date pickers](components/date-pickers.md) share field validation and panel composition.
  They reuse [Calendar](components/calendar.md), Dialog, and Popover. Draft input and committed dates are separate.
  Date operations use `Temporal.PlainDate` and `Intl` rather than a date adapter.

## Build

`npm run build` runs the [package scripts](../packages/react-md3e/package.json) and the root `postbuild` script:

1. Clean the package output.
2. [Bundle the theme generator](../vite.theme.config.ts) separately. Bundling resolves the upstream
   Material Color Utilities imports that native Node.js cannot resolve as extensionless ESM paths.
3. [Generate default theme data](../scripts/generate-default-theme.mjs) for CSS extraction.
4. [Compile the UI](../vite.library.config.ts) with Vite, WyW, and Linaria. Preserve ESM modules and client directives.
   Add static CSS imports to the owning modules and emit a CSS-free copy under `dist/node`.
5. Emit declarations with TypeScript. The [declaration finalizer](../scripts/finalize-declarations.mjs)
   resolves actual files and directory indexes and writes explicit [ESM paths](module-resolution.md).
6. [Generate example themes](../scripts/generate-example-themes.mjs) for Storybook and the Next.js fixture.

### CSS distribution

Bundlers select the styled modules. Native Node.js selects the CSS-free modules.
The root module imports no stylesheet, so unused components can drop out of the bundle.
The build records CSS-only dependencies for parts supplied through children. Explicit component stylesheets
and the aggregate `/styles.css` remain available for compatibility. See [CSS loading](css-loading.md)
for resolution conditions, Webpack configuration, and source maps.

All library rules belong to the `md3e` cascade layer. The [customization API](customization.md)
exposes stable classes and component tokens, not generated hashes.
The [styling contract](styling-contract.md) separates values computed at runtime from rules generated at build time.

## Theme and runtime behavior

The `/theme` entry exports `createTheme`, `themeToCss`, `defaultBreakpoints`, and `createBreakpointQueries`.
Only server code and build scripts need this entry. UI modules do not import the generator or CSS compiler.

[ThemeProvider](theming.md) renders a CSS scope, not React context. It uses compiled defaults, inline theme
variables, or a class with generated CSS. The optional [document bootstrap](theming.md#restore-a-saved-preference-before-first-paint)
restores the saved color scheme before paint. Use `inherit` to follow that choice and `system` for an independent OS preference.

CSS interpolates the precomputed [motion curves](motion.md). The browser does not run a spring solver.
[Breakpoints](breakpoints.md) serve two purposes: CSS variables set layout dimensions, and build-time helpers
produce literal media conditions. Runtime CSS variables cannot change a compiled media query.

## Verification and limits

[Package checks](../scripts/check-package.mjs) inspect the packed files, license notices, import graphs,
and client directives. [Type checks](module-resolution.md#verification) resolve declarations as consumers.
Production fixtures test CSS extraction, Next.js streaming, and interactions in a browser.
See [tooling](tooling.md) for CI coverage and [UI quality](testing/ui-quality.md) for independent visual review.

A successful build does not establish Figma parity, support for arbitrary consumer `styled` factories,
or velocity-preserving motion. The [design references](design-sources.md) distinguish inspected sources
from adaptations and verification gaps.
