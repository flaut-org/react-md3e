# Dialog slots

`slots` replaces DOM elements while Base UI handles focus, dismissal, registration, and mounting.
Each `slotProps` entry accepts native `div` attributes or a callback that receives `DialogOwnerState`.
The state includes the resolved values of `fullScreen`, `fullWidth`, `scroll`, `keepMounted`, `disableEscapeKeyDown`, and `role`.

| MUI name  | This library's target               | Props / compatibility                              |
| --------- | ----------------------------------- | -------------------------------------------------- |
| root      | Base UI portal's actual element     | Native div props, className, style, ref and events |
| backdrop  | Base UI backdrop                    | Native div props, className, style, ref and events |
| container | Base UI positioning/scroll viewport | Native div props, className, style, ref and events |
| paper     | Base UI popup surface               | Native div props, className, style, ref and events |

Dialog is controlled. The examples use the boolean `isOpen` and a `handleClose` callback that sets it to `false`.

```tsx
<Dialog
  open={isOpen}
  onClose={handleClose}
  slots={{ paper: ForwardingPaper }}
  slotProps={{
    root: { 'data-testid': 'dialog-root' },
    backdrop: { className: 'collection-scrim' },
    container: { 'data-testid': 'dialog-container' },
    paper: (ownerState) => ({
      'aria-label': 'Collection settings',
      'data-open': ownerState.open,
      'className': ownerState.fullScreen ? 'task-dialog' : 'prompt-dialog',
    }),
  }}
>
  {children}
</Dialog>
```

Replacements must accept and forward the default element's props, children and ref to the actual
element. Native props remain typed for a div even when replacing a slot. Compiled classes merge
with consumer classes; style values from the corresponding slot take precedence. Native attributes,
className, style, events and ref belong to the corresponding slot rather than the component's top
level. To preserve the destination when migrating this package's earlier Dialog API, move its
top-level DOM props into `slotProps.paper`, including aria-label/aria-labelledby/aria-describedby.
Use `slotProps.root` for MUI root targeting. Unlike MUI, this component exposes only its own props at
the top level; native modal-root and popup-surface props have explicit destinations.

The component owns modal role, aria-modal, layout state and required MD3 data markers. Root direction
inherits to the popup unless overridden by container/paper direction. Consumer callbacks never
replace the controlled open state or the Base UI focus/dismissal implementation.

In paper and full-screen layouts, `paper` scrolls vertically when the title, actions and
one line of body text cannot fit together. Keep the default height cap and vertical overflow
on this slot to preserve keyboard and pointer access to both ends of the dialog.

## Compatibility limits

MUI exposes a `transition` component with a React Transition Group lifecycle. Here Base UI owns
presence/unmounting and the existing extracted CSS independently transitions both backdrop and
popup. A compatible replacement requires an explicit lifecycle adapter; accepting an inert slot
would falsely promise control over those transitions. `transition` is therefore not exposed.
Motion stays controlled by the existing CSS/theme contract, including reduced motion.

`paper` is this library's native MD3 surface, not MUI Paper. Its slot props do not implement MUI's
runtime `sx`, elevation number scale, component-theme overrides or Emotion styling. Customize
native style/className or supply a forwarding component. No additional wrappers, styles or client
boundaries are introduced when slots are omitted. There is no promise of `.Mui*` selectors or
MUI's internal DOM structure. Existing `fullScreen`/`maxWidth`/focus/close-reason adaptations remain
documented in [Dialog](../components/dialog.md).

## Sources and adaptations

The 2026-12-02 review used these sources:

