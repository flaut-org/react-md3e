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
| `headerContent`       | Header-content div                              | Existing host whenever the header row is present.                    |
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
tokens and stable semantic classes. Import readonly `bottomSheetClasses` / `BottomSheetClassKey`
and `bottomSheetTokens` / `BottomSheetTokenKey` from the component's public entry or the package root.
Classes merge with native slot classes and follow intrinsic, forwarding and registered own-only
replacements. No additional wrapper or runtime stylesheet is introduced.

| Key                   | Stable class                           | Target and purpose                                                       |
| --------------------- | -------------------------------------- | ------------------------------------------------------------------------ |
| `root`                | `md3e-BottomSheet-root`                | MUI root convention adapted to the existing Base UI portal host.         |
| `docked`              | `md3e-BottomSheet-docked`              | Standard-only alias of root, matching MUI's docked naming.               |
| `portal`              | `md3e-BottomSheet-portal`              | Alias of root in modal; separate inner portal host in standard.          |
| `backdrop`            | `md3e-BottomSheet-backdrop`            | Modal scrim; MUI name retained.                                          |
| `viewport`            | `md3e-BottomSheet-viewport`            | Existing positioning and gesture container.                              |
| `paper`               | `md3e-BottomSheet-paper`               | Named panel; MUI paper convention without a dependency on MUI Paper.     |
| `dragHandle`          | `md3e-BottomSheet-dragHandle`          | Present only when showDragHandle is true.                                |
| `dragHandleIndicator` | `md3e-BottomSheet-dragHandleIndicator` | Existing visual handle inside dragHandle.                                |
| `header`              | `md3e-BottomSheet-header`              | Present when header content or a close button exists.                    |
| `headerContent`       | `md3e-BottomSheet-headerContent`       | Existing host whenever the header row exists; may be empty beside close. |
| `closeButton`         | `md3e-BottomSheet-closeButton`         | Present when showCloseButton is true.                                    |
| `closeIcon`           | `md3e-BottomSheet-closeIcon`           | Existing close glyph; protected hidden/focus semantics.                  |
| `content`             | `md3e-BottomSheet-content`             | Scrollable sheet body with component-owned children.                     |
| `actions`             | `md3e-BottomSheet-actions`             | Present when actions exists.                                             |
| `trigger`             | `md3e-BottomSheet-trigger`             | Actual Base UI trigger button when the trigger element exists.           |
| `modal`               | `md3e-BottomSheet-modal`               | Modal root/portal, viewport and paper, from `variant="modal"`.           |
| `standard`            | `md3e-BottomSheet-standard`            | Standard root/docked, portal, viewport and paper.                        |

Open, starting/ending, hidden and swiping states remain Base UI/native CSS inputs; there is no
mirrored open class or new state observer. Compatibility data markers remain available, but are
not the structural customization API. Close button sizing, hit target, ripple and focus presentation
remain owned by IconButton; the close icon is the existing decorative SVG.

During a modal swipe, the `paper` slot follows the pointer directly. On accepted release it
transitions from that position to the dismissal edge, even when Base UI briefly reports both
swiping and ending states. Reduced motion still skips the transition.

### Component tokens and scope

Every token is consumed with `var()` at its target; no public default is written inline or on
descendants. More specific standard shape falls back to general shape before its original default.
Dimensions need CSS units; unitless z-index, font weight and opacity remain unitless.

