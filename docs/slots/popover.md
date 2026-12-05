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
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `popoverClasses` from the component's public entry or the package root.

| Key          | Stable class              | Target and purpose                                                                                                                                                              |
| ------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`       | `md3e-Popover-root`       | Actual theme-inheriting Base UI portal.                                                                                                                                         |
| `paper`      | `md3e-Popover-paper`      | Actual Base UI popup and the target for previous top-level native props.                                                                                                        |
| `backdrop`   | `md3e-Popover-backdrop`   | Real Base UI backdrop, mounted only when a replacement or slot props are supplied. Defaults to a transparent fixed viewport overlay; native events and styles are configurable. |
| `positioner` | `md3e-Popover-positioner` | Existing Base UI positioned wrapper; an extension for this anatomy.                                                                                                             |
| `dismiss`    | `md3e-Popover-dismiss`    | Existing visually hidden modal fallback close control; present only with modal.                                                                                                 |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
