# Component slot migration

Task: every public UI component supports functional `slots` and `slotProps` using the shared
`src/internal/slots` infrastructure. An individual implementation agent owns each component;
the parent coordinates shared files, exports, builds and integration. Do not spawn implementation
agents inside a component task. Work alongside others and preserve their edits.

## Scope and ownership

Read the repository README, architecture, component API policy and the relevant component design
document before changes. Browse the official MUI API/current source for your counterpart. When no
counterpart exists, consult the nearest relevant MUI composition pattern and identify the adaptation.
Record exact URLs, access date, implemented slots and concrete compatibility limitations in a new
`docs/slots/<component-kebab-name>.md`. Avoid claiming drop-in MD2 or internal DOM compatibility.

Only edit the assigned component implementation, its types/private children as explicitly assigned,
its colocated tests and its individual slot document. Other public composition parts receive their
own agents. Coordinate edits to shared family type files with the parent. Do not edit shared helpers,
root index.ts, package.json, shared docs, changesets or build artifacts. The parent owns integration.

USER CLARIFICATION: remove native HTML prop inheritance from every public component. Top-level
props must be explicitly declared own props plus children/slots/slotProps. Generic DOM events,
id, dir, className, style and ref belong in the appropriate slotProps entry. Keep intentionally
documented component behavior and business callbacks (onChange, disabled, selected, input values,
navigation href where an explicit component feature). Explicitly declare the relevant types instead
of inheriting all HTML props. Do not reintroduce a catch-all string index or extends HTMLAttributes.
`component` may remain an explicit own polymorphic convention. The parent migrates global usages.
Report a concise own-prop list and default native-prop target per component for the codemod.

## Shared contract

- `SlotProps<Element>`: native/custom slot props with data attributes; component-owned children and
  dangerouslySetInnerHTML are excluded.
- `Slots<ElementMap>`: optional replacements keyed by semantic part names.
  Replacements use broad ElementType as in MUI; default slot props remain typed to ElementMap.
- `SlotPropsMap<ElementMap, OwnerState>`: static objects or per-slot owner-state callbacks. Omitting
  OwnerState retains the existing static-only contract.
- `SlotPropsValue<Props, OwnerState>`: use for specialized component/slot prop types.
- `resolveSlotProps(value, ownerState)`: resolve a callback once per render, without hooks. Import
  from `internal/slots/resolve-slot-props`.
- `mergeSlotProps<Element>(defaults, overrides)`: pure Base UI prop composition. Classes and styles
  merge, consumer handlers compose first; ordinary override values win. Refs need deliberate
  composition with the existing client `useMergedRefs` when both an internal/forwarded ref and a
  slot ref must survive. `mergeSlotRefs(first, second)` in `internal/slots/merge-slot-refs` is also
  available without hooks for passive/server-compatible components; it preserves stable ref-pair
  identity, deduplicates identical refs, and supports React 19 cleanup.

Use current own props/resolved state for ownerState. Never send ownerState or slots/slotProps to
native elements. Slot props take precedence over native forwarded props for ordinary attributes;
merge classes/styles/handlers and preserve both refs. Component-owned semantics (checked, disabled,
roles, association ids, required internal data attributes) must remain protected and coherent.
Custom components must forward native props/ref to the actual element.

Own-prop-only library components need an internal bridge when used as a Base UI `render` element:
register the component with `registerSlotComponent(Component, 'root')` from
`internal/slots/render-slot-element` (use the actual default native target if different). The parent
can add registrations during integration. Rendering owners use
`renderSlotElement(element, primitiveProps)` in the primitive's render callback: it routes injected
native handlers/refs/ARIA to the registered component's nested native slot, and retains normal native
or consumer-forwarding behavior for other elements. Do not restore public native inheritance or
silently drop primitive props when using our Button/IconButton/etc as triggers. Preserve children.
For a Base UI part's optional custom root, use `render={slotRender(Root ? createElement(Root) : undefined)}`
from the same helper module. This retains composition when a consumer selects our Surface/Button/etc
as a replacement, as well as ordinary native or custom forwarding components.
For passive slots, `createSlotElement(Root, nativeProps, children)` in that module provides the same
registered-component bridge while retaining ordinary `createElement` behavior for native/custom
forwarding roots. Custom JSX `<Root {...nativeProps}>` only forwards correctly if Root itself accepts
native props; use the bridge to support our strict own-prop-only components as replacements.
Keep intentional own props separate: for a default IconButton with size/variant, use
`renderSlotElement(createElement(IconButton, { size, variant }), nativeProps)` so appearance remains
at the component level. `createSlotElement`'s props argument is entirely native decorations.
Prefer direct `createSlotElement` calls for dynamic native slots. The optional cached `slotComponent`
JSX adapter retains identity, but React's static-components lint can interpret a render-time factory
call as a newly created component. Use the direct element factory to avoid that false-positive; do
not disable the rule. For native callbacks closing over refs, the private server-safe `SlotElement`
JSX component can receive `elementType`, `nativeProps` and children to make deferred execution
explicit without adding a host element.

Implement every applicable MUI-named part present in our anatomy, not only a root facade. Missing
MUI features such as select mode or unsupported toolbar variants do not need to be invented merely
to expose an inert slot. Document architectural differences explicitly. Preserve MD3 visual names,
Base UI behavior, automatic CSS loading, RSC boundaries, default markup/layout and motion.

Interactive Base UI parts must remain the actual primitive; use their `render` element/composition
API to customize DOM. Replacing the primitive with an arbitrary component would discard keyboard,
focus and controlled-state behavior. Preserve custom input registration and event/ref lifecycles.
Legacy slots/inputProps/InputProps should stay working with slotProps taking documented precedence.

## Verification

Save a dated pre-test UI invariant inventory under
`test-results/ui-review/all-slots-2026-12-02/<component>/` before testing or examining results.
Follow docs/testing/ui-quality.md: derive expectations from purpose, public API and accessible
sources; consider all seven categories and explain irrelevant ones. Default anatomy and layout
must remain stable, structural/ARIA relationships survive root replacement, callbacks/ref fire
correctly and nested slot props reach the intended DOM node. Do not derive correctness from snapshots.

Add focused type tests using local source imports (root rebuilds declarations later) and meaningful
runtime/browser tests where feasible. No skip/only/expected-failure/retry changes. Keep tests inside
the component owner's tests directory. Test fixtures must not require preexisting ignored artifacts: use test.info().outputPath or create
parent directories before writing evidence; use source/built package inputs, not files left by a prior
manual harness run. Do not update or approve image baselines. Independent QA
and final aggregate builds/checks are coordinated by the parent.

Do not launch global builds, global format/lint fixes, servers or mutate dist while other agents
are working. You can run source typecheck and format/lint just the owned files; distinguish external
in-flight errors from your changes. Return owned files, implementation summary, official sources,
slot parity/gaps, verification evidence and unresolved concerns. Never label unexecuted checks PASS.

Use `npm exec -- eslint <owned paths> --fix` for scoped linting. Do not use
`npm run lint:fix -- <paths>`: the repository script contains `eslint . --fix` and still fixes the
entire repository. Use `npm exec -- prettier <owned paths> --write` for scoped formatting.
