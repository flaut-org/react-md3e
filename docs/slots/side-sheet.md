# SideSheet slots

Reviewed 2026-12-03 against the official MUI Material v9.6.0
[Drawer API](https://mui.com/material-ui/api/drawer/),
[Dialog API](https://mui.com/material-ui/api/dialog/) and
[structure customization guide](https://mui.com/material-ui/customization/overriding-component-structure/).
The actual [Base UI Drawer primitives](https://base-ui.com/react/components/drawer)
(documentation version 1.9.0 at access) retain interaction ownership. HTML direction inheritance was
checked against the [native `dir` documentation](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir).
No MUI source was copied.

## Own props and native props

SideSheet declares `children`, `anchor`, `open`, `defaultOpen`, `trigger`, `onOpenChange`, `onClose`,
`onOpenChangeComplete`, `variant`, `header`, `actions`, `keepMounted`, `disableEscapeKeyDown`,
`disableSwipe`, `showCloseButton`, `closeText`, `container`, `initialFocus`, `finalFocus`, `slots` and
`slotProps`. It does not inherit generic HTML attributes or events.

The default native target is `slotProps.paper`. The panel's id, direction, ref, class, styles, ARIA
and native events move there. `slotProps.paper` is required and must provide a nonempty `aria-label`
or `aria-labelledby`, directly or from a callback. Blank or missing names fail explicitly.
Role, modal state, internal data markers and children remain component-owned: modal paper is a
dialog; standard paper is a complementary region.

```tsx
<SideSheet
  anchor="end"
  open={open}
  onOpenChange={setOpen}
  header="Options"
  slotProps={{
    paper: { 'aria-label': 'Options', 'dir': 'rtl', 'ref': panelRef },
    closeButton: { 'aria-label': 'Close options' },
    content: { 'data-testid': 'option-controls' },
  }}
>
  {optionControls}
</SideSheet>
```

## Actual parts

| Name            | Existing default node / primitive               | Availability and compatibility                                 |
| --------------- | ----------------------------------------------- | -------------------------------------------------------------- |
| `root`          | Modal Portal div; standard outer host div       | MUI root convention adapted to the existing Base UI host.      |
| `docked`        | Standard outer host div                         | Standard-only alias of `root`, using MUI's name.               |
| `portal`        | Base UI Portal div                              | Modal root alias; separate inner portal host in standard.      |
| `backdrop`      | Base UI Backdrop div                            | Modal scrim; MUI name retained.                                |
| `viewport`      | Base UI Viewport div                            | Existing positioning and gesture container.                    |
| `paper`         | Base UI Popup div                               | Named panel; MUI convention without a dependency on MUI Paper. |
| `header`        | Header-row div                                  | Present when header content or a close button exists.          |
| `headerContent` | Header-content div                              | Present with the header row; empty in a close-only row.        |
| `closeButton`   | IconButton's native button inside Base UI Close | Present when `showCloseButton` is true.                        |
| `closeIcon`     | Decorative svg                                  | Existing glyph with protected hidden/focus semantics.          |
| `content`       | Base UI Content div                             | Scrollable sheet body with component-owned children.           |
| `actions`       | Actions div                                     | Present when `actions` exists.                                 |

All twelve parts support replacements through `slots` and native props through `slotProps`.
`closeButton` selects IconButton's actual native root. The primitive, hit target, focus/ripple
hosts and glyph sizing remain in place for an intrinsic or forwarding replacement; the close
action retains `type="button"`. `closeIcon` replaces its decorative SVG host.
`slotProps.trigger` decorates the actual Base UI Trigger button; the own `trigger` React element
selects its replacement. There is no inert `slots.trigger` entry. The shared bridge routes native
props and refs into this package's own-only Button when it is supplied as a trigger.

Modal `root`/`portal` and standard `root`/`docked` each name one existing node. Both native prop bags
compose, preserving classes, styles, handlers and refs; the specific alias wins ordinary attribute
conflicts. Different replacements for two names of one node throw. Inactive or absent anatomy does
not create extra wrappers. SideSheet has no BottomSheet drag handle, so it exposes neither handle
slot nor handle option.

Each configured callback resolves once per render with normalized `open`, `variant`, logical
`anchor`, `keepMounted`, dismissal/close flags, `closeText`, `header`, `actions` and `children`.
Accepted uncontrolled changes update `open` after dismissal vetoes; controlled `open` remains
authoritative. The public `SideSheetOwnerState` deliberately has no provisional physical `edge`:
that value depends on direction returned by the native callbacks themselves.

Custom components must forward native props and refs to compatible actual elements. Registered
own-only package components use the shared native-prop bridge. Alias refs retain React 19 cleanup;
consumer handlers compose before primitive handlers, with `preventDefault()` retaining its veto.
Children and `dangerouslySetInnerHTML` are excluded from native slot props.

## Logical placement and adaptations

The existing `anchor="start" | "end"` remains logical, unlike MUI Drawer's physical anchor names.
Direction is resolved after callbacks: paper, viewport, portal, root/docked, trigger, then inherited
scope. Modal portal and root are the same merged node. In standard anatomy the separate inner portal
is closer to the panel, so its explicit `dir` wins over the outer host's. The resolved direction sets
one physical edge for Base UI's swipe direction, viewport positioning and paper data markers:
`end` is right in LTR and left in RTL; `start` reverses that mapping.

MUI Drawer exposes `root`, `docked`, `paper`, `backdrop` and a React Transition Group `transition`.
SideSheet exposes those first four applicable names and its existing additional anatomy. Extracted
CSS and Base UI own motion and lifecycle, so no inert RTG transition, MUI Modal/Paper prop bags,
persistent/permanent variant aliases or new swipe-to-open feature were added. The Dialog API was
consulted for naming; it does not create a new dialog-container node or promise MUI's internal DOM.

Default hosts, styles, client boundaries, close/dismissal callbacks, focus defaults, measured swipe
payloads and mounted-hidden behavior remain in place. Modal content mounts after hydration. Standard
content retains its existing outer host and inner portal/viewport without a scrim or modal focus trap.

## Verification boundaries

Source type checks and six source runtime/SSR tests cover trigger bridging, native routing,
root aliases/conflicts, callback counts, logical placement and native direction priority, naming,
protected paper semantics and measured custom render payloads. The six BottomSheet source tests were
rerun after the narrow shared Sheet changes. A pre-fix standard root/inner-portal conflict reproduced
the wrong direction; the added regression passes with closest-node priority.

These tests stub style modules to class strings and do not establish rendered CSS, browser focus,
pointer dragging, hydration or intermediate motion geometry. Built distribution checks, real-browser
normal/reduced-motion geometry, image inspection and independent UI QA are coordinated by the parent
migration; their unexecuted portions remain UNVERIFIED. Evidence and the dated initial invariant
inventory are under `test-results/ui-review/all-slots-2026-12-02/side-sheet/`. No baselines were updated
or approved, and Figma parity is not claimed.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `sideSheetClasses` / `SideSheetClassKey` and
`sideSheetTokens` / `SideSheetTokenKey` from `/side-sheet` or the package root. The maps are plain
readonly constants; no styling runtime or generated-hash knowledge is required.

| Key             | Stable class                   | Target and purpose                                             |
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

Classes merge with native slot classes for default hosts, intrinsic replacements and compatible
forwarding components. `root`/`portal` in modal mode and `root`/`docked` in standard mode are aliases
on one node, not extra wrappers. Optional/absent anatomy has no phantom class target. `left`/`right`
reflect resolved native direction after callbacks, not merely the logical anchor prop. No `open`,
focus or dragging class is synthesized: native hidden/ARIA, browser focus and Base UI lifecycle/
gesture states remain CSS inputs. Existing diagnostic attributes remain compatible.

During a modal swipe, the `paper` slot follows the pointer directly. On accepted release it
transitions from that position to the dismissal edge, even when Base UI briefly reports both
swiping and ending states. Reduced motion still skips the transition.

### Tokens and fallbacks

All values below are consumed through CSS `var()` fallbacks, never public inline or descendant
defaults. General controls work in both variants; a specific standard shape falls back through the
general shape. Dimensions need CSS units. `headerContent` has only minimum-width layout; the close
control delegates its visual skin, target, state, ripple and glyph sizing to IconButton and its own
tokens. SideSheet supplies its existing trailing close-control offset without changing those owners.

| Key                    | Public custom property                        | Target and exact fallback                                                             |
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

### Scope and ordinary classes

Tokens follow physical DOM inheritance. Modal `root` and `portal` name the same portal host: tokens
there reach its backdrop, viewport, paper and descendants. Standard `root`/`docked` contains the
separate inline portal, so tokens there reach its paper and parts; there is no standard backdrop.
Paper-local tokens reach paper and its descendants, not the ancestor portal's stacking or sibling
scrim. Inherited theme/container tokens work when that element actually contains the portal; a
custom `container` changes that ancestry. Tokens on the unrelated trigger or an inline wrapper that
does not contain a modal portal do not cross the portal boundary. No computed-style copying occurs.

```tsx
<SideSheet
  trigger={<Button>Options</Button>}
  slotProps={{
    root: { style: { [sideSheetTokens.width]: '320px' } },
    paper: { 'aria-label': 'Options', 'className': 'options-paper' },
    content: { className: 'options-content' },
  }}
>
  {controls}
</SideSheet>
```

An ordinary app class on `paper` or a descendant stable class can override its presentation in
`@layer app` (declare `@layer reset, md3e, app` first) or unlayered CSS, before or after library CSS.
No repeated selectors or important declarations are needed. Motion, mounted-hidden behavior,
viewport clipping, scrolling, focus, gesture dismissal, RTL and forced-color safeguards remain
owned by the existing component and primitive; meaningful design tokens do not expose their
private animation/measurement variables.
<!-- customization-contract:end -->
