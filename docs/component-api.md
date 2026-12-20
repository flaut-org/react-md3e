# Component API policy

Use the [component guides](../README.md#component-support) for behavior and design decisions.
The [slot guides](slots/README.md) specify native targets, owner state, and compatibility differences.
The [inventory](slots/components.json) links each component with slots to its implementation.

## Familiar conventions

Use Material UI conventions such as `children`, `disabled`, `size`, and controlled and uncontrolled
state pairs when they fit Material 3. Define the library's own public types.
Do not expose Base UI event details, DOM attributes, or internal composition by default.

Document default values, keyboard changes, callback order, cancellation, commit events, and dismissal
reasons before implementing a family. When an API differs from Material UI, describe the difference
and how to update the consumer. Compatibility does not extend to private DOM selectors or `.Mui*` classes.

## Native MD3 Expressive values

Use Material 3 names when they differ from Material 2. For example, [Button](components/button.md)
accepts `filled`, `tonal`, `outlined`, `text`, and `elevated`. Do not alias `contained` to `filled`.
[Typography](components/typography.md) separates the visual role from the HTML element.
An `h1` does not imply a particular Material type style.

## Native props and slots

Keep component behavior, content, and design choices at the top level. Declare form, selection,
and navigation props explicitly. For example, `Button` accepts `href` directly, but the button's
native `type` belongs in `slotProps.root`.

- Use `slots` to replace a part and `slotProps` to configure its native attributes, events,
  `className`, `style`, and `ref`. A slot name describes the part, not the default HTML tag.
- Do not inherit an entire native prop interface by default. [Accordion](components/accordion.md)
  and [Timeline](components/timeline.md) and their parts also accept native root props for compatibility.
  Check each family's slot guide for merge and ref behavior.
- Document the type and React Server Component serialization rules for polymorphic roots,
  replacements, and owner-state callbacks. Client handlers and callback refs cannot cross a server-to-client boundary.
- Use the [shared slot helpers](../packages/react-md3e/src/internal/slots/README.md) to merge props,
  route native attributes through composed components, and preserve React 19 ref cleanup.
  Keep `key` out of native props. Protect required semantic attributes after merging.

See [ThemeProvider slots](theming.md#themeprovider-slots) for an example of a server-compatible root.
The [customization contract](customization.md) defines public classes and tokens. The library does not require
a runtime `sx` resolver.

## Disabled fieldsets

Checkbox, Switch, Radio, RadioGroup, Slider, and Search follow the
[HTML disabled fieldset rule](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#enabling-and-disabling-form-controls:-the-disabled-attribute).
After hydration, changes to ancestor fieldsets affect the visible controls, slot state, and keyboard and pointer behavior.
Descendants of the first `legend` are exempt only from that fieldset. An explicit `disabled` still takes precedence.

The browser handles validation and submission. Search also disables its editor in the portal when the
source control becomes disabled. It does not change a controlled value.

## Accessibility and motion

Prefer native HTML semantics. Use Base UI for applicable interactions and verify keyboard behavior,
focus, accessible names, touch input, and controlled state through the public API.
Use [Material references](design-sources.md) for appearance and tokens, not as a substitute for web
interaction rules. Define reduced motion, forced colors, and bidirectional layout where relevant.

## Component readiness

Before publishing an API, document its behavior and [file ownership](component-structure.md).
Verify extracted CSS, server and client boundaries, and [UI behavior](testing/ui-quality.md).
Keep consumer-specific migration work in the [homepage guide](migration/homepage.md).
