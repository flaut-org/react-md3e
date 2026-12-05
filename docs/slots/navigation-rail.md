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

Import readonly `navigationRailClasses` / `NavigationRailClassKey` and
`navigationRailTokens` / `NavigationRailTokenKey` from `/navigation-rail` or the package root.
The [customization contract](../customization.md) defines the `md3e` layer and ordinary-class
override guarantee. Classes merge onto existing native elements, including replacements; no extra
wrapper, style observer, or styling state is introduced.

| Key                                                 | Stable class                            | Target and purpose                                                               |
| --------------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------- |
| `root`                                              | `md3e-NavigationRail-root`              | Named landmark; own role and family/presentation data markers remain protected.  |
| `header`                                            | `md3e-NavigationRail-header`            | Existing optional header wrapper; rendered only when header content is supplied. |
| `items`                                             | `md3e-NavigationRail-items`             | Existing destination layout wrapper.                                             |
| `footer`                                            | `md3e-NavigationRail-footer`            | Existing optional footer wrapper; rendered only when footer content is supplied. |
| `portal`                                            | `md3e-NavigationRail-portal`            | Existing Base UI portal host in modal mode.                                      |
| `backdrop`                                          | `md3e-NavigationRail-backdrop`          | Existing Base UI modal scrim, with the familiar MUI name.                        |
| `viewport`                                          | `md3e-NavigationRail-viewport`          | Existing Base UI clipping/placement viewport in modal mode.                      |
| `paper`                                             | `md3e-NavigationRail-paper`             | Existing Base UI Popup/dialog in modal mode, with the familiar MUI surface name. |
| `content`                                           | `md3e-NavigationRail-content`           | Existing Base UI Content wrapper around the landmark in modal mode.              |
| `trigger`                                           | `md3e-NavigationRail-trigger`           | Actual modal trigger button, including a registered library Button replacement.  |
| `standard`, `modal`                                 | `md3e-NavigationRail-<key>`             | Corresponding `variant` on the native root.                                      |
| `expressive`, `baseline`                            | `md3e-NavigationRail-<key>`             | Corresponding `appearance` on the native root.                                   |
| `expanded`, `collapsed`                             | `md3e-NavigationRail-<key>`             | Resolved expansion on the root; modal is always expanded.                        |
| `hideWhenCollapsed`                                 | `md3e-NavigationRail-hideWhenCollapsed` | Root when that own configuration is enabled, regardless of expansion.            |
| `alignmentStart`, `alignmentCenter`, `alignmentEnd` | `md3e-NavigationRail-<key>`             | Corresponding destination alignment on the root.                                 |
| `indicatorContent`, `indicatorFullWidth`            | `md3e-NavigationRail-<key>`             | Corresponding indicator layout on the root.                                      |

### Component tokens

Keys below are exported by `navigationRailTokens`. Their literal CSS names are
`--md-comp-navigation-rail-` followed by the kebab-case key. Every control is a `var()` read with
the existing default, never a public default declaration on a root or descendant.

