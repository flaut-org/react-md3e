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

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `fabMenuClasses` from the component's public entry or the package root.

| Key          | Stable class              | Target and purpose                      |
| ------------ | ------------------------- | --------------------------------------- |
| `root`       | `md3e-FabMenu-root`       | The corresponding semantic native slot. |
| `fab`        | `md3e-FabMenu-fab`        | The corresponding semantic native slot. |
| `icons`      | `md3e-FabMenu-icons`      | The corresponding semantic native slot. |
| `icon`       | `md3e-FabMenu-icon`       | The corresponding semantic native slot. |
| `openIcon`   | `md3e-FabMenu-openIcon`   | The corresponding semantic native slot. |
| `portal`     | `md3e-FabMenu-portal`     | The corresponding semantic native slot. |
| `backdrop`   | `md3e-FabMenu-backdrop`   | The corresponding semantic native slot. |
| `positioner` | `md3e-FabMenu-positioner` | The corresponding semantic native slot. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
