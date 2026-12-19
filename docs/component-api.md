# Component API policy

The [public component inventory](slots/components.json) defines this policy's scope. Each component
has an API/design document in `components` and a native/slot contract in `slots`.

## Familiar conventions

Use familiar MUI conventions when they fit the component's Material 3 behavior: `children`,
`disabled`, `size`, controlled/uncontrolled state pairs, refs, slots, and callbacks. Preserve useful
semantics deliberately rather than importing MUI types as the public API.

Base UI stays behind our API. Its event details, part composition, and DOM attributes are
implementation choices unless a component explicitly exposes them.

No promise is made that every MUI prop, callback reason, DOM selector, or slot remains
interchangeable. Document accepted differences and update the consumer explicitly.

## Native MD3 Expressive values

When Material 3 differs from Material 2, use native MD3 names and values. For example, button design
uses the relevant MD3 appearances such as `filled`, `tonal`, `outlined`, `text`, and `elevated`, as
supported by the component specification.

Do not introduce `contained` as an alias for `filled`, or automatically map `h1` through `h6` to MD3
typescale roles. Typography appearance should use MD3 roles; HTML heading semantics are selected
independently. Each component documents its supported names and complete prop unions.

State behavior needs the same care. Controlled values, defaults, keyboard changes, commit/change
events, and dismissal reasons must be specified before implementing a family. Autocomplete and
slider migration must preserve the consumer's required behavior even when an old prop name is
intentionally changed.

## Disabled fieldsets

Checkbox, Switch, Radio, RadioGroup, Slider and Search follow the
[HTML disabled fieldset rule](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#enabling-and-disabling-form-controls:-the-disabled-attribute).
After hydration their visible controls, slot state, keyboard and pointer behavior follow changes to
ancestor fieldsets. The first legend of each fieldset is exempt from that fieldset only; an explicit
`disabled` still wins. Native validation and submission remain browser-owned. Search also disables
the portaled editor when its source is disabled, without taking ownership of controlled values.

## Styling and structure

Component implementation files use `component-name.component.tsx` in an ownership tree. Private
children live in subdirectories; components shared by multiple parents live at the top component
level. Styles/types stay with their component, contexts go in `contexts`, and tests in `tests`.
Only intentional public boundaries need an `index.ts`. See [component structure](component-structure.md).
Framework-reserved filenames such as Next.js `page.tsx` and `layout.tsx` retain their names.

Component props contain explicitly declared own behavior, content and presentation choices plus
`slots` and `slotProps`. Native attributes, generic DOM events, `className`, `style` and `ref` belong
to the corresponding slot; public components do not inherit whole native HTML prop interfaces.
Intentional component callbacks and form/selection/navigation APIs remain explicitly declared.
`sx` is optional. Colocated static styles are an accepted integration path. Polymorphism and slot
support must have a documented type and RSC serialization model.

Shared slot types and server-safe prop composition live in `src/internal/slots`. Semantic names
such as `root` describe a part's role rather than its default HTML tag. ThemeProvider uses this
contract: its own props stay at the top level, `slots.root` replaces the wrapper, and
`slotProps.root` accepts native props. Classes and styles merge with component defaults; required
structural attributes remain component-owned. Owner-state callbacks resolve without hooks; refs
retain React 19 cleanup. React element keys remain renderer-owned and never become native slot
props or trigger reserved-prop warnings. Internal primitive composition routes generated native props into a library
component's registered native slot. See [theming](theming.md#themeprovider-slots), the
[component slot guide](slots/README.md) and [inventory](slots/components.json) and the
[shared slot contract](../packages/react-md3e/src/internal/slots/README.md). Per-component documents
under `slots/` record exact Material UI names, official references and architectural adaptations.

Do not reproduce `.Mui*` classes or MD2 DOM structure as a hidden compatibility promise. Selectors
tied to the old structure should be migrated in the consumer.

## Accessibility and motion

Use native HTML where it provides the required semantics. Use Base UI for applicable interactive
patterns, and verify focus, keyboard, accessible names, touch behavior, and controlled state at our
public component boundary.

Use official MD3 visual references together with web accessibility patterns. Android code is a
reference for appearance and tokens, not a direct substitute for browser interaction rules. Define
reduced-motion and forced-colors behavior where relevant.

## Component readiness

A component becomes public when its API is documented, its CSS is generated by the accepted
pipeline, its module boundary is verified, and its relevant behavior is tested. Track homepage
integration in `migration/homepage.md` instead of creating a global wish list.
