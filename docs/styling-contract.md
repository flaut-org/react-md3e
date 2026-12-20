# Styling contract

The library distributes precompiled CSS. Styling must not require React context, a client provider,
a browser style registry, or `'use client'`. A server component can import extracted styles directly.
Interactive components still need JavaScript for behavior.

## Authoring

- Write typed objects in colocated `*.styles.ts` files. Use `satisfies StyleObject` with the
  [shared type](../packages/react-md3e/src/styles/style-object.types.ts) for properties, nested selectors,
  media queries, custom properties, and keyframes. Do not add an unrestricted string index.
  Types check property names and modeled values, not every CSS string.
- Use Linaria `css` tags only to mark complete objects for [build-time extraction](decisions/0002-styling-engine.md).
  WyW and Vite emit CSS assets. Do not write rules as template strings or insert rules in the browser.
- Express finite states with precompiled classes, attributes, and selectors. Use CSS variables for
  runtime values such as pointer coordinates. Computing a value in JavaScript still costs work.
  Document any prop callbacks that calculate values in the browser.
- Use [CSS queries](breakpoints.md) for layout. Do not subscribe to viewport changes in React just to style a component.
- Follow the [customization workflow](customization-implementation.md) before editing component CSS.
  Public selectors use stable semantic classes, not generated hashes or diagnostic attributes.
  See [the override contract](customization.md) and [ADR 0006](decisions/0006-component-customization.md).

## Theme

Generate light and dark role values in server code or at build time. Use CSS variables to switch
schemes without generating new rules. [ThemeProvider](theming.md) renders a scope, not a React context.
The optional [preference script](theming.md#restore-a-saved-preference-before-first-paint) initializes
the document before paint. An application can update preferences in a Client Component without
requiring that component for static presentation.

## Distribution and consumption

Use [automatic component CSS imports](css-loading.md) and the `md3e` cascade layer.
Keep CSS side effects in the package manifest. Consumers must not have to install the library compiler
or scan package source to render distributed components.

Move MUI `sx` styles into application CSS or colocated static styles during migration.
The library does not provide a runtime `sx` resolver, MUI System aliases, or a public `styled` factory.
A consumer that writes its own Linaria styles needs a compiler in its build.
Precompiling the library does not compile an application's source.

## Compiler acceptance evidence

Before changing the compiler, define the expected behavior with the
[UI quality workflow](testing/ui-quality.md). Check the following with actual build artifacts and browser evidence:

1. Import the built package in a server-rendered fixture without source aliases.
2. Verify the emitted styles for both color schemes, a responsive condition, an interaction state,
   and a static variant.
3. Run Next.js in development and production with Turbopack. Check production Webpack and Vite
   [CSS consumption](css-loading.md#verification) and the Storybook build.
4. Inspect a styled Suspense fallback and its delayed content on first load and after client navigation.
   Check for missing styles and flashes caused by load order.
5. Inspect client chunks and manifests. A server-compatible presentation component must not gain
   a client boundary. The absence of a handwritten directive alone does not prove this.
6. Verify that the client imports no CSS compiler, theme generator, or runtime style engine.
   Identify any remaining class-selection and variable helpers and their purpose.
7. Check any supported consumer extensions under their documented build configuration.

The [Vite consumer](../packages/react-md3e/tests/vite-consumer/) tests Linaria `css` interpolation of
public class and token constants, ordinary overrides, and tree-shaking for constants-only imports.
It does not test consumer `styled` wrappers or establish ordering for every possible framework.
