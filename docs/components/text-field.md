# TextField

`TextField` renders an outlined or filled input with a floating label and optional supporting text.
[Autocomplete](autocomplete.md) uses the same field with custom input and container slots.

Use `slotProps.htmlInput` for native control attributes and `slotProps.root` for the wrapper.
See [TextField slots](../slots/text-field.md) for replacements and callback state.

## Variants

The default `outlined` field has a border with a gap for its floating label.
Set `variant="filled"` for a tinted background and a bottom indicator.
Click either field or press Tab to see its focus indicator.

```tsx
import { TextField } from '@flaut-travel/react-md3e/text-field';

export function TravelerDetails() {
  return (
    <>
      <TextField label="Your name" defaultValue="Alex Morgan" />
      <TextField variant="filled" label="City" defaultValue="Lisbon" />
    </>
  );
}
```

## Controlled input

Use `value` and `onChange` to keep the text in React state:

```tsx
'use client';

import { useState } from 'react';
import { TextField } from '@flaut-travel/react-md3e/text-field';

export function Traveler() {
  const [name, setName] = useState('');

  return (
    <TextField
      label="Traveler name"
      name="traveler"
      value={name}
      onChange={(event) => setName(event.target.value)}
      helperText="Name shown on your booking"
      required
    />
  );
}
```

## Props

| Prop                                                                                       | Contract                                                                                        |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `variant`                                                                                  | outlined (default) or filled; no standard/MD2 alias                                             |
| `label`                                                                                    | Visible floating label; without one, supply aria-label or aria-labelledby                       |
| `helperText`, `error`                                                                      | Linked helper text. Errors mark the input `aria-invalid` and the helper as an alert.            |
| `value`, `defaultValue`, `onChange`                                                        | Standard controlled/uncontrolled native input behavior; onChange is a React change event        |
| `disabled`, `readOnly`, `required`                                                         | Native control restrictions/validation; only disabled omits the field from submission           |
| `name`, `form`, `type`, `autoComplete`, `slotProps.htmlInput`                              | Passed to the actual control; native constraints such as email, pattern and maxLength apply     |
| `multiline`, `rows`                                                                        | Native textarea with a fixed initial number of rows (default 3) and vertical browser resizing   |
| `slotProps.input.startAdornment`, `slotProps.input.endAdornment`                           | Leading/trailing content; decorative icons should be aria-hidden                                |
| `slotProps.input.ref`                                                                      | Input container ref/events, separate from the whole field root                                  |
| `slotProps.inputLabel.shrink`                                                              | Force a floating (true) or resting (false) label; omitted follows focus/value/autofill          |
| `inputProps`, `slotProps.htmlInput`                                                        | Native control props; slotProps.htmlInput takes precedence over inputProps                      |
| `slots.root`, `slots.input`, `slots.htmlInput`, `slots.inputLabel`, `slots.formHelperText` | Replacement container/control components forwarding native props and refs; used by Autocomplete |
| `fullWidth`                                                                                | Fill available inline width; otherwise 280px, constrained by the parent                         |
| `slotProps.root.ref`, `inputRef`                                                           | Outer HTMLDivElement / HTMLInputElement or HTMLTextAreaElement                                  |
| `slotProps.root.className`, `slotProps.root.style`, `slotProps.root.dir`                   | Root styling/direction; native input events and ARIA target the control                         |

`TextFieldInputProps` and `onChange` cover both `input` and `textarea`. Narrow the element type
before calling input-only methods. Object refs and React 19 callback cleanup both work.
`slotProps.htmlInput.id` identifies the control. `slotProps.root.id` identifies the wrapper.

Custom container and control components must forward refs and native props. Set `value`,
`disabled`, `required`, and `readOnly` on the field itself. The legacy `InputProps`,
`InputLabelProps`, and `inputProps` map to `slotProps.input`, `slotProps.inputLabel`, and
`slotProps.htmlInput`, respectively.

Resting labels align with the input after a prefix such as `https://` and truncate before trailing
actions. Long prefixes can wrap to leave room for the input. The filled label stays aligned with
the input when it floats. The outlined label moves to the notch. Browsers with CSS anchor sizing
animate the horizontal shift using the prefix width and the gap (36px for a 24px icon and the
default 12px gap). No JavaScript measures the text.

The label has an explicit htmlFor/input id link and aria-labelledby reference; helper text IDs are
also connected in server HTML. Explicit input aria-label/aria-labelledby is respected. The label
reference continues to work when a popup's focus manager temporarily hides neighboring label nodes.
Input/helper associations do not wait for effects. Placeholder is supplementary text, not a label.

Single-line fields use Base UI Input. Multiline fields use a native `textarea`. Both support
browser validation and normal form submission. Supply `error` and `helperText` for validation
feedback. An empty required field does not show an error automatically. Reset controlled state
in the form's `onReset` handler. Uncontrolled fields follow native reset behavior.

When `error` is true, the helper has `role="alert"`, including in the initial HTML.
To report a validation failure, replace the hint with the error message and set `error` together.
The message stays linked to the control without moving focus. Clearing `error` removes the default
alert role. Screen readers can differ in how they announce errors already present on page load.

