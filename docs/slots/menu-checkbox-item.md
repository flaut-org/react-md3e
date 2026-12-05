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
checkbox input, wrapper, motion or density change is introduced. The CSS contract below adds
design controls without changing absent-token defaults. The public passive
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

The [customization contract](../customization.md) defines the `md3e` layer, native targets and
physical inheritance. Import `menuCheckboxItemClasses`, `MenuCheckboxItemClassKey`,
`menuCheckboxItemTokens` and `MenuCheckboxItemTokenKey` from `/menu` or the package root.
This contract is recorded before the CSS migration, 2026-12-05; every target already exists.

| Key                       | Stable class                                    | Target and purpose                                                                            |
| ------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-MenuCheckboxItem-root`                    | Actual Base UI menuitemcheckbox div or native replacement.                                    |
| `content`                 | `md3e-MenuCheckboxItem-content`                 | Existing row-body span/replacement, preserving inverse unfolding scale.                       |
| `leadingIcon`             | `md3e-MenuCheckboxItem-leadingIcon`             | Decorative leading wrapper/replacement; the checkmark replaces leading content while checked. |
| `label`                   | `md3e-MenuCheckboxItem-label`                   | Primary-label span/replacement, with its accessible-name ID.                                  |
| `supportingText`          | `md3e-MenuCheckboxItem-supportingText`          | Optional description span/replacement, with its description ID.                               |
| `trailing`                | `md3e-MenuCheckboxItem-trailing`                | Optional shortcut/content span/replacement.                                                   |
| `text`                    | `md3e-MenuCheckboxItem-text`                    | Existing text-layout wrapper; styling-only, not a replacement slot.                           |
| `labelContainer`          | `md3e-MenuCheckboxItem-labelContainer`          | Existing primary-text wrapper, owning coupled label typography; styling-only.                 |
| `supportingTextContainer` | `md3e-MenuCheckboxItem-supportingTextContainer` | Existing optional secondary-text wrapper, owning description typography; styling-only.        |
| `trailingContainer`       | `md3e-MenuCheckboxItem-trailingContainer`       | Existing optional end-content wrapper; styling-only.                                          |
| `checked`                 | `md3e-MenuCheckboxItem-checked`                 | Root when Base UI's live checked state is true, controlled or uncontrolled.                   |
| `disabled`                | `md3e-MenuCheckboxItem-disabled`                | Root when Base UI's live effective disabled state is true, including owning Menu disabled.    |

Classes merge with slot classes on native replacements. Highlight/focus attributes and browser
pseudo-classes remain CSS inputs; no mirrored React state is added. The indicator internals stay
private. The ink-presence predicate only prevents a duplicate pressed layer during native ripple.

### Design tokens

The readonly map uses `--md-comp-menu-checkbox-item-<kebab-case-key>`. Tokens are inherited reads,
not library declarations. Put them on the actual row root, Menu paper/list or a physical portal
ancestor; trigger-only values do not cross a portal. Specific checked/disabled tokens fall back to
public general controls before the exact existing Menu/system/literal default. Disabled colors and
background take precedence over checked colors/background. Menu's existing private variant/density
channels remain defaults, not a new public contextual API.

| Token keys                                                                                                                                  | Control and exact fallback                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `minHeight`                                                                                                                                 | Menu minimum row height: normally 48px; fine-pointer densities -1/-2/-3 use 44/40/36px, coarse pointers retain Menu's 48px default. Wrapping can grow the row.           |
| `gap`, `paddingBlock`, `paddingInline`                                                                                                      | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `containerShape`, `checkedContainerShape`                                                                                                   | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `containerColor`, `checkedContainerColor`, `disabledContainerColor`                                                                         | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `labelColor`, `iconColor`, `supportingTextColor`, `trailingColor`                                                                           | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `checkedLabelColor`, `checkedIconColor`, `checkedSupportingTextColor`, `checkedTrailingColor`                                               | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `disabledLabelColor`, `disabledIconColor`, `disabledSupportingTextColor`, `disabledTrailingColor`                                           | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, `letterSpacing`                                                                       | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `supportingTextFontFamily`, `supportingTextFontSize`, `supportingTextLineHeight`, `supportingTextFontWeight`, `supportingTextLetterSpacing` | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `iconSize`                                                                                                                                  | Leading wrapper width/height/font-size, 20px; consumer SVG/image fit behavior is retained. The private checked mark retains its intrinsic 20px geometry.                 |
| `hoverStateLayerOpacity`, `pressedStateLayerOpacity`                                                                                        | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `focusRingColor`, `focusRingWidth`, `focusRingOffset`                                                                                       | Focus outline, secondary / 3px / -3px.                                                                                                                                   |

Forced colors preserve Highlight/HighlightText/GrayText fallbacks and suppress translucent layers;
explicit public color/focus controls remain reads. Reduced motion keeps the existing no-transition
behavior. All tokens preserve original defaults when absent, including standard/vibrant Menu colors
and grouped-edge coupling. Other menu kinds and Autocomplete retain their separately owned skins.
Fresh extraction, browser/image inspection, motion, RSC/hydration and independent QA remain parent
integration checks until actual evidence is recorded.
<!-- customization-contract:end -->
