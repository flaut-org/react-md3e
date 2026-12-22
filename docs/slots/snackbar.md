# Snackbar slots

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
Use `slotProps` for native attributes. MUI also accepts them at the top level.

The closeButton replacement composes through IconButton's actual Base UI Button render slot. It retains
button keyboard semantics and focus behavior even when a forwarding custom component is selected.

The `content` slot reserves the viewport offset on both edges, plus the top and bottom safe areas.
It scrolls vertically when the message and controls exceed the available height. The `action` slot
moves below the message when they do not fit side by side. A text Button can grow taller to fit
a wrapped label. The text Button and close control draw their default focus rings inside the
scroll area. Their own focus color and offset tokens still take precedence.

## Sources and adaptations

The 2026-12-03 review covered Material UI v9.6.0 and Base UI 1.9.0, including the native element declarations.
No MUI code was copied. The references were:
The API-linked [Snackbar source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Snackbar/Snackbar.js)
and [SnackbarContent source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SnackbarContent/SnackbarContent.js)
were attempted but unavailable during the review; the accessible API tables establish this mapping.

- [MUI Snackbar API](https://mui.com/material-ui/api/snackbar/)
- [MUI SnackbarContent API](https://mui.com/material-ui/api/snackbar-content/)
- [MUI component structure customization](https://mui.com/material-ui/customization/overriding-component-structure/)
- [Base UI Toast](https://base-ui.com/react/components/toast)

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `snackbarClasses`, `SnackbarClassKey`, `snackbarTokens`
and `SnackbarTokenKey` from the component's public entry or the package root. Classes coexist with
consumer classes and private extracted classes on the actual native parts, including replacements.

| Key                                         | Stable class                                                                          | Target and purpose                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `root`                                      | `md3e-Snackbar-root`                                                                  | MUI's positioning container; retains the actual Base UI Toast.Viewport region.                |
| `content`                                   | `md3e-Snackbar-content`                                                               | MUI's visible notification surface; retains the actual Base UI Toast.Root.                    |
| `message`                                   | `md3e-Snackbar-message`                                                               | Named for the SnackbarContent message part; retains Toast.Title registration.                 |
| `action`                                    | `md3e-Snackbar-action`                                                                | Named for the SnackbarContent action wrapper; contains action and the optional close control. |
| `portal`                                    | `md3e-Snackbar-portal`                                                                | Extension for the existing Toast.Portal node.                                                 |
| `closeButton`                               | `md3e-Snackbar-closeButton`                                                           | Extension for the existing named close action.                                                |
| `closeIcon`                                 | `md3e-Snackbar-closeIcon`                                                             | Extension for the close control's decorative icon.                                            |
| `anchorTop`, `anchorBottom`                 | `md3e-Snackbar-anchorTop`, `md3e-Snackbar-anchorBottom`                               | On `root` for the accepted vertical `anchorOrigin`.                                           |
| `anchorLeft`, `anchorCenter`, `anchorRight` | `md3e-Snackbar-anchorLeft`, `md3e-Snackbar-anchorCenter`, `md3e-Snackbar-anchorRight` | On `root` for the accepted horizontal `anchorOrigin`.                                         |

### Component tokens

`snackbarTokens` contains the following readonly CSS custom-property names. Every token uses the
prefix `--md-comp-snackbar-`; the table gives its suffix and original fallback.

| Key                    | CSS suffix               | Control and fallback                                                                                 |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `zIndex`               | `z-index`                | Portal stacking level: `1600`.                                                                       |
| `viewportGutter`       | `viewport-gutter`        | Region inline inset and the matching width safety constraint: `16px`.                                |
| `viewportOffset`       | `viewport-offset`        | Top/bottom offset before the corresponding safe-area inset: `16px`.                                  |
| `minWidth`             | `min-width`              | Content minimum inline size: `344px`, clamped to viewport width minus twice the gutter.              |
| `maxWidth`             | `max-width`              | Content maximum inline size: `560px`, with the same viewport constraint.                             |
| `minHeight`            | `min-height`             | Content minimum block size: `48px`.                                                                  |
| `padding`              | `padding`                | Content padding: `0 8px 0 16px` (the existing physical shorthand).                                   |
| `gap`                  | `gap`                    | Message/action spacing: `8px`.                                                                       |
| `borderRadius`         | `border-radius`          | Content shape: system extra-small corner, then `4px`.                                                |
| `color`                | `color`                  | Content text: system `inverseOnSurface`.                                                             |
| `containerColor`       | `container-color`        | Content fill: system `inverseSurface`.                                                               |
| `boxShadow`            | `box-shadow`             | Existing two-part level-3 shadow with system shadow color.                                           |
| `fontFamily`           | `font-family`            | Content font family: system `bodyMedium` font.                                                       |
| `fontSize`             | `font-size`              | Content font size: system `bodyMedium` size.                                                         |
| `lineHeight`           | `line-height`            | Content line height: system `bodyMedium` line height.                                                |
| `fontWeight`           | `font-weight`            | Content weight: system `bodyMedium` weight.                                                          |
| `letterSpacing`        | `letter-spacing`         | Content tracking: system `bodyMedium` tracking.                                                      |
| `messagePaddingBlock`  | `message-padding-block`  | Message block padding: `14px`.                                                                       |
| `actionGap`            | `action-gap`             | Action/close spacing: `8px`.                                                                         |
| `actionColor`          | `action-color`           | Private contextual text-Button color: system `inversePrimary`; public Button tokens take precedence. |
| `focusIndicatorColor`  | `focus-indicator-color`  | Focus outline color: system `inversePrimary`.                                                        |
| `focusIndicatorWidth`  | `focus-indicator-width`  | Focus outline width: `2px`.                                                                          |
| `focusIndicatorOffset` | `focus-indicator-offset` | Focus outline offset: `2px`.                                                                         |

Tokens are read where used, never declared as public defaults on descendants. Set shared geometry,
typography and content tokens on `slotProps.root`, `slotProps.portal`, or a physical ancestor; content-only
tokens can also be set on `slotProps.content`. `zIndex` belongs on the portal or its physical ancestor,
and region placement tokens belong on the root/portal or their physical ancestors, not on content below
them. A portal does not inherit from an unrelated trigger or the location of the React component.

The optional close control delegates size, shape and icon styling to IconButton's public tokens; its
default color inherits the action wrapper/content. Direct text Button actions use private contextual
fallbacks, so explicit Button text/general/disabled tokens on either the action or an ancestor win;
disabled-specific color remains ahead of ordinary text color. No public child-token default is
redeclared. Forced colors retain the original Canvas/CanvasText, LinkText and inherited-icon adaptation.

The `message` class resets native heading margins and inherits the content's font and color. Its default
`h2` is a Toast registration detail, not a heading-size visual style: the active `bodyMedium` typography
and Snackbar font tokens apply to the actual supporting text, including replacement message slots.
At the default 14px/20px regular typography, a short single-line message has a 48px surface and a
two-line message has a 68px surface. Larger/custom text can grow the surface; no fixed-height clipping
is introduced. Consumer message classes/styles remain ordinary customization overrides.

Use root tokens for shared values and `slotProps` classes for local overrides.
State attributes are not public styling selectors.
Toast transition attributes remain primitive-owned CSS inputs; no styling-only state or hooks are added.
<!-- customization-contract:end -->
