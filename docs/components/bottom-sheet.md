# BottomSheet

`BottomSheet` displays a panel at the bottom edge. Import it from the package root or
`/bottom-sheet`. Both sheet variants use [Base UI Drawer](https://base-ui.com/react/components/drawer).

```tsx
<BottomSheet
  trigger={<Button>Passengers</Button>}
  slotProps={{
    paper: {
      'aria-label': 'Passengers',
    },
  }}
>
  <Typography>Passenger controls</Typography>
</BottomSheet>
```

## Visibility and dismissal

Give the panel an `aria-label` or `aria-labelledby` in `slotProps.paper`. Pass native panel attributes
and the ref through the same slot. See [BottomSheet slots](../slots/bottom-sheet.md) for other parts.

`variant="modal"` (default) uses a scrim, dialog semantics, and scroll locking. It traps focus
and restores it on close. Press Escape, click outside, or swipe to dismiss the panel.
`variant="standard"` stays in the layout as a complementary region. It allows outside interaction
without closing or trapping focus.

Use `open` to control visibility or `defaultOpen` to set the initial state. Custom triggers must
forward native props and the ref. The callbacks run in this order for a close request:

1. `onClose(event, reason)` reports `escapeKeyDown`, `backdropClick`, `closeButtonClick`, `swipe`,
   `focusOut`, or `programmatic`.
2. `onOpenChange(open, event)` reports the requested state. For a controlled sheet, update `open` here.
3. `onOpenChangeComplete(open)` reports the completed transition.

Either of the first two callbacks can cancel the request by returning `false` or preventing a
previously unprevented event. Use `disableEscapeKeyDown` or `disableSwipe` to disable a gesture.
Set `data-base-ui-swipe-ignore=""` on an interactive child to keep its pointer behavior.

## Content and layout

Supply `header`, `children`, and `actions`. The close button appears by default. Set
`showCloseButton={false}` to hide it or `closeText` to localize it. Use `keepMounted` to preserve
form state. `initialFocus` and `finalFocus` accept booleans or refs to an `HTMLElement`.

`showDragHandle` defaults true. The decorative handle is 32×4px in a 48px region. The modal panel
shares 28px top corners with the standard sheet. On compact screens it fills the viewport width and leaves at least 72px above it.
At viewport widths of 641px and above, the panel stays centered and grows to at most 640px.
It leaves at least 56px above it and on each side. Set `bottomSheetTokens.width` on the paper or a
portal ancestor to override the default width.

Its content scrolls independently. The modal `viewport` clips without scrolling so initial focus
cannot move the entering panel away from the bottom edge. Keep the positioning `viewport`
non-scrollable when you customize the slots. Base UI handles keyboard input inside the Drawer root.

If the handle, header, actions and one line of text cannot fit together, the modal `paper` also
scrolls. Scroll over the header or press End with the close button focused to reach the last action.

## Portals and motion

The server renders the trigger. The panel mounts after hydration and uses the theme's
`surfaceContainerLow` and `onSurface` roles. A modal portal inherits the nearest CSS theme by default.
Use `container` to supply a host element or a function that returns one. A standard sheet uses its
own inline host.

The panel follows the swipe and uses the shared spring on release. It stays attached to the screen
edge during entry, exit, and a swipe that reverses past its starting point. Reduced motion disables
transitions. Forced colors preserve contrast. When a nested panel or Autocomplete is open, the first
Escape closes the nested control without closing the parent.

Reference: [MD3 BottomSheet specs](https://m3.material.io/components/bottom-sheets/specs).
Snap points, swipe-to-open regions and native platform parity are outside the API.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### BottomSheet

Export: `bottomSheetClasses`. [Authoritative slot and class contract](../slots/bottom-sheet.md).

| Key                   | Stable class                           | Target, state or fallback                                                |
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

Export: `bottomSheetTokens`.

| Key                               | CSS custom property                                          | Target, state or fallback                                                                            |
| --------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `zIndex`                          | `--md-comp-bottom-sheet-z-index`                             | Modal portal stacking level; `1400`.                                                                 |
| `backdropColor`                   | `--md-comp-bottom-sheet-backdrop-color`                      | Modal scrim; `color-mix(in srgb, scrim 32%, transparent)` using the system scrim role.               |
| `width`                           | `--md-comp-bottom-sheet-width`                               | Paper inline size: `100%`. For modals at 641px and wider: `min(640px, 100% - 112px)`.                |
| `maxHeight`                       | `--md-comp-bottom-sheet-max-height`                          | Paper block-size cap; `calc(100dvh - 72px)`, desktop modal `calc(100dvh - 56px)`, standard `none`.   |
| `borderRadius`                    | `--md-comp-bottom-sheet-border-radius`                       | Modal top corners; system extra-large corner (`28px`); general standard shape override.              |
| `standardBorderRadius`            | `--md-comp-bottom-sheet-standard-border-radius`              | Standard paper corners. Falls back to `borderRadius`, then 28px at the top and 16px at the bottom.   |
| `containerColor`                  | `--md-comp-bottom-sheet-container-color`                     | Paper fill; system `surfaceContainerLow`.                                                            |
| `color`                           | `--md-comp-bottom-sheet-color`                               | Inherited paper foreground; system `onSurface`.                                                      |
| `fontFamily`                      | `--md-comp-bottom-sheet-font-family`                         | Paper typography; system `bodyLarge` font family.                                                    |
| `fontSize`                        | `--md-comp-bottom-sheet-font-size`                           | Paper typography; system `bodyLarge` size.                                                           |
| `lineHeight`                      | `--md-comp-bottom-sheet-line-height`                         | Paper typography; system `bodyLarge` line height.                                                    |
| `fontWeight`                      | `--md-comp-bottom-sheet-font-weight`                         | Paper typography; system `bodyLarge` weight.                                                         |
| `letterSpacing`                   | `--md-comp-bottom-sheet-letter-spacing`                      | Paper typography; system `bodyLarge` tracking.                                                       |
| `dragHandleHeight`                | `--md-comp-bottom-sheet-drag-handle-height`                  | Decorative handle region height; `48px`.                                                             |
| `dragHandleIndicatorWidth`        | `--md-comp-bottom-sheet-drag-handle-indicator-width`         | Indicator inline size; `32px`.                                                                       |
| `dragHandleIndicatorHeight`       | `--md-comp-bottom-sheet-drag-handle-indicator-height`        | Indicator block size; `4px`.                                                                         |
| `dragHandleIndicatorBorderRadius` | `--md-comp-bottom-sheet-drag-handle-indicator-border-radius` | Indicator corners; `2px`.                                                                            |
| `dragHandleIndicatorColor`        | `--md-comp-bottom-sheet-drag-handle-indicator-color`         | Indicator fill; system `onSurfaceVariant`. In forced colors, the indicator uses opaque `CanvasText`. |
| `dragHandleIndicatorOpacity`      | `--md-comp-bottom-sheet-drag-handle-indicator-opacity`       | Indicator opacity; `0.4`.                                                                            |
| `headerGap`                       | `--md-comp-bottom-sheet-header-gap`                          | Header row spacing; `12px`.                                                                          |
| `headerPadding`                   | `--md-comp-bottom-sheet-header-padding`                      | Header padding; `16px 24px 0`.                                                                       |
| `contentPadding`                  | `--md-comp-bottom-sheet-content-padding`                     | Scrollable body padding; `24px`.                                                                     |
| `actionsGap`                      | `--md-comp-bottom-sheet-actions-gap`                         | Action spacing; `8px`.                                                                               |
| `actionsPadding`                  | `--md-comp-bottom-sheet-actions-padding`                     | Action padding; `16px 24px 24px`.                                                                    |

<!-- customization-contract:end -->
