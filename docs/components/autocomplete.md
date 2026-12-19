# Autocomplete

Native DOM props now belong in the relevant `slotProps` entry. See the
[slot API and Material UI compatibility notes](../slots/autocomplete.md) for the current
own-prop contract, native routing, replacement parts and documented adaptations.

Autocomplete selects values through the existing TextField. It uses Base UI Combobox for selection,
virtual focus, keyboard navigation, form inputs, positioning and dismissal. Base UI's separately
named Autocomplete is a text-suggestion primitive without selected-value state; that is a different
contract from the selection component exposed here.

```tsx
'use client';

import { useState } from 'react';
import { Autocomplete, TextField } from '@flaut-travel/react-md3e';

const cities = [
  { code: 'PAR', name: 'Paris' },
  { code: 'ROM', name: 'Rome' },
];

export function Destination() {
  const [value, setValue] = useState<(typeof cities)[number] | null>(null);

  return (
    <Autocomplete
      options={cities}
      value={value}
      onChange={(_event, next) => setValue(next)}
      getOptionLabel={(city) => city.name}
      getOptionValue={(city) => city.code}
      getOptionKey={(city) => city.code}
      isOptionEqualToValue={(option, selected) => option.code === selected.code}
      name="destination"
      renderInput={(params) => <TextField {...params} label="Destination" helperText="Choose a city" />}
    />
  );
}
```

For the common case, omit renderInput and pass label, helperText, variant, error and placeholder to
Autocomplete directly. options must be a flat array of non-null values. Strings and objects with a
string label work by default; other object shapes require getOptionLabel. Supply getOptionKey for
stable IDs, particularly with duplicate display names. Use isOptionEqualToValue when externally
recreated objects identify the same option.

| Prop                                                            | Contract                                                                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| options                                                         | Available strings/objects; caller owns fetching, grouping policy and ordering                          |
| multiple                                                        | Enable array selection and removable input chips using the public Chip                                 |
| value / defaultValue                                            | Single: option or null; multiple: option array. Omitted value is uncontrolled                          |
| onChange(event, value, reason)                                  | Native Event, typed selected value, selectOption/removeOption/clear                                    |
| inputValue / defaultInputValue                                  | Independent controlled / initial uncontrolled search text                                              |
| onInputChange(event, text, reason)                              | Native Event, text and input/clear/selectOption/blur/reset                                             |
| getOptionLabel / getOptionKey                                   | Display string / stable React key                                                                      |
| getOptionValue                                                  | Form string; default string or object.value, then display label                                        |
| getOptionDisabled / isOptionEqualToValue                        | Per-option disabling / identity comparison (default Object.is)                                         |
| filterOptions(options, state)                                   | External filter receiving inputValue/getOptionLabel; its results replace local filtering               |
| filterSelectedOptions                                           | Omit selected values from suggestions, including with an empty query                                   |
| renderInput(params)                                             | TextField composition; preserve id, slots, slotProps.htmlInput, inputRef and InputProps.ref/adornments |
| renderOption(props, option, state)                              | Return a single element spreading supplied props/ref; state contains selected/inputValue/index         |
| label/helperText/variant/error/placeholder/fullWidth            | Shared TextField appearance and supporting text                                                        |
| name/form/required                                              | Submit/validate selected values through Base UI's native hidden inputs                                 |
| disabled/readOnly                                               | Reject interaction; readOnly keeps input focusable and chips unremovable                               |
| disableClearable                                                | Hide the clear action; direct text editing still follows Base UI input behavior                        |
| autoHighlight                                                   | Automatically highlight the first matching option after typing                                         |
| openOnFocus                                                     | Open on focus; default false. Clicking the input opens suggestions                                     |
| disableListWrap                                                 | Stop arrow navigation at the list ends                                                                 |
| open/defaultOpen/onOpen/onClose                                 | Controlled/initial popup state and native-event callbacks                                              |
| onClose reason                                                  | escape/selectOption/blur/toggleInput                                                                   |
| loading/loadingText/noOptionsText                               | Busy state and empty-list messages; loading text replaces the empty message                            |
| clearText/openText/closeText                                    | Accessible action labels; clearText also prefixes chip-removal names                                   |
| container                                                       | Optional HTMLElement or callback; default portal stays in the nearest CSS theme/parent portal          |
| slotProps.root.ref / inputRef                                   | Outer HTMLDivElement / visible input ref                                                               |
| slotProps.root native div attributes/events/class/style/ref/dir | Root composition and explicit direction                                                                |