| Key                                                              | Consumer and exact default                                                                                                                              |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`                                                 | Standard root surface; legacy `--md-navigation-rail-container-color`, then `surface`. Also the general fallback for modal surfaces.                     |
| `color`                                                          | Root inherited foreground, `onSurfaceVariant`; modal paper uses it after `modalColor`. Destinations own their own skin.                                 |
| `collapsedWidth`                                                 | Collapsed inline/minimum width, `96px` expressive or `80px` baseline.                                                                                   |
| `expandedWidth`                                                  | Expanded intrinsic width; legacy `--md-navigation-rail-expanded-width`, then `max-content`.                                                             |
| `expandedMinWidth`, `expandedMaxWidth`                           | Expanded bounds, `220px` / `360px`, clamped to the parent inline size or the modal viewport minus its gutter.                                           |
| `paddingBlockStart`                                              | Root top padding, `44px` expressive or `4px` baseline.                                                                                                  |
| `paddingBlockEnd`                                                | Root bottom padding, `8px` expressive, `4px` baseline, or `max(8px, env(safe-area-inset-bottom, 0px))` modal.                                           |
| `itemsGap`                                                       | Destination layout gap, `4px` collapsed/baseline or `0px` expanded.                                                                                     |
| `itemMinHeight`                                                  | Destination contextual minimum height, `64px` collapsed or `56px` expanded/baseline; the native 48px interaction floor remains.                         |
| `itemPaddingBlockStart`, `itemPaddingBlockEnd`                   | Contextual row padding, `6px` / `6px` collapsed, `0px` / `0px` expanded, `0px` / `4px` baseline.                                                        |
| `itemInset`                                                      | Coupled outer inset, `20px` expressive or `12px` baseline. Expressive expansion transfers it from target padding to margin, preserving the icon anchor. |
| `indicatorMinWidth`, `indicatorHeight`, `indicatorPaddingInline` | Contextual pill size/padding, `56px`, `32px` (`56px` expanded), `16px`. Stacked-label width shares the minimum pill width.                              |
| `stackedLabelGap`, `inlineLabelGap`                              | Visible label arrangement gap, `4px` stacked / `8px` expanded inline. Hidden arrangements retain zero gap.                                              |
| `selectedLabelColor`                                             | Contextual selected text, `secondary` collapsed, `onSecondaryContainer` expanded, `onSurface` baseline.                                                 |
| `selectedIconColor`, `stateLayerColor`                           | Contextual active icon/state-layer color, `onSecondaryContainer`.                                                                                       |
| `baselineSelectedLabelFontWeight`                                | Selected baseline stacked-label weight, `700`. Item public typography controls take precedence.                                                         |
| `headerGap`, `headerPaddingInline`, `headerMarginBlockEnd`       | Header spacing, `8px`, `20px` (`12px` baseline), `40px` (`8px` baseline).                                                                               |
| `headerIconButtonInset`                                          | Direct header IconButton logical-start inset, `4px`.                                                                                                    |
| `headerFabElevation`, `headerFabHoverElevation`                  | Contextual header FAB shadows, `none` / level-1 shadow. FAB public elevation controls win.                                                              |
| `footerPaddingInline`, `footerMarginBlockStart`                  | Footer spacing, `20px` / `8px`.                                                                                                                         |
| `badgeGap`                                                       | Expanded inline badge spacing, `8px`.                                                                                                                   |
| `modalContainerColor`, `modalColor`                              | Modal paper surface/foreground, after general surface/color controls: `surfaceContainer` / `onSurface`. Modal root surface shares the surface fallback. |
| `modalShape`, `modalElevation`                                   | Inward paper corners / box shadow, `--md-sys-shape-corner-large` (`16px`) / level-2 shadow.                                                             |
| `modalViewportGap`                                               | Space retained beside modal paper, `56px`.                                                                                                              |
| `modalZIndex`, `modalBackdropColor`                              | Modal portal stacking / scrim, `1200` / `scrim` mixed at 32% with transparent.                                                                          |

Root/ancestor tokens affect the root and its actual descendants. Modal paper/portal/backdrop controls
must be on their own slot or a **physical ancestor of that slot**, such as the portal/theme container;
a token on the inner navigation root cannot inherit upward into its paper or scrim. Expanded width
controls belong on the paper or its ancestor in modal mode. The legacy width/color names remain
fallbacks, below the new public controls. No computed style is read or copied across the portal.

NavigationItem's public controls precede Rail's private contextual defaults. Expanded inline labels
use the labelLarge typography context; baseline selected weight uses its selected-label context.
The library uses Item's stable root/label/bottomLabel/badge classes for the existing layout and
keeps the owned inner clipping span private. Forced colors retains Canvas/CanvasText and removes
decorative paper/FAB shadows. Reduced motion, logical RTL reveal, expansion phases, selection and
modal focus/dismissal remain unchanged.

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
<!-- customization-contract:end -->
