# FabMenuItem slots

FabMenuItem remains a passive action wrapper around MenuItem. Its own props are `children`, `icon`,
`textValue`, `disabled`, `disableRipple`, the intentional cancelable `onClick`, `href`, `target`,
`rel`, `download`, `slots` and `slotProps`. Generic native attributes, ARIA, events, `id`, `dir`,
`className`, `style` and `ref` belong to `slotProps.root` or the matching inner native part.
The existing action-only contract does not add selection, supporting text, trailing content or
per-item closeOnClick controls.

| Slot        | Default / actual part                                                       |
| ----------- | --------------------------------------------------------------------------- |
| root        | MenuItem's native div action, or anchor when own href is supplied           |
| fab         | Alias for the same root, adapting MUI SpeedDialAction's primary action name |
| content     | Existing inverse-scale content span used by parent width transitions        |
| leadingIcon | Existing decorative leading span, mounted when icon content exists          |
| label       | Existing primary-label span                                                 |

`root`/`fab` select one actual action. They may specify the same replacement; different simultaneous
replacements throw an explicit error. Alias native props merge in fab-then-root order: ordinary
root attributes and style values win, all classes/handlers survive and both refs retain React 19
cleanup. Root native handlers run before alias handlers. The default FAB action class and
`data-md3-fab-menu-item` marker remain component-owned; the parent retains its stagger index.

```tsx
<FabMenuItem
  icon={<DocumentIcon />}
  href="/documents/new"
  textValue="New document"
  slots={{ label: 'strong' }}
  slotProps={{
    root: ({ disabled }) => ({
      'id': 'new-document',
      'data-unavailable': disabled,
      'className': 'document-action',
    }),
    leadingIcon: { title: 'Document' },
    label: { id: 'new-document-label' },
  }}
>
  Document
</FabMenuItem>
```

FabMenuItemOwnerState, FabMenuItemSlots and FabMenuItemSlotProps describe the API. Static decoration
objects stay static through the passive wrapper. Configured callbacks are adapted to MenuItem's
render lifecycle, resolve once per configured part and receive one current own-state object,
including own children/icon/navigation props and effective disabled/disableRipple booleans. Disabled
includes the owning Menu's disabled state. Base UI event details/highlighting, parent animation
progress and MUI theme context are not exposed. State and slot configuration do not become native
attributes. There are no generated callback props for default/static server rendering; callbacks
and native event/ref functions still obey React's client-boundary serialization rules.

MenuItem retains action role, accessible label associations, typeahead, keyboard handling,
registration, ripple, native navigation and disabled behavior. Root click decoration composes with
the own `onClick(event)` callback; returning false or preventing default in the intentional callback
cancels activation/navigation/dismissal. `textValue` supplies plain typeahead text for custom JSX
labels. The existing icon maps to MenuItem's decorative leading content, and owner-rendered content
cannot be replaced through native children/raw HTML. Normal actions retain the parent's dismissal
contract; this API does not introduce settings-item behavior.

Replacements must forward native props/children/ref to semantically compatible nodes; navigation
roots must retain anchor behavior. Default root native props are div-compatible and refs accept
HTMLElement because href selects an anchor. Configure replacement-specific required props in a
consumer adapter. Registered own-prop-only roots receive native decorations through the common
bridge in the same module graph. Custom styles may intentionally change presentation. No wrapper,
default CSS, motion duration or client directive is added by this API.

## MUI references and adaptations

Reviewed 2026-12-03:

