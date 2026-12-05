# MenuCheckboxItem slots

MenuCheckboxItem exposes its existing MD3 row parts through `slots` and `slotProps`. Top-level
props declare checkbox behavior and content only. Native attributes, ARIA, generic events, `id`,
`dir`, `className`, `style` and `ref` belong to the appropriate slot, normally `slotProps.root`.
The intentional own `onClick(event): void | boolean` remains the activation veto; returning false
or preventing default cancels toggling and dismissal.

```tsx
<MenuCheckboxItem
  defaultChecked
  leading="☆"
  supportingText="Show extra details in results"
  trailing="⌘D"
  onChange={(event, checked) => saveDetailsPreference(checked)}
  slots={{ label: ForwardingLabel }}
  slotProps={{
    root: (state) => ({
      'ref': itemRef,
      'data-current': state.checked,
      'className': state.disabled ? 'unavailable-setting' : 'details-setting',
    }),
    label: { id: 'details-setting-label' },
    supportingText: { id: 'details-setting-description' },
    trailing: { title: 'Keyboard shortcut' },
  }}
>
  Show details
</MenuCheckboxItem>
```

| Slot             | Default native target                                                                |
| ---------------- | ------------------------------------------------------------------------------------ |
| `root`           | Base UI CheckboxItem's native div with `menuitemcheckbox` semantics                  |
| `content`        | Existing inverse-scale body span containing row content                              |
| `leadingIcon`    | Existing decorative leading span; checked indicator replaces `leading` while checked |
| `label`          | Existing primary-label span inside the list primary-text wrapper                     |
| `supportingText` | Existing description span inside its secondary-text wrapper, when supplied           |
| `trailing`       | Existing shortcut span inside the trailing wrappers, when supplied                   |

Every part supports replacement and static or callback slot props. Callbacks resolve once per
primitive row render. Their owner state includes declared own props and resolved `checked`,
`disabled`, `disableRipple` and `closeOnClick`. Checked and effective disabled come directly
from Base UI's CheckboxItem render state, including uncontrolled toggles, controlled values and
the owning Menu's disabled state. There is no second selection model. Base UI highlighted state,
event details and slot configuration stay private.

Classes concatenate, styles merge and slot refs reach the actual native parts with React 19
cleanup. Native root click handlers run before the intentional own `onClick`; both retain the
shared composed-handler contract. Slot `preventDefault()` cancels primitive activation. The own
`onChange(event, checked)` receives the native Event and next boolean; returning false or newly
preventing default cancels the checked-state change. Checkboxes remain open by default;
`closeOnClick` retains the existing explicit dismissal setting.

Required role, focus index, disabled/checked ARIA, primitive state selectors and MD3 structural
attributes remain component-owned. The primary label supplies the accessible name and supporting
text its description. Custom label/description IDs update the root's references; empty IDs fall
back to generated IDs. Root `aria-label`, `aria-labelledby` and `aria-describedby` may supply
application-authored alternatives. Leading content remains decorative. Use `textValue` when
custom label JSX needs an explicit typeahead string.

Custom components must forward native props, children and refs. The root customizes Base UI's
rendered element while Base UI retains registration, keyboard navigation, focus, checked state
and dismissal. The shared native-slot bridge supports registered library components such as
Surface as replacements. Root slot refs accept HTMLElement to support custom native roots.
The ripple host, indicator implementation and list text scaffolding remain private. No duplicate
checkbox input, wrapper, CSS rule, motion or density change is introduced. The public passive
wrapper keeps its existing server compatibility; the private control retains its client boundary.

Own props are `children`, `leading`, `trailing`, `supportingText`, `textValue`, `disabled`,
`disableRipple`, `closeOnClick`, `onClick`, `checked`, `defaultChecked`, `onChange`, `slots` and
`slotProps`. Every formerly top-level generic native decoration moves to `slotProps.root`.

## Sources and adaptations

Inspected 2026-12-03:

- Official [MUI MenuItem API, Material UI 9.6.0](https://mui.com/material-ui/api/menu-item/) and
  [current source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/MenuItem/MenuItem.js).
  MUI's root replacement convention informs `root`. It has no separately exported MenuCheckboxItem
  counterpart or these MD3 inner slots. Content, leading icon, label, description and trailing
  slots explicitly expose this library's existing row anatomy. MUI's li/ButtonBase DOM, MD2
  density/gutters/dividers, role switching, classes/sx and Select integration are not promised.
- Official [MUI Checkbox API](https://mui.com/material-ui/api/checkbox/) and
  [current source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Checkbox/Checkbox.js)
  inform checked/defaultChecked and functional root-slot conventions. Its separate input, icon,
  indeterminate, form-value and SwitchBase anatomy does not apply to this menuitemcheckbox;
  there is no inert `input` slot. The existing `(event, checked)` cancellation callback remains
  this library's explicit API. No MUI source is copied and no MUI dependency is introduced.
- [Base UI Menu](https://base-ui.com/react/components/menu), installed 1.9.0 CheckboxItem source
  and types: state and interaction remain inside the real primitive and its render composition.
- [WAI-ARIA menu pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) supplies checkbox
  role/state and composite keyboard relationships. Existing [Menu sources](../components/menu.md)
  retain MD3 geometry, web targets, selection and motion adaptations. New Figma inspection or
  pixel-perfect parity is not claimed.

The focused source tests cover own-only props, all parts, live controlled/uncontrolled state,
effective parent disabled state, event vetoes, registered roots, native refs and relationships,
RTL and reduced-motion/forced-colors endpoint geometry. The browser fixture bundles source in
memory using existing extracted styles without modifying dist; it cannot establish fresh CSS
extraction. Aggregate package/RSC/hydration checks, normal-motion intermediate frames, independent
QA and other browser engines remain separate verification steps. See the dated component QA
inventory/report under `test-results/ui-review/all-slots-2026-12-02/menu-checkbox-item/` for actual
executed results and limits.

## Shared composition

MenuItem, MenuCheckboxItem and MenuRadioItem share the same content/association resolver.
Checkable items resolve callbacks inside the Base UI render lifecycle using accepted checked and
effective disabled state. Explicit callback-chosen root IDs reach the native element while primitive
focus registration, roles, tab order and checked semantics remain intact.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `menuCheckboxItemClasses` from the component's public entry or the package root.

| Key              | Stable class                           | Target and purpose                      |
| ---------------- | -------------------------------------- | --------------------------------------- |
| `root`           | `md3e-MenuCheckboxItem-root`           | The corresponding semantic native slot. |
| `content`        | `md3e-MenuCheckboxItem-content`        | The corresponding semantic native slot. |
| `leadingIcon`    | `md3e-MenuCheckboxItem-leadingIcon`    | The corresponding semantic native slot. |
| `label`          | `md3e-MenuCheckboxItem-label`          | The corresponding semantic native slot. |
| `supportingText` | `md3e-MenuCheckboxItem-supportingText` | The corresponding semantic native slot. |
| `trailing`       | `md3e-MenuCheckboxItem-trailing`       | The corresponding semantic native slot. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