Choose when to validate. Changing an alert on each keystroke can interrupt typing.
If your form already announces errors, set `slotProps.formHelperText['aria-live']` to `'off'`.
An explicit helper `role` or `aria-live` replaces the default alert behavior.

## Appearance and server boundaries

The default single-line minimum container is 56px with 16px inline insets and the theme's extra-small
corner (default 4px). Outlined uses a 1px outline and 2px focused outline; filled uses
surfaceContainerHighest with a 1px/2px bottom indicator. Filled bottom corners are square. BodyLarge
styles the input/resting label and adornment text, BodySmall the floating label/helper. Leading and
trailing decorative icons are 24px. Input text is onSurface, ordinary label/helper onSurfaceVariant,
focus primary and error error. Disabled foreground is onSurface at 38%; outlines/containers follow
the pinned tokens. Colors, font families and shape inherit the nearest CSS theme.

CSS input-focus/placeholder/autofill selectors drive floating labels. Focus on a leading/trailing
button does not float an empty label or apply the input's focused outline. Placeholder visibility inherits a
CSS variable from that state; combining placeholder-shown selectors directly with ::placeholder
would trigger an incorrect prefixed selector in the current CSS compiler. The outline notch uses a fieldset and
legend with the same label typography; browser layout supplies its width. There is no JS text/style
measurement, animation loop or CSS rule insertion. Fixed-row textareas grow the container through
native layout. Label position, transform, font size, line height and letter spacing transition
together so focus/blur and interrupted transitions do not introduce geometry jumps. Reduced motion
removes label transitions; forced colors retain outlines and focus.

TextField is a client boundary for Base UI Input, generated accessible IDs and refs. It can be
instantiated from RSC and arrives as styled input/label/helper HTML before hydration. Styling itself
has no client provider or runtime CSS dependency. /fields and /streaming exercise the built package;
Components/TextField has interactive, filled, outlined, required, error, disabled, readOnly, adornment,
multiline and RTL stories.

Colocated browser/type tests cover label/helper relationships, floating/notch states, controlled and
uncontrolled values, form constraints/FormData, textarea input, refs, slot forwarding, themes, RTL,
forced colors, reduced motion, pre-JavaScript HTML, streaming and Storybook.

## References and limits

Read on 2026-11-15:

