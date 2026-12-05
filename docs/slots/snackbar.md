# Snackbar slots

Updated 2026-12-03. References checked against the official Material UI v9.6.0 API and Base UI 1.9.0
documentation; the installed Base UI 1.9.0 declarations confirm the native elements. No MUI source is copied.
The API-linked [Snackbar source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Snackbar/Snackbar.js)
and [SnackbarContent source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SnackbarContent/SnackbarContent.js)
were attempted but unavailable through the browsing tool; the accessible API tables establish this mapping.

- [MUI Snackbar API](https://mui.com/material-ui/api/snackbar/)
- [MUI SnackbarContent API](https://mui.com/material-ui/api/snackbar-content/)
- [MUI component structure customization](https://mui.com/material-ui/customization/overriding-component-structure/)
- [Base UI Toast](https://base-ui.com/react/components/toast)

| Slot          | Default native node   | Relationship to MUI                                                                             |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------- |
| `root`        | `div`                 | MUI's positioning container; retains the actual Base UI Toast.Viewport region.                  |
| `content`     | `div`                 | MUI's visible notification surface; retains the actual Base UI Toast.Root.                      |
| `message`     | `h2`                  | Named for the SnackbarContent message part; retains Toast.Title registration.                   |
| `action`      | `div`                 | Named for the SnackbarContent action wrapper; contains `action` and the optional close control. |
| `portal`      | `div`                 | Extension for the existing Toast.Portal node.                                                   |
| `closeButton` | IconButton's `button` | Extension for the existing named close action.                                                  |
| `closeIcon`   | `svg`                 | Extension for the close control's decorative icon.                                              |

The top level accepts only `message`, `action`, `open`, `defaultOpen`, `onOpenChange`, `onClose`,
`autoHideDuration`, `disableWindowBlurListener`, `priority`, `anchorOrigin`, `showCloseButton`, `closeText`,
`notificationsLabel`, `container`, `slots` and `slotProps`. Previous generic attributes on Snackbar's visible
surface move to **`slotProps.content`**, including its ref, class, style, id, direction and DOM handlers.
`slotProps.root` decorates the fixed notification region. Both root and content replacements must forward
their received native props/ref. The same shared adapter supports this library's own-only components.

Each slot accepts a native prop object or `(ownerState) => nativeProps`. Owner state contains normalized
own configuration and the current accepted `open` value. It deliberately excludes primitive transition,
expanded, swipe and live-announcer internals. Callbacks resolve once per Snackbar render; optional parts
remain absent unless the action/close configuration requires them. Props do not add wrapper nodes.
Classes/styles and handlers compose; the actual primitive preserves its internal refs. Direction resolves
from content, then root, then portal, then the inherited portal scope, and stays consistent across these
parts. Required region/group roles, notification label, placement attributes and the content marker stay
owned. Message ids pass through the title primitive before registration. The close control remains a
non-submit button named by `closeText`; its icon remains decorative and cannot become a keyboard stop.

Consumer content handlers run before the existing timer/focus/Escape handlers. Preventing Escape suppresses
its close request. The close button's handler also permits `preventDefault()` before the owned request.
The existing `onClose`/`onOpenChange` veto behavior, remaining-time pause/resume policy and portal/focus
primitives remain authoritative; the slot layer introduces no duplicate state or timer.

Compatibility is structural, not a complete MUI SnackbarContent/Paper or transition protocol. This MD3
component has no clickaway listener or React Transition Group component, so no inert `clickAwayListener`
or `transition` slot is exposed. Message/action parts are additional direct slots rather than Paper props
nested in MUI's content component. The existing bottom-center default, explicit close reason,
remaining-time timer semantics and group/live-region accessibility remain intentional library behavior.
Generic top-level native attributes are removed as explicitly requested; MUI retains those attributes.

The closeButton replacement composes through IconButton's actual Base UI Button render slot. It retains
button keyboard semantics and focus behavior even when a forwarding custom component is selected.

Initial discovery and scoped evidence are recorded under
`test-results/ui-review/all-slots-2026-12-02/snackbar/`. Browser layout, images, intermediate normal/reduced
motion, timer/focus behavior, hydration and independent QA require the parent's aggregate verification.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `snackbarClasses` from the component's public entry or the package root.

| Key           | Stable class                | Target and purpose                                                                            |
| ------------- | --------------------------- | --------------------------------------------------------------------------------------------- |
| `root`        | `md3e-Snackbar-root`        | MUI's positioning container; retains the actual Base UI Toast.Viewport region.                |
| `content`     | `md3e-Snackbar-content`     | MUI's visible notification surface; retains the actual Base UI Toast.Root.                    |
| `message`     | `md3e-Snackbar-message`     | Named for the SnackbarContent message part; retains Toast.Title registration.                 |
| `action`      | `md3e-Snackbar-action`      | Named for the SnackbarContent action wrapper; contains action and the optional close control. |
| `portal`      | `md3e-Snackbar-portal`      | Extension for the existing Toast.Portal node.                                                 |
| `closeButton` | `md3e-Snackbar-closeButton` | Extension for the existing named close action.                                                |
| `closeIcon`   | `md3e-Snackbar-closeIcon`   | Extension for the close control's decorative icon.                                            |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