- [MUI SpeedDialAction API, Material UI 9.6.0](https://mui.com/material-ui/api/speed-dial-action/):
  `fab` maps to the actual menu action here. Tooltip/static-tooltip parts have no matching node in
  this MD3 menu adaptation and are not exposed. The native-part contract does not accept MUI Fab's
  whole styling/theme API.
- [MUI MenuItem API, Material UI 9.6.0](https://mui.com/material-ui/api/menu-item/): root action
  replacement and ordinary item semantics are the closer interaction counterpart. content,
  leadingIcon and label are explicit extensions for the existing MD3 menu anatomy; no MUI li/
  ButtonBase topology, automatic focus, Select integration, dense/gutter APIs or `.Mui*` classes
  are promised.
- [Official structural slot guidance](https://mui.com/material-ui/customization/overriding-component-structure/)
  supplies element/component replacement and object/callback decoration conventions. This library
  intentionally removes native top-level inheritance rather than forwarding additional top props.
- API-linked versioned implementations:
  [SpeedDialAction.js](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDialAction/SpeedDialAction.js)
  and [MenuItem.js](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/MenuItem/MenuItem.js).
  MenuItem's versioned root/role/ref/owner-state implementation was accessible and inspected.
  SpeedDialAction's linked implementation was inaccessible through retrieval; its exact source
  inspection remains UNVERIFIED. No MUI implementation source is copied.
- [FAB family design sources](../components/fab.md), [MenuItem contract](menu-item.md) and
  [WAI-ARIA menu guidance](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) retain the actual
  MD3 styling and web-interaction requirements. Fresh Figma parity is not claimed.

## Verification scope

Focused source types and composition/SSR checks are colocated with this item. They verify static
RSC-compatible configuration, callback state/counts, alias conflicts/precedence, ref cleanup,
parent key/index preservation, marker/class routing and own navigation/cancellation forwarding.
The SSR harness uses existing compiled class constants and does not establish fresh CSS extraction.
Parent FabMenu's focused types and six source regressions are rerun after this migration. Evidence
and the dated pre-test inventory live under
`test-results/ui-review/all-slots-2026-12-02/fab-menu-item/`.

Actual mounted role/name behavior, keyboard/pointer/focus/ref lifecycles, responsive/RTL geometry,
normal/reduced intermediate motion, images, production CSS/RSC/hydration and independent QA remain
UNVERIFIED in this implementation task; parent integration owns those checks. No baseline images
are updated or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `fabMenuItemClasses` and `fabMenuItemTokens` from
`@flaut-travel/react-md3e/fab-menu` or the package root. These hooks decorate the existing native
parts, including compatible replacements, without adding wrappers.

| Key           | Stable class                   | Target and purpose                                                                        |
| ------------- | ------------------------------ | ----------------------------------------------------------------------------------------- |
| `root`        | `md3e-FabMenuItem-root`        | Actual MenuItem native div/anchor action; also the parent's width/opacity stagger target. |
| `fab`         | `md3e-FabMenuItem-fab`         | Alias class on that same native action, not an extra FAB or wrapper.                      |
| `content`     | `md3e-FabMenuItem-content`     | Existing inverse-scale body span containing the icon and primary label.                   |
| `leadingIcon` | `md3e-FabMenuItem-leadingIcon` | Decorative leading native slot, mounted only when `icon` exists.                          |
| `label`       | `md3e-FabMenuItem-label`       | Existing native primary-label slot, inside MenuItem's primary text wrapper.               |

Each native part retains consumer classes. Static slot configuration remains static; configured
callbacks run once per part with MenuItem's current effective disabled state. Browser focus and
Base UI disabled/highlight state attributes remain internal inputs; there are no mirrored state classes.

| Token key                | CSS custom property                                | Target and original fallback                                                                                             |
| ------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `minHeight`              | `--md-comp-fab-menu-item-min-height`               | Both action and content minimum block size: 56px.                                                                        |
| `minWidth`               | `--md-comp-fab-menu-item-min-width`                | Content minimum inline size: 56px.                                                                                       |
| `paddingBlock`           | `--md-comp-fab-menu-item-padding-block`            | Content block insets: 16px.                                                                                              |
| `paddingInline`          | `--md-comp-fab-menu-item-padding-inline`           | Content leading/trailing insets: 24px.                                                                                   |
| `contentGap`             | `--md-comp-fab-menu-item-content-gap`              | Content icon/label gap: 8px.                                                                                             |
| `containerShape`         | `--md-comp-fab-menu-item-container-shape`          | All action corners, including first/last items: system full corner (9999px).                                             |
| `containerColor`         | `--md-comp-fab-menu-item-container-color`          | Action background: parent primary/secondary/tertiary container role; disabled falls back to onSurface 10% / transparent. |
| `disabledContainerColor` | `--md-comp-fab-menu-item-disabled-container-color` | Disabled background before `containerColor`; original onSurface 10% / transparent.                                       |
| `iconSize`               | `--md-comp-fab-menu-item-icon-size`                | Leading icon's width, height and font size: 24px.                                                                        |
| `labelFontFamily`        | `--md-comp-fab-menu-item-label-font-family`        | Label font family: system titleMedium.                                                                                   |
| `labelFontSize`          | `--md-comp-fab-menu-item-label-font-size`          | Label font size: system titleMedium (1rem).                                                                              |
| `labelLineHeight`        | `--md-comp-fab-menu-item-label-line-height`        | Label line height: system titleMedium (1.5rem).                                                                          |
| `labelFontWeight`        | `--md-comp-fab-menu-item-label-font-weight`        | Label weight: system titleMedium (500).                                                                                  |
| `labelLetterSpacing`     | `--md-comp-fab-menu-item-label-letter-spacing`     | Label tracking: system titleMedium (0.0125rem).                                                                          |

Public controls are inherited reads, never descendant default declarations. Specific disabled
background precedes general background, then private contextual defaults, then the original value.
Label typography remains on the existing primary-text wrapper and inherits into the label slot;
local label styles and native replacement semantics retain their ordinary precedence.
Forced-color backgrounds use the same controls with Canvas/Highlight fallbacks; native focus and
disabled distinctions remain MenuItem-owned. Label/icon colors, ripple, focus and interaction skin
delegate to MenuItem and the owning Menu. Width/opacity motion and delays remain FabMenu-owned.
Root tokens couple content/action geometry; slot classes can independently style native parts.
Tokens follow physical DOM inheritance: apply them on the action, popup slot, or an ancestor of
the portaled popup, not solely on the unrelated trigger. No computed style is copied across portals.
<!-- customization-contract:end -->
