# Build-time styles

Define style objects in the owner's `*.styles.ts` file. Check each object with `satisfies StyleObject`.
[StyleObject](style-object.types.ts) uses `csstype` for CSS properties and adds custom properties, nested
selectors, conditional rules, keyframes, and `@property` descriptors. Keep the
[type tests](tests/style-object.types.tsx) strict. An unrestricted string index would hide misspelled properties.

Linaria `css` tags mark complete objects for WyW and Vite to extract. The build emits class strings and
static CSS imports. Components load their styles and dependencies automatically in CSS-aware bundlers.
Keep `@property` registrations in the owning stylesheet. Do not register them with JavaScript.
See the [styling contract](../../../../docs/styling-contract.md) and [CSS loading](../../../../docs/css-loading.md).

[Theme helpers](theme-tokens.ts) supply CSS variable references with default values for components outside
`ThemeProvider`. They read precomputed spring values. The [theme generator](../theme/create-motion.ts)
computes those curves, not the UI. [Shape sampling](shape-morph.ts) also runs at build time.

Follow the [customization contract](../../../../docs/customization.md). Use the `md3e` layer,
semantic class constants for structural selectors, and `var()` fallbacks for public tokens.
Never set public defaults on descendants or inline where they would mask inherited overrides.
