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
tokens and stable semantic classes. Import readonly `listItemClasses`, `ListItemClassKey`,
`listItemTokens` and `ListItemTokenKey` from `/list` or the package root. Classes merge with
consumer classes on the existing native slots, including replacements; no wrapper is added.

| Key                  | Stable class                       | Target and purpose                                                   |
| -------------------- | ---------------------------------- | -------------------------------------------------------------------- |
| `root`               | `md3e-ListItem-root`               | Native li in every static, selectable, action and disclosure branch. |
| `action`             | `md3e-ListItem-action`             | Native option/button/link/disclosure trigger, not its li.            |
| `content`            | `md3e-ListItem-content`            | Shared label-content span.                                           |
| `primary`            | `md3e-ListItem-primary`            | Primary label span.                                                  |
| `secondary`          | `md3e-ListItem-secondary`          | Optional supporting-text span.                                       |
| `overline`           | `md3e-ListItem-overline`           | Optional overline span.                                              |
| `leading`            | `md3e-ListItem-leading`            | Optional aria-hidden decorative span.                                |
| `trailing`           | `md3e-ListItem-trailing`           | Optional decorative content/indicator span.                          |
| `selectionIndicator` | `md3e-ListItem-selectionIndicator` | Shared decorative indicator span.                                    |
| `actionRow`          | `md3e-ListItem-actionRow`          | Div containing primary/supplementary actions.                        |
| `leadingAction`      | `md3e-ListItem-leadingAction`      | Independent leading-action span wrapper.                             |
| `secondaryAction`    | `md3e-ListItem-secondaryAction`    | Independent trailing-action span wrapper.                            |
| `expansionIndicator` | `md3e-ListItem-expansionIndicator` | Decorative disclosure-icon span.                                     |
| `expansionPanel`     | `md3e-ListItem-expansionPanel`     | Native Base UI panel div.                                            |
| `expansionContent`   | `md3e-ListItem-expansionContent`   | Panel's content div.                                                 |
| `ripple`             | `md3e-ListItem-ripple`             | Native press-feedback span.                                          |

Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`,
`readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`.
`actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows.
Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved
line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by
the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus,
hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks.

### Component tokens

Unless marked **legacy**, names are `--md-comp-list-item-<kebab-case-key>`. Tokens inherit through
the actual DOM from the li, List or a theme/container ancestor. Set root tokens for coordinated
row/action geometry. Specific state controls fall back to the general control before the original
value; disabled-specific controls win over ordinary/selected controls. The library never declares
public defaults on descendants. Dimensions need CSS units; opacity values are unitless.

| Keys                                                                                                                     | Defaults and scope                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`, `twoLineMinHeight`, `threeLineMinHeight`                                                                    | 56px / 72px / 88px; two/three-line values fall back to `minHeight` before their defaults. Wrapping may increase height.                                                                                                                       |
| `paddingBlock`, `paddingInline`, `gap`                                                                                   | 10px / 16px / 12px; shared by the static row and primary interactive control. `gap` also controls supplementary-adjacent action insets.                                                                                                       |
| `containerShape`                                                                                                         | One corner radius; falls back to List's inherited inner/outer radii (standalone 4px). Selected/disclosure shapes use their own fallback before this general control.                                                                          |
| `containerColor`, `labelColor`, `supportingColor`, `iconColor`                                                           | surface / onSurface / onSurfaceVariant / onSurfaceVariant; root private channels feed shared text/decorative presentation.                                                                                                                    |
| `selectedContainerColor`, `selectedLabelColor`, `selectedSupportingColor`, `selectedIconColor`, `selectedContainerShape` | secondaryContainer / onSecondaryContainer / onSecondaryContainer / onSecondaryContainer / large (16px). Each falls back to its general counterpart.                                                                                           |
| `disabledContainerColor`, `disabledSelectedContainerColor`, `disabledColor`                                              | onSurface at 10% / onSurface at 38% / onSurface at 38%; disabled-selected container falls back to disabled container, then general container. Disabled foreground falls back to its corresponding general foreground.                         |
| `dividerColor`, `dividerWidth`, `dividerInset`                                                                           | outlineVariant / 1px / 16px. Decorative divider only.                                                                                                                                                                                         |
| `stateLayerColor`, `hoverStateLayerOpacity`, `focusStateLayerOpacity`, `pressedStateLayerOpacity`                        | onSurface / .08 / .1 / .1. Primary control's existing state layer; disabled state suppresses it.                                                                                                                                              |
| `focusIndicatorColor`, `focusIndicatorWidth`                                                                             | secondary / 3px. The inset outline offset tracks the width.                                                                                                                                                                                   |
| `supplementaryActionMinSize`, `supplementaryActionPaddingInline`                                                         | 48px / 8px. Wrapper target reservation and balanced inline inset; supplied controls own their skin/state.                                                                                                                                     |
| `expandedContainerColor`                                                                                                 | **legacy** `--md-comp-list-expand-expanded-list-item-container-color`, falls back to `containerColor`, then List's segmented expanded color (segmented only), then surface. Explicit child controls precede the composition's design default. |
| `expandedContainerShape`                                                                                                 | **legacy** `--md-comp-list-expand-container-shape`, then `containerShape`, then large (16px).                                                                                                                                                 |
| `expansionIndicatorContainerColor`                                                                                       | **legacy** `--md-comp-list-expand-collapsed-list-item-trailing-icon-container-color`, surface.                                                                                                                                                |
| `expandedExpansionIndicatorContainerColor`                                                                               | **legacy** `--md-comp-list-expand-expanded-list-item-trailing-icon-container-color`, surfaceContainer; falls back to the collapsed/general indicator control.                                                                                 |
| `expansionIndicatorColor`                                                                                                | **legacy** `--md-comp-list-expand-collapsed-list-item-trailing-icon-icon-color`, resolved label color.                                                                                                                                        |
| `expandedExpansionIndicatorColor`                                                                                        | **legacy** `--md-comp-list-expand-expanded-list-item-trailing-icon-icon-color`, resolved label color; falls back to the collapsed/general indicator control.                                                                                  |
| `expansionIndicatorShape`                                                                                                | **legacy** `--md-comp-list-expand-trailing-icon-shape`, full (9999px).                                                                                                                                                                        |
| `expansionIndicatorSize`, `expansionIndicatorIconSize`                                                                   | 40px / 20px. The decorative indicator and its SVG; no extra interactive target.                                                                                                                                                               |
| `expansionContentColor`, `expansionContentPaddingInline`, `expansionContentPaddingBlockEnd`                              | onSurface / 16px / 10px; inner panel content, whose top padding stays 0.                                                                                                                                                                      |

Shared ListItemContent owns label typography and decorative media geometry; shared SelectionIndicator
owns its radio/checkbox/checkmark skin, and supplied supplementary controls retain their own APIs.
Use the corresponding stable native classes for local overrides of those delegated parts. Projected
SVG sizing, native/primitive state predicates and private ripple-ink presence checks remain narrowly
internal; diagnostic data markers are retained, not the structural customization contract.
<!-- customization-contract:end -->
