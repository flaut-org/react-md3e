# FabMenu slots

Reviewed 2026-12-03 against the official [MUI SpeedDial API](https://mui.com/material-ui/api/speed-dial/),
[SpeedDialIcon API](https://mui.com/material-ui/api/speed-dial-icon/),
[Fab API](https://mui.com/material-ui/api/fab/), [Menu API](https://mui.com/material-ui/api/menu/)
and [structure guide](https://mui.com/material-ui/customization/overriding-component-structure/),
reporting Material UI9.6.0. SpeedDial supplies the closest floating-action composition; Menu supplies
this library's actual web interaction pattern. The API-linked
[SpeedDial implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDial/SpeedDial.js)
was inaccessible, so exact source inspection remains UNVERIFIED. No MUI source was copied.

| Slot                   | Default / actual target                                                       |
| ---------------------- | ----------------------------------------------------------------------------- |
| root                   | Existing outer div reserving the original FAB square                          |
| fab                    | Actual native Button/FabButton toggle; always a button, with safe type=button |
| icons                  | Existing span containing action and close icons                               |
| icon                   | Existing action-icon span containing the own icon node                        |
| openIcon               | Existing close SVG containing the owned close path                            |
| portal                 | Menu's actual native portal div                                               |
| backdrop               | Optional actual Base UI backdrop, created only when configured                |
| positioner             | Menu's actual native anchor/collision positioner div                          |
| actions / paper / list | Aliases of the same actual popup/menu div                                     |

Root follows SpeedDial's formal root slot. Fab/actions and icon/openIcon reuse MUI anatomy/CSS part
names as explicit extensions to its formal slots. Portal/positioner and the popup aliases adapt this
library's Base UI Menu composition; no separate radial action rail or Paper/MenuList wrapper is
implied. Icons names existing MD3 choreography anatomy. There is no transition slot: compiled finite
CSS and Base UI presence own the lifecycle, without a Zoom/Grow/RTG adapter. MUI theme/classes/sx,
direction variants, hover-open policy and arbitrary extra catalog features are not introduced.

Own props are children, icon, label, closeLabel, color, size, lowered, disabled, fabProps, menuProps,
open, defaultOpen, onOpenChange, onClose, slots and slotProps. Native wrapper attributes, id, dir,
className, style, events and ref move to slotProps.root. Native toggle props/ref/form fields use
slotProps.fab; popup attributes use actions/paper/list. The existing nested fabProps and menuProps
remain compatibility inputs. Menu native props inside menuProps now use its own slotProps entries.

```tsx
<FabMenu
  label="Create"
  closeLabel="Close create menu"
  icon={<AddIcon />}
  slots={{ root: 'section' }}
  slotProps={{
    root: { id: 'create-actions', dir: 'rtl' },
    fab: ({ open }) => ({ 'id': 'create-toggle', 'data-open-toggle': open }),
    paper: { 'aria-label': 'Creation actions' },
    positioner: { 'data-testid': 'creation-positioner' },
  }}
>
  <FabMenuItem icon={<DocumentIcon />}>Document</FabMenuItem>
  <FabMenuItem icon={<FolderIcon />}>Folder</FabMenuItem>
</FabMenu>
```

FabMenuSlots, FabMenuSlotProps and FabMenuOwnerState describe the new API. Every parent slot accepts
static native props or a callback. The same normalized owner state is supplied once to each configured
callback per FabMenu render: children/icon/label, closeLabel (Close menu), color (primary), size
(regular), lowered/disabled (false), accepted effective open and flattened itemCount. Disabled forces
open=false. State does not mirror hover, focus or continuous animation progress and never becomes
native attributes. Existing nested Menu callbacks still receive MenuOwnerState, not FabMenuOwnerState.

Classes/styles combine and handlers compose consumer-first. Native refs retain both React19
cleanups. New fab props take precedence over legacy fabProps, including disableRipple; native type,
disabled, accessible labels, toggle relationships and non-toggle semantics remain owned. A configured
fab.id is registered with Menu before its trigger association is created. New slotProps.fab.id wins;
otherwise legacy Menu trigger-slot IDs retain precedence over legacy fabProps.id. Label/closeLabel continue
to name the closed/open toggle; popup naming can be customized independently through its native slot.

Popup native precedence is legacy Menu.paper, legacy Menu.list, actions, paper, list. Later ordinary
attributes/styles win; every class, handler and ref survives. Actions/paper/list accept one replacement,
or the same replacement for multiple aliases; different simultaneous replacements throw an explicit
error. New replacement slots override corresponding legacy menuProps.slots. Legacy Menu's own paper/
list alias conflict remains invalid. Root and popup structural markers, current size/color/open/count
identities and per-action stagger indices remain protected. Native icons stay decorative; requested
independent tab stops on icon parts are removed. Owned contents/raw HTML cannot be replaced by slot
props.

The current outer wrapper and native icon topology remain unchanged. Children flatten through
fragments/conditionals and still require two-six actions in reading order. Native index injection
reaches each registered action's root slot, retaining keys, callback state and user decoration.
FabMenuItem is a separate public component with its own slot contract.

Replacements must forward native props, children and ref to semantically compatible actual elements.
Default slot prop/ref types remain tied to their native targets; custom required props and automatic
polymorphic ref inference are not supplied. Consumer styles may deliberately change presentation.
Static objects, callbacks and custom component references must obey React's server/client serialization
rules. FabMenu remains a client entry for actual open state; styling adds no provider, style insertion
or runtime rule generation. [The family design contract](../components/fab.md) retains MD3 sources,
default geometry, motion/RTL policy and documented web adaptations.

Focused source types and SSR/composition checks are recorded under
`test-results/ui-review/all-slots-2026-12-02/fab-menu/` with the dated pre-test inventory. SSR checks
use existing compiled class constants and do not verify fresh CSS extraction. Popup presence,
actual input/focus/ref lifecycles, forms/touch, normal/reduced intermediate geometry, production
RSC/hydration, browser images, independent QA, Figma parity and unexecuted engines remain UNVERIFIED
in this component task; the parent coordinates final integration.

<!-- customization-contract:start -->

## CSS customization

Contract extended before CSS changes, 2026-12-05. The [customization contract](../customization.md)
defines the `md3e` layer, ordinary application-class priority and physical inheritance. Import
`fabMenuClasses` / `FabMenuClassKey` and `fabMenuTokens` / `FabMenuTokenKey` from `/fab-menu`
or the package root. Stable class values are `md3e-FabMenu-<key>`.

| Key                                                                  | Target and purpose                                                                                         |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `root`                                                               | Existing outer native square-reservation element, including replacements.                                  |
| `fab`                                                                | Actual native FabButton/Button toggle, including forwarding/registered replacements.                       |
| `icons`                                                              | Existing inner icon-choreography span, including replacements.                                             |
| `icon`                                                               | Existing action-icon span, including replacements.                                                         |
| `openIcon`                                                           | Existing close SVG/path container, including replacements.                                                 |
| `portal`                                                             | Menu's native portal root, when mounted.                                                                   |
| `backdrop`                                                           | Optional configured native Base UI backdrop; absent by default.                                            |
| `positioner`                                                         | Actual Menu native positioner, when mounted.                                                               |
| `actions`, `paper`, `list`                                           | All three classes on the same actual native popup/menu; no extra wrapper.                                  |
| `sizeRegular`, `sizeMedium`, `sizeLarge`                             | Exactly one normalized own-size class on root, toggle and popup.                                           |
| `colorPrimary`, `colorSecondary`, `colorTertiary`                    | Exactly one normalized own-color class on root, toggle and popup.                                          |
| `itemCount2`, `itemCount3`, `itemCount4`, `itemCount5`, `itemCount6` | Exactly one accepted flattened action-count class on root, toggle and popup; finite stagger configuration. |
| `open`, `closed`                                                     | Exactly one accepted effective-state class on root, toggle and popup. Disabled forces closed.              |
| `lowered`                                                            | Root, toggle and popup when own lowered is true.                                                           |
| `disabled`                                                           | Root, toggle and popup when own disabled is true; native semantics remain authoritative.                   |

All classes merge with consumer decoration on actual native slots. Hover/focus, Menu presence and
native disabled semantics remain CSS/primitive inputs; no styling-only state is introduced.

| Token key            | CSS custom property                       | Target / fallback                                                                                                                                 |
| -------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reservedSize`       | `--md-comp-fab-menu-reserved-size`        | Both outer reservation dimensions, all states; public Fab containerSize, then regular/medium/large 56/80/96px.                                    |
| `openContainerSize`  | `--md-comp-fab-menu-open-container-size`  | Open toggle dimensions; public Fab containerSize, then 56px.                                                                                      |
| `openContainerShape` | `--md-comp-fab-menu-open-container-shape` | Open toggle radius; public Fab containerShape, then full corner capped at half effective height.                                                  |
| `openIconSize`       | `--md-comp-fab-menu-open-icon-size`       | Open shared icon-wrapper size; public Fab iconSize, then 20px.                                                                                    |
| `openContainerColor` | `--md-comp-fab-menu-open-container-color` | Open toggle background; public Fab containerColor, then primary/secondary/tertiary tone.                                                          |
| `openColor`          | `--md-comp-fab-menu-open-color`           | Open toggle foreground; public Fab color, then matching on-tone.                                                                                  |
| `openElevation`      | `--md-comp-fab-menu-open-elevation`       | Open resting shadow; applicable public Fab loweredElevation/elevation, then original level 3.                                                     |
| `openHoverElevation` | `--md-comp-fab-menu-open-hover-elevation` | Open hover shadow before applicable Fab hover/lowered controls and general openElevation/Fab elevation; original level 4, including lowered open. |
| `openZIndex`         | `--md-comp-fab-menu-open-z-index`         | Open outer root stacking level, original 1401; no closed stacking level is imposed.                                                               |
| `actionsGap`         | `--md-comp-fab-menu-actions-gap`          | Native popup gap between actions, original 4px. Trigger offset remains Menu's native offset option (8px default), not a CSS token.                |
| `actionsFilter`      | `--md-comp-fab-menu-actions-filter`       | Popup group elevation filter, original two themed drop shadows; forced colors preserves none.                                                     |

Public specific controls precede public general controls, then private contextual defaults, then the
exact original state fallback. General Fab size/shape/icon/color/elevation controls therefore remain
effective even while FabMenu applies its open presentation; no public defaults are declared inline
or on descendants. Closed/disabled toggle paint, shared button geometry/ripple/focus and system
forced colors are delegated to [Fab's token contract](fab.md), not duplicated as FabMenu base tokens.
Menu retains positioning, presence, scrolling, portal/backdrop, keyboard and focus behavior and its
shared skin; FabMenu adds only the floating-action popup arrangement and open choreography.
The separate [FabMenuItem contract](fab-menu-item.md) owns action-pill skin and its own design controls.

Tokens inherit through real DOM only. Toggle/root controls can be placed on root or an ancestor.
For portaled actionsGap/actionsFilter or item/Menu controls, use the native popup aliases or a shared
theme/container ancestor; a trigger-root-local token is not copied to the portal. Consumer classes
may override presentation with one ordinary class; keep broad resets in a lower `reset` layer.
Default geometry, build-time 2–6 item stagger, RTL, reduced motion and forced colors remain intact.
<!-- customization-contract:end -->
