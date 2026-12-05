# MenuRadioItem slots

MenuRadioItem exposes its existing MD3 row anatomy through `slots` and `slotProps`. Its explicit
own props are `children`, `leading`, `trailing`, `supportingText`, `textValue`, `value`, `disabled`,
`disableRipple`, `closeOnClick`, `onClick`, `slots` and `slotProps`. `value` is a required string;
the owning MenuRadioGroup supplies exclusive selection and its cancelable change callback.
Native attributes, generic events, `id`, `dir`, ARIA, `className`, `style` and `ref` move to
`slotProps.root`. The intentional own `onClick(event): void | boolean` still vetoes activation.

```tsx
<MenuRadioGroup label="Distance units" defaultValue="metric">
  <MenuRadioItem
    value="metric"
    closeOnClick={false}
    leading="☆"
    supportingText="Kilometres and kilograms"
    slots={{ label: ForwardingLabel }}
    slotProps={{
      root: (state) => ({ 'id': 'metric-setting', 'data-selected': state.checked, 'ref': itemRef }),
      label: { id: 'metric-setting-label' },
      supportingText: { id: 'metric-setting-description' },
    }}
  >
    Metric
  </MenuRadioItem>
</MenuRadioGroup>
```

| Slot             | Default and purpose                                                             |
| ---------------- | ------------------------------------------------------------------------------- |
| `root`           | Base UI RadioItem's native div, with `menuitemradio` semantics                  |
| `content`        | Existing inverse-scale body span containing row content                         |
| `leadingIcon`    | Decorative leading span; the existing checkmark replaces `leading` when checked |
| `label`          | Primary-label span inside the list text scaffolding                             |
| `supportingText` | Description span when supporting text is supplied                               |
| `trailing`       | Shortcut span when trailing content is supplied                                 |

All six parts accept replacements and static/callback decorators. Each callback resolves once per
primitive render with `MenuRadioItemOwnerState`: the own props plus accepted `checked` and effective
`disabled`, resolved `disableRipple` and `closeOnClick`. Checked state comes directly from Base UI's
group selection, including controlled values; there is no second selection model. Group/Menu disabled
state reaches these callbacks. Base UI highlighted state and event-details objects remain private.

The native root keeps Base UI registration, composite keyboard navigation, focus, exclusive state and
dismissal. Radio items close by default; `closeOnClick={false}` supports an explicitly persistent menu.
Own false/preventDefault and native slot preventDefault veto activation. Group cancellation retains
its existing contract. Classes/styles/handlers compose and consumer refs retain React 19 cleanup.
Required role, roving tabIndex, checked/disabled ARIA and structural/state selectors remain owned by
the component. A consumer cannot change a radio menu item into an unrelated role through slot props.

Primary-label and description IDs update the root references; empty text IDs fall back to generated
IDs. Root labeling/description attributes can supply explicit alternatives. Content stays owner-rendered,
so slot types exclude children and raw HTML. No owner state or slot configuration becomes a DOM attribute.

Forwarding replacements must pass native props, children and refs to the actual element. The private
native-slot bridge also supports registered own-prop-only library roots such as Surface. Props keep
the default native element's types; replacement-specific required props are not inferred. These slots
add no wrapper, styling runtime or animation. The public passive wrapper and private interactive control
retain their existing server/client boundary; functions still obey RSC serialization rules.

## Sources and adaptations

Inspected 2026-12-03, with no copied MUI implementation or new MUI dependency:

- [MUI MenuItem API](https://mui.com/material-ui/api/menu-item/) and
  [v9.6.0 implementation](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/MenuItem/MenuItem.js).
  MUI has no exported MenuRadioItem counterpart. Its root convention informs this API; the MD3
  inner parts are explicit extensions of this library's existing anatomy. MUI li/ButtonBase DOM,
  MD2 density/gutters, Select integration, classes/sx and identical DOM are outside the contract.
- [MUI Radio API](https://mui.com/material-ui/api/radio/) and
  [v9.6.0 implementation](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/Radio/Radio.js)
  inform the checked/root customization pattern. Their separate native input, icons, name/form
  and SwitchBase anatomy do not apply to this menuitemradio; no inert `input` slot is exposed.
- [MUI structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
  supplies replacement and per-part object/callback conventions. This package deliberately moves
  top-level native props into slots under the user's chosen own-prop-only contract.
- [WAI-ARIA Menu/Menubar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) and
  [Base UI Menu](https://base-ui.com/react/components/menu) supply role/state and composite keyboard
  expectations. Installed Base UI1.9.0 owns selection and interaction. Existing
  [Menu design sources](../components/menu.md) retain the MD3 geometry, motion and web adaptations.

## Shared native-ID correction

A retained browser regression showed a callback-provided CheckboxItem root ID being replaced by
Base UI's generated ID. Checkable rows resolve their native decorators inside the primitive's render
callback to observe live accepted state. The shared adapter now selects that explicit root ID before
composing protected primitive props. Base UI1.9.0 registers these menu rows through refs/list indices;
its common item ID is only a DOM decoration here. All generated role, focus and state attributes,
event handlers and refs remain intact. Static and callback IDs work for RadioItem and CheckboxItem,
including registered library replacements. No global bridge identity rules were relaxed.

The dedicated unchanged before/after regression also checks focus, label/description references,
keyboard selection/typeahead and Escape restoration. Evidence is retained under
`test-results/ui-review/all-slots-2026-12-02/menu-radio-item/`. A shared-control change requires the
existing CheckboxItem and MenuItem regressions to pass as well.

Source type checks and focused browser evidence do not establish fresh CSS extraction, aggregate
package/RSC/hydration behavior, other browser engines, assistive technologies, physical devices,
normal-motion intermediate geometry or independent QA. Those checks remain parent integration work;
no Figma parity or visual-baseline approval is claimed.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `menuRadioItemClasses` from the component's public entry or the package root.

| Key              | Stable class                        | Target and purpose                      |
| ---------------- | ----------------------------------- | --------------------------------------- |
| `root`           | `md3e-MenuRadioItem-root`           | The corresponding semantic native slot. |
| `content`        | `md3e-MenuRadioItem-content`        | The corresponding semantic native slot. |
| `leadingIcon`    | `md3e-MenuRadioItem-leadingIcon`    | The corresponding semantic native slot. |
| `label`          | `md3e-MenuRadioItem-label`          | The corresponding semantic native slot. |
| `supportingText` | `md3e-MenuRadioItem-supportingText` | The corresponding semantic native slot. |
| `trailing`       | `md3e-MenuRadioItem-trailing`       | The corresponding semantic native slot. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
