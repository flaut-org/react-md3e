# Component customization migration

Documented before CSS changes, 2026-12-05. Each implementation agent owns one public component (and
only explicitly assigned private children), not another public composition part. The parent owns
shared build infrastructure, root exports, shared styles and grouped documentation integration.

Read [the accepted contract](customization.md), repository instructions, component design and its
slot guide first. Component/slot guides already declare the semantic slot class targets. Extend the
class table before adding extra styling-only parts or prop-derived state keys. Keep every declared
key attached to a real, documented element/condition; remove speculative/unimplemented keys.

## Files and names

For `TextField`, colocate `text-field.classes.ts` and `text-field.tokens.ts` with the implementation:

```ts
export const textFieldClasses = {
  root: 'md3e-TextField-root',
  inputLabel: 'md3e-TextField-inputLabel',
} as const;

export type TextFieldClassKey = keyof typeof textFieldClasses;

export const textFieldTokens = {
  labelFontSize: '--md-comp-text-field-label-font-size',
} as const;

export type TextFieldTokenKey = keyof typeof textFieldTokens;
```

This is an illustrative subset, not the complete TextField contract. The existing semantic slot
names are the canonical keys. Add useful styling-only parts such as a notch only if they exist.
Attach stable classes alongside private Linaria classes in every render branch. Avoid new render
wrappers, context, class registries, runtime token resolution and additional client directives.
Use direct constants in extracted structural selectors, importing from the `*.classes` module
rather than an implementation barrel (which can create evaluation cycles). Keep compatibility data
attributes in markup and behavior hooks; styling must no longer require them for structural parts.
Keep browser focus/value/autofill predicates and Base UI-owned state attributes as CSS inputs.

Use `var(${tokens.someProperty}, existingFallback)` where the property is consumed. General tokens
must remain effective in every relevant variant/state. More specific state tokens may fall back to
general tokens, then the exact old value. Tokens must work when declared on the owning root or an
ancestor; do not redeclare public defaults on descendants. Do not expose unused tokens or introduce
an arbitrary token factory. Dimension fallbacks retain their units; numerical CSS variables must
not accidentally become px values through object serialization.

## Coordination and verification

- Modify only the assigned component/private files, its individual `docs/slots/<name>.md` and
  colocated tests. Do not edit root exports, package metadata, shared helpers, grouped component
  guides, aggregate changesets or other components. Report required shared changes to the parent.
- In a shared styles/types family, coordinate ownership with the parent before editing. Do not
  overwrite another agent's changes. Avoid global build/format/lint commands and generated dist.
- Preserve slot forwarding, Base UI primitives, native/ARIA behavior, refs and event ordering.
- Record independent pre-test invariants under `test-results/ui-review/css-customization/<name>/`;
  source assertions and previous snapshots are not the definition of correct behavior.
- Add meaningful component coverage for emitted stable classes and token behavior. Scoped type and
  source tests may run without mutating shared build outputs. The parent runs final global checks,
  browser integration, independent QA and commit/PR steps. Do not change image baselines.
- Report exact owned files, classes/tokens, verified checks, and remaining limitations. Do not claim
  browser PASS from compilation or source inspection. Do not commit or push the shared branch.