Native change events are passed through rather than inventing React.ChangeEvent or exposing Base UI
event-detail objects. Selected-value callbacks and query callbacks are independent. React generic
inference derives the option type from options and rejects mismatched single/multiple value shapes.

## Composition and interaction

TextField remains the actual input implementation. Autocomplete supplies container/control slots for
Base UI InputGroup or Chips and a private Combobox input adapter. The adapter leaves required
validation on the selected-value input: merely typing a matching label is not a valid required
selection. Multiple values submit repeated native field entries; use FormData.getAll(name).

An uncanceled [native form reset](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form)
restores the initial uncontrolled `defaultValue` (empty if omitted), visible chips and submitted values.
An uncontrolled query returns to `defaultInputValue`, otherwise the single selected label or empty text.
Reset does not synthesize selection or editing callbacks. Controlled `value` and `inputValue` stay
independently consumer-owned; update them in the form's `onReset` if needed.

When customizing renderInput, spread params and merge InputProps to keep its ref/end adornments:

```tsx
renderInput={(params) => (
  <TextField
    {...params}
    label="Destination"
    InputProps={{ ...params.InputProps, startAdornment: <span aria-hidden="true">✈</span> }}
  />
)}
```

A renderOption root owns the supplied role/id/events/ref. Keep custom option content non-interactive.
Default rows reuse MenuItemContent, its item styles, SelectionIndicator and ripple with their own
Combobox.Item semantics. MenuSurface supplies the same presentation as Menu without mounting a
Menu root or moving focus into menu items. A selectable List is not nested inside the popup.
Custom option roots retain their supplied props/ref; their children receive the same inverse-scale
body wrapper as default options so text does not stretch during unfolding. Private chips support keyboard/pointer
removal and inherit selection-control behavior from Base UI; they are not a public Chip component.
A small render adapter omits Base UI 1.9.0's unsupported aria-readonly attribute on generic chip divs;
readOnly behavior is owned by the Combobox root and removal controls.

DOM focus stays on the input; aria-activedescendant identifies the highlighted option. Arrows
navigate and skip disabled options; Enter selects; Escape closes the suggestions before a parent
Dialog; Tab leaves the control. Multiple selection keeps the popup open, and an empty input supports
Backspace removal. Selected values are not replaced by arrow navigation alone.

Pointer hover uses the shared Menu state layer without a keyboard focus frame or changing the
keyboard active descendant. Keyboard navigation and automatic highlighting show the virtual focus
frame while native focus stays on the input. Hovering another option preserves that keyboard
position: Enter accepts the keyboard option, while clicking accepts the clicked option. Base UI's
`highlightItemOnHover={false}` keeps these states separate; native hover CSS provides pointer feedback,
including the system Highlight colors in forced-colors mode. Primitive keyboard notifications and
input editing enable the virtual frame; opening a populated field by pointer does not turn the
selected row's initial active-descendant state into a keyboard frame. This follows the requested
m3e keyboard-versus-pointer distinction; Base UI still owns focus, highlighting and selection.

Uncommitted search text resets to the selected label on close, or clears when nothing is selected.
That is Base UI's selected-value behavior. Automatic cleanup reports reset, rather than a user clear.
For remote search, control inputValue and handle onInputChange reasons deliberately. The fixture
preserves typed text through result updates/blur by accepting input/clear/selectOption and ignoring
cleanup resets. Use filterOptions={(options) => options} with externally filtered results; do not
filter server results a second time. The library does not fetch data or own cancellation, debounce,
request ordering or caching. The AsyncSearch story demonstrates cancelling stale local timers.

