# Popover slots

Accessed 2026-12-03: [Material UI Popover API](https://mui.com/material-ui/api/popover/),
[official implementation](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Popover/Popover.js)
and [Base UI Popover](https://base-ui.com/react/components/popover). MUI names its portal/modal root,
paper, backdrop and transition. This library preserves its Base UI anchored-panel implementation and
MD3 token appearance; these slot names do not promise MUI's modal DOM or positioning API.

| Slot                   | Default native target | Behavior                                                                                                                                                                        |
| ---------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`                 | `div`                 | Actual theme-inheriting Base UI portal.                                                                                                                                         |
| `paper`                | `div`                 | Actual Base UI popup and the target for previous top-level native props.                                                                                                        |
| `backdrop`             | `div`                 | Real Base UI backdrop, mounted only when a replacement or slot props are supplied. Defaults to a transparent fixed viewport overlay; native events and styles are configurable. |
| `positioner`           | `div`                 | Existing Base UI positioned wrapper; an extension for this anatomy.                                                                                                             |
| `dismiss`              | `button`              | Existing visually hidden modal fallback close control; present only with `modal`.                                                                                               |
| `trigger` (props only) | `button`              | Native props merge into the supplied `trigger` element. That element already provides trigger replacement.                                                                      |

Every part accepts a static native-prop object or a callback receiving current accepted `open`,
resolved defaults and own props. Canceled requests retain the prior open state. Slots receive no
Base UI lifecycle types, `ownerState`, or recursive slots configuration. Replacements forward native
props, children and ref; Base UI primitives retain positioning, focus, dismissal and presence.
The shared composition bridge supports this library's own-prop-only components as replacements and
Button/IconButton trigger elements.

`slotProps.paper` is required and must provide `aria-label` or `aria-labelledby`, including when
returned by a callback. Empty accessible names still throw at runtime. Dialog role and modal semantics
remain component-owned. Portal/positioner/paper classes merge with consumer classes, styles merge,
events compose, and all native refs retain attachment/cleanup. Required structural data attributes
remain protected. Native direction resolves from paper, positioner, root, trigger, then the inherited
scope, so explicit RTL still controls Base UI logical alignment.

```tsx
<Popover
  trigger={<Button>Options</Button>}
  slots={{ paper: ForwardingPanel }}
  slotProps={{
    trigger: { id: 'options-trigger' },
    paper: (state) => ({
      'aria-label': 'Options',
      'className': 'options-panel',
      'data-open': state.open,
      'ref': panelRef,
    }),
  }}
>
  <input aria-label="Booking note" />
</Popover>
```

Keep behavior props at the top level: `trigger`, `open`, `defaultOpen`, `onOpenChange`, `onClose`,
`placement`, `offset`, `collisionPadding`, `collisionStrategy`, `positionMethod`, `anchorEl`,
`container`, `initialFocus`, `finalFocus`, `disabled`, `modal`, `keepMounted`, `matchAnchorWidth`,
`disablePadding`, `disableEscapeKeyDown`, `closeText`, and `children`. Native `id`, `dir`, raw ARIA,
`className`, `style`, generic handlers and `ref` move to `slotProps.paper` or the specific actual part.
For a custom trigger identity use `slotProps.trigger.id`; Base UI owns the generated live identity
when none is supplied. An already disabled trigger remains disabled.

The optional backdrop leaves default anatomy unchanged. Supplying it opts into a full viewport
interaction layer; it can use `pointerEvents: 'none'` when only decorative. The fallback dismiss
keeps its original `closeText` content, so `slotProps.dismiss.children` is excluded. Default portal,
positioner, paper and fallback markup, theme CSS, finite transitions and reduced-motion handling stay
unchanged when replacements are omitted.

`transition` is deliberately unsupported: MUI's Grow contract coordinates entering/exited callbacks,
timeout and presence. Here Base UI and the paper's existing extracted CSS own that lifecycle. A
wrapper with DOM props would not honor it. Style the real paper's transitions instead; no inert
`transition` slot/props or new transition runtime is exposed. MUI modal inheritance, virtual anchors,
anchor/transform origin mapping, imperative actions and runtime `sx` remain outside this API.

Focused source type tests and Chromium scenarios cover nested native props, replacement anatomy,
Button trigger event/ref composition, named dialog semantics, positioning, accepted owner state,
Escape/outside dismissal, default backdrop absence and the real modal dismiss control. The isolated
browser fixture bundles source behavior in memory using existing extracted styles; it does not
establish full distributed-package, cross-browser, motion or Figma parity. Evidence and outstanding
checks live under `test-results/ui-review/all-slots-2026-12-02/popover/`.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table describes the actual native targets; aliases
share existing elements and add no wrappers.
Import `popoverClasses` / `PopoverClassKey` and `popoverTokens` / `PopoverTokenKey` from the
component's public entry or the package root. Maps are readonly literal constants.

| Key                | Stable class                    | Target and purpose                                                                                                                                                              |
| ------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Popover-root`             | Actual theme-inheriting Base UI portal.                                                                                                                                         |
| `paper`            | `md3e-Popover-paper`            | Actual Base UI popup and the target for previous top-level native props.                                                                                                        |
| `backdrop`         | `md3e-Popover-backdrop`         | Real Base UI backdrop, mounted only when a replacement or slot props are supplied. Defaults to a transparent fixed viewport overlay; native events and styles are configurable. |
| `positioner`       | `md3e-Popover-positioner`       | Existing Base UI positioned wrapper; an extension for this anatomy.                                                                                                             |
| `dismiss`          | `md3e-Popover-dismiss`          | Existing visually hidden modal fallback close control; present only with modal.                                                                                                 |
| `matchAnchorWidth` | `md3e-Popover-matchAnchorWidth` | Paper when `matchAnchorWidth` is true; changes its width fallback to the anchor width.                                                                                          |
| `noPadding`        | `md3e-Popover-noPadding`        | Paper when `disablePadding` is true; changes its padding fallback to zero.                                                                                                      |

Classes merge with consumer classes on the real Base UI native elements, including native,
forwarding and registered library-component replacements. The supplied trigger retains its own
component's class API. Browser/primitive state attributes (`hidden`, presence and instant-positioning
hints) and `:focus-visible` remain CSS inputs, not additional React state.

### Component tokens

Every name below is prefixed with `--md-comp-popover-`. Values are inherited reads, never library
declarations of public defaults. Dimensions need CSS units; font weight and z-index are unitless.

| Exported key            | CSS suffix                 | Native target and exact fallback                                                                               |
| ----------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `zIndex`                | `z-index`                  | Portal and positioner, `1400`.                                                                                 |
| `width`                 | `width`                    | Paper inline size, `320px`, or Base UI `--anchor-width` when matched.                                          |
| `maxWidth`              | `max-width`                | Paper inline cap, `560px`, still bounded by Base UI `--available-width`.                                       |
| `maxHeight`             | `max-height`               | Paper block cap, `80dvh`, still bounded by Base UI `--available-height`.                                       |
| `padding`               | `padding`                  | Paper inset, `16px`; `0px` with `disablePadding`. The token remains effective in both states.                  |
| `borderRadius`          | `border-radius`            | Paper shape, `--md-sys-shape-corner-large`, then `16px`.                                                       |
| `containerColor`        | `container-color`          | Paper background, `surfaceContainerHigh` system color and existing light/dark fallback.                        |
| `color`                 | `color`                    | Paper foreground, `onSurface` system color and existing light/dark fallback.                                   |
| `boxShadow`             | `box-shadow`               | Paper elevation, existing two-layer shadow using the `shadow` system role at 30% / 15%.                        |
| `fontFamily`            | `font-family`              | Paper `bodyLarge` font system token, then existing generated theme family.                                     |
| `fontSize`              | `font-size`                | Paper `bodyLarge` size system token, then `1rem`.                                                              |
| `lineHeight`            | `line-height`              | Paper `bodyLarge` line-height system token, then `1.5rem`.                                                     |
| `fontWeight`            | `font-weight`              | Paper `bodyLarge` weight system token, then `400`.                                                             |
| `letterSpacing`         | `letter-spacing`           | Paper `bodyLarge` tracking system token, then `0.03125rem`.                                                    |
| `backdropColor`         | `backdrop-color`           | Opt-in fixed backdrop background, `transparent`.                                                               |
| `dismissContainerColor` | `dismiss-container-color`  | Modal fallback dismiss background, `primary` system role.                                                      |
| `dismissColor`          | `dismiss-color`            | Modal fallback dismiss foreground, `onPrimary` system role.                                                    |
| `dismissBorderRadius`   | `dismiss-border-radius`    | Modal fallback dismiss shape, `--md-sys-shape-corner-full`, then `9999px`.                                     |
| `dismissFontFamily`     | `dismiss-font-family`      | Dismiss `labelLarge` font system token, then existing generated theme family.                                  |
| `dismissFontSize`       | `dismiss-font-size`        | Dismiss `labelLarge` size system token, then `0.875rem`.                                                       |
| `dismissLineHeight`     | `dismiss-line-height`      | Dismiss `labelLarge` line-height system token, then `1.25rem`.                                                 |
| `dismissFontWeight`     | `dismiss-font-weight`      | Dismiss `labelLarge` weight system token, then `500`.                                                          |
| `dismissLetterSpacing`  | `dismiss-letter-spacing`   | Dismiss `labelLarge` tracking system token, then `0.00625rem`.                                                 |
| `dismissMinHeight`      | `dismiss-min-height`       | Keyboard-focused visible dismiss minimum block size, `48px`; hidden geometry remains unchanged.                |
| `dismissPadding`        | `dismiss-padding`          | Keyboard-focused visible dismiss inset, `12px 20px`; hidden geometry remains unchanged.                        |
| `dismissFocusRingColor` | `dismiss-focus-ring-color` | Keyboard-focused dismiss outline color, `secondary` system role; existing `3px` width and `2px` offset remain. |

`width` and `padding` override both normal and prop-specific fallbacks. The available-space caps,
scrolling, transform origin, native presence and motion remain intact. Forced colors intentionally
uses system colors/boundaries for the paper and dismiss; ordinary app classes can still customize
the real parts through the `md3e` layer.

Tokens follow physical DOM inheritance: place shared overrides on the theme/container ancestor
that actually contains the portal, or on `slotProps.root` / `slotProps.paper`. A token on an
unrelated trigger or trigger-only wrapper does not cross the portal. A custom `container` inherits
its own scope. The library does not copy computed values or install public defaults on descendants.
Use slot classes for local styling; normal consumer classes override library styles without hash
selectors, specificity duplication or `!important`.
<!-- customization-contract:end -->
