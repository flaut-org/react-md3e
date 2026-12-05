# Chip slots

Accessed 2026-12-03: the official [MUI Chip API](https://mui.com/material-ui/api/chip/)
and [current Chip implementation](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Chip/Chip.js).
The API supplies root/label replacements; avatar, icon and deleteIcon are presentation parts in its
source. This implementation exposes those parts and the independent MD3 action/removal controls.
The versioned [MUI v7.3.5 source](https://github.com/mui/material-ui/blob/v7.3.5/packages/mui-material/src/Chip/Chip.js)
was also inspected. No MUI code was copied.

| Slot           | Default element | Conditions and ownership                                                                                                           |
| -------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `root`         | `div`           | Chip container; root native attributes, events, classes, styles and ref.                                                           |
| `action`       | `button`        | Interactive primary action; Base UI Button/Toggle owns keyboard and selection.                                                     |
| `label`        | `span`          | Owned `label` content, including passive/readOnly chips.                                                                           |
| `avatar`       | `span`          | Input avatar wrapper when `avatar` is present.                                                                                     |
| `icon`         | `span`          | Leading decorative glyph wrapper when `avatar` is absent. Filter keeps its original glyph wrapper while selection shows the check. |
| `selectedIcon` | `span`          | Filter check wrapper; `selectedIcon` owns the content.                                                                             |
| `trailingIcon` | `span`          | Decorative trailing glyph when supplied.                                                                                           |
| `deleteButton` | `button`        | Independent removal action; retains the existing custom primitive composition API.                                                 |
| `deleteIcon`   | `span`          | Decorative remove glyph inside the existing circular remove surface.                                                               |

`slots` replaces elements or forwarding components. `slotProps` accepts native props or a callback
receiving the current `ChipOwnerState`: `kind`, resolved `variant`/`shape`, current `selected`,
`disabled`, `dragged`, `disableRipple`, `readOnly` and effective `removable`. State describes Chip's
own props; an enclosing ChipSet additionally owns inherited disabled interaction. Classes/styles
merge with compiled defaults, and consumer handlers run before internal behavior. Both native slot
refs and primitive internal refs survive custom replacements. Replacements must forward native
props, children and ref to their actual element. Slots never receive an `ownerState` DOM attribute.

```tsx
<Chip
  kind="filter"
  label="Nonstop"
  onSelectedChange={(_event, selected) => updateFilter(selected)}
  slotProps={{
    root: { id: 'nonstop-filter', className: 'filter-chip' },
    action: { onClick: recordFilterAction },
    label: (state) => ({ title: state.selected ? 'Nonstop selected' : 'Any number of stops' }),
  }}
/>
```

Top-level props are explicitly declared Chip features: `kind`, `label`, `icon`, `trailingIcon`,
`disabled`, `dragged`, `disableRipple`, deliberate assist/suggestion form-action `type`/`name`/`value`/`form`,
`variant`, `shape`, selection `selected`/`defaultSelected`/`onSelectedChange`/`selectedIcon`, input
`avatar`/`readOnly`, removal `onDelete`/`removable`/`deleteIcon`/`deleteLabel`, plus `slots`/`slotProps`.
The existing kind-specific restrictions remain. Chip has no implicit native-prop inheritance.
Native `onClick` moves to `slotProps.action`; other former container native attributes/events/ref
move to `slotProps.root`. Existing `slotProps.action` and `slotProps.deleteButton` remain supported,
now with owner-state callbacks. Native primary/remove attributes continue targeting those buttons.

An input chip with `slots.action` or `slotProps.action` explicitly requests a primary button.
ReadOnly input chips remain passive even when action/removal slots are supplied. Otherwise the
existing passive span stays unchanged. Own form-action props take precedence when supplied;
assist/suggestion action slot attributes provide native fallbacks. Filter/input actions always
remain `type="button"` and cannot acquire native form identity through slot overrides.

Owned state attributes, disabled/pressed semantics, required group role, remove button type and
decorative hidden semantics remain protected. For a removal accessible-name override, native
`slotProps.deleteButton['aria-label']` takes precedence over the `deleteLabel` fallback. Slot props
do not control the label, glyph or action children. Supplying a wrapper replacement without the
corresponding icon/avatar content does not create an extra visible adornment.

MUI differences are deliberate: Chip keeps the four MD3 `kind` values, outlined/elevated appearances
and independent sibling primary/remove controls. MUI's clickable root, MD2 filled/small/color
variants, theme `sx`, disabled focus policy and CSS class names are not reproduced. The remove icon
slot is decorative; interaction belongs to `deleteButton`. This is functional slot compatibility,
not a promise of identical MUI DOM. Google's [versioned Material Web chips reference](https://github.com/material-components/material-web/blob/875a8b6b8827de2efdd51fc0c387c90b9954404a/docs/components/chip.md)
and [Chip design document](../components/chip.md) retain the MD3 sources and web adaptations.

No style or default geometry changes were introduced. Passive input stays server-compatible;
interactive branches keep client primitives. Static CSS loading is unchanged. Inventory and scoped
verification artifacts live under `test-results/ui-review/all-slots-2026-12-02/chip/`. Unexecuted
production integration, full motion matrices, browsers and independent QA remain UNVERIFIED.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `chipClasses` from the component's public entry or the package root.

| Key            | Stable class             | Target and purpose                                                                                                               |
| -------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `root`         | `md3e-Chip-root`         | Chip container; root native attributes, events, classes, styles and ref.                                                         |
| `action`       | `md3e-Chip-action`       | Interactive primary action; Base UI Button/Toggle owns keyboard and selection.                                                   |
| `label`        | `md3e-Chip-label`        | Owned label content, including passive/readOnly chips.                                                                           |
| `avatar`       | `md3e-Chip-avatar`       | Input avatar wrapper when avatar is present.                                                                                     |
| `icon`         | `md3e-Chip-icon`         | Leading decorative glyph wrapper when avatar is absent. Filter keeps its original glyph wrapper while selection shows the check. |
| `selectedIcon` | `md3e-Chip-selectedIcon` | Filter check wrapper; selectedIcon owns the content.                                                                             |
| `trailingIcon` | `md3e-Chip-trailingIcon` | Decorative trailing glyph when supplied.                                                                                         |
| `deleteButton` | `md3e-Chip-deleteButton` | Independent removal action; retains the existing custom primitive composition API.                                               |
| `deleteIcon`   | `md3e-Chip-deleteIcon`   | Decorative remove glyph inside the existing circular remove surface.                                                             |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
