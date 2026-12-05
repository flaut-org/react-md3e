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

Import `checkboxClasses`, `CheckboxClassKey`, `checkboxTokens` and `CheckboxTokenKey` from
`@flaut-travel/react-md3e/checkbox` or the package root. The [customization contract](../customization.md)
defines cascade layers, physical inheritance and public-token precedence. Classes merge with the
compiled skin and consumer slot classes on the actual native nodes, including replacements.

| Key             | Stable class                  | Native target / condition                                              |
| --------------- | ----------------------------- | ---------------------------------------------------------------------- |
| `root`          | `md3e-Checkbox-root`          | Visible `slots.root` control.                                          |
| `indicator`     | `md3e-Checkbox-indicator`     | Decorative box/check/mixed `slots.indicator`.                          |
| `ripple`        | `md3e-Checkbox-ripple`        | Decorative `slots.ripple` press-feedback surface.                      |
| `checked`       | `md3e-Checkbox-checked`       | Root when Base UI reports checked and not indeterminate.               |
| `indeterminate` | `md3e-Checkbox-indeterminate` | Root when Base UI reports indeterminate; supersedes the checked class. |
| `disabled`      | `md3e-Checkbox-disabled`      | Root when Base UI reports effective disabled, including field context. |
| `readOnly`      | `md3e-Checkbox-readOnly`      | Root when Base UI reports readOnly.                                    |
| `error`         | `md3e-Checkbox-error`         | Root when the own `error` prop is true.                                |

There is deliberately no `input` class key: Base UI 1.9 creates its hidden sibling input outside
the root render callback and provides no input class/render route. Native input settings, registered
refs and form behavior remain supported through the existing API. No DOM mutation adds a class.
Uncontrolled state classes come from Base UI's live render state, not the `checked` prop. Focus,
hover and press remain CSS predicates; native/ARIA and primitive state attributes stay intact.

### Component tokens

All identifiers below have the prefix `--md-comp-checkbox-`. Token values are consumed through
`var()` fallbacks, never declared as public defaults. Put tokens on the visible root or a physical
ancestor; root tokens inherit to the indicator and ripple. No portal is involved. Dimension values
need CSS units; state-layer opacities are unitless. Specific public tokens precede general public
tokens, then matching private composition defaults, then the exact system/literal fallback.

| Key                        | Identifier suffix             | Control / fallback                                                             |
| -------------------------- | ----------------------------- | ------------------------------------------------------------------------------ |
| `touchTargetSize`          | `touch-target-size`           | Both root dimensions; `48px`.                                                  |
| `stateLayerInset`          | `state-layer-inset`           | Shared state-layer and ripple inset; `4px` (40px at default target).           |
| `indicatorSize`            | `indicator-size`              | Both box dimensions; `18px`; the SVG mark scales with the box.                 |
| `indicatorBorderRadius`    | `indicator-border-radius`     | Box corner radius; `2px`.                                                      |
| `indicatorOutlineWidth`    | `indicator-outline-width`     | Box outline width; `2px`.                                                      |
| `indicatorColor`           | `indicator-color`             | General outline/selected box color; resting `onSurfaceVariant`.                |
| `selectedIndicatorColor`   | `selected-indicator-color`    | Selected box; general indicator color, then `primary`.                         |
| `errorIndicatorColor`      | `error-indicator-color`       | Error outline/selected box; general indicator color, then `error`.             |
| `disabledIndicatorColor`   | `disabled-indicator-color`    | Disabled outline/selected box; general indicator color, then onSurface at 38%. |
| `markColor`                | `mark-color`                  | Selected check/mixed mark; `onPrimary`.                                        |
| `errorMarkColor`           | `error-mark-color`            | Error mark; general mark color, then `onError`.                                |
| `disabledMarkColor`        | `disabled-mark-color`         | Disabled mark; general mark color, then `surface`.                             |
| `stateLayerColor`          | `state-layer-color`           | General root/ripple/hover color; resting `onSurface`.                          |
| `selectedStateLayerColor`  | `selected-state-layer-color`  | Checked/mixed state layer; general state-layer color, then `primary`.          |
| `errorStateLayerColor`     | `error-state-layer-color`     | Error state layer; general state-layer color, then `error`.                    |
| `hoverStateLayerOpacity`   | `hover-state-layer-opacity`   | Enabled hover overlay; `0.08`.                                                 |
| `pressedStateLayerOpacity` | `pressed-state-layer-opacity` | Enabled fallback press overlay; `0.1`.                                         |
| `focusOutlineColor`        | `focus-outline-color`         | Keyboard outline; `secondary`.                                                 |
| `focusOutlineWidth`        | `focus-outline-width`         | Keyboard outline width; `3px`.                                                 |
| `focusOutlineOffset`       | `focus-outline-offset`        | Keyboard outline offset; `-3px`.                                               |

Disabled indicator/mark tokens win over selected/error tokens when those states coexist; each
disabled-specific token still falls back to its general token. ReadOnly keeps the current visual
state but suppresses activation/ripple/hover. Forced colors deliberately retain system indicator
and focus colors instead of component color overrides. Reduced motion keeps geometry and state
semantics while disabling transitions/ripple. Existing shared SelectionIndicator drawing remains
the visual implementation; Checkbox's own class selectors apply only its documented design controls.
<!-- customization-contract:end -->
