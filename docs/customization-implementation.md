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

Do not derive a primitive's checked/open/selected classes solely from controlled props: uncontrolled
state would become stale. Prefer the existing native/primitive state selector, or the primitive's
own `className`/render-state callback when a public state class is useful. Such a callback selects
plain constants during the primitive's existing render; it must not introduce mirrored state,
effects, observers or extra rerenders. Verify controlled and uncontrolled interaction, not SSR alone.

Use `var(${tokens.someProperty}, existingFallback)` where the property is consumed. General tokens
must remain effective in every relevant variant/state. More specific state tokens may fall back to
general tokens, then the exact old value. Tokens must work when declared on the owning root or an
ancestor; do not redeclare public defaults on descendants. Do not expose unused tokens or introduce
an arbitrary token factory. Dimension fallbacks retain their units; numerical CSS variables must
not accidentally become px values through object serialization.

Use private contextual fallback channels only for controls that an existing composition actually
sets. The build-only `componentValue(names, fallback, contextualNames)` accepts an explicit subset
for this purpose; its default retains all supplied names for shared composition bridges. A component
may centralize its known contextual subset in a local build-only value helper. Do not inflate every
size/typography fallback with hypothetical contextual channels: those names are private, not future
public controls, and duplicated fallback chains increase extracted CSS without improving DX.

Keep public token identities unique across component maps. A parent property beginning with a
child's suffix can collide with that child's namespace: Calendar's hypothetical `dayIndicatorSize`
and CalendarDay's `indicatorSize` would both become `--md-comp-calendar-day-indicator-size`.
Use a distinct parent role such as `cellIndicatorSize`; a transparent wrapper delegates to the
visual owner's map instead of accidentally aliasing a second set of names.

## Coordination and verification

- Modify only the assigned component/private files, its individual `docs/slots/<name>.md` and
  colocated tests. Do not edit root exports, package metadata, shared helpers, grouped component
  guides, aggregate changesets or other components. Report required shared changes to the parent.
- In a shared styles/types family, coordinate ownership with the parent before editing. Do not
  overwrite another agent's changes. Avoid global build/format/lint commands and generated dist.
- Preserve slot forwarding, Base UI primitives, native/ARIA behavior, refs and event ordering.
- Preserve RSC serialization: JSX may arrive deferred. Use the private `resolveSlotElement` adapter
  before direct trigger-prop inspection; React's public traversal resolves it without reading
  private fields, changing the element key or introducing a client wrapper.
- Record independent pre-test invariants under `test-results/ui-review/css-customization/<name>/`;
  source assertions and previous snapshots are not the definition of correct behavior.
- Add meaningful component coverage for emitted stable classes and token behavior. Scoped type and
  source tests may run without mutating shared build outputs. The parent runs final global checks,
  browser integration, independent QA and commit/PR steps. Do not change image baselines.
- Report exact owned files, classes/tokens, verified checks, and remaining limitations. Do not claim
  browser PASS from compilation or source inspection. Do not commit or push the shared branch.

Transparent composition/behavior parts with no independent visual skin may export an empty readonly
token map and a `never` TokenKey; document the delegated visual owner explicitly. Do not invent unused
tokens, change defaults or add native wrappers merely to make a token map nonempty. Independently
styled parts must expose meaningful controls consumed by their own skin.

In this macOS environment, run tooling with `/opt/homebrew/bin/asdf exec npm` and escalate execution
when the filesystem sandbox cannot read the external asdf runtime. The pinned Node binary is
`/Users/abriginets/.asdf/installs/nodejs/26.13.1/bin/node`; Git is `/opt/homebrew/bin/git`. Always set
the supplied CSS worktree as working directory. Do not use the original checkout or flaut-nextjs.
