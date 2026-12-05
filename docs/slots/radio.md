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

Original slot evidence: `test-results/ui-review/all-slots-2026-12-02/radio/`.
CSS invariants and scoped results: `test-results/ui-review/css-customization/radio/`.
Colocated types and rendered SSR/composition tests cover own-prop exclusion, actual initial
controlled/uncontrolled state classes, input routing/precedence, default anatomy, group restrictions,
token-style placement and forwarding/registered roots. Authored browser checks extend real selection
updates, inherited geometry/color tokens, disabled precedence and ordinary-class overrides. Parent
integration owns their fresh execution, actual images, normal/reduced-motion frames, compiled CSS,
Next/RSC/hydration and independent QA; these remain UNVERIFIED until executed.

<!-- customization-contract:start -->

## CSS customization

Import `radioClasses`, `RadioClassKey`, `radioTokens` and `RadioTokenKey` from
`@flaut-travel/react-md3e/radio` or the package root. The [customization contract](../customization.md)
defines the `md3e` cascade layer, physical inheritance and public-token precedence. Classes merge
with the compiled skin and consumer classes on actual native slots, including replacements.

| Key         | Stable class           | Native target / condition                                                 |
| ----------- | ---------------------- | ------------------------------------------------------------------------- |
| `root`      | `md3e-Radio-root`      | Visible `slots.root` radio control.                                       |
| `indicator` | `md3e-Radio-indicator` | Decorative ring/dot `slots.indicator`; the dot is its CSS pseudo-element. |
| `ripple`    | `md3e-Radio-ripple`    | Decorative `slots.ripple` press-feedback surface.                         |
| `checked`   | `md3e-Radio-checked`   | Root when Base UI reports the group's actual checked item.                |
| `disabled`  | `md3e-Radio-disabled`  | Root when Base UI reports effective disabled, including group context.    |
| `readOnly`  | `md3e-Radio-readOnly`  | Root when Base UI reports effective readOnly, including group context.    |
| `error`     | `md3e-Radio-error`     | Root when the own `error` prop is true.                                   |

There is no `input` class key: Base UI 1.9 creates its hidden sibling input outside the root render
callback and offers no input class/render route. Its supported settings, registered refs and form
semantics remain unchanged; no imperative DOM mutation is used. Checked/disabled/readOnly classes
come from live primitive state in both controlled and uncontrolled groups. Focus, hover and press
remain CSS predicates; native/ARIA and primitive attributes remain intact.

### Component tokens

All identifiers below have the prefix `--md-comp-radio-`. Put tokens on the visible root or a
physical ancestor; they inherit to the indicator and ripple without public defaults on descendants.
No portal is involved. Dimensions require CSS units; opacity values are unitless. Specific public
tokens precede general public tokens, then their matching private composition defaults, then the
exact original system/literal fallback.

| Key                        | Identifier suffix             | Control / fallback                                                 |
| -------------------------- | ----------------------------- | ------------------------------------------------------------------ |
| `touchTargetSize`          | `touch-target-size`           | Both root dimensions; `48px`.                                      |
| `stateLayerInset`          | `state-layer-inset`           | Shared state-layer/ripple inset; `4px` (40px at default target).   |
| `indicatorSize`            | `indicator-size`              | Both circular ring dimensions; `20px`.                             |
| `indicatorOutlineWidth`    | `indicator-outline-width`     | Ring outline width; `2px`.                                         |
| `dotSize`                  | `dot-size`                    | Both selected-dot dimensions; `10px`.                              |
| `indicatorColor`           | `indicator-color`             | General ring/dot color; resting ring `onSurfaceVariant`.           |
| `selectedIndicatorColor`   | `selected-indicator-color`    | Selected ring/dot; general indicator color, then `primary`.        |
| `errorIndicatorColor`      | `error-indicator-color`       | Error ring/dot; general indicator color, then `error`.             |
| `disabledIndicatorColor`   | `disabled-indicator-color`    | Disabled ring/dot; general indicator color, then onSurface at 38%. |
| `stateLayerColor`          | `state-layer-color`           | General root/ripple/hover color; resting `onSurface`.              |
| `selectedStateLayerColor`  | `selected-state-layer-color`  | Selected state layer; general state-layer color, then `primary`.   |
| `errorStateLayerColor`     | `error-state-layer-color`     | Error state layer; general state-layer color, then `error`.        |
| `hoverStateLayerOpacity`   | `hover-state-layer-opacity`   | Enabled hover overlay; `0.08`.                                     |
| `pressedStateLayerOpacity` | `pressed-state-layer-opacity` | Enabled fallback press overlay; `0.1`.                             |
| `focusOutlineColor`        | `focus-outline-color`         | Keyboard outline; `secondary`.                                     |
| `focusOutlineWidth`        | `focus-outline-width`         | Keyboard outline width; `3px`.                                     |
| `focusOutlineOffset`       | `focus-outline-offset`        | Keyboard outline offset; `-3px`.                                   |

Disabled indicator tokens win over selected/error tokens; they still fall back to the general
indicator token. ReadOnly preserves selection presentation while suppressing activation and state
feedback. Forced colors retain system indicator/focus colors, overriding component color tokens;
reduced motion preserves geometry and semantics while disabling transitions/ripple. Shared
SelectionIndicator owns drawing and motion; Radio's class selectors apply only these design controls.
<!-- customization-contract:end -->
