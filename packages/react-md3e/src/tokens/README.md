# Material tokens

[material-tokens.ts](material-tokens.ts) defines color roles, palette tone samples, and baseline type metrics.
The [theme generator](../theme/README.md) converts them into serializable values and CSS variables.
The [build](../../../../scripts/generate-default-theme.mjs) writes `../theme/default-theme.generated.json`.
Do not commit that build output or import the generator into UI modules.

[shape-variants.ts](shape-variants.ts) lists public shape names. [shape-paths.generated.ts](shape-paths.generated.ts)
contains the matching AndroidX contours. These paths **are** versioned. To update them, follow the
[offline export instructions](../../../../scripts/shapes/README.md) rather than editing coordinates by hand.
See [Typography](../../../../docs/components/typography.md) and [Shape](../../../../docs/components/shape.md)
for source revisions and web adaptations.
