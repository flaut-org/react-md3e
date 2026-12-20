# Chip slots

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
own props; an enclosing ChipSet also owns inherited disabled interaction. Classes/styles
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

Passive input chips support server rendering. Interactive chips use client components.

## Sources and adaptations

The 2026-12-03 review covered the official [MUI Chip API](https://mui.com/material-ui/api/chip/)
and [current Chip implementation](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Chip/Chip.js).
The API supplies root/label replacements; avatar, icon and deleteIcon are presentation parts in its
source. This implementation exposes those parts and the independent MD3 action/removal controls.
The versioned [MUI v7.3.5 source](https://github.com/mui/material-ui/blob/v7.3.5/packages/mui-material/src/Chip/Chip.js)
was also inspected. No MUI code was copied.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Classes attach to native slots; internal motion frames are
not public slots. Target the label by its class rather than assuming it is a direct child of the action.
Import `chipClasses` / `ChipClassKey` and `chipTokens` / `ChipTokenKey` from `/chip` or the package root.

| Key            | Stable class             | Target and purpose                                                                                                               |
| -------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `root`         | `md3e-Chip-root`         | Chip container; root native attributes, events, classes, styles and ref.                                                         |
| `action`       | `md3e-Chip-action`       | Primary content host: native button when interactive, existing span when passive/readOnly. Base UI owns interactive semantics.   |
| `label`        | `md3e-Chip-label`        | Owned label content, including passive/readOnly chips.                                                                           |
| `avatar`       | `md3e-Chip-avatar`       | Input avatar wrapper when avatar is present.                                                                                     |
| `icon`         | `md3e-Chip-icon`         | Leading decorative glyph wrapper when avatar is absent. Filter keeps its original glyph wrapper while selection shows the check. |
| `selectedIcon` | `md3e-Chip-selectedIcon` | Filter check wrapper; selectedIcon owns the content.                                                                             |
| `trailingIcon` | `md3e-Chip-trailingIcon` | Decorative trailing glyph when supplied.                                                                                         |
| `deleteButton` | `md3e-Chip-deleteButton` | Independent removal action; retains the existing custom primitive composition API.                                               |
| `deleteIcon`   | `md3e-Chip-deleteIcon`   | Decorative remove glyph inside the existing circular remove surface.                                                             |

Each state class uses `md3e-Chip-<key>`.

| Key                                                       | Target and condition                                                                                               |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion` | Root for the selected `kind`.                                                                                      |
| `outlined`, `elevated`                                    | Root for the resolved `variant`. Input chips support only `outlined`.                                              |
| `shapeStandard`, `shapeExpressive`                        | Root for the resolved `shape`.                                                                                     |
| `selected`                                                | Root for the current controlled or uncontrolled selection.                                                         |
| `disabled`                                                | Root when the chip's own `disabled` prop is true. An enclosing ChipSet can disable interaction without this class. |
| `dragged`                                                 | Root when `dragged` is true.                                                                                       |
| `readOnly`                                                | Root when `readOnly` is true.                                                                                      |
| `removable`                                               | Root when removal is enabled and the chip is not read-only.                                                        |
| `hasAvatar`                                               | Root with an avatar.                                                                                               |
| `hasLeadingIcon`                                          | Root with a leading icon or avatar.                                                                                |
| `hasTrailingIcon`                                         | Root with a trailing icon.                                                                                         |
| `passive`                                                 | Noninteractive action span, not the root.                                                                          |

Browser focus, hover, press, and Base UI disabled state remain CSS inputs.

### Component tokens

All names below use `--md-comp-chip-` plus the shown kebab-case suffix. They inherit from the root
or any physical ancestor; no public defaults are redeclared by Chip or its descendants. State-specific
tokens precede their general token, then the exact existing system/literal default. There are no
private contextual channels because no existing composition supplies Chip-specific defaults.

| Exported keys                                                                                  | Suffixes / default fallback and scope                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `height`, `minWidth`, `touchTargetSize`                                                        | `height` 32px, `min-width` 48px, `touch-target-size` 48px. Height and outline width couple content, hit expansion and selected expressive rounding.                                                                                                                       |
| `containerShape`, `expressiveShape`, `selectedShape`, `pressedShape`                           | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `paddingInline`, `paddingInlineStart`, `paddingInlineEnd`, `contentGap`                        | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `iconSize`, `avatarSize`, `deleteSurfaceSize`                                                  | `icon-size` 18px; `avatar-size` 24px; `delete-surface-size` 24px. Icon/gap/end-padding jointly size the independent remove button and primary highlight extension; the circle remains centered.                                                                           |
| `labelFontFamily`, `labelFontSize`, `labelLineHeight`, `labelFontWeight`, `labelLetterSpacing` | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `containerColor`, `elevatedContainerColor`, `selectedContainerColor`, `disabledContainerColor` | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `labelColor`, `selectedLabelColor`, `disabledLabelColor`                                       | `label-color` onSurface for assist, onSurfaceVariant otherwise; `selected-label-color` onSecondaryContainer; `disabled-label-color` 38% onSurface. Disabled-specific/general colors win over selected colors.                                                             |
| `iconColor`, `disabledIconColor`                                                               | `icon-color` preserves each existing kind/selected/focus/drag icon role; `disabled-icon-color` falls back to iconColor, then the disabled label color. Leading, selected and trailing/remove glyphs share this design control.                                            |
| `outlineColor`, `disabledOutlineColor`, `outlineWidth`                                         | `outline-color` outlineVariant normally, transparent for filled states, focused label role when outlined; `disabled-outline-color` 12% onSurface for outlined/unselected; `outline-width` 1px. Filled disabled outlines remain transparent.                               |
| `elevation`, `hoverElevation`, `draggedElevation`                                              | `elevation` none/level1 by variant; `hover-elevation` level2 elevated or level1 selected outlined filter; `dragged-elevation` level4. Hover/drag fall back to elevation. Disabled elevation stays none.                                                                   |
| `avatarContainerColor`, `avatarColor`                                                          | `avatar-container-color` primaryContainer; `avatar-color` onPrimaryContainer on the avatar wrapper. Consumer avatar content must forward/inherit styling.                                                                                                                 |
| `focusIndicatorColor`, `focusIndicatorWidth`, `focusIndicatorOffset`                           | `focus-indicator-color` secondary, `focus-indicator-width` 3px, `focus-indicator-offset` 2px on primary root. Circular removal ring shares color/width and retains zero offset.                                                                                           |

Public shape, color and elevation tokens remain effective in relevant variants/states, while explicit
disabled tokens take precedence over selected/variant colors. Forced-colors rules intentionally use
system colors for perceivable selection/focus/unavailable states. Private leading-frame, circular
surface and ripple classes remain internal; projected SVG/avatar-child sizing and live ripple-ink
presence are the narrow non-public structural predicates retained for consumer content/controllers.
Use root/ancestor tokens for coupled geometry; arbitrary local slot CSS does not synchronize siblings.
Filter chips always use the leading-icon start padding (8px by default). Without a supplied icon,
the check still reserves `iconSize` and `contentGap`. The label and fading check move together, preserving
their gap and the filter's layout width. The unselected plain label is centered using the resolved
logical padding and the action's direction, independently of the label text direction. The leading
frame masks the check during its entrance and exit; the full selected glyph remains visible at rest.
ChipSet owns inter-chip spacing and must reserve equivalent room if touch targets grow.
<!-- customization-contract:end -->