## Theme, motion and server behavior

Filled/outlined fields inherit TextField tokens. The popup shares MenuSurface and MenuItemContent
with the Expressive Menu: surfaceContainerLow, large/16px corners, level-3 elevation, 4px padding,
2px option spacing and labelLarge (14/20) text. Rows have 48px minimum targets, 16px horizontal insets
and medium/12px selected corners. Selection uses tertiaryContainer/onTertiaryContainer and a leading
checkmark. Virtual focus keeps the shared 3px secondary focus ring while DOM focus stays in the input.
These presentation components live at the top component level because both families use them;
they are private and expose no new public API.

Clear and popup actions follow the small standard IconButton presentation: 24px glyphs and a
40px circular state layer inside each 48px native interaction target. Hover uses the local
onSurfaceVariant foreground at 8%; focus and press use 10%. Targets do not overlap. The default
56px single-line field leaves 8px above/below the painted circle and 8px at the trailing edge,
mirrored in RTL. Tall/wrapping multiple-selection fields retain their own layout and centered action
targets. Native action-slot wrappers inherit this presentation; library Button/IconButton replacements
retain their own state layers. Consumer classes/styles and primitive event/ref forwarding remain valid.
Finite hover effects use the shared effects spring, reduced motion removes them, and forced colors
retain system glyph/focus colors. This is a web composition of the documented TextField/IconButton
measurements, not a new Material-specific autocomplete anatomy or Figma parity claim.

The menu stays aligned to the field width, including full-width fields wider than Menu's usual
280px maximum. Its surface scrolls within 480px and the available viewport, and keyboard navigation
scrolls the highlighted result into view. Text roles, shapes, RTL, light/dark and nested themes inherit
through CSS. Portals wait for the existing hook to resolve their nearest theme/parent portal after
refs mount; no styles or computed theme values are copied. Base UI still owns popup geometry,
filtering, selected values, form inputs and combobox accessibility.

The shared surface unfolds with fast spatial and fades with fast effects, just like Menu. Inherited
CSS progress and inverse option-body transforms keep default/custom option text at its natural size.
Empty/loading messages use the same compensation. Base UI retains the exiting popup until transitions
finish. CSS rules and transitions compile at build time. Reduced motion removes finite transitions;
forced colors retain virtual focus, selection and popup boundaries. Automatic CSS loading includes the shared presentation without loading Menu interaction,
its trigger/submenu styles or Popover.

Autocomplete/TextField hydrate for interaction; RSC can instantiate them with serializable options
and default values. Server HTML contains the styled labeled input and selected display label before
hydration; opening a popup is client behavior. Function props such as getOptionLabel/renderInput
belong in a consumer client boundary. There is no runtime CSS engine or client theme context.

/fields, streamed /streaming content and Components/Autocomplete stories cover these contracts.
Colocated tests verify object identity, callbacks, controlled/uncontrolled state, accents, disabled
options, keyboard/pointer selection, chips, remote/empty/loading results, native required selection,
serialized form values, nested Dialog focus, dark scoped portals, mobile bounds, RTL, system colors,
SSR and Storybook.

Base UI's typeable popup temporarily hides outside content from the accessibility tree while keeping
native Tab/outside-pointer dismissal. Automated checks cover the whole page with the popup closed
and the active popup while open; keyboard/focus tests cover transitions. Label IDs are explicitly
referenced so the input remains named even when its visible sibling label is temporarily hidden.
This is not a claim that an unscoped axe run on Base UI's transient hidden background reports no
aria-hidden-focus findings. No accessibility rule is globally disabled.

## References and limits

Read on 2026-11-15; Expressive presentation rechecked on 2026-11-20:

