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

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `autocompleteClasses` from the component's public entry or the package root.

| Key              | Stable class                       | Target and purpose                                                                                                                                          |
| ---------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-Autocomplete-root`           | Outer field wrapper. Native id, class/style, direction, events and ref.                                                                                     |
| `listbox`        | `md3e-Autocomplete-listbox`        | Option collection; native classes/style, ARIA label, events and ref. Base UI retains the listbox role, generated id, virtual focus and option registration. |
| `paper`          | `md3e-Autocomplete-paper`          | Popup surface. Retains compiled MD3 Menu classes, structural data, motion and Base UI popup/focus lifecycle.                                                |
| `popper`         | `md3e-Autocomplete-popper`         | Positioned popup wrapper; native decorations/ref. Field anchoring, 4px offset, alignment and collision handling stay internal.                              |
| `clearIndicator` | `md3e-Autocomplete-clearIndicator` | Clear-selection action, with native props/ref and consumer-first handlers.                                                                                  |
| `popupIndicator` | `md3e-Autocomplete-popupIndicator` | Popup toggle, with native props/ref and consumer-first handlers. Default accessible label follows open/closed state.                                        |
| `chip`           | `md3e-Autocomplete-chip`           | Replaces the complete selected-value presentation. Native props decorate its actual root; supported Chip own props are described below.                     |
| `status`         | `md3e-Autocomplete-status`         | Message presentation inside Combobox.Empty; native decorations/ref. The persistent Base UI parent retains the polite atomic live region.                    |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