- [Material text-field specifications](https://m3.material.io/components/text-fields/specs).
- [OutlinedTextFieldTokens.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/OutlinedTextFieldTokens.kt),
  v0_103, and [FilledTextFieldTokens.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/FilledTextFieldTokens.kt),
  v0_210, at revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e. Tokens were read directly; values were
  independently adapted to CSS. No AndroidX or MUI implementation was copied.
- [Base UI Input](https://base-ui.com/react/components/input), documentation and version 1.9.0 source.

TextField does not support a select mode, automatic textarea sizing, `minRows`, `maxRows`, a
character counter, or MUI density and size aliases. It does not implement `sx` or the complete
MUI slot API. Figma parity is unverified.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### TextField

Export: `textFieldClasses`. [Authoritative slot and class contract](../slots/text-field.md).

| Key                 | Stable class                       | Target, state or fallback                                                                                                                        |
| ------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `root`              | `md3e-TextField-root`              | Outer field's native attributes, className, style, dir, ref and events.                                                                          |
| `input`             | `md3e-TextField-input`             | MD3 input container. Native container props/ref and startAdornment/endAdornment; input-component props listed below route to the actual control. |
| `htmlInput`         | `md3e-TextField-htmlInput`         | Native control attributes, validation constraints, ARIA/data attributes, events and ref.                                                         |
| `inputLabel`        | `md3e-TextField-inputLabel`        | Label native props/ref plus shrink; the association id and htmlFor remain coherent with the control.                                             |
| `formHelperText`    | `md3e-TextField-formHelperText`    | Supporting text native props/ref; its id is included in the control's aria-describedby.                                                          |
| `startAdornment`    | `md3e-TextField-startAdornment`    | Existing leading adornment span, only when supplied.                                                                                             |
| `endAdornment`      | `md3e-TextField-endAdornment`      | Existing trailing adornment span, only when supplied.                                                                                            |
| `notchedOutline`    | `md3e-TextField-notchedOutline`    | Existing outlined fieldset; decorative and aria-hidden.                                                                                          |
| `notch`             | `md3e-TextField-notch`             | Existing hidden legend that supplies native notch width.                                                                                         |
| `notchText`         | `md3e-TextField-notchText`         | Existing legend text span; shares the effective floating typography.                                                                             |
| `filled`            | `md3e-TextField-filled`            | Resolved `variant`. The default is `outlined`.                                                                                                   |
| `outlined`          | `md3e-TextField-outlined`          | Resolved `variant`. The default is `outlined`.                                                                                                   |
| `error`             | `md3e-TextField-error`             | The field has a validation error.                                                                                                                |
| `disabled`          | `md3e-TextField-disabled`          | The native control is disabled after resolving input overrides.                                                                                  |
| `fullWidth`         | `md3e-TextField-fullWidth`         | The field fills its container.                                                                                                                   |
| `hasLabel`          | `md3e-TextField-hasLabel`          | The field has a label.                                                                                                                           |
| `hasStartAdornment` | `md3e-TextField-hasStartAdornment` | The field has the corresponding adornment.                                                                                                       |
| `hasEndAdornment`   | `md3e-TextField-hasEndAdornment`   | The field has the corresponding adornment.                                                                                                       |
| `multiline`         | `md3e-TextField-multiline`         | The field uses its multiline mode.                                                                                                               |
| `shrink`            | `md3e-TextField-shrink`            | The label's `shrink` prop is explicitly `true` or `false`, respectively.                                                                         |
| `notShrink`         | `md3e-TextField-notShrink`         | The label's `shrink` prop is explicitly `true` or `false`, respectively.                                                                         |

Export: `textFieldTokens`.

| Key                            | CSS custom property                                     | Target, state or fallback                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `labelFontFamily`              | `--md-comp-text-field-label-font-family`                | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelFontSize`                | `--md-comp-text-field-label-font-size`                  | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelLineHeight`              | `--md-comp-text-field-label-line-height`                | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelFontWeight`              | `--md-comp-text-field-label-font-weight`                | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelLetterSpacing`           | `--md-comp-text-field-label-letter-spacing`             | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelTextTransform`           | `--md-comp-text-field-label-text-transform`             | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `floatingLabelFontFamily`      | `--md-comp-text-field-floating-label-font-family`       | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelFontSize`        | `--md-comp-text-field-floating-label-font-size`         | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelLineHeight`      | `--md-comp-text-field-floating-label-line-height`       | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelFontWeight`      | `--md-comp-text-field-floating-label-font-weight`       | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelLetterSpacing`   | `--md-comp-text-field-floating-label-letter-spacing`    | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelTextTransform`   | `--md-comp-text-field-floating-label-text-transform`    | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelInsetBlockStart` | `--md-comp-text-field-floating-label-inset-block-start` | `floating-label-inset-block-start` — Floating label block-start position, default 0 outlined / 8px filled; the outlined notch follows the same offset and logical inline positioning remains native.                                                                                                                                                            |
| `width`                        | `--md-comp-text-field-width`                            | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `minHeight`                    | `--md-comp-text-field-min-height`                       | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `borderRadius`                 | `--md-comp-text-field-border-radius`                    | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `paddingInline`                | `--md-comp-text-field-padding-inline`                   | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `gap`                          | `--md-comp-text-field-gap`                              | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `containerColor`               | `--md-comp-text-field-container-color`                  | `container-color`, `disabled-container-color` — Filled background, default surfaceContainerHighest; disabled-specific falls back to the general token, then the existing disabled surface mix.                                                                                                                                                                  |
| `disabledContainerColor`       | `--md-comp-text-field-disabled-container-color`         | `container-color`, `disabled-container-color` — Filled background, default surfaceContainerHighest; disabled-specific falls back to the general token, then the existing disabled surface mix.                                                                                                                                                                  |
| `inputColor`                   | `--md-comp-text-field-input-color`                      | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `labelColor`                   | `--md-comp-text-field-label-color`                      | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `helperTextColor`              | `--md-comp-text-field-helper-text-color`                | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `caretColor`                   | `--md-comp-text-field-caret-color`                      | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `placeholderColor`             | `--md-comp-text-field-placeholder-color`                | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `focusedLabelColor`            | `--md-comp-text-field-focused-label-color`              | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `errorLabelColor`              | `--md-comp-text-field-error-label-color`                | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `disabledLabelColor`           | `--md-comp-text-field-disabled-label-color`             | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `errorHelperTextColor`         | `--md-comp-text-field-error-helper-text-color`          | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `disabledHelperTextColor`      | `--md-comp-text-field-disabled-helper-text-color`       | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `errorCaretColor`              | `--md-comp-text-field-error-caret-color`                | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `disabledInputColor`           | `--md-comp-text-field-disabled-input-color`             | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `disabledPlaceholderColor`     | `--md-comp-text-field-disabled-placeholder-color`       | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `outlineColor`                 | `--md-comp-text-field-outline-color`                    | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `focusedOutlineColor`          | `--md-comp-text-field-focused-outline-color`            | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `errorOutlineColor`            | `--md-comp-text-field-error-outline-color`              | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `disabledOutlineColor`         | `--md-comp-text-field-disabled-outline-color`           | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `hoveredOutlineColor`          | `--md-comp-text-field-hovered-outline-color`            | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `hoveredErrorOutlineColor`     | `--md-comp-text-field-hovered-error-outline-color`      | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `outlineWidth`                 | `--md-comp-text-field-outline-width`                    | `outline-width`, `focused-outline-width` — Resting/disabled outline thickness defaults to 1px; focused defaults to 2px, falling back to general outlineWidth when supplied.                                                                                                                                                                                     |
| `focusedOutlineWidth`          | `--md-comp-text-field-focused-outline-width`            | `outline-width`, `focused-outline-width` — Resting/disabled outline thickness defaults to 1px; focused defaults to 2px, falling back to general outlineWidth when supplied.                                                                                                                                                                                     |

<!-- customization-contract:end -->
