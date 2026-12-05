# Radio slots

Radio exposes its explicit selection-item API plus `slots` and `slotProps`. Generic native
attributes, DOM events, raw ARIA, className, style and visible ref belong in `slotProps.root`.
Move the former native input-association id into `slotProps.input.id`.

| Slot      | Default / purpose                                             | Supported configuration                                                |
| --------- | ------------------------------------------------------------- | ---------------------------------------------------------------------- |
| root      | Existing visible span with Base UI role, focus and activation | Replacement plus native props or live owner-state callback             |
| input     | Registered native radio beside the visible root               | Five supported static settings only; no replacement API in Base UI 1.9 |
| indicator | Existing decorative MD3 ring/selected dot span                | Replacement plus native props or live callback; MD3 extension          |
| ripple    | Existing decorative press-feedback span                       | Replacement plus native props or live callback; MD3 extension          |

`RadioOwnerState` contains the own string `value`, actual group-selected `checked`, effective
`disabled`, `readOnly` and `required`, plus `error` and `disableRipple`. Visual slot callbacks resolve
once per part inside the primitive render with the same state object, including group restrictions.
RadioGroup remains the sole selection owner; no independent checked/defaultChecked/onChange is added.

`slotProps.input` supports only `id`, `ref`, `required`, `disabled` and `readOnly`. Explicit own
restriction props take precedence over input defaults, including explicit false. Group restrictions
still apply. `inputRef` and `slotProps.input.ref` both receive the actual registered native input.
Read-only behavior retains `data-readonly`; its accessible `aria-readonly` belongs to the radiogroup,
because the [WAI-ARIA radio role](https://www.w3.org/TR/wai-aria-1.2/#radio) does not support that state.
RadioGroup owns native name/form, and Radio's required own value is its selection identity; duplicate
input name/form/value settings have no primitive route and are not advertised as inert props.

`slotProps.root.id` identifies the visible node. `slotProps.input.id` supports native label
association. Explicit root aria-label suppresses synthesized native-label naming; explicit
aria-labelledby takes precedence. Wrapping-label names are synchronized during hydration, so provide
an explicit root name when server-only accessible naming is required.

```tsx
<Radio
  value="economy"
  slots={{ indicator: ForwardingIndicator }}
  slotProps={{
    root: (state) => ({
      'aria-label': 'Economy cabin',
      'className': state.checked ? 'selected-cabin' : 'available-cabin',
      'ref': visibleRadioRef,
    }),
    input: { id: 'cabin-economy', ref: nativeInputRef },
    indicator: { 'data-testid': 'economy-ring' },
  }}
/>
```

Own props: value, disabled, readOnly, required, error, disableRipple, inputRef, slots, slotProps.
Children are owned by Radio. Consumer classes/styles merge, native handlers compose consumer-first,
and root/input/ripple refs preserve existing registration and React 19 cleanup. Radio role,
checked/restriction semantics, required structural selectors and decorative aria-hidden remain
component-owned. Slot children/raw HTML cannot replace the internal indicator/input structure.

Replacements must forward native props, children and ref to the actual semantically compatible
node. Default DOM remains one visible root with existing ripple/indicator, followed by the one
registered native input. Base UI remains the real interaction/state primitive. Static configuration
can cross an RSC client boundary; callback slot props, handlers and refs must respect React's
serialization rules. The existing interactive client entry and build-extracted CSS remain intact.

## Official comparison and adaptations

Sources accessed 2026-12-03:

- [MUI Radio API](https://mui.com/material-ui/api/radio/), v9.6.0, supplies root/input names and
  slot replacement/object/callback conventions.
- [MUI Radio implementation, v9.6.0](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/Radio/Radio.js)
  was inspected: its SwitchBase permits a replaceable input and independent state/name callbacks.
  No implementation source was copied. The corresponding exact Radio.d.ts fetch was unavailable.
- [MUI structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
  describes custom forwarding components and default-slot typing. This package intentionally removes
  native top-level inheritance as requested instead of MUI's additional-prop forwarding.
- [Base UI Radio Group](https://base-ui.com/react/components/radio-group) and installed 1.9.0
  `radio/root/RadioRoot.mjs` establish the actual sibling input, group-owned name/form/value state
  and supported id/inputRef/restriction routes.
- [Radio design contract](../components/radio.md) retains pinned AndroidX/MD3 sources and web
  interaction adaptations; fresh Figma parity is not claimed.

Base UI creates its native input outside the root render callback. Consequently slots.input,
input callbacks, arbitrary input attributes/events/classes/styles/ARIA and input tabIndex are not
exposed. Visible root decoration handles naming/native events; RadioGroup handles selection and
form policy. Indicator/ripple are MD3 extensions over existing anatomy. Standalone MUI checked
state, per-radio onChange/name overrides, icon/checkedIcon/color/size aliases, ButtonBase inheritance,
classes/sx/theme context and exact MD2 DOM/CSS are outside this focused contract.

## Verification

Dated invariants and evidence: `test-results/ui-review/all-slots-2026-12-02/radio/`.
Colocated types and source SSR/composition tests cover own-prop exclusion, live callback state,
input routing/precedence, default anatomy, group restrictions and forwarding/registered roots.
Source checks stub class modules and cannot establish CSS extraction, visual/motion quality or
hydrated ref/keyboard/form behavior. Parent integration owns real browser input, actual images,
normal/reduced-motion frames, compiled CSS, Next/RSC/hydration, built declarations and independent
QA; those remain UNVERIFIED until executed.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `radioClasses` from the component's public entry or the package root.

| Key         | Stable class           | Target and purpose                                                     |
| ----------- | ---------------------- | ---------------------------------------------------------------------- |
| `root`      | `md3e-Radio-root`      | Replacement plus native props or live owner-state callback             |
| `input`     | `md3e-Radio-input`     | Five supported static settings only; no replacement API in Base UI 1.9 |
| `indicator` | `md3e-Radio-indicator` | Replacement plus native props or live callback; MD3 extension          |
| `ripple`    | `md3e-Radio-ripple`    | Replacement plus native props or live callback; MD3 extension          |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
