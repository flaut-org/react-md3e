# NavigationDrawer slots

Reviewed 2026-12-03 against the official [MUI Drawer API](https://mui.com/material-ui/api/drawer/),
its accessible [versioned v9.6.0 source](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/Drawer/Drawer.js),
the [component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
and [Base UI Drawer](https://base-ui.com/react/components/drawer), installed 1.9.0. No MUI
implementation source was copied. Existing MD3 dimensions, motion and platform adaptations remain
documented in [Navigation](../components/navigation.md).

| Slot     | Default | Native target                                                                |
| -------- | ------- | ---------------------------------------------------------------------------- |
| root     | nav     | Actual named navigation landmark in standard and modal variants.             |
| header   | div     | Existing optional header wrapper, present when header content is supplied.   |
| items    | div     | Existing destination layout wrapper.                                         |
| footer   | div     | Existing optional footer wrapper, present when footer content is supplied.   |
| portal   | div     | Actual Base UI portal host in modal mode.                                    |
| backdrop | div     | Actual Base UI modal scrim, using the MUI name.                              |
| viewport | div     | Actual Base UI modal clipping and placement viewport.                        |
| paper    | div     | Actual Base UI Popup/dialog in modal mode, using the MUI surface name.       |
| content  | div     | Actual Base UI Content wrapper around the navigation landmark in modal mode. |

`slotProps.trigger` decorates the native button of the existing own `trigger` React element;
that element already supplies replacement, so there is no second `slots.trigger` API. Actual Base
UI primitives remain responsible for focus containment/restoration, presence, scroll locking,
dismissal and swipe. Replacements are their native render elements, preserving the primitives.
Registered own-only library components such as Button receive primitive handlers, refs and ARIA
through their native slot. Custom components must forward native props, children and ref to a
semantically compatible host.

MUI Drawer exposes root, docked, paper, backdrop and transition. Here root consistently means the
actual navigation landmark; MUI's temporary root is a Modal wrapper. There is no separate docked
host around the standard landmark and no replaceable transition component because extracted CSS
owns motion. Those names are deliberately absent. Paper/backdrop are applicable MUI names on the
actual modal anatomy; additional parts describe existing web structure. MD3 `standard`/`modal`
variants, logical-start anchoring and the named navigation-within-dialog composition are retained.
MUI temporary/permanent/persistent aliases, MD2 values, `.Mui*` classes, theme/classes/sx runtime,
additional anchor positions and arbitrary Modal/Slide interfaces are not introduced.

Own props are children, header, footer, value, defaultValue, onChange, variant, slots and slotProps.
Modal mode retains open, defaultOpen, trigger, onOpenChange, onOpenChangeComplete, onClose,
keepMounted, disableEscapeKeyDown, disableSwipe, container, initialFocus and finalFocus.
Native id, dir, className, style, ref, ARIA/data and generic DOM events belong in the corresponding
native slot, normally `slotProps.root`. Top-level HTML inheritance and catch-all indexes are removed.

```tsx
<NavigationDrawer
  variant="standard"
  header="Mail"
  defaultValue="inbox"
  slots={{ header: 'header', footer: 'footer' }}
  slotProps={{
    root: { 'aria-label': 'Mail destinations', 'id': 'mail-navigation', 'dir': 'rtl' },
    items: (state) => ({ 'data-layout': state.variant }),
  }}
>
  <NavigationItem value="inbox">Inbox</NavigationItem>
  <NavigationItem value="outbox">Outbox</NavigationItem>
</NavigationDrawer>
```

`NavigationDrawerSlots`, `NavigationDrawerSlotProps`, `NavigationDrawerOwnerState`,
`NavigationDrawerRootSlotProps` and `NavigationDrawerPaperSlotProps` describe this contract.
`slotProps` and its root entry are required; the static root or callback result must provide a
nonempty aria-label or aria-labelledby. The modal paper inherits that same name and owns
role=dialog/aria-modal=true. Root owns role=navigation and family/variant markers. Slot props cannot
replace owner-rendered children or inject raw HTML. Native classes/styles and handlers compose;
refs retain cleanup and their exact target. Ordinary consumer native attributes override defaults;
required roles, identities and structural selectors remain owned by the component.

Each applicable part's callback resolves once in the passive family wrapper with the same
configuration object: supplied content/selection/modal props, variant=modal by default, and
keepMounted/disableEscapeKeyDown/disableSwipe=false by default. Modal parts resolve for the modal
composition even while Base UI presence has not mounted browser DOM. Unused optional header/footer/
trigger and all modal-only parts in standard mode do not resolve. Uncontrolled selection and open
state stay in their existing client owners and are not mirrored into this passive wrapper.

Effective modal direction resolves from the nearest supplied native direction in this order:
root, content, paper, viewport, portal, then inherited direction. Resolution uses the already
resolved static slot props. The physical edge, swipe direction, portal and dialog direction agree;
callbacks are not repeated to determine placement. Selection remains above the portal lifecycle.
Default DOM structure, CSS closure and motion are unchanged, and no new client boundary, hook,
theme requirement, styling runtime or dependency is added. Standard mode remains an inline
server-compatible layout; modal browser content still mounts after hydration.

As in MUI's documented typing limitation, default-host slot types do not infer arbitrary custom
component props or polymorphic refs. React serialization rules apply to callback slots, event
handlers and component references. Across RSC/client boundaries use serializable native strings
or appropriate client forwarding adapters; ordinary server functions are not interchangeable
with serializable client component references.

## Verification boundaries

The initial dated inventory and scoped results are recorded under
`test-results/ui-review/all-slots-2026-12-02/navigation-drawer/`. Source strict consumer types and
eight SSR/native-adapter probes cover own/native separation, default and replaced native anatomy,
required naming, callback cardinality/defaults, modal option/direction transport, actual Base UI
strict Button trigger composition, ref cleanup transport and shared Bar/Rail selection integration.
The runtime uses class-string stubs and cannot establish actual CSS extraction or browser geometry.
Manual ref calls demonstrate transport/cleanup, not actual DOM attachment. Parent integration owns
full package exports/declarations, CSS extraction, Next RSC/hydration, real input/focus/touch,
responsive/RTL geometry, normal/reduced intermediate native-frame motion and viewed browser images.
Those checks, independent QA, exact Figma parity and unexecuted engines remain UNVERIFIED here.

<!-- customization-contract:start -->

## CSS customization

Import readonly `navigationDrawerClasses` / `NavigationDrawerClassKey` and
`navigationDrawerTokens` / `NavigationDrawerTokenKey` from `/navigation-drawer` or the package root.
The [customization contract](../customization.md) defines the `md3e` layer and ordinary-class
override guarantee. Classes merge onto existing native elements, including replacements; no
wrapper, style observer, styling state or new client boundary is introduced.

| Key                 | Stable class                     | Target and purpose                                                           |
| ------------------- | -------------------------------- | ---------------------------------------------------------------------------- |
| `root`              | `md3e-NavigationDrawer-root`     | Actual named navigation landmark in standard and modal variants.             |
| `header`            | `md3e-NavigationDrawer-header`   | Existing optional header wrapper, present when header content is supplied.   |
| `items`             | `md3e-NavigationDrawer-items`    | Existing destination layout wrapper.                                         |
| `footer`            | `md3e-NavigationDrawer-footer`   | Existing optional footer wrapper, present when footer content is supplied.   |
| `portal`            | `md3e-NavigationDrawer-portal`   | Actual Base UI portal host in modal mode.                                    |
| `backdrop`          | `md3e-NavigationDrawer-backdrop` | Actual Base UI modal scrim, using the MUI name.                              |
| `viewport`          | `md3e-NavigationDrawer-viewport` | Actual Base UI modal clipping and placement viewport.                        |
| `paper`             | `md3e-NavigationDrawer-paper`    | Actual Base UI Popup/dialog in modal mode, using the MUI surface name.       |
| `content`           | `md3e-NavigationDrawer-content`  | Actual Base UI Content wrapper around the navigation landmark in modal mode. |
| `trigger`           | `md3e-NavigationDrawer-trigger`  | Actual modal trigger button, including registered own-only library controls. |
| `standard`, `modal` | `md3e-NavigationDrawer-<key>`    | Corresponding `variant` on the native navigation landmark.                   |

### Component tokens

Keys below are exported by `navigationDrawerTokens`. Literal names use
`--md-comp-navigation-drawer-` followed by the kebab-case key. Every control is read with its
existing fallback; no public default is declared on a root or descendant.

| Key                                                                                                 | Consumer and exact default                                                                                                                              |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`                                                                                    | Standard root surface (`surface`); general fallback for modal root/paper surfaces.                                                                      |
| `color`                                                                                             | Root inherited foreground (`onSurfaceVariant`); general modal paper foreground fallback. Destinations own their own skin.                               |
| `width`                                                                                             | Standard root/modal paper inline size; legacy `--md-navigation-drawer-width`, then `360px`. Modal landmark fills its paper.                             |
| `shape`                                                                                             | Logical-end root corners; `--md-sys-shape-corner-large` (`16px`), also general modal shape fallback.                                                    |
| `paddingBlock`                                                                                      | General root block padding, `12px` standard; a single length shared by both edges.                                                                      |
| `paddingBlockStart`, `paddingBlockEnd`                                                              | Specific root edges precede `paddingBlock`. Start defaults to `12px`; end is `12px` standard or `max(8px, env(safe-area-inset-bottom, 0px))` modal.     |
| `itemsGap`                                                                                          | Destination wrapper gap, `0px`.                                                                                                                         |
| `itemMinHeight`, `itemInset`                                                                        | Contextual destination minimum height (`56px`, retaining the native 48px floor) and outer inline inset (`12px`).                                        |
| `indicatorMinWidth`, `indicatorHeight`, `indicatorPaddingInline`                                    | Contextual pill minimum width (`56px`), minimum height (`56px`) and inline padding (`16px`). The indicator still fills the row inside its outer insets. |
| `inlineLabelGap`                                                                                    | Contextual inline icon-label gap (`12px`); no-icon destinations retain zero gap.                                                                        |
| `selectedLabelColor`, `selectedIconColor`                                                           | Contextual selected destination label/icon color, both `onSecondaryContainer`.                                                                          |
| `stateLayerColor`, `selectedStateLayerColor`                                                        | Contextual state-layer color: `onSurface` unselected; selected-specific, then general, then `onSecondaryContainer`.                                     |
| `unselectedInteractiveColor`                                                                        | Enabled unselected hovered/focused/pressed destination content, `onSurface`. Item public foreground/icon controls take precedence.                      |
| `headerMinHeight`, `headerPaddingInline`                                                            | Header minimum height (`56px`) and inline inset (`28px`).                                                                                               |
| `headerFontFamily`, `headerFontSize`, `headerLineHeight`, `headerFontWeight`, `headerLetterSpacing` | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `footerPaddingInline`, `footerPaddingBlock`                                                         | Footer padding, `28px` inline / `16px` block.                                                                                                           |
| `badgeGap`                                                                                          | Contextual trailing-badge padding before its text, `12px`; automatic trailing alignment remains. Item public badge spacing wins.                        |
| `modalContainerColor`, `modalColor`                                                                 | Modal root/paper surface and paper foreground: specific, then general control, then `surfaceContainerLow` / `onSurface`.                                |
| `modalShape`, `modalElevation`                                                                      | Inward paper corners: modal-specific, then `shape`, then large (`16px`). Paper shadow: original level-1 pair.                                           |
| `modalViewportGap`                                                                                  | Minimum visible space beyond the modal paper on small viewports, `56px`.                                                                                |
| `modalZIndex`, `modalBackdropColor`                                                                 | Portal stacking (`1200`) and scrim (`scrim` mixed at 32% with transparent).                                                                             |

Root/ancestor tokens affect the root and its physical descendants. Modal paper, portal and scrim
controls must be on their own slot or a **physical ancestor**, such as the portal/theme container.
Inner `slotProps.root` tokens cannot inherit upward into those outer parts. In modal mode put width
on the paper or its ancestor; the landmark fills that paper. The legacy width remains a fallback
below the new public control. No computed styles are copied across portals.

NavigationItem public controls precede Drawer private contextual values. Drawer supplies labelLarge
on the actual inline label and badge, without changing the hidden stacked copy's labelMedium role.
Those parts use Item effective typography aliases so both general and selected-specific public
typography remain effective. Native Item classes select structural parts; the existing inline-label
inner clipping span remains private. Forced colors retains Canvas/CanvasText and removes paper
shadows. Reduced motion, logical-start RTL, native focus/dismissal/swipe and selection stay unchanged.

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
<!-- customization-contract:end -->
