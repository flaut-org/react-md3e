# TextField slots

Sources accessed on 2026-12-02:

- [MUI TextField API](https://mui.com/material-ui/api/text-field/) (documentation displayed Material UI v9.6.0).
- [MUI InputBase API](https://mui.com/material-ui/api/input-base/),
  [FilledInput API](https://mui.com/material-ui/api/filled-input/), and
  [OutlinedInput API](https://mui.com/material-ui/api/outlined-input/).
- Official upstream [TextField types](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/TextField.d.ts)
  and [TextField implementation](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/TextField.js),
  current master accessed on that date; no pinned commit was supplied by the documentation.

The slot names follow MUI. The implementation and native MD3 presentation are owned by this package;
no MUI implementation was copied and no MUI runtime, styling provider or types are imported.

| Slot             | Default                           | Supported props and behavior                                                                                                                         |
| ---------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`           | `div`                             | Outer field's native attributes, `className`, `style`, `dir`, ref and events.                                                                        |
| `input`          | `div`                             | MD3 input container. Native container props/ref and `startAdornment`/`endAdornment`; input-component props listed below route to the actual control. |
| `htmlInput`      | Base UI Input / native `textarea` | Native control attributes, validation constraints, ARIA/data attributes, events and ref.                                                             |
| `inputLabel`     | `label`                           | Label native props/ref plus `shrink`; the association id and htmlFor remain coherent with the control.                                               |
| `formHelperText` | `p`                               | Supporting text native props/ref; its id is included in the control's aria-describedby.                                                              |

Each slot accepts a replacement component through `slots`. All five slot-prop entries accept an
object or a callback receiving `TextFieldOwnerState`, including the resolved default variant, error,
fullWidth, disabled, required, readOnly, multiline and rows. Callbacks are resolved once per render
with the field's public state; ownerState is never spread to DOM. Actual focus remains CSS-driven;
no JavaScript focused-state contract is added.

```tsx
<TextField
  label="Traveler"
  helperText="Name shown on your booking"
  slots={{ root: 'section' }}
  slotProps={{
    root: { className: 'traveler-field' },
    input: { startAdornment: '→', inputProps: { maxLength: 80 } },
    htmlInput: { id: 'traveler', autoComplete: 'name', maxLength: 60 },
    inputLabel: (state) => (state.multiline ? { shrink: true } : {}),
    formHelperText: { id: 'traveler-help' },
  }}
/>
```

TextField keeps explicit semantic/form props: label, helperText, variant, error, fullWidth, disabled,
required, readOnly, multiline, rows, value, defaultValue, onChange, name, form, type, autoComplete,
autoFocus and placeholder. `inputRef` remains the intentional ref alias for the control. Generic
native props no longer live at the component's top level: move className/style/dir/ref to
`slotProps.root`; move the control id, ARIA/data attributes, other native events and constraints to
`slotProps.htmlInput`. This avoids inheriting the full native control API on TextField itself.

For MUI input-component compatibility, `slotProps.input` accepts value/defaultValue/name/type,
placeholder/autoComplete/autoFocus, disabled/required/readOnly/rows/id and input events, plus
`inputProps` and `inputRef`. Control-related fields are removed before forwarding container props.
Changing disabled/required/readOnly there updates both the actual control and the corresponding
field presentation. The native `htmlInput` slot does not override those component-owned state flags,
the field's input type or the multiline row count; set those through the corresponding explicit
field/input-component props.

The existing `InputProps`, `InputLabelProps.shrink` and `inputProps` aliases still work. Precedence:

1. Explicit field form props provide the base control props.
2. `inputProps`, then `slotProps.input.inputProps`, supply native additions.
3. Direct input-component props from `slotProps.input` override their matching native fields.
4. `slotProps.htmlInput` supplies the most specific native additions.

Classes and styles merge at every layer; event handlers compose consumer-first and each supplied
handler executes once per event. Refs from all supported paths are composed with React 19 callback
cleanup, including InputProps.ref plus slotProps.input.ref and inputRef plus all native/control refs.
Structural data attributes, invalid/required/disabled/readOnly state and association relationships
remain owned by TextField. A provided htmlInput id is used consistently for the control and generated
label/helper ids; explicit label/helper ids are also reflected in ARIA references.

Compatibility boundaries are intentional. MUI's `input` is a separately exported Input/FilledInput/
OutlinedInput component; here it is the owned MD3 container around label, outline and control, retaining
Autocomplete's existing InputGroup/Chips slot composition. Replacements receive the native props and
component-owned children and must forward them and their ref. Legacy Autocomplete htmlInput adapters
remain responsible for their own Combobox primitive; the default single-line control still uses Base
UI Input. Arbitrary replacement components must preserve native input semantics. There is no public
standalone input-component API, nested InputBase slot API, `notchedOutline` slot, select slot/mode,
MD2 `standard` variant, minRows/maxRows autosizing or MUI theme/context contract. Slot prop types follow
the default native parts rather than automatically inferring replacement-specific required props.

Default DOM layout, extracted CSS, label motion, forced colors and existing client boundary are
preserved. No styling runtime, observer, context or additional client entry is introduced. The new
`Components/TextField slots` stories exercise all five replacements, callback owner state, legacy
alias precedence, event counts, native constraints, refs/unmount cleanup, multiline and RTL.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `textFieldClasses` from the component's public entry or the package root.

| Key              | Stable class                    | Target and purpose                                                                                                                               |
| ---------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `root`           | `md3e-TextField-root`           | Outer field's native attributes, className, style, dir, ref and events.                                                                          |
| `input`          | `md3e-TextField-input`          | MD3 input container. Native container props/ref and startAdornment/endAdornment; input-component props listed below route to the actual control. |
| `htmlInput`      | `md3e-TextField-htmlInput`      | Native control attributes, validation constraints, ARIA/data attributes, events and ref.                                                         |
| `inputLabel`     | `md3e-TextField-inputLabel`     | Label native props/ref plus shrink; the association id and htmlFor remain coherent with the control.                                             |
| `formHelperText` | `md3e-TextField-formHelperText` | Supporting text native props/ref; its id is included in the control's aria-describedby.                                                          |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
