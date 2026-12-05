# ListItem slots

ListItem declares its own content, selection, action and disclosure props. Generic native attributes,
ARIA, events, className, style and ref belong to `slotProps.root` on the li surface. Name or decorate
the inner primary control through `slotProps.action`. Its legacy `action` object remains supported;
slot action attributes override ordinary legacy attributes while classes/styles/events and both refs
compose. Root ARIA is no longer redirected to the inner action.

| Slot                           | Default / purpose                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| root                           | li surface; presentation role for selectable rows                                                             |
| action                         | button for selection/action/disclosure, a when action.href is supplied; Base UI retains interaction ownership |
| content                        | span containing label text; equivalent to ListItemText root                                                   |
| primary / secondary / overline | span label, optional supporting text, optional overline                                                       |
| leading / trailing             | span decorative content; leading remains aria-hidden                                                          |
| selectionIndicator             | span decorative radio/checkbox/checkmark; selected/disabled state and aria-hidden remain component-owned      |
| actionRow                      | div containing the primary and supplementary actions                                                          |
| leadingAction                  | span wrapper around supplied independent leadingAction                                                        |
| secondaryAction                | span wrapper around supplied independent trailingAction; MUI's matching anatomy name                          |
| expansionIndicator             | span decorative disclosure chevron/container                                                                  |
| expansionPanel                 | div rendered by Base UI Collapsible.Panel                                                                     |
| expansionContent               | div enclosing expansion.content                                                                               |
| ripple                         | span native press-feedback surface with retained internal ref                                                 |

Parts mount only when their corresponding content/behavior exists. Replacements must forward native
props, children and ref and preserve valid list/button content. Use semantically equivalent roots;
a selectable action stays a native button/option, and interactive content belongs in the independent
leadingAction/trailingAction areas rather than inside its primary control.

`ListItemSlots`, `ListItemSlotProps`, `ListItemActionSlotProps` and `ListItemOwnerState` describe the
API. Every slot accepts static native props or a callback. Owner state exposes kind, value, resolved
lines/divider/disabled/readOnly/disableRipple and live selected/expanded booleans from Base UI.
The action slot accepts native button or anchor props; choose attributes/ref appropriate to the
action.href branch and forward them to that native target. State callbacks are client functions on
interactive rows; static slot objects and server components remain serializable in RSC composition.

```tsx
<ListItem
  primary="Open journey"
  secondary="Lisbon"
  action={{ href: '/journeys/lisbon' }}
  slotProps={{
    root: { id: 'lisbon-row' },
    action: { 'aria-label': 'Open Lisbon journey', 'title': 'Journey details' },
    primary: { className: 'journey-label' },
  }}
/>
```

Expansion retains `expansion.panelProps` as a compatibility input. `slotProps.expansionPanel` takes
ordinary native-attribute precedence and composes classes/styles/events/refs. The resolved panel ID
remains associated with the trigger, and closed/closing content stays inert and aria-hidden.
Value/action/expansion remain mutually exclusive. Selection, roving focus, disabled/readOnly behavior,
independent actions, native navigation and disclosure cancellation remain owned by their existing
Base UI/native implementations. Static wrappers remain server modules and CSS stays precompiled.

## Official references and adaptations

Read 2026-12-03:

- [MUI ListItem API](https://mui.com/material-ui/api/list-item/): root and secondaryAction slots.
- [MUI ListItemButton API](https://mui.com/material-ui/api/list-item-button/): native primary action and
  component replacement; the current API exposes no independent action slot map.
- [MUI ListItemText API](https://mui.com/material-ui/api/list-item-text/): root/primary/secondary parts;
  this library's content corresponds to that nested root, while root remains the li.
- [Base UI Toggle](https://base-ui.com/react/components/toggle) and
  [Collapsible](https://base-ui.com/react/components/collapsible): preserved public render composition.

Overline, decorative leading/trailing, selectionIndicator, actionRow, leadingAction, expansion parts
and ripple describe the existing MD3 anatomy and documented web disclosure adaptation. They are
extensions beyond MUI's named parts. No MUI dense/gutters/classes/sx runtime, MD2 DOM/CSS compatibility,
additional MUI component catalog, full-screen expansion transform or Figma parity is claimed.
[The List design document](../components/list.md) retains exact MD3/AndroidX provenance and limits.
Fresh MD3 accessibility access returned a JavaScript-only page during this session.

## Verification

Focused source type/SSR/browser checks and the dated invariant inventory are colocated with ListItem
and under `test-results/ui-review/all-slots-2026-12-02/list-item/`. The reduced-motion radio regression
uses freshly WyW-extracted source CSS; it must never substitute stale dist or style stubs. Aggregate
package/RSC/streaming validation and independent QA remain the integration owner's responsibility.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `listItemClasses` from the component's public entry or the package root.

| Key                  | Stable class                       | Target and purpose                      |
| -------------------- | ---------------------------------- | --------------------------------------- |
| `root`               | `md3e-ListItem-root`               | The corresponding semantic native slot. |
| `action`             | `md3e-ListItem-action`             | The corresponding semantic native slot. |
| `content`            | `md3e-ListItem-content`            | The corresponding semantic native slot. |
| `selectionIndicator` | `md3e-ListItem-selectionIndicator` | The corresponding semantic native slot. |
| `actionRow`          | `md3e-ListItem-actionRow`          | The corresponding semantic native slot. |
| `leadingAction`      | `md3e-ListItem-leadingAction`      | The corresponding semantic native slot. |
| `secondaryAction`    | `md3e-ListItem-secondaryAction`    | The corresponding semantic native slot. |
| `expansionIndicator` | `md3e-ListItem-expansionIndicator` | The corresponding semantic native slot. |
| `expansionPanel`     | `md3e-ListItem-expansionPanel`     | The corresponding semantic native slot. |
| `expansionContent`   | `md3e-ListItem-expansionContent`   | The corresponding semantic native slot. |
| `ripple`             | `md3e-ListItem-ripple`             | The corresponding semantic native slot. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
