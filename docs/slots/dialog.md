# Dialog slots

Official sources accessed 2026-12-02:

- [MUI Dialog API](https://mui.com/material-ui/api/dialog/), documentation identifies Material UI v9.6.0.
- [MUI Dialog implementation](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Dialog/Dialog.js),
  current `master`; no upstream source was copied.
- [MUI structure and slot-prop conventions](https://mui.com/material-ui/customization/overriding-component-structure/).
- [WAI-ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

`slots` replaces actual DOM parts through Base UI's render composition. The primitive stays mounted
and retains its focus, dismissal, registration and presence behavior. `slotProps` accepts native
div props or a callback receiving `DialogOwnerState`. The callback state includes public props and
normalized fullScreen, fullWidth, scroll, keepMounted, disableEscapeKeyDown and role defaults.

| MUI name  | This library's target               | Props / compatibility                              |
| --------- | ----------------------------------- | -------------------------------------------------- |
| root      | Base UI portal's actual element     | Native div props, className, style, ref and events |
| backdrop  | Base UI backdrop                    | Native div props, className, style, ref and events |
| container | Base UI positioning/scroll viewport | Native div props, className, style, ref and events |
| paper     | Base UI popup surface               | Native div props, className, style, ref and events |

```tsx
<Dialog
  open={open}
  onClose={close}
  slots={{ paper: ForwardingPaper }}
  slotProps={{
    root: { 'data-testid': 'dialog-root' },
    backdrop: { className: 'collection-scrim' },
    container: { 'data-testid': 'dialog-container' },
    paper: (ownerState) => ({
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

## Deliberate compatibility limits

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
