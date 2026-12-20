# 0002: Styling compiler selection

Accepted for Button and ThemeProvider on 2026-11-15. [ADR 0004](0004-button-behavior-and-object-styles.md)
amends the authoring format. [CSS loading](../css-loading.md) describes the current asset layout.

## Decision

Use Linaria 8 `css` tags in `*.styles.ts`. WyW 2 extracts the styles through Vite 7.
Rules, variants, theme defaults, and motion curves become CSS assets.
The distributed style modules export class names and import CSS, not a styling engine.

Preserve UI modules and individual client directives without adding a client directive to the package root.
Bundle the theme generator separately for Node.js and build scripts.
Do not add a custom compiler, runtime `sx` resolver, or MUI System adapter.

## Evidence

- Button and ThemeProvider compile from TypeScript with both color schemes, pseudo-classes, sizes,
  selection states, media queries, and a sampled spring.
- [Package checks](../../scripts/check-package.mjs) inspect UI imports for Linaria, WyW, color utilities,
  rule insertion, and the theme generator.
- Next.js with Turbopack and Storybook consume the built package without source aliases.
  Browser checks cover custom, nested, and system themes, interaction without style insertion,
  and styled Suspense fallbacks and content after client navigation.

## Limits

The decision covers class-based extraction, not a public `styled` factory or consumer-authored
`styled` wrappers. Each new component still needs its own server boundary and browser checks.
The original tests did not establish exhaustive CSS ordering or first-paint behavior.

See [Linaria](https://github.com/callstack/linaria), [WyW](https://github.com/Anber/wyw-in-js),
and the [styling contract](../styling-contract.md).
