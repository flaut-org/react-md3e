# 0006: Stable component customization without a runtime styling engine

Accepted 2026-12-05. Extends [the compiler decision](0002-styling-engine.md).

## Decision

Expose semantic class maps and component token maps from public component subpaths and the package root.
Use `md3e-<Component>-<key>` for public classes. Generated Linaria hashes and diagnostic attributes remain private.
Keep browser and Base UI state in CSS selectors rather than duplicating it in React state.

Compile library CSS into the `md3e` cascade layer. With `@layer reset, md3e, app;`, ordinary app rules
override library rules without repeated selectors or `!important`. Keep automatic component CSS imports
and CSS-free native Node.js exports.

Export component tokens as custom property names. Use the existing values as fallbacks.
Parts that must align, such as an outlined label and its notch, share typography.
No runtime rules, theme context, or client provider are required.

## Trade-offs

Plasma's component tokens and MUI's class maps informed the API. The library imports neither implementation.
Cascade layers establish priority without a JavaScript style engine.

Keep the CSS byte budgets. WyW's `prefixer: false` avoids duplicate selectors, keyframes, and transitions
for engines that already lack required support for `light-dark()`, `:has()`, logical layout, or `linear()`.
Retain explicit WebKit tap-highlight and text-fill declarations. Stylis still handles nesting,
URL rewriting, and keyframe names.

See the [customization contract](../customization.md), [class and token reference](../customization-classes.md),
and [implementation and verification instructions](../customization-implementation.md).
