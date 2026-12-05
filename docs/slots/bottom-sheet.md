# BottomSheet slots

Reviewed 2026-12-03 against the official MUI Material v9.6.0
[Drawer API](https://mui.com/material-ui/api/drawer/), API-linked
[Drawer implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Drawer/Drawer.js),
[SwipeableDrawer API](https://mui.com/material-ui/api/swipeable-drawer/),
[Dialog API](https://mui.com/material-ui/api/dialog/) and
[structure customization guide](https://mui.com/material-ui/customization/overriding-component-structure/).
The implementation keeps the actual [Base UI Drawer primitives](https://base-ui.com/react/components/drawer)
(documentation version 1.9.0 at access) as its interaction owners. No MUI source was copied.

## Own props and native props

BottomSheet declares its own props: `children`, `open`, `defaultOpen`, `trigger`, `onOpenChange`,
`onClose`, `onOpenChangeComplete`, `variant`, `header`, `actions`, `keepMounted`,
`disableEscapeKeyDown`, `disableSwipe`, `showCloseButton`, `closeText`, `container`, `initialFocus`,
`finalFocus`, `showDragHandle`, `slots` and `slotProps`. Native props do not belong at the top level.

The previous native panel props, including its ref, id, class, styles, direction and accessible name,
move to `slotProps.paper`. That entry is required and must contain a nonempty `aria-label` or
`aria-labelledby`; a callback may return the named props. Panel role, modal state, children and
internal state markers remain component-owned. A modal paper is a dialog; a standard paper is a
complementary region. A wrong or blank name fails explicitly instead of silently rendering an unnamed
sheet.

```tsx
<BottomSheet
  open={open}
  onOpenChange={setOpen}
  header="Passengers"
  slotProps={{
    paper: { 'aria-label': 'Passengers', 'className': 'passengers-sheet', 'ref': panelRef },
    closeButton: { 'aria-label': 'Close passenger settings' },
    content: { 'data-testid': 'passenger-controls' },
  }}
>
  {passengerControls}
</BottomSheet>
```

## Actual parts

| Name                  | Existing default node / primitive               | Availability and compatibility                                       |
| --------------------- | ----------------------------------------------- | -------------------------------------------------------------------- |
| `root`                | Portal div in modal; outer host div in standard | MUI root convention adapted to the existing Base UI portal host.     |
| `docked`              | Standard outer host div                         | Standard-only alias of `root`, matching MUI's docked naming.         |
| `portal`              | Base UI Portal div                              | Alias of `root` in modal; separate inner portal host in standard.    |
| `backdrop`            | Base UI Backdrop div                            | Modal scrim; MUI name retained.                                      |
| `viewport`            | Base UI Viewport div                            | Existing positioning and gesture container.                          |
| `paper`               | Base UI Popup div                               | Named panel; MUI paper convention without a dependency on MUI Paper. |
| `dragHandle`          | Decorative handle-region div                    | Present only when `showDragHandle` is true.                          |
| `dragHandleIndicator` | Decorative span                                 | Existing visual handle inside `dragHandle`.                          |
| `header`              | Header-row div                                  | Present when header content or a close button exists.                |
| `headerContent`       | Header-content div                              | Present when `header` exists.                                        |
| `closeButton`         | IconButton's native button inside Base UI Close | Present when `showCloseButton` is true.                              |
| `closeIcon`           | Decorative svg                                  | Existing close glyph; protected hidden/focus semantics.              |
| `content`             | Base UI Content div                             | Scrollable sheet body with component-owned children.                 |
| `actions`             | Actions div                                     | Present when `actions` exists.                                       |

All of these names support replacement through `slots` and native props through `slotProps`.
`closeButton` selects IconButton's actual native root. The IconButton primitive, hit target,
focus/ripple hosts and glyph sizing remain in place for an intrinsic or forwarding replacement;
the close action retains `type="button"`. `closeIcon` replaces its decorative SVG host.
`slotProps.trigger` decorates the actual Base UI Trigger button; its replacement remains the own
`trigger` React element, so there is no inert `slots.trigger` entry. An own-only Button is supported
as that element through the shared native-prop bridge.

`root`/`portal` in modal and `root`/`docked` in standard each name one node. Both native prop objects
compose: classes, styles, handlers and refs survive, and the more specific alias wins ordinary
attribute conflicts. Different replacements for two names of the same node throw an error.
The inactive `docked` part does not create a modal wrapper. Optional anatomy does not create empty
hosts merely because props were supplied for it.

Each configured slot callback resolves once per render with normalized `open`, `variant`, physical
`edge`, `keepMounted`, dismissal/close/handle flags, `closeText`, `header`, `actions` and `children`.
Accepted uncontrolled open changes update that state after dismissal vetoes; controlled `open`
remains authoritative. Children and `dangerouslySetInnerHTML` are excluded from native slot props.
Custom components must forward native props and refs to the semantically compatible actual element.
The shared bridge supports this package's own-only components as replacements. Refs retain React 19
cleanup and alias refs compose. Consumer close handlers run once before the primitive handler;
`preventDefault()` cancels that activation.

## Deliberate adaptations and verification limits

MUI Drawer exposes `root`, `docked`, `paper`, `backdrop` and a React Transition Group `transition`.
This component uses the existing MD3 `modal`/`standard` variants, Base UI gesture/focus/portal lifecycle
and extracted CSS motion. It therefore exposes the first four real parts and its existing anatomy,
without an inert transition component slot, MUI Modal/Paper prop bags, MUI persistent/permanent
aliases, swipe-to-open area or unimplemented gesture features. Slot props describe native nodes;
they do not promise MUI internal DOM or component-specific Modal/Paper APIs. The Dialog API was
consulted for naming; no new dialog-container node was introduced.

The migration preserves default nodes, static style modules, client boundaries, mounted-hidden state,
focus defaults, close/escape/swipe vetoes and measured Base UI popup render props. Portal content
continues to mount after hydration. The standard variant retains its existing outer inline host and
inner portal/viewport, without a scrim or modal focus trap.

Colocated source type checks and six source runtime/SSR adapter tests cover native routing, alias
conflicts/composition, callback counts, naming, primitive payloads and ref/event cleanup. They do not
establish browser focus, pointer dragging, intermediate motion geometry, rendered CSS, hydration or
visual parity. Those checks, built distribution checks and independent UI QA are coordinated by the
parent migration. Their unexecuted portions remain UNVERIFIED. The dated inventory and source
evidence are under `test-results/ui-review/all-slots-2026-12-02/bottom-sheet/`.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `bottomSheetClasses` from the component's public entry or the package root.

| Key                   | Stable class                           | Target and purpose                                                   |
| --------------------- | -------------------------------------- | -------------------------------------------------------------------- |
| `root`                | `md3e-BottomSheet-root`                | MUI root convention adapted to the existing Base UI portal host.     |
| `docked`              | `md3e-BottomSheet-docked`              | Standard-only alias of root, matching MUI's docked naming.           |
| `portal`              | `md3e-BottomSheet-portal`              | Alias of root in modal; separate inner portal host in standard.      |
| `backdrop`            | `md3e-BottomSheet-backdrop`            | Modal scrim; MUI name retained.                                      |
| `viewport`            | `md3e-BottomSheet-viewport`            | Existing positioning and gesture container.                          |
| `paper`               | `md3e-BottomSheet-paper`               | Named panel; MUI paper convention without a dependency on MUI Paper. |
| `dragHandle`          | `md3e-BottomSheet-dragHandle`          | Present only when showDragHandle is true.                            |
| `dragHandleIndicator` | `md3e-BottomSheet-dragHandleIndicator` | Existing visual handle inside dragHandle.                            |
| `header`              | `md3e-BottomSheet-header`              | Present when header content or a close button exists.                |
| `headerContent`       | `md3e-BottomSheet-headerContent`       | Present when header exists.                                          |
| `closeButton`         | `md3e-BottomSheet-closeButton`         | Present when showCloseButton is true.                                |
| `closeIcon`           | `md3e-BottomSheet-closeIcon`           | Existing close glyph; protected hidden/focus semantics.              |
| `content`             | `md3e-BottomSheet-content`             | Scrollable sheet body with component-owned children.                 |
| `actions`             | `md3e-BottomSheet-actions`             | Present when actions exists.                                         |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
