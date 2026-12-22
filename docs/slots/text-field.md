# TextField slots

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

When `error` is true, `formHelperText` defaults to `role="alert"`. Supply a `role` or `aria-live`
on this slot to choose how assistive technology receives the message. For example, use
`aria-live="off"` if a form summary already reports the error.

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

The resting `inputLabel` shares the `htmlInput` column. The leading `startAdornment` span reserves
its own width plus the field's `gap` token (12px by default). Long prefixes can wrap within half
the available content width. The filled label stays in the input column. The outlined label moves
to the notch when it floats.

The default DOM layout, extracted CSS, forced colors and existing client boundary are preserved.
No styling runtime, observer, context or additional client entry is introduced. The
`Components/TextField slots` stories exercise all five replacements, callback owner state, legacy
alias precedence, event counts, native constraints, refs/unmount cleanup, multiline and RTL.

## Sources and adaptations

The 2026-12-02 review used these sources:

- [MUI TextField API](https://mui.com/material-ui/api/text-field/) (documentation displayed Material UI v9.6.0).
- [MUI InputBase API](https://mui.com/material-ui/api/input-base/),
  [FilledInput API](https://mui.com/material-ui/api/filled-input/), and
  [OutlinedInput API](https://mui.com/material-ui/api/outlined-input/).
- Official upstream [TextField types](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/TextField.d.ts)
  and [TextField implementation](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/TextField.js),
  `master` as of the review date. The documentation did not link to a pinned commit.

The slot names follow MUI. The implementation and native MD3 presentation are owned by this package;
no MUI implementation was copied and no MUI runtime, styling provider or types are imported.

<!-- customization-contract:start -->

Error-specific label/outline colors keep priority while the input is focused; focus still controls
outline thickness. The ordinary focused palette must not hide validation state. This follows the
[Material Web error-focus token roles](https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-text-field.scss).

## CSS customization

See the [customization contract](../customization.md) for layer order and token inheritance.
Import `textFieldClasses` from the component's public entry or the package root.

| Key              | Stable class                    | Target and purpose                                                                                                                               |
| ---------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `root`           | `md3e-TextField-root`           | Outer field's native attributes, className, style, dir, ref and events.                                                                          |
| `input`          | `md3e-TextField-input`          | MD3 input container. Native container props/ref and startAdornment/endAdornment; input-component props listed below route to the actual control. |
| `htmlInput`      | `md3e-TextField-htmlInput`      | Native control attributes, validation constraints, ARIA/data attributes, events and ref.                                                         |
| `inputLabel`     | `md3e-TextField-inputLabel`     | Label native props/ref plus shrink; the association id and htmlFor remain coherent with the control.                                             |
| `formHelperText` | `md3e-TextField-formHelperText` | Supporting text native props/ref; its id is included in the control's aria-describedby.                                                          |

Use root tokens for shared values and `slotProps` classes for local overrides.
State attributes are not public styling selectors.
The following `textFieldClasses` keys target existing elements. They do not add replacement slots:

| Key              | Stable class                    | Target and purpose                                                   |
| ---------------- | ------------------------------- | -------------------------------------------------------------------- |
| `startAdornment` | `md3e-TextField-startAdornment` | Existing leading adornment span, only when supplied.                 |
| `endAdornment`   | `md3e-TextField-endAdornment`   | Existing trailing adornment span, only when supplied.                |
| `notchedOutline` | `md3e-TextField-notchedOutline` | Existing outlined fieldset; decorative and aria-hidden.              |
| `notch`          | `md3e-TextField-notch`          | Existing hidden legend that supplies native notch width.             |
| `notchText`      | `md3e-TextField-notchText`      | Existing legend text span; shares the effective floating typography. |

Each root state class uses `md3e-TextField-<key>`.

| Key                                    | Root condition                                                           |
| -------------------------------------- | ------------------------------------------------------------------------ |
| `filled`, `outlined`                   | Resolved `variant`. The default is `outlined`.                           |
| `error`                                | The field has a validation error.                                        |
| `disabled`                             | The native control is disabled after resolving input overrides.          |
| `fullWidth`                            | The field fills its container.                                           |
| `hasLabel`                             | The field has a label.                                                   |
| `hasStartAdornment`, `hasEndAdornment` | The field has the corresponding adornment.                               |
| `multiline`                            | The field uses its multiline mode.                                       |
| `shrink`, `notShrink`                  | The label's `shrink` prop is explicitly `true` or `false`, respectively. |

When `shrink` is omitted, the browser determines label position through `:focus`, `:placeholder-shown`,
and `:autofill`. Neither explicit shrink class represents focus or the current value.

### Component tokens

`textFieldTokens` is a readonly map of CSS custom-property names with `TextFieldTokenKey` as its key
union. All names start with `--md-comp-text-field-`; the suffix is shown below. Declare tokens on
the field root or an ancestor, through CSS or a native style object. No public defaults are written
inline or redeclared on descendants. `TextFieldClassKey` is the corresponding class-key union.

| Keys                                                                                                                                                                                 | CSS suffixes                                                                                                                                                                                           | Consumption and default                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `labelFontFamily`, `labelFontSize`, `labelLineHeight`, `labelFontWeight`, `labelLetterSpacing`, `labelTextTransform`                                                                 | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform`                                                                       | Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                               |
| `floatingLabelFontFamily`, `floatingLabelFontSize`, `floatingLabelLineHeight`, `floatingLabelFontWeight`, `floatingLabelLetterSpacing`, `floatingLabelTextTransform`                 | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform`                 | Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch. |
| `floatingLabelInsetBlockStart`                                                                                                                                                       | `floating-label-inset-block-start`                                                                                                                                                                     | Floating label block-start position, default 0 outlined / 8px filled; the outlined notch follows the same offset and logical inline positioning remains native.       |
| `width`, `minHeight`, `borderRadius`, `paddingInline`, `gap`                                                                                                                         | `width`, `min-height`, `border-radius`, `padding-inline`, `gap`                                                                                                                                        | Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                            |
| `containerColor`, `disabledContainerColor`                                                                                                                                           | `container-color`, `disabled-container-color`                                                                                                                                                          | Filled background, default surfaceContainerHighest; disabled-specific falls back to the general token, then the existing disabled surface mix.                        |
| `inputColor`, `labelColor`, `helperTextColor`, `caretColor`, `placeholderColor`                                                                                                      | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color`                                                                                                                  | Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                              |
| `focusedLabelColor`, `errorLabelColor`, `disabledLabelColor`, `errorHelperTextColor`, `disabledHelperTextColor`, `errorCaretColor`, `disabledInputColor`, `disabledPlaceholderColor` | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` | State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors.                |
| `outlineColor`, `focusedOutlineColor`, `errorOutlineColor`, `disabledOutlineColor`, `hoveredOutlineColor`, `hoveredErrorOutlineColor`                                                | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color`                                                      | Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                         |
| `outlineWidth`, `focusedOutlineWidth`                                                                                                                                                | `outline-width`, `focused-outline-width`                                                                                                                                                               | Resting/disabled outline thickness defaults to 1px; focused defaults to 2px, falling back to general outlineWidth when supplied.                                      |

Use length values for label line-height tokens because they also determine outline geometry; for
example `20px` or `1.25rem`, not a unitless multiplier or `normal`. The fieldset's negative half-line
offset and legend height read the exact same effective floating line-height. Root typography tokens
are the supported coupled customization: a CSS property applied only to `slotProps.inputLabel`
cannot automatically change its sibling legend without runtime measurement. A local slot class
still freely overrides ordinary label properties through the library's `md3e` layer.

```tsx
import { TextField, textFieldClasses, textFieldTokens } from '@flaut-travel/react-md3e/text-field';

<TextField
  label="Destination"
  slotProps={{ root: { className: 'flight-field' }, inputLabel: { className: 'flight-label' } }}
/>;
```

In extracted consumer CSS, `${textFieldTokens.labelFontSize}: 11px` sets the common token and
`.${textFieldClasses.inputLabel}` targets the stable label class. Plain CSS can use the documented
strings directly. The class/token maps do not import React, CSS, a compiler or a styling runtime.
<!-- customization-contract:end -->
