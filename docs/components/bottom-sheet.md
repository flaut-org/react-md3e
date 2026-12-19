# BottomSheet

See the [slot contract](../slots/bottom-sheet.md) for existing replacement parts, native prop
routing and Material UI Drawer adaptations. Panel naming and native attributes use `slotProps.paper`.

MD3 BottomSheet on [Base UI Drawer](https://base-ui.com/react/components/drawer), exported from the
root and `/bottom-sheet`. BottomSheet and SideSheet share a private Sheet implementation for behavior.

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

An accessible name (`aria-label` or `aria-labelledby`) is required. `variant` is `modal` (default)
or `standard`. Modal sheets use a scrim, dialog semantics, focus containment and restoration,
scroll locking, outside/Escape dismissal, and swipe-to-dismiss. Standard sheets use complementary
semantics, stay in layout, and allow outside interaction without dismissing or trapping focus.

`open`/`defaultOpen`, `trigger`, `onOpenChange(open,event)`, `onOpenChangeComplete(open)`, and
`onClose(event,reason)` are supported. Close reasons: escapeKeyDown, backdropClick, closeButtonClick,
swipe, focusOut, programmatic. Returning false or newly preventing an event cancels the request.
A controlled parent must update open. `disableEscapeKeyDown`/`disableSwipe` opt out of those gestures.
A child interactive area can carry `data-base-ui-swipe-ignore=""` to keep its own pointer behavior.

`header`, `actions`, and children compose content. `showCloseButton` defaults true; localize it via
`closeText`. `keepMounted` preserves form state. `container` accepts an element or element-returning
callback. `initialFocus`/`finalFocus` accept booleans or HTMLElement refs. Native div props/ref apply
to the panel. Custom trigger components must forward props/ref.

`showDragHandle` defaults true. The decorative handle is 32×4px in a 48px region. The panel uses
28px top corners, full compact width, a 72px top clearance, and 56px margins above 640px.
Its content scrolls independently. The modal `viewport` clips without scrolling so initial focus
cannot move the entering panel away from the bottom edge. Keep scrolling on `content`, not on
`viewport`, when customizing slots. Base UI keyboard handling is scoped inside the Drawer root.

Surfaces use theme roles surfaceContainerLow/onSurface. Portals inherit the nearest CSS theme scope.
Triggers render on the server; both modal and standard panel bodies mount through Base UI Portal
after hydration. This is a behavior boundary, with all appearance CSS compiled at build time.
An extracted, registered private offset follows Base UI swipe geometry and uses the same spring
curve as other library motion. The transform clamps inward offset after interpolation, keeping the
anchoring edge covered while allowing outward entry/exit travel and swipe-release motion;
reduced motion disables transitions and forced colors retains contrast. Nested panels and
Autocomplete compose without closing their parent on the first Escape.

Reference: [MD3 BottomSheet specs](https://m3.material.io/components/bottom-sheets/specs).
Snap points, swipe-to-open regions and native platform parity are outside this initial API.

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

| Key                               | CSS custom property                                          | Target, state or fallback                                                                          |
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

<!-- customization-contract:end -->