| Token key                         | CSS custom property                                          | Target and unchanged fallback                                                                      |
| --------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `zIndex`                          | `--md-comp-bottom-sheet-z-index`                             | Modal portal stacking level; `1400`.                                                               |
| `backdropColor`                   | `--md-comp-bottom-sheet-backdrop-color`                      | Modal scrim; `color-mix(in srgb, scrim 32%, transparent)` using the system scrim role.             |
| `width`                           | `--md-comp-bottom-sheet-width`                               | Paper inline size; `100%`, or `calc(100% - 112px)` for modal viewports at least 641px wide.        |
| `maxHeight`                       | `--md-comp-bottom-sheet-max-height`                          | Paper block-size cap; `calc(100dvh - 72px)`, desktop modal `calc(100dvh - 56px)`, standard `none`. |
| `borderRadius`                    | `--md-comp-bottom-sheet-border-radius`                       | Modal top corners; system extra-large corner (`28px`); general standard shape override.            |
| `standardBorderRadius`            | `--md-comp-bottom-sheet-standard-border-radius`              | Standard paper corners; general `borderRadius`, then system large corner (`16px`).                 |
| `containerColor`                  | `--md-comp-bottom-sheet-container-color`                     | Paper fill; system `surfaceContainerLow`.                                                          |
| `color`                           | `--md-comp-bottom-sheet-color`                               | Inherited paper foreground; system `onSurface`.                                                    |
| `fontFamily`                      | `--md-comp-bottom-sheet-font-family`                         | Paper typography; system `bodyLarge` font family.                                                  |
| `fontSize`                        | `--md-comp-bottom-sheet-font-size`                           | Paper typography; system `bodyLarge` size.                                                         |
| `lineHeight`                      | `--md-comp-bottom-sheet-line-height`                         | Paper typography; system `bodyLarge` line height.                                                  |
| `fontWeight`                      | `--md-comp-bottom-sheet-font-weight`                         | Paper typography; system `bodyLarge` weight.                                                       |
| `letterSpacing`                   | `--md-comp-bottom-sheet-letter-spacing`                      | Paper typography; system `bodyLarge` tracking.                                                     |
| `dragHandleHeight`                | `--md-comp-bottom-sheet-drag-handle-height`                  | Decorative handle region height; `48px`.                                                           |
| `dragHandleIndicatorWidth`        | `--md-comp-bottom-sheet-drag-handle-indicator-width`         | Indicator inline size; `32px`.                                                                     |
| `dragHandleIndicatorHeight`       | `--md-comp-bottom-sheet-drag-handle-indicator-height`        | Indicator block size; `4px`.                                                                       |
| `dragHandleIndicatorBorderRadius` | `--md-comp-bottom-sheet-drag-handle-indicator-border-radius` | Indicator corners; `2px`.                                                                          |
| `dragHandleIndicatorColor`        | `--md-comp-bottom-sheet-drag-handle-indicator-color`         | Indicator fill; system `onSurfaceVariant`.                                                         |
| `dragHandleIndicatorOpacity`      | `--md-comp-bottom-sheet-drag-handle-indicator-opacity`       | Indicator opacity; `0.4`.                                                                          |
| `headerGap`                       | `--md-comp-bottom-sheet-header-gap`                          | Header row spacing; `12px`.                                                                        |
| `headerPadding`                   | `--md-comp-bottom-sheet-header-padding`                      | Header padding; `16px 24px 0`.                                                                     |
| `contentPadding`                  | `--md-comp-bottom-sheet-content-padding`                     | Scrollable body padding; `24px`.                                                                   |
| `actionsGap`                      | `--md-comp-bottom-sheet-actions-gap`                         | Action spacing; `8px`.                                                                             |
| `actionsPadding`                  | `--md-comp-bottom-sheet-actions-padding`                     | Action padding; `16px 24px 24px`.                                                                  |

Tokens inherit through the **physical DOM**. In modal mode `root` and `portal` are the same node:
put shared paper/backdrop tokens there or on the actual portal container/theme ancestor. Putting
tokens only on the trigger or an unrelated surrounding element does not make them cross a portal.
The existing default host is the nearest theme/portal scope, or the document body; an explicit
`container` changes that DOM ancestry. In standard mode the paper portal mounts inside the existing
inline `root`/`docked` host, so its descendants inherit that host's tokens. A paper-only token does
not style its sibling backdrop. Local part tokens may instead be set on the actual part's native
`slotProps.*.style` or class. The library never reads or copies computed public tokens.

Forced colors continues to use Canvas/CanvasText rather than custom surface colors. Reduced motion,
the private clamped swipe offset, safe-area padding, focus management and standard no-transform
layout are unchanged. Standard mode has no backdrop or independent z-index styling target.
<!-- customization-contract:end -->
