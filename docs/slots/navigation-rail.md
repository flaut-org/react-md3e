# NavigationRail slots

Sources reviewed 2026-12-03: [Material UI Drawer API](https://mui.com/material-ui/api/drawer/),
[BottomNavigation API](https://mui.com/material-ui/api/bottom-navigation/) and
[overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/)
(the pages identify Material UI v9.6.0), plus the installed Base UI 1.9.0 Drawer API/types.
The component follows the existing [MD3 navigation design](../components/navigation.md) and
[motion contract](../motion.md). No Material UI source was copied.

Material UI has no NavigationRail counterpart. Drawer supplies applicable `paper`/`backdrop` names;
BottomNavigation supplies selection conventions. `root` remains this library's actual named
navigation landmark in both variants. MUI Drawer's temporary root is a Modal and its docked root
is a separate wrapper; this rail has neither that DOM structure nor an additional `docked` node.
CSS owns motion directly, so there is no artificial `transition` slot. Material 2 variant names,
MUI styling/theme runtime and `.Mui*` classes are not added.

| Slot       | Default | Native target                                                                    |
| ---------- | ------- | -------------------------------------------------------------------------------- |
| `root`     | `nav`   | Named landmark; own role and family/presentation data markers remain protected.  |
| `header`   | `div`   | Existing optional header wrapper; rendered only when header content is supplied. |
| `items`    | `div`   | Existing destination layout wrapper.                                             |
| `footer`   | `div`   | Existing optional footer wrapper; rendered only when footer content is supplied. |
| `portal`   | `div`   | Existing Base UI portal host in modal mode.                                      |
| `backdrop` | `div`   | Existing Base UI modal scrim, with the familiar MUI name.                        |
| `viewport` | `div`   | Existing Base UI clipping/placement viewport in modal mode.                      |
| `paper`    | `div`   | Existing Base UI Popup/dialog in modal mode, with the familiar MUI surface name. |
| `content`  | `div`   | Existing Base UI Content wrapper around the landmark in modal mode.              |

`slotProps.trigger` decorates the native trigger button in modal mode. The own `trigger` React
element already replaces that node; no second `slots.trigger` replacement API is introduced.
Actual Base UI primitives retain open/close, focus containment/restoration, dismissal, swipe and
exit retention when their rendered native elements are replaced. Strict own-only Button and other
registered library components receive injected handlers/ref/ARIA in their native slot.

Own props are children, header, footer, value, defaultValue, onChange, variant, appearance, expanded,
hideWhenCollapsed, alignment, indicator, slots and slotProps. Modal mode additionally keeps open,
defaultOpen, trigger, onOpenChange, onOpenChangeComplete, onClose, keepMounted, disableEscapeKeyDown,
disableSwipe, container, initialFocus and finalFocus. Native id/dir/className/style/ref/ARIA/data
attributes and generic events move to the exact slot. No whole native prop interface is inherited.

```tsx
<NavigationRail
  expanded
  header="Destinations"
  slotProps={{
    root: { 'aria-label': 'Primary navigation', 'id': 'primary-rail', 'dir': 'rtl' },
    items: (state) => ({ 'data-expanded': state.expanded }),
  }}
>
  <NavigationItem value="home">Home</NavigationItem>
</NavigationRail>
```

`slotProps` and its root entry are required; the root object or callback must provide aria-label
or aria-labelledby. Empty names throw. The modal dialog inherits that resolved name and owns
role=dialog/aria-modal=true. Its physical start edge resolves after slot callbacks from root,
content, paper, viewport, portal and inherited direction in that order. These are native
descendant-to-ancestor precedence rules. Portal/dialog normalize to that effective direction so
focus, swipe and edge alignment agree; callback resolution is not repeated to derive placement.

Every rendered slot callback receives the same configuration owner state once per family render.
It contains own content/selection/modal options and resolved presentation defaults. Modal expanded
is true; keepMounted, disableEscapeKeyDown and disableSwipe default to false. Unrendered optional
header/footer/trigger and modal-only slots in standard mode do not invoke their callbacks.
Live uncontrolled selection/open state remains in its existing interaction owner and is not mirrored
into this passive wrapper. Classes/styles merge with defaults; component-owned semantics/selectors
are applied afterward. Ref cleanup and native handlers remain at their intended nodes.

Replacement components must forward native props/ref and children. Default-host slot types do not
infer arbitrary replacement-component props, matching MUI's documented slot typing limitation.
Static objects and component/callback references follow React's normal serialization rules.
Standard Rail remains server-compatible; its existing client selection boundary and modal adapter
are retained. No wrapper, extracted-CSS/motion changes, styling runtime or dependency is added.

Focused source types, SSR and ref/handler/trigger/owner-state/direction checks establish the source
slot contract. Actual browser geometry/images, intermediate normal/reduced motion, keyboard/touch,
selection/open/focus lifecycles, CSS extraction, production Next hydration/RSC distribution and
independent QA are aggregate parent checks, not claims established by source SSR.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `navigationRailClasses` from the component's public entry or the package root.

| Key        | Stable class                   | Target and purpose                                                               |
| ---------- | ------------------------------ | -------------------------------------------------------------------------------- |
| `root`     | `md3e-NavigationRail-root`     | Named landmark; own role and family/presentation data markers remain protected.  |
| `header`   | `md3e-NavigationRail-header`   | Existing optional header wrapper; rendered only when header content is supplied. |
| `items`    | `md3e-NavigationRail-items`    | Existing destination layout wrapper.                                             |
| `footer`   | `md3e-NavigationRail-footer`   | Existing optional footer wrapper; rendered only when footer content is supplied. |
| `portal`   | `md3e-NavigationRail-portal`   | Existing Base UI portal host in modal mode.                                      |
| `backdrop` | `md3e-NavigationRail-backdrop` | Existing Base UI modal scrim, with the familiar MUI name.                        |
| `viewport` | `md3e-NavigationRail-viewport` | Existing Base UI clipping/placement viewport in modal mode.                      |
| `paper`    | `md3e-NavigationRail-paper`    | Existing Base UI Popup/dialog in modal mode, with the familiar MUI surface name. |
| `content`  | `md3e-NavigationRail-content`  | Existing Base UI Content wrapper around the landmark in modal mode.              |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
