# 0006: Stable component customization without a runtime styling engine

Status: accepted 2026-12-05, before component CSS implementation.

Expose semantic class maps and component-token maps from public component subpaths and the root.
Use `md3e-<Component>-<key>` classes as the stable structural selector contract; generated Linaria
hashes and diagnostic data markers remain implementation details. Browser/primitive-owned state
inputs stay native CSS inputs, not newly synchronized React state.

Compile all library CSS into the named `md3e` cascade layer. Application reset/library/override
ordering is explicit; ordinary application classes do not need selector repetition or important
declarations. Preserve automatic per-component CSS loading and CSS-free native Node exports.

Component tokens sit between design intent and system tokens and use existing values as fallbacks.
They are plain exported custom-property names, with no runtime rules, theme context, styled factory
or mandatory client provider. Outlined label and notch geometry share effective typography.

The source of truth is [CSS customization](../customization.md). Component/slot guides enumerate
the exact semantic class targets and supported token controls. The
[implementation guide](../customization-implementation.md) defines agent ownership and verification.

Keep the existing CSS byte budgets. WyW's supported `prefixer: false` option avoids duplicating
selectors, keyframes and transitions for obsolete prefixed engines: native `light-dark()`, `:has()`,
logical layout and spring `linear()` already require modern CSS. Explicit WebKit-only tap-highlight
and text-fill declarations remain in source. This uses the standard Stylis preprocessor (nesting,
URL rewriting and keyframe naming remain unchanged), not a custom compiler. Verify actual payloads
and modern-browser interaction/motion instead of raising limits for the new customization API.

Plasma's component-token design and MUI's class-map convention are design references, not imported
implementations. Cascade layers, rather than a new JS engine or class-merging heuristic, establish
the consumer override priority. The Linaria/WyW compiler decision remains unchanged.
