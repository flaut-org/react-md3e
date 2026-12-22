# SideSheet

`SideSheet` displays a panel at the logical start or end edge. Import it from the package root or
`/side-sheet`. Both sheet variants use [Base UI Drawer](https://base-ui.com/react/components/drawer).

```tsx
<SideSheet
  trigger={<Button>Settings</Button>}
  slotProps={{
    paper: {
      'aria-label': 'Settings',
    },
  }}
>
  <Typography>Settings controls</Typography>
</SideSheet>
```

## Visibility and dismissal

Give the panel an `aria-label` or `aria-labelledby` in `slotProps.paper`. Pass native panel attributes
and the ref through the same slot. See [SideSheet slots](../slots/side-sheet.md) for other parts.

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

`anchor` is logical `end` (default) or `start`. If an ancestor's HTML `dir` changes while the sheet is closed,
the next opening uses the new direction for the panel and its physical edge.
An [explicit slot direction](../slots/side-sheet.md#logical-placement-and-adaptations) takes precedence.
Modal panels have 16px inward corners, 360px default width, a 400px maximum and a viewport-safe
width on narrow screens. The modal `viewport` clips without scrolling so initial focus cannot move
the entering panel away from its logical edge. Keep scrolling on `content`, not on `viewport`,
when customizing slots. Standard panels occupy normal document layout.

## Portals and motion

The server renders the trigger. The panel mounts after hydration and uses the theme's
`surfaceContainerLow` and `onSurface` roles. A modal portal inherits the nearest CSS theme by default.
Use `container` to supply a host element or a function that returns one. A standard sheet uses its
own inline host.

The panel follows the swipe and uses the shared spring on release. It stays attached to the screen
edge during entry, exit, and a swipe that reverses past its starting point. Reduced motion disables
transitions. Forced colors preserve contrast. When a nested panel or Autocomplete is open, the first
Escape closes the nested control without closing the parent.

Reference: [MD3 SideSheet specs](https://m3.material.io/components/side-sheets/specs).
Snap points, swipe-to-open regions and native platform parity are outside the API.

Automated accessibility checks omit Base UI's empty focus guards, which redirect Tab through the
inline portal; the standard panel's focus entry/exit is covered by keyboard tests.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### SideSheet

Export: `sideSheetClasses`. [Authoritative slot and class contract](../slots/side-sheet.md).

| Key             | Stable class                   | Target, state or fallback                                      |
| --------------- | ------------------------------ | -------------------------------------------------------------- |
| `root`          | `md3e-SideSheet-root`          | MUI root convention adapted to the existing Base UI host.      |
| `docked`        | `md3e-SideSheet-docked`        | Standard-only alias of root, using MUI's name.                 |
| `portal`        | `md3e-SideSheet-portal`        | Modal root alias; separate inner portal host in standard.      |
| `backdrop`      | `md3e-SideSheet-backdrop`      | Modal scrim; MUI name retained.                                |
| `viewport`      | `md3e-SideSheet-viewport`      | Existing positioning and gesture container.                    |
| `paper`         | `md3e-SideSheet-paper`         | Named panel; MUI convention without a dependency on MUI Paper. |
| `header`        | `md3e-SideSheet-header`        | Present when header content or a close button exists.          |
| `headerContent` | `md3e-SideSheet-headerContent` | Header-content host; may be empty in a close-only row.         |
| `closeButton`   | `md3e-SideSheet-closeButton`   | Present when showCloseButton is true.                          |
| `closeIcon`     | `md3e-SideSheet-closeIcon`     | Existing glyph with protected hidden/focus semantics.          |
| `content`       | `md3e-SideSheet-content`       | Scrollable sheet body with component-owned children.           |
| `actions`       | `md3e-SideSheet-actions`       | Present when actions exists.                                   |
| `trigger`       | `md3e-SideSheet-trigger`       | Actual Base UI Trigger native button, including a replacement. |
| `modal`         | `md3e-SideSheet-modal`         | Modal root/portal alias, viewport and paper.                   |
| `standard`      | `md3e-SideSheet-standard`      | Standard root/docked alias, inner portal, viewport and paper.  |
| `left`          | `md3e-SideSheet-left`          | Viewport and paper when the resolved physical edge is left.    |
| `right`         | `md3e-SideSheet-right`         | Viewport and paper when the resolved physical edge is right.   |

Export: `sideSheetTokens`.

| Key                    | CSS custom property                           | Target, state or fallback                                                             |
| ---------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| `zIndex`               | `--md-comp-side-sheet-z-index`                | Modal portal stacking; `1400`. Standard layout does not create a stacking context.    |
| `backdropColor`        | `--md-comp-side-sheet-backdrop-color`         | Modal scrim; system `scrim` mixed at `32%` with transparent.                          |
| `width`                | `--md-comp-side-sheet-width`                  | Paper inline size; `360px`.                                                           |
| `maxWidth`             | `--md-comp-side-sheet-max-width`              | Paper maximum inline size; modal `min(400px, calc(100vw - 16px))`, standard `100%`.   |
| `height`               | `--md-comp-side-sheet-height`                 | Paper block size; modal `100dvh`, standard `auto`.                                    |
| `maxHeight`            | `--md-comp-side-sheet-max-height`             | Paper maximum block size; modal `100dvh`, standard `none`.                            |
| `borderRadius`         | `--md-comp-side-sheet-border-radius`          | Modal inward corners and general standard shape; system large corner (`16px`).        |
| `standardBorderRadius` | `--md-comp-side-sheet-standard-border-radius` | Standard all-corner shape; general `borderRadius`, then system large corner (`16px`). |
| `containerColor`       | `--md-comp-side-sheet-container-color`        | Paper fill; system `surfaceContainerLow`.                                             |
| `color`                | `--md-comp-side-sheet-color`                  | Inherited paper foreground; system `onSurface`.                                       |
| `fontFamily`           | `--md-comp-side-sheet-font-family`            | Paper typography; system `bodyLarge` family.                                          |
| `fontSize`             | `--md-comp-side-sheet-font-size`              | Paper typography; system `bodyLarge` size.                                            |
| `lineHeight`           | `--md-comp-side-sheet-line-height`            | Paper typography; system `bodyLarge` line height.                                     |
| `fontWeight`           | `--md-comp-side-sheet-font-weight`            | Paper typography; system `bodyLarge` weight.                                          |
| `letterSpacing`        | `--md-comp-side-sheet-letter-spacing`         | Paper typography; system `bodyLarge` tracking.                                        |
| `headerGap`            | `--md-comp-side-sheet-header-gap`             | Header row gap; `12px`.                                                               |
| `headerPadding`        | `--md-comp-side-sheet-header-padding`         | Header padding; `16px 24px 0`.                                                        |
| `contentPadding`       | `--md-comp-side-sheet-content-padding`        | Scrollable body padding; `24px`.                                                      |
| `actionsGap`           | `--md-comp-side-sheet-actions-gap`            | Action spacing; `8px`.                                                                |
| `actionsPadding`       | `--md-comp-side-sheet-actions-padding`        | Action padding; `16px 24px 24px`.                                                     |

<!-- customization-contract:end -->
