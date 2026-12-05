# Checkbox slots

Checkbox's top level contains only its explicit state/form/change API, `slots` and `slotProps`.
Move generic native attributes, DOM events, raw ARIA, `className`, `style` and visible `ref` into
`slotProps.root`. Move the former input-association `id` into `slotProps.input.id`.

| Slot        | Default / target                                           | Supported configuration                                              |
| ----------- | ---------------------------------------------------------- | -------------------------------------------------------------------- |
| `root`      | Visible `span` with Base UI checkbox role/focus/activation | `slots.root`; native span props or live owner-state callback         |
| `input`     | Base UI's registered hidden native checkbox beside root    | Restricted static `slotProps.input`; no replacement in Base UI 1.9   |
| `indicator` | Existing decorative box/check/mixed `span`                 | MD3 extension: `slots.indicator`; native span props or live callback |
| `ripple`    | Existing decorative press-feedback `span`                  | MD3 extension: `slots.ripple`; native span props or live callback    |

The visible root remains a span-compatible non-button control. Replacements must forward native
props, children and ref to the actual node and preserve valid HTML. The underlying Base UI Root,
registered input, activation and field context remain mounted. No extra visual wrapper or second
input is introduced. Indicator and ripple stay `aria-hidden`; checked/mixed/disabled/error selectors,
checkbox role and checked/required/readOnly/disabled semantics remain component-owned.

`CheckboxOwnerState` contains live `checked`, `indeterminate`, effective `disabled`, `readOnly` and
`required`, plus the own `error` and `disableRipple` settings. Each visual part's callback resolves
once in the Base UI root render with the same state object. State does not leak into DOM attributes.
Consumer classes/styles merge with compiled defaults; consumer handlers compose before internal
handlers; root, input and ripple refs preserve primitive registration and React 19 cleanup.

`slotProps.input` supports only `id`, `ref`, `name`, string `value`, `form`, `required`, `disabled`
and `readOnly`. These settings use Base UI's existing control routes; explicit own form/state props
win, including explicit `false`, while omitted own props fall back to those supported settings.
`inputRef` and `slotProps.input.ref` both receive the actual registered native input.
`slotProps.root.id` identifies the visible node; `slotProps.input.id` supplies native `htmlFor`
association. Explicit root `aria-label` suppresses a synthesized input-label name, and explicit
`aria-labelledby` has precedence over `aria-label`. There is no component-owned visible label.

```tsx
<Checkbox
  name="updates"
  onChange={(event, checked) => updatePreferences(event, checked)}
  inputRef={nativeInputRef}
  slots={{ indicator: ForwardingIndicator }}
  slotProps={{
    root: (state) => ({
      'aria-label': 'Travel updates',
      'className': state.checked ? 'enabled' : 'disabled',
      'ref': visibleControlRef,
    }),
    indicator: { 'data-testid': 'updates-box' },
    input: { id: 'updates-input', ref: anotherNativeRef },
  }}
/>
```

Own props: `checked`, `defaultChecked`, `indeterminate`, `disabled`, `readOnly`, `required`, `error`,
`disableRipple`, `name`, `value`, `form`, `inputRef`, `onChange`, `slots`, `slotProps`. Children are
not accepted. `onChange(event, checked)` retains a native DOM Event and next boolean; preventing that
event cancels the change. Generic root click/focus/keyboard events belong in `slotProps.root`.
Static configuration remains usable from RSC; event handlers, callback refs and callback slot props
must respect React's server/client serialization boundary. Actual interaction keeps the existing
client directive; styling remains extracted at build time.

## Official comparison and adaptations

Sources accessed 2026-12-03:

- [MUI Checkbox API](https://mui.com/material-ui/api/checkbox/), reporting v9.6.0, supplies the
  `root`/`input` names and the object/callback convention.
- [MUI Checkbox implementation, v9.6.0](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/Checkbox/Checkbox.js)
  composes SwitchBase and an independently replaceable input. No implementation source was copied.
- [Base UI Checkbox documentation](https://base-ui.com/react/components/checkbox) and installed
  `@base-ui/react` 1.9.0 `checkbox/root/CheckboxRoot.mjs` establish the actual sibling-input anatomy
  and supported input-setting routes.
- [Checkbox design contract](../components/checkbox.md) retains the pinned AndroidX/MD3 geometry,
  color, focus, reduced-motion and forced-color references.

Unlike MUI's input slot, Base UI's native input is created outside the root render callback and has
no input render API. Therefore `slots.input`, input callbacks, arbitrary input attributes/ARIA,
classes/styles, tabIndex and native handlers are not exposed. Use root decoration and the own change
callback rather than an inert configuration entry. The native input remains hidden from accessibility;
the visible root owns the checkbox role, focus and naming.

Indicator/ripple are MD3 extensions over existing anatomy. MUI icon/checkedIcon/indeterminateIcon,
size/color aliases, ButtonBase inheritance, classes/sx, FormControlLabel integration, MD2 geometry
and exact MUI DOM/CSS compatibility are outside this component's current contract. No new Figma
parity, styled factory or full cross-browser behavior is claimed.

## Verification

Dated invariants and source-check evidence:
`test-results/ui-review/all-slots-2026-12-02/checkbox/`. Colocated type and Node tests cover explicit
own props, callback inference/state, default anatomy, native routing, protected semantics, supported
input precedence and registered strict-root composition. Source SSR checks stub class modules and
therefore do not prove CSS extraction or visual quality. Parent integration owns real browser input,
ref lifecycles, normal/reduced-motion frames, images, Next hydration/RSC, built declarations and
independent QA; those checks remain UNVERIFIED until their actual evidence is recorded.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `checkboxClasses` from the component's public entry or the package root.

| Key         | Stable class              | Target and purpose                                                 |
| ----------- | ------------------------- | ------------------------------------------------------------------ |
| `root`      | `md3e-Checkbox-root`      | slots.root; native span props or live owner-state callback         |
| `input`     | `md3e-Checkbox-input`     | Restricted static slotProps.input; no replacement in Base UI 1.9   |
| `indicator` | `md3e-Checkbox-indicator` | MD3 extension: slots.indicator; native span props or live callback |
| `ripple`    | `md3e-Checkbox-ripple`    | MD3 extension: slots.ripple; native span props or live callback    |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