- [MUI Dialog API](https://mui.com/material-ui/api/dialog/), documentation identifies Material UI v9.6.0.
- [MUI Dialog implementation](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Dialog/Dialog.js),
  `master` as of the review date. No upstream source was copied.
- [MUI structure and slot-prop conventions](https://mui.com/material-ui/customization/overriding-component-structure/).
- [WAI-ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component tokens,
plain readonly exports and ordinary application-class precedence. Import `dialogClasses`,
`DialogClassKey`, `dialogTokens` and `DialogTokenKey` from `/dialog` or the package root.

| Key                                                                                   | Stable class              | Target and purpose                                                                                                       |
| ------------------------------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `root`                                                                                | `md3e-Dialog-root`        | Actual Base UI portal div; owns portal stacking and inherited slot tokens                                                |
| `backdrop`                                                                            | `md3e-Dialog-backdrop`    | Actual Base UI backdrop div; scrim and primitive-owned opacity transition                                                |
| `container`                                                                           | `md3e-Dialog-container`   | Actual Base UI viewport div; positioning, gutters and scroll viewport                                                    |
| `paper`                                                                               | `md3e-Dialog-paper`       | Actual Base UI popup div; modal semantics, surface, sizing and motion                                                    |
| `fullScreen`                                                                          | `md3e-Dialog-fullScreen`  | Container and paper when `fullScreen=true`                                                                               |
| `fullWidth`                                                                           | `md3e-Dialog-fullWidth`   | Paper when `fullWidth=true`                                                                                              |
| `scrollPaper`                                                                         | `md3e-Dialog-scrollPaper` | Container and paper with effective paper scrolling (including all full-screen dialogs)                                   |
| `scrollBody`                                                                          | `md3e-Dialog-scrollBody`  | Container and paper with effective body scrolling                                                                        |
| `maxWidthXs`, `maxWidthSm`, `maxWidthMd`, `maxWidthLg`, `maxWidthXl`, `maxWidthFalse` | `md3e-Dialog-<key>`       | Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |

Classes merge with private compiled classes and consumer `slotProps` classes, including forwarding
or registered-library slot replacements. There is no Dialog-owned trigger: the consumer controls
`open` and supplies its own opener. Browser/primitive-owned `hidden`, starting/ending transition
attributes, focus and dismissal remain native CSS/behavior inputs, not synchronized public state.
Compatibility data markers remain but are not library structural selectors.

The backdrop stops intercepting pointer input when controlled `open` becomes false, including
while its fade and the paper's longer exit are still mounted and when `keepMounted` retains it.
Base UI's closed-state attribute drives this CSS behavior; opening/starting styles do not disable
the scrim, and a vetoed close request with `open=true` keeps it interactive. Each nested backdrop
follows its own dialog state, so closing a child does not release the still-open parent's scrim.

Each nested Dialog renders its own `backdrop` slot with the same public class and token contract,
above the parent surface and below the child surface. This intentionally adapts Base UI's default
suppression of nested backdrops to preserve Material modal scrim separation. Outside mouse presses
do not blur the current field before the consumer accepts or vetoes the controlled close request.

### Component tokens

Each value is a plain CSS custom-property name. The table gives the exact existing fallback role or
literal; all defaults are consumed at the real CSS property with `var()` rather than assigned as
public custom properties. Dimensions require CSS units. Typography falls back to the documented
theme bodyMedium values, including their existing literal fallback outside a theme.

| Token key                | CSS custom property                          | Consumed target/property and fallback                                                                                                                  |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `zIndex`                 | `--md-comp-dialog-z-index`                   | Portal z-index; `1300`                                                                                                                                 |
| `backdropColor`          | `--md-comp-dialog-backdrop-color`            | Backdrop background; scrim color mixed at `32%` with transparent                                                                                       |
| `viewportPadding`        | `--md-comp-dialog-viewport-padding`          | Container padding; `clamp(24px, calc(24px + 100vi - var(--md-breakpoint-sm, 600px)), 56px)` for basic, `0` full-screen                                 |
| `minWidth`               | `--md-comp-dialog-min-width`                 | Paper desired minimum; `280px`, still bounded by cap and available width                                                                               |
| `maxWidth`               | `--md-comp-dialog-max-width`                 | Paper width cap; `560px` omitted, named theme breakpoint for explicit cap (`xs`: `max(444px, breakpoint-xs)`), `100%` for `false`; ignored full-screen |
| `width`                  | `--md-comp-dialog-width`                     | Paper inline-size; `fit-content`, or `100%` with fullWidth/fullScreen; always bounded by applicable max-inline-size                                    |
| `maxHeight`              | `--md-comp-dialog-max-height`                | Paper max-block-size; `100%`, or `none` for body scrolling; full-screen restores `100%`                                                                |
| `borderRadius`           | `--md-comp-dialog-border-radius`             | Paper radius; theme extraLarge corner (`28px`), or `0` full-screen                                                                                     |
| `containerColor`         | `--md-comp-dialog-container-color`           | Paper background; theme surfaceContainerHigh                                                                                                           |
| `color`                  | `--md-comp-dialog-color`                     | Paper inherited text color; theme onSurface; independently styled public leaves own their color controls                                               |
| `boxShadow`              | `--md-comp-dialog-box-shadow`                | Paper level-3 shadow: `0 1px 3px` shadow at 30%, `0 4px 8px 3px` shadow at 15%; `none` full-screen                                                     |
| `fontFamily`             | `--md-comp-dialog-font-family`               | Paper font-family; bodyMedium font                                                                                                                     |
| `fontSize`               | `--md-comp-dialog-font-size`                 | Paper font-size; bodyMedium size                                                                                                                       |
| `lineHeight`             | `--md-comp-dialog-line-height`               | Paper line-height; bodyMedium line height                                                                                                              |
| `fontWeight`             | `--md-comp-dialog-font-weight`               | Paper font-weight; bodyMedium weight                                                                                                                   |
| `letterSpacing`          | `--md-comp-dialog-letter-spacing`            | Paper letter-spacing; bodyMedium tracking                                                                                                              |
| `fullScreenBorderRadius` | `--md-comp-dialog-full-screen-border-radius` | Full-screen paper radius; general borderRadius token, then `0`                                                                                         |
| `fullScreenBoxShadow`    | `--md-comp-dialog-full-screen-box-shadow`    | Full-screen paper shadow; general boxShadow token, then `none`                                                                                         |

Paper typography affects direct/inheriting application content, not independently styled title,
content, description or action parts. Their own class/token maps are separate public APIs. The
named cap uses a private calculation variable; it does not redeclare or shadow public `maxWidth`.
General shape/shadow controls remain effective full-screen unless their specific control is set.

### Physical portal inheritance

Set coupled tokens on a physical shared theme/portal ancestor or `slotProps.root.style/className`;
paper-specific controls can live on `slotProps.paper`. A trigger/hidden-anchor ancestor is not
necessarily the portal's DOM ancestor. A custom `container` chooses the actual inheritance scope.
Paper tokens cannot affect the sibling backdrop; place scrim controls on portal/root/host/backdrop.
The library does not read, copy or inject computed token values across these boundaries.

```tsx
<Dialog
  open={isOpen}
  onClose={handleClose}
  slotProps={{
    root: { style: { [dialogTokens.backdropColor]: 'rgb(0 0 0 / 45%)' } },
    paper: {
      'aria-label': 'Booking details',
      'className': 'booking-dialog',
      'style': { [dialogTokens.borderRadius]: '20px' },
    },
  }}
>
  {children}
</Dialog>
```

An ordinary `.booking-dialog { background: peachpuff; }` in `app` or unlayered CSS overrides settled
library presentation regardless of stylesheet arrival order. Library transitions, reduced motion,
forced colors, focus behavior and default presentation remain as documented in the design guide.
<!-- customization-contract:end -->
