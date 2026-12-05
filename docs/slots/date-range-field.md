# DateRangeField slots

Reviewed 2026-12-03 against official [MUI X range-field guidance](https://mui.com/x/react-date-pickers/date-range-field/),
[SingleInputDateRangeField API](https://mui.com/x/api/date-pickers/single-input-date-range-field/),
[MultiInputDateRangeField API](https://mui.com/x/api/date-pickers/multi-input-date-range-field/) and
[Material TextField API](https://mui.com/material-ui/api/text-field/). The API pages reported Date
Pickers v9.18.0 and Material UI v9.6.0. Their linked implementations resolved to
[v9.18.1 SingleInputDateRangeField](https://github.com/mui/mui-x/blob/v9.18.1/packages/x-date-pickers-pro/src/SingleInputDateRangeField/SingleInputDateRangeField.tsx)
and [v9.18.1 MultiInputDateRangeField](https://github.com/mui/mui-x/blob/v9.18.1/packages/x-date-pickers-pro/src/MultiInputDateRangeField/MultiInputDateRangeField.tsx),
which were inspected for composition. This version difference is recorded explicitly; no MUI code,
adapter runtime or styling dependency was copied.

| Slot        | Default             | Purpose                                                                              |
| ----------- | ------------------- | ------------------------------------------------------------------------------------ |
| root        | div                 | Existing shared DateEntry scope around the text field(s) and canonical hidden values |
| textField   | TextField           | One logical field in single-input mode, two in multi-input mode                      |
| clearButton | standard IconButton | Existing button that clears the entire range, when clearable and editable            |
| clearIcon   | svg                 | Existing decorative clear glyph                                                      |

`root`/`textField` follow the multi-input API; `textField`/`clearButton`/`clearIcon` follow the
single-input API. Both modes use the existing DateEntry. There is no separate separator element in
this library's multi-input layout, so MUI's `separator` slot has no compatible node to replace. The
single-input en dash is masked textbox content. TextField owns its trailing adornment span, so no
inert `inputAdornment` slot is exposed. Existing MD3 geometry, fieldType values, validation and
native-textbox mask remain unchanged; MUI's segmented editable-section DOM, spacing system, adapter
provider, theme/classes/sx, imperative field handles and selected-sections API are not introduced.

```tsx
<DateRangeField
  name="journey"
  fieldType="multi-input"
  clearable
  slots={{ root: 'section' }}
  slotProps={{
    root: { className: 'journey-range', dir: 'rtl' },
    textField: ({ position }) => ({
      label: position === 'start' ? 'Outbound' : 'Inbound',
      slotProps: {
        htmlInput: { 'id': `journey-${position}`, 'aria-describedby': 'journey-help' },
      },
    }),
    clearButton: { title: 'Clear journey dates' },
    clearIcon: { className: 'journey-clear-icon' },
  }}
/>
```

## Own props and native routing

The own TextField choices are `inputRef`, `variant`, `label`, `helperText`, `error`, `fullWidth`,
`disabled`, `required`, `readOnly`, `name`, `form`, `autoComplete`, `autoFocus`, `placeholder`,
`InputProps`, `InputLabelProps` and `inputProps`. Date/range behavior includes `value`, `defaultValue`,
`valueFormat`, `onChange`, `onError`, `format`, `localeText`, `clearable`, `fieldType`, `startLabel`,
`endLabel`, `startName` and `endName`; validation/localization includes `minDate`, `maxDate`,
`disablePast`, `disableFuture`, `shouldDisableDate`, `shouldDisableMonth`, `shouldDisableYear`,
`today`, `timezone`, `locale` and `referenceDate`. `slots` and `slotProps` complete the API. There is
no top-level native HTML inheritance or catch-all prop index.

Root className/style/dir/ref, scope IDs and root events belong in `slotProps.root`. Native textbox
IDs, ARIA/data attributes, constraints, refs and input events belong in
`slotProps.textField.slotProps.htmlInput`. The existing native `inputProps` alias is retained.
TextField wrapper/container/label/helper attributes remain available through its nested slotProps;
see [TextField slots](text-field.md). Explicit `inputRef` continues targeting only the first input.

`DateRangeFieldSlots`, `DateRangeFieldSlotProps`, `DateRangeFieldTextFieldSlotProps` and
`DateRangeFieldOwnerState` describe the API. Each slot accepts static props or an owner-state
callback. `textField` takes logical TextField configuration rather than raw div attributes; masked
value/change, canonical name/form and restriction flags remain DateRangeField-owned. Nested native
props cannot serialize raw localized text or override the date model's disabled/readOnly/required
state. Custom textField components must forward the logical TextField API and owned mask/input refs.
Other replacements forward native props, children and refs to their actual div/button/svg targets.

## Per-field state, labels and composition

Owner state comes from the shared [DateField contract](date-field.md#state-and-composition): current
canonical Temporal values, field index/position, resolved fieldType, locale/format, restrictions,
clearable/fullWidth/error flags and validationError. Root state has index 0/position start and both
values. A single range textbox also has position start and both values; its scalar value is the
first endpoint. In multi-input mode, textField callbacks run once for each actual start/end field
with that endpoint's scalar value and index 0/1. Clear callbacks run once when mounted, at the last
rendered field's position; clearing still affects both endpoints.

For each multi-input label, explicit `startLabel`/`endLabel` takes precedence, followed by that
field's `slotProps.textField.label`, followed by the localized Start/End fallback. This supports
MUI's position-specific label callback pattern while preserving existing defaults. The common
`label` remains the single-input label. Multi-input native IDs receive the existing `-0`/`-1`
suffixes, retaining unique label/control/helper associations even for a shared static input ID.

Classes/styles/handlers and both refs compose through the shared entry; ordinary slot presentation
values win. Native consumers run before the applicable mask handler and may prevent optional mask
edits. Clear consumers can preventDefault to cancel clearing; normal clearing restores first-input
focus. The visible localized textboxes have no successful submission names: two hidden inputs retain
canonical ISO endpoint values with `startName`/`endName` or `name.start`/`name.end`. Controlled state,
validation, default-value form reset and the existing client boundary remain owned by the current
field implementation. Slot configuration adds no CSS runtime or provider. Callback/event/ref props
must respect React's server/client serialization rules.

## Verification

The initial invariant inventory and source evidence are under
`test-results/ui-review/all-slots-2026-12-02/date-range-field/`. Source type checks and five
SSR/composition tests cover real slot targets, per-field callbacks, label priorities, unique IDs,
canonical values and owned restrictions. The retained before-fix label regression demonstrates
callback labels being lost; the same assertion passes after the shared precedence correction.
Source smoke CSS classes are stubbed, so browser layout, images, actual mask keyboard/focus/reset,
responsive/RTL interaction, hydration, extracted CSS, built RSC and independent QA remain
UNVERIFIED until the parent integration checks run. No visual baselines were changed or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table describes the actual native targets; aliases
share existing elements and add no wrappers.
Import `dateRangeFieldClasses` and `dateRangeFieldTokens` from the component's public entry or the package root.

| Key           | Stable class                      | Target and purpose                                                                      |
| ------------- | --------------------------------- | --------------------------------------------------------------------------------------- |
| `root`        | `md3e-DateRangeField-root`        | Existing shared DateEntry scope around the text field(s) and canonical hidden values    |
| `textField`   | `md3e-DateRangeField-textField`   | One logical field in single-input mode, two in multi-input mode                         |
| `clearButton` | `md3e-DateRangeField-clearButton` | Existing button that clears the entire range, when clearable and editable               |
| `clearIcon`   | `md3e-DateRangeField-clearIcon`   | Existing decorative clear glyph                                                         |
| `fullWidth`   | `md3e-DateRangeField-fullWidth`   | Outer root when the own `fullWidth` prop is true, independent of nested field overrides |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Root, clear-button and clear-icon classes reach the actual native slots, including native,
forwarding and registered-component replacements. `textField` reaches each composed TextField's
native root through its logical `slotProps.root`; a replacement must forward that API. A nested
root callback still resolves once per actual field, retaining consumer classes, styles and refs.
The `fullWidth` class reflects the own range-field prop, not a nested TextField override. Focus,
raw value and label floating remain browser/TextField inputs rather than mirrored range state.

### Tokens and visual ownership

| Key        | CSS custom property                    | Consumption and fallback                                                                             |
| ---------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `fieldGap` | `--md-comp-date-range-field-field-gap` | Outer native root's flex gap; `16px` fallback, visibly separating the two fields in multi-input mode |

`dateRangeFieldTokens` and `DateRangeFieldTokenKey` describe this layout control. Set the gap token
on the range root or a physical ancestor; it is read only on DateRangeField roots, not on unrelated
DateField or picker entries. Single-input mode has no second visible field for the gap to separate.
Canonical hidden inputs remain non-layout form controls.

The visible textbox, label/notch, helper and adornment skin belongs to
[TextField's tokens and classes](text-field.md). For example, `textFieldTokens.labelFontSize`,
`labelLineHeight`, `labelFontFamily`, `labelFontWeight` and `labelLetterSpacing` couple label and
outlined-notch typography; `containerColor`, `outlineColor` and their focused/error/disabled
variants control the field skin. The default standard clear action uses
[IconButton's tokens and classes](icon-button.md), including `iconSize`, `iconColor` and
`borderRadius`. Those controls are not duplicated in the range-field namespace.

TextField and IconButton tokens on the range root or a physical ancestor inherit into both native
fields and the default clear action. Tokens on one nested TextField root affect only that endpoint;
the clear button lives in the final rendered field. Slot classes/styles can target the outer scope,
each native TextField root or the native clear parts directly. Replacements own their replacement
skin. DateRangeField creates no portal: picker overlay tokens belong on their documented physical
popup scope or a shared ancestor. No public defaults are redeclared inline/on descendants and no
runtime token copying, styling state or CSS engine is introduced.

Customization coverage and current execution limits are recorded under
`test-results/ui-review/css-customization/date-range-field/`; parent integration owns emitted CSS,
browser engines, native keyboard/form behavior, RSC and independent visual QA.
<!-- customization-contract:end -->
