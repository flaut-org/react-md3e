# Autocomplete slots

Sources accessed 2026-12-03:

- [MUI Autocomplete API](https://mui.com/material-ui/api/autocomplete/), displayed version 9.6.0.
- Current upstream [Autocomplete implementation](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Autocomplete/Autocomplete.js)
  and [types](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Autocomplete/Autocomplete.d.ts),
  master as accessed on that date; the documentation did not supply a pinned commit.
- [Base UI Combobox](https://base-ui.com/react/components/combobox) and installed 1.9.0 implementation.

Slot names follow MUI's eight current Autocomplete slots. No MUI implementation or runtime was copied;
MD3 presentation and Base UI selection/focus remain owned by this package.

| Slot             | Default                                        | Native prop target and behavior                                                                                                                             |
| ---------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`           | `div`                                          | Outer field wrapper. Native id, class/style, direction, events and ref.                                                                                     |
| `listbox`        | Base UI Combobox.List's `div`                  | Option collection; native classes/style, ARIA label, events and ref. Base UI retains the listbox role, generated id, virtual focus and option registration. |
| `paper`          | Private MenuSurface `div`                      | Popup surface. Retains compiled MD3 Menu classes, structural data, motion and Base UI popup/focus lifecycle.                                                |
| `popper`         | Base UI Combobox.Positioner's `div`            | Positioned popup wrapper; native decorations/ref. Field anchoring, 4px offset, alignment and collision handling stay internal.                              |
| `clearIndicator` | Base UI Combobox.Clear's `button`              | Clear-selection action, with native props/ref and consumer-first handlers.                                                                                  |
| `popupIndicator` | Base UI Combobox.Trigger's `button`            | Popup toggle, with native props/ref and consumer-first handlers. Default accessible label follows open/closed state.                                        |
| `chip`           | Public input Chip inside Base UI Combobox.Chip | Replaces the complete selected-value presentation. Native props decorate its actual root; supported Chip own props are described below.                     |
| `status`         | Inner empty/loading message `div`              | Message presentation inside Combobox.Empty; native decorations/ref. The persistent Base UI parent retains the polite atomic live region.                    |

Each `slotProps` entry accepts an object or callback receiving `AutocompleteOwnerState<T, Multiple>`.
Callbacks are resolved once per render, including slots currently unmounted. State contains public own
props with resolved variant/boolean defaults and the current selected `value`, query `inputValue`,
effective `open` and `multiple`. Open is false when disabled/readOnly. No focus-state API is invented;
Base UI and CSS retain focus ownership. Owner state and slot configuration are never sent to DOM.

The owned indicator SVG keeps its 24px geometry and stroke through compatible replacement wrappers.
While the popup is open, Base UI's focus isolation hides external adornments from the accessibility
tree; the input/listbox retain navigation, and the indicator's DOM label still follows open state.
After dismissal its accessible closed-state name returns.

```tsx
<Autocomplete
  options={['Paris', 'Rome']}
  label="Destination"
  slots={{ root: 'section', paper: PopupSurface }}
  slotProps={{
    root: { id: 'destination-field', className: 'destination' },
    listbox: { 'aria-label': 'Suggested destinations' },
    paper: { className: 'destination-popup' },
    popupIndicator: (state) => ({ title: state.open ? 'Hide suggestions' : 'Show suggestions' }),
    chip: { shape: 'expressive', className: 'selected-destination' },
  }}
/>
```

Autocomplete has explicit selection/query props (`options`, `multiple`, value/default pairs,
onChange/onInputChange), option labeling/key/value/equality/filter/render callbacks, field appearance
(label/helperText/placeholder/variant/error/fullWidth), form/state props (name/form/required/disabled/
readOnly), the intentional `inputRef` alias, clear/focus/navigation settings, open state/callbacks,
loading/empty/action text, portal `container`, and slots/slotProps. Generic native HTML inheritance is
removed. Move top-level id, className, style, dir, ref and DOM events to `slotProps.root`.

The root id names the outer wrapper. Customize the visible input id, native constraints or its events
through `renderInput` and `TextField.slotProps.htmlInput`; TextField owns its five slots. Root
aria-label/aria-labelledby remain fallback input names for the existing unlabeled composition. An
explicit renderInput htmlInput name can override that fallback.

```tsx
renderInput={(params) => (
  <TextField
    {...params}
    InputProps={{ ...params.InputProps, startAdornment: '→' }}
    slots={{ ...params.slots, inputLabel: CustomLabel }}
    slotProps={{
      ...params.slotProps,
      input: { ref: fieldContainerRef },
      htmlInput: { ...params.slotProps.htmlInput, id: 'destination-input', maxLength: 80 },
    }}
  />
)}
```

Preserve params.slots.input/htmlInput, params.slotProps.htmlInput handlers/ref, params.inputRef and
params.InputProps ref/adornments. Only input and htmlInput are required render-parameter slots; root,
inputLabel and formHelperText remain optional. TextField merges a new slotProps.input.ref with the
existing InputProps.ref, retaining Autocomplete's anchor. Overwriting InputProps.ref directly would
discard that anchor. `params.id` remains adapter metadata; the supplied htmlInput slot carries the
actual default id so spreading params works with TextField's explicit own-prop boundary.

`slotProps.chip` accepts native div decoration, callbacks/ref plus input Chip variant, shape, icon,
avatar, trailingIcon, deleteIcon, deleteLabel, disableRipple, dragged, onDelete and nested Chip
slotProps. Flat class/style/events/ref decorate the Chip root through the internal composition bridge;
component-owned label, kind, disabled/readOnly and removal state remain coherent. Nested slotProps
configure Chip's own parts. `slots.chip` receives the input Chip own props and generated native root
props/ref. A custom presentation must forward those native props/ref to its actual root and honor the
provided disabled/readOnly/removable state. It also receives
`slots.deleteButton = Combobox.ChipRemove`; using that supplied control preserves pointer removal and
focus return. Combobox.Chip remains the actual registration and keyboard-navigation primitive around
the replacement. Direct keyboard deletion of the chip root reports Autocomplete.onChange, while
Chip.onDelete remains the callback for its separate removal control.

Slots replace actual parts through Base UI's render composition. They must forward native props,
component-owned children and refs. Registered own-prop-only library components such as Button/Chip
receive generated native props through their root slot. Native/custom forwarding components receive
them directly. Required structural data, button type/disabled state, generated listbox id/role, and
trigger controls/expanded relationships cannot be replaced with native slot overrides. Ordinary
attributes override defaults; classes/styles merge, consumer handlers run first and primitive refs
survive composition. An explicit indicator aria-label overrides the default open/close text.

Compatibility limits are intentional. Listbox uses a div collection with div options, not MUI's
ul/li structure. Paper reuses the shared compiled Menu presentation, not a public MUI Paper;
popper accepts native slot props rather than a Popper-specific positioning API. Status customizes the
existing inner message without changing its announcing parent. There is no freeSolo/create-option,
grouping, virtualization, renderValue, unsupported MUI slot aliases, MD2 variants, sx/theme-context
contract or automatic inference of a replacement's required props. Input parts stay under renderInput
and TextField; Autocomplete does not expose competing input slots.

Default layout, MD3 classes, finite/reduced motion, scoped portal behavior and existing client boundary
are retained. No CSS runtime, new provider or browser observer was added. Focused source type checks
and scoped lint/format checks run in the implementation worker. Browser/visual, intermediate motion,
SSR and aggregate package checks require the parent-run integration; they remain UNVERIFIED until
that evidence is collected. The new `Components/Autocomplete slots` stories and colocated browser
scenarios cover replacements, callback state, protected ARIA, refs/cleanup, whole-chip pointer/RTL
keyboard removal, the status container and own-prop-only Button composition. Figma parity and
unexecuted browsers are not claimed.

<!-- customization-contract:start -->

## CSS customization

Read [the accepted customization contract](../customization.md). The following semantic class and
token API is documented before implementation; generated hashes and diagnostic data markers are
not consumer selectors. Imports are available from `/autocomplete` or the package root.

### `autocompleteClasses` / `AutocompleteClassKey`

| Key                  | Stable class                           | Native target / condition                                                         |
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

Browser/primitive highlighted, selected, starting/ending and focus attributes remain valid internal
state inputs. Their presence does not require a new React styling state. Input styling is still
owned by TextField: Autocomplete exposes no competing input slot, only its adapter's native hook.

### `autocompleteTokens` / `AutocompleteTokenKey`

All token values are CSS custom-property names; exact existing MD3 values remain fallback defaults.
No public override defaults are written inline or redeclared on descendants. Forced colors use
system foreground/background colors and preserve usable focus.

| Key                                   | CSS custom property                                               | Control / default                                                                |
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

The width token remains effective with fullWidth; without an override, fullWidth still uses 100%.
Field/multiple/indicator tokens inherit from the outer root or an ancestor. **Popup/listbox/option/
status tokens belong to the popup DOM scope**: declare them on the nearest theme/custom portal
container (a common ancestor), or through paper/popper slot styles. The default portal is not a
descendant of the outer field root; CSS class-defined values on that root cannot cross the portal.
The library does not copy computed styles with JavaScript. Explicitly choose a descendant custom
container when that relationship is required. `popupBorderRadius` feeds the existing private menu
radius channel, preserving coupled edge-item geometry; option-selected radius falls back to general
radius when supplied. Shared Menu/Chip implementations are not changed by Autocomplete overrides.

```css
@layer reset, md3e, app;
@layer app {
  .search-scope {
    --md-comp-autocomplete-popup-container-color: ivory;
    --md-comp-autocomplete-listbox-gap: 6px;
    --md-comp-autocomplete-option-padding-inline: 20px;
  }
  .search-scope .md3e-Autocomplete-option {
    font-weight: 600;
  }
}
```

<!-- customization-contract:end -->