- [Material text fields](https://m3.material.io/components/text-fields/specs) and
  [menus](https://m3.material.io/components/menus/guidelines), adapted to a web combobox.
- [AndroidX MenuTokens.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt),
  v0_210 at revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e, plus [TextField references](text-field.md).
- The updated Expressive common token table and FastSpatial/FastEffects assignment recorded in
  [Menu](menu.md) supersede the old baseline popup appearance. Autocomplete reuses that implementation.
- The requested [m3e Autocomplete](https://matraic.github.io/m3e/components/autocomplete.html),
  [OptionPanelElement.ts](https://github.com/matraic/m3e/blob/54bb59c2a8270dd6fde905b68761d3e968cad81a/packages/web/src/option/OptionPanelElement.ts)
  and [OptionElement.ts](https://github.com/matraic/m3e/blob/54bb59c2a8270dd6fde905b68761d3e968cad81a/packages/web/src/option/OptionElement.ts)
  confirm menu-style listbox presentation, large panel corners, labelLarge option typography,
  tertiary selection and a leading checkmark. The official common token table takes precedence over
  m3e's surfaceContainer and panel height. Existing 48px web targets are retained.
- [Base UI Combobox](https://base-ui.com/react/components/combobox) and
  [Autocomplete](https://base-ui.com/react/components/autocomplete), documentation and installed 1.9.0 source.

No MUI/AndroidX implementation was copied; Figma parity is not claimed. This first selection adapter
has no freeSolo/create-option mode, grouped/virtualized results, public Chip API or full MUI prop/slot
compatibility. Those need separate behavior/design work; unsupported props
are rejected by TypeScript.

Action controls rechecked on 2026-12-04: the documented small standard IconButton's 40px visual /
48px interaction measurements are adapted into the existing TextField adornment. Hover (0.08),
focus (0.1) and press (0.1) alpha follow
[AndroidX StateTokens.kt v0_210 at revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e](https://android.googlesource.com/platform/frameworks/support/+/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/StateTokens.kt?format=TEXT).
The versioned source was decoded and inspected; only numerical state data is used. The 8px trailing
paint inset is a web composition of the 56px field, 40px circle and 48px target, not a separate
official Autocomplete token.

The shared TextField label stores its repeated spatial timing once in a private CSS variable on
the label itself. The same six transition properties and their theme/reduced-motion behavior are
preserved while avoiding duplicate compiled spring fallbacks in the Autocomplete consumer CSS.

## Focus and Escape migration options

`selectOnFocus` (default false) selects the complete input text on focus, preserving selection
through the pointer's mouse-up. `clearOnEscape` (default false) clears selection/query only while
the listbox is closed; the first Escape closes an open listbox. disableClearable also prevents
Escape clearing. Input/selection callbacks report the clear reason. With clearing disabled a closed
Autocomplete preserves its value and lets Escape reach a parent Dialog, Popover or Sheet.

Controlled inputValue updates during the closing animation remain authoritative after the popup
unmounts. Deferred primitive cleanup does not emit an obsolete reset that overwrites that query.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Autocomplete

Export: `autocompleteClasses`. [Authoritative slot and class contract](../slots/autocomplete.md).

| Key                  | Stable class                           | Target, state or fallback                                                         |
| -------------------- | -------------------------------------- | --------------------------------------------------------------------------------- |
| `root`               | `md3e-Autocomplete-root`               | Outer native field wrapper.                                                       |
| `listbox`            | `md3e-Autocomplete-listbox`            | Base UI native listbox collection.                                                |
| `paper`              | `md3e-Autocomplete-paper`              | Actual popup surface, including replacement surfaces.                             |
| `popper`             | `md3e-Autocomplete-popper`             | Positioned popup native wrapper.                                                  |
| `clearIndicator`     | `md3e-Autocomplete-clearIndicator`     | Actual clear button or its compatible replacement.                                |
| `popupIndicator`     | `md3e-Autocomplete-popupIndicator`     | Actual popup toggle button or its replacement.                                    |
| `chip`               | `md3e-Autocomplete-chip`               | Actual selected Chip root, including complete replacements.                       |
| `status`             | `md3e-Autocomplete-status`             | Inner empty/loading message inside the persistent announcing parent.              |
| `input`              | `md3e-Autocomplete-input`              | Actual native Combobox input supplied through the TextField adapter.              |
| `option`             | `md3e-Autocomplete-option`             | Actual option native root, including renderOption output forwarding native props. |
| `optionBody`         | `md3e-Autocomplete-optionBody`         | Existing motion-compensated body around option content.                           |
| `statusBody`         | `md3e-Autocomplete-statusBody`         | Existing motion-compensated status text body.                                     |
| `actionIcon`         | `md3e-Autocomplete-actionIcon`         | Owned SVG inside clear and popup controls.                                        |
| `multiple`           | `md3e-Autocomplete-multiple`           | Outer root when multiple selection is enabled.                                    |
| `fullWidth`          | `md3e-Autocomplete-fullWidth`          | Outer root for full-width layout.                                                 |
| `disabled`           | `md3e-Autocomplete-disabled`           | Outer root when disabled.                                                         |
| `readOnly`           | `md3e-Autocomplete-readOnly`           | Outer root when read-only.                                                        |
| `open`               | `md3e-Autocomplete-open`               | Outer root while effective popup state is open.                                   |
| `loading`            | `md3e-Autocomplete-loading`            | Outer root while loading.                                                         |
| `optionSelected`     | `md3e-Autocomplete-optionSelected`     | Option root when Base UI reports selection.                                       |
| `optionDisabled`     | `md3e-Autocomplete-optionDisabled`     | Option root when disabled.                                                        |
| `optionFocusVisible` | `md3e-Autocomplete-optionFocusVisible` | Option root while keyboard-highlighted with the existing focus-visible state.     |

Export: `autocompleteTokens`.

| Key                                   | CSS custom property                                               | Target, state or fallback                                                        |
| ------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `width`                               | `--md-comp-autocomplete-width`                                    | Outer field width (280px).                                                       |
| `multipleGap`                         | `--md-comp-autocomplete-multiple-gap`                             | Multiple-selection container gap (8px).                                          |
| `multiplePaddingBlock`                | `--md-comp-autocomplete-multiple-padding-block`                   | Multiple-selection container block padding (8px).                                |
| `multipleLabelInsetInlineStart`       | `--md-comp-autocomplete-multiple-label-inset-inline-start`        | Multiple outlined label start inset (16px).                                      |
| `multipleFilledLabelInsetInlineStart` | `--md-comp-autocomplete-multiple-filled-label-inset-inline-start` | Multiple filled label start inset (52px).                                        |
| `multipleInputMinWidth`               | `--md-comp-autocomplete-multiple-input-min-width`                 | Multiple input basis and width (64px).                                           |
| `multipleInputPaddingBlock`           | `--md-comp-autocomplete-multiple-input-padding-block`             | Multiple input block padding (8px).                                              |
| `popupZIndex`                         | `--md-comp-autocomplete-popup-z-index`                            | Positioner stack level (1400).                                                   |
| `popupWidth`                          | `--md-comp-autocomplete-popup-width`                              | Positioner width (anchor width).                                                 |
| `popupMaxWidth`                       | `--md-comp-autocomplete-popup-max-width`                          | Positioner width limit (available width).                                        |
| `popupMaxHeight`                      | `--md-comp-autocomplete-popup-max-height`                         | Surface block limit (min(480px, available height)).                              |
| `popupPadding`                        | `--md-comp-autocomplete-popup-padding`                            | Surface padding (4px).                                                           |
| `popupBorderRadius`                   | `--md-comp-autocomplete-popup-border-radius`                      | Surface and coupled first/last item corner source (system large corner).         |
| `popupBoxShadow`                      | `--md-comp-autocomplete-popup-box-shadow`                         | Surface shadow (existing elevation 3).                                           |
| `popupContainerColor`                 | `--md-comp-autocomplete-popup-container-color`                    | Surface fill (surfaceContainerLow).                                              |
| `popupLabelColor`                     | `--md-comp-autocomplete-popup-label-color`                        | Ordinary option label color (onSurface).                                         |
| `popupIconColor`                      | `--md-comp-autocomplete-popup-icon-color`                         | Ordinary option leading icon color (onSurfaceVariant).                           |
| `popupSupportingTextColor`            | `--md-comp-autocomplete-popup-supporting-text-color`              | Option/supporting color (onSurfaceVariant).                                      |
| `popupSelectedContainerColor`         | `--md-comp-autocomplete-popup-selected-container-color`           | Selected option fill (tertiaryContainer).                                        |
| `popupSelectedLabelColor`             | `--md-comp-autocomplete-popup-selected-label-color`               | Selected option label/icon/support color (onTertiaryContainer).                  |
| `popupDisabledColor`                  | `--md-comp-autocomplete-popup-disabled-color`                     | Disabled foreground source (onSurface, then existing 38% blend).                 |
| `listboxGap`                          | `--md-comp-autocomplete-listbox-gap`                              | Listbox option gap (2px).                                                        |
| `optionMinHeight`                     | `--md-comp-autocomplete-option-min-height`                        | Option minimum block size (48px).                                                |
| `optionPaddingBlock`                  | `--md-comp-autocomplete-option-padding-block`                     | Option block padding (8px).                                                      |
| `optionPaddingInline`                 | `--md-comp-autocomplete-option-padding-inline`                    | Option inline padding (16px).                                                    |
| `optionGap`                           | `--md-comp-autocomplete-option-gap`                               | Option/body content gap (12px).                                                  |
| `optionBorderRadius`                  | `--md-comp-autocomplete-option-border-radius`                     | Ordinary option corner (system extra-small).                                     |
| `optionSelectedBorderRadius`          | `--md-comp-autocomplete-option-selected-border-radius`            | Selected option corner; falls back to general option radius, then system medium. |
| `statusFontFamily`                    | `--md-comp-autocomplete-status-font-family`                       | Status bodyMedium font family.                                                   |
| `statusFontSize`                      | `--md-comp-autocomplete-status-font-size`                         | Status bodyMedium font size.                                                     |
| `statusLineHeight`                    | `--md-comp-autocomplete-status-line-height`                       | Status bodyMedium line height.                                                   |
| `statusFontWeight`                    | `--md-comp-autocomplete-status-font-weight`                       | Status bodyMedium weight.                                                        |
| `statusLetterSpacing`                 | `--md-comp-autocomplete-status-letter-spacing`                    | Status bodyMedium tracking.                                                      |
| `statusPadding`                       | `--md-comp-autocomplete-status-padding`                           | Status padding (16px).                                                           |
| `statusColor`                         | `--md-comp-autocomplete-status-color`                             | Status color (surface supporting color).                                         |
| `indicatorSize`                       | `--md-comp-autocomplete-indicator-size`                           | Clear/toggle hit target size (48px).                                             |
| `indicatorIconSize`                   | `--md-comp-autocomplete-indicator-icon-size`                      | Owned indicator SVG size (24px).                                                 |
| `indicatorColor`                      | `--md-comp-autocomplete-indicator-color`                          | Indicator foreground (onSurfaceVariant).                                         |
| `indicatorBorderRadius`               | `--md-comp-autocomplete-indicator-border-radius`                  | Indicator state-layer corner (50%).                                              |
| `indicatorStateInset`                 | `--md-comp-autocomplete-indicator-state-inset`                    | State-layer inset (4px).                                                         |
| `indicatorFocusRingColor`             | `--md-comp-autocomplete-indicator-focus-ring-color`               | Focus ring foreground (secondary).                                               |
| `indicatorDisabledOpacity`            | `--md-comp-autocomplete-indicator-disabled-opacity`               | Disabled opacity (0.38).                                                         |
| `indicatorHoverOpacity`               | `--md-comp-autocomplete-indicator-hover-opacity`                  | Hover state opacity (0.08).                                                      |
| `indicatorFocusOpacity`               | `--md-comp-autocomplete-indicator-focus-opacity`                  | Keyboard focus state opacity (0.1).                                              |
| `indicatorPressedOpacity`             | `--md-comp-autocomplete-indicator-pressed-opacity`                | Pressed state opacity (0.1).                                                     |

<!-- customization-contract:end -->
