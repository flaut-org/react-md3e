# DateField slots

Reviewed 2026-12-03 against the official [MUI X DateField API](https://mui.com/x/api/date-pickers/date-field/)
(Date Pickers v9.18.0), [custom field guide](https://mui.com/x/react-date-pickers/custom-field/) and
[Material TextField API](https://mui.com/material-ui/api/text-field/) (v9.6.0). No MUI code or runtime
was copied. Exact versioned [DateField implementation](https://github.com/mui/mui-x/blob/v9.18.0/packages/x-date-pickers/src/DateField/DateField.tsx)
and [types](https://github.com/mui/mui-x/blob/v9.18.0/packages/x-date-pickers/src/DateField/DateField.types.ts)
were unavailable through the source browser; inspection of those files remains UNVERIFIED.

| Slot        | Default             | Target                                                                                   |
| ----------- | ------------------- | ---------------------------------------------------------------------------------------- |
| root        | div                 | Existing outer DateEntry scope, including its text field and hidden canonical form value |
| textField   | TextField           | Actual field component with owned value, mask, validation and refs                       |
| clearButton | standard IconButton | Existing native clear button, when clearable and neither disabled nor readOnly           |
| clearIcon   | svg                 | Existing clear glyph; hidden from assistive technology                                   |

`textField`, `clearButton` and `clearIcon` match MUI X names. `root` describes this library's existing
outer scope. MUI's `inputAdornment` has no separately replaceable owner node here: TextField owns
its internal trailing span. Exposing another wrapper would change the anatomy; it is not an inert
slot alias. No picker-opening slot, segmented spinbutton DOM, adapter provider, MUI theme/classes/sx,
format-density/selected-sections API or new media behavior is introduced.

```tsx
<DateField
  label="Departure"
  name="departure"
  clearable
  slots={{ root: 'section' }}
  slotProps={{
    root: { className: 'departure-field', dir: 'rtl' },
    textField: {
      variant: 'filled',
      slotProps: {
        htmlInput: { 'id': 'departure-input', 'aria-describedby': 'departure-help' },
      },
    },
    clearButton: { title: 'Clear departure' },
    clearIcon: { className: 'clear-departure-icon' },
  }}
/>
```

## Own props and native routing

The complete own API consists of the inherited **own TextField choices** `inputRef`, `variant`,
`label`, `helperText`, `error`, `fullWidth`, `disabled`, `required`, `readOnly`, `name`, `form`,
`autoComplete`, `autoFocus`, `placeholder`, `InputProps`, `InputLabelProps`, `inputProps`; date value
and behavior `value`, `defaultValue`, `valueFormat`, `onChange`, `onError`, `format`, `localeText`,
`clearable`; validation/localization `minDate`, `maxDate`, `disablePast`, `disableFuture`,
`shouldDisableDate`, `shouldDisableMonth`, `shouldDisableYear`, `today`, `timezone`, `locale`,
`referenceDate`; and `slots`/`slotProps`. It does not inherit a native HTML interface.

Outer className/style/dir/ref and scope IDs belong in `slotProps.root`. Input IDs, ARIA/data attributes,
native constraints and generic input events belong in `slotProps.textField.slotProps.htmlInput`.
The retained `inputProps` alias remains a native-input path. TextField root props and input-container
props can be addressed through `slotProps.textField.slotProps.root` and `.input`; `inputRef` still
targets the first actual input. See [TextField slots](text-field.md) for its five nested parts.

`DateFieldSlots`, `DateFieldSlotProps`, `DateFieldTextFieldSlotProps` and `DateFieldOwnerState`
describe the contract. Every DateField slot accepts static props or an owner-state callback.
`textField` takes logical TextField configuration, with DateField-owned raw value/change, name/form,
restriction flags, input type and multiline options excluded. Its nested native input paths cannot
replace the mask's value, serialize raw localized text or contradict DateField restriction flags.
Set canonical `name`/`form`, disabled/readOnly/required and date behavior through DateField's own props.

## State and composition

Owner state reports the current canonical `value` as `Temporal.PlainDate | null`, the readonly
`values` array, rendered field `index`/`position`, resolved `fieldType`, locale, format placeholder,
clearable/disabled/readOnly/required/fullWidth/error booleans and current `validationError`.
Standalone DateField has one value, index 0, position start and single-input fieldType. Invalid or
incomplete raw text remains owned by DateEntry; a null canonical value does not mean the textbox is
empty. State does not expose DOM focus or selection positions. Root resolves once per DateEntry render;
textField resolves for each actual input, and clear callbacks resolve only when that part is rendered.
The internal shared entry supplies actual start/end state to range-field consumers.

TextField slot configuration overrides ordinary presentation defaults while retaining classes, styles,
native handlers and both refs. Nested input/inputProps/htmlInput callbacks resolve once against the
actual TextField configuration, including the rendered masked value. Native control handlers compose
from the most specific htmlInput path through direct input-component control events, nested inputProps
and the legacy inputProps path, before the relevant mask handler. Consumer prevention cancels optional
mask edits. Input-container events retain their separate native bubbling behavior. Date selection and
validation callbacks remain distinct from raw DOM events.

Clear button consumer clicks run before clearing and can preventDefault to cancel it. Clearing still
returns focus to the first input and publishes the established clear change context. The default is
type button; the glyph remains aria-hidden/non-focusable. Native refs compose with internal mask/form
refs using React 19 cleanup. Canonical hidden inputs retain date-model values and successful form names;
the visible localized textbox has no submission name. Default layout, existing mask/selection behavior,
CSS extraction and client boundary remain unchanged.

A textField replacement receives the logical TextField API and owned mask props; a forwarding wrapper
around TextField is the compatible customization pattern. Other replacements must forward native
props/ref to the corresponding div/button/svg node. Slot props retain default-part types; arbitrary
replacement-specific required props are not inferred. Events, callbacks and refs are client functions
and must respect RSC serialization. Slots introduce no styling runtime or theme provider.

## Verification

The dated initial inventory and scoped evidence are under
`test-results/ui-review/all-slots-2026-12-02/date-field/`. Focused types and six source SSR/composition
regressions cover actual slot targets, native associations, canonical submission, restrictions,
consumer handler order, ref cleanup and shared multi-input wiring. Source CSS classes are stubbed in
that smoke bundle, so those results do not verify CSS extraction, browser layout, selection/focus,
hydration, native reset, intermediate motion or physical keyboards. Final built-package/browser and
independent QA remain the parent integration owner's checks; unexecuted claims remain UNVERIFIED.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table describes the actual native targets; aliases
share existing elements and add no wrappers.
Import `dateFieldClasses` and `dateFieldTokens` from the component's public entry or the package root.

| Key           | Stable class                 | Target and purpose                                                                          |
| ------------- | ---------------------------- | ------------------------------------------------------------------------------------------- |
| `root`        | `md3e-DateField-root`        | Existing outer DateEntry scope, including its text field and hidden canonical form value    |
| `textField`   | `md3e-DateField-textField`   | Actual field component with owned value, mask, validation and refs                          |
| `clearButton` | `md3e-DateField-clearButton` | Existing native clear button, when clearable and neither disabled nor readOnly              |
| `clearIcon`   | `md3e-DateField-clearIcon`   | Existing clear glyph; hidden from assistive technology                                      |
| `fullWidth`   | `md3e-DateField-fullWidth`   | Outer root when DateField's own `fullWidth` is true; does not track a nested field override |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
The root and clear-part classes reach their actual native slots, including native/forwarding
replacements. `textField` reaches the composed TextField's native root through `slotProps.root`;
a replacement must forward that logical API. Consumer root classes and nested TextField root callbacks,
styles and refs are retained. The full-width state is known from the own prop; focus, value and label
floating remain browser/TextField inputs, not mirrored DateField state.

### Tokens and visual ownership

`dateFieldTokens` is an empty readonly map and `DateFieldTokenKey` is `never`. DateField is a
behavior/composition scope, with no independent color, shape or typography skin. Its single native
textbox, label/notch, helper and adornments use [TextField's tokens and classes](text-field.md);
the default clear action uses [IconButton's tokens and classes](icon-button.md). Use those owners'
tokens rather than a second DateField namespace. The shared flex scope only aligns the actual field
and its trailing content; its range-field gap has no second visible field to separate here.

TextField tokens declared on the DateField root or any physical ancestor inherit into the native
field, including coupled outlined label/notch typography. IconButton tokens on that scope likewise
reach the default clear action. Slot `className`/`style` can target the outer scope, each composed
TextField root or the native clear button/glyph directly. A consumer replacement owns any replacement
skin. DateField creates no portal; picker overlay tokens belong on their documented physical popup
scope or shared ancestor, not this field root. No public token defaults are declared inline or on
descendants, and no runtime token copying or styles are introduced.
<!-- customization-contract:end -->
