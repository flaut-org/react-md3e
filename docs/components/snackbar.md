# Snackbar

`Snackbar` announces a temporary message without taking focus. Import it from the package root or
`/snackbar`. Each instance includes its own [Base UI Toast](https://base-ui.com/react/components/toast)
provider.

In a Client Component, use a boolean state variable such as `saved` to control visibility.
The example passes the application's `undo` handler to the action button.

```tsx
<Snackbar
  open={saved}
  message="Preferences saved"
  onClose={() => setSaved(false)}
  autoHideDuration={6000}
  action={
    <Button
      variant="text"
      slotProps={{
        root: {
          onClick: undo,
        },
      }}
    >
      Undo
    </Button>
  }
/>
```

## Visibility and timing

Supply `message`. The Snackbar starts closed. Use `open` for controlled visibility or `defaultOpen`
for the initial state. `onClose(event, reason)` reports `timeout`, `escapeKeyDown`, or
`closeButtonClick`. A timeout supplies a `null` event. If the request continues,
`onOpenChange(false, event)` runs next. Either callback can cancel by returning `false` or
preventing a previously unprevented event. For controlled visibility, update `open` to close the message.

`autoHideDuration` accepts a nonnegative duration in milliseconds or `null` (default) for a persistent
message. Hover, focus within the message, and window blur pause the timer. The countdown
resumes only after all pauses end. Changing `autoHideDuration` starts a fresh interval but
keeps any active pauses. Set `disableWindowBlurListener` to ignore window blur without
resetting the remaining time or cancelling hover and focus pauses.

## Actions and accessibility

Localize the region with `notificationsLabel` and the close button with `closeText`.
Set `showCloseButton` to display the close button. Use `action` for your own controls.
A text Button uses `inversePrimary` here. Escape requests dismissal when focus is in the message
or its actions. The default live region priority is `polite`. Reserve `priority="assertive"`
for urgent information.

Keep critical information available elsewhere. Give users time to respond or let them dismiss
the message manually. Render one notification per position. Separate instances do not form a stack,
and Snackbar does not manage a queue or support swipe dismissal.

## Placement and appearance

`anchorOrigin.vertical` accepts `top` or `bottom` (default). `anchorOrigin.horizontal` accepts
`left`, `center` (default), or `right`. Use `container` to override the nearest CSS theme host.
Pass native toast attributes and the ref through [`slotProps.content`](../slots/snackbar.md).

The compiled CSS uses `inverseSurface` and `inverseOnSurface`, 4px corners, 48px minimum height,
viewport-safe width, and reduced-motion/forced-colors behavior. The portal body mounts after hydration
and inherits the CSS theme. Reference: [MD3 Snackbar specs](https://m3.material.io/components/snackbar/specs).

Supporting text uses the active `bodyMedium` typography, without browser heading margins, even though
the registered message element defaults to `h2`. Standard text is 14px/20px, regular weight; single-line
and two-line surfaces are 48px and 68px at that scale. Custom/larger typography can increase the height.

When space is limited, the actions move below the message. If the notification still exceeds the
available height, scroll inside it to reach the remaining text or controls.

Sizing was checked against the [Material kit Snackbar examples](https://www.figma.com/design/ynHnytFp5SVgnzDU69WuoR/?node-id=53977-34279)
(design context, rendered examples and hover/press prototype data accessed 2026-12-12) and AndroidX
[Snackbar tokens, revision `160825094a81825468a95b115bfb1b541e549856`, v0_103](https://github.com/androidx/androidx/blob/160825094a81825468a95b115bfb1b541e549856/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SnackbarTokens.kt).
This verifies the sizing/type roles, not full Figma parity or all Snackbar configurations.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Snackbar

Export: `snackbarClasses`. [Authoritative slot and class contract](../slots/snackbar.md).

| Key            | Stable class                 | Target, state or fallback                                                                     |
| -------------- | ---------------------------- | --------------------------------------------------------------------------------------------- |
| `root`         | `md3e-Snackbar-root`         | MUI's positioning container; retains the actual Base UI Toast.Viewport region.                |
| `content`      | `md3e-Snackbar-content`      | MUI's visible notification surface; retains the actual Base UI Toast.Root.                    |
| `message`      | `md3e-Snackbar-message`      | Named for the SnackbarContent message part; retains Toast.Title registration.                 |
| `action`       | `md3e-Snackbar-action`       | Named for the SnackbarContent action wrapper; contains action and the optional close control. |
| `portal`       | `md3e-Snackbar-portal`       | Extension for the existing Toast.Portal node.                                                 |
| `closeButton`  | `md3e-Snackbar-closeButton`  | Extension for the existing named close action.                                                |
| `closeIcon`    | `md3e-Snackbar-closeIcon`    | Extension for the close control's decorative icon.                                            |
| `anchorTop`    | `md3e-Snackbar-anchorTop`    | On `root` for the accepted vertical `anchorOrigin`.                                           |
| `anchorBottom` | `md3e-Snackbar-anchorBottom` | On `root` for the accepted vertical `anchorOrigin`.                                           |
| `anchorLeft`   | `md3e-Snackbar-anchorLeft`   | On `root` for the accepted horizontal `anchorOrigin`.                                         |
| `anchorCenter` | `md3e-Snackbar-anchorCenter` | On `root` for the accepted horizontal `anchorOrigin`.                                         |
| `anchorRight`  | `md3e-Snackbar-anchorRight`  | On `root` for the accepted horizontal `anchorOrigin`.                                         |

Export: `snackbarTokens`.

| Key                    | CSS custom property                         | Target, state or fallback                                                                                             |
| ---------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `zIndex`               | `--md-comp-snackbar-z-index`                | `z-index` — Portal stacking level: `1600`.                                                                            |
| `viewportGutter`       | `--md-comp-snackbar-viewport-gutter`        | `viewport-gutter` — Region inline inset and the matching width safety constraint: `16px`.                             |
| `viewportOffset`       | `--md-comp-snackbar-viewport-offset`        | `viewport-offset` — Top/bottom offset before the corresponding safe-area inset: `16px`.                               |
| `minWidth`             | `--md-comp-snackbar-min-width`              | `min-width` — Content minimum inline size: `344px`, clamped to viewport width minus twice the gutter.                 |
| `maxWidth`             | `--md-comp-snackbar-max-width`              | `max-width` — Content maximum inline size: `560px`, with the same viewport constraint.                                |
| `minHeight`            | `--md-comp-snackbar-min-height`             | `min-height` — Content minimum block size: `48px`.                                                                    |
| `padding`              | `--md-comp-snackbar-padding`                | `padding` — Content padding: `0 8px 0 16px` (the existing physical shorthand).                                        |
| `gap`                  | `--md-comp-snackbar-gap`                    | `gap` — Message/action spacing: `8px`.                                                                                |
| `borderRadius`         | `--md-comp-snackbar-border-radius`          | `border-radius` — Content shape: system extra-small corner, then `4px`.                                               |
| `color`                | `--md-comp-snackbar-color`                  | `color` — Content text: system `inverseOnSurface`.                                                                    |
| `containerColor`       | `--md-comp-snackbar-container-color`        | `container-color` — Content fill: system `inverseSurface`.                                                            |
| `boxShadow`            | `--md-comp-snackbar-box-shadow`             | `box-shadow` — Existing two-part level-3 shadow with system shadow color.                                             |
| `fontFamily`           | `--md-comp-snackbar-font-family`            | `font-family` — Content font family: system `bodyMedium` font.                                                        |
| `fontSize`             | `--md-comp-snackbar-font-size`              | `font-size` — Content font size: system `bodyMedium` size.                                                            |
| `lineHeight`           | `--md-comp-snackbar-line-height`            | `line-height` — Content line height: system `bodyMedium` line height.                                                 |
| `fontWeight`           | `--md-comp-snackbar-font-weight`            | `font-weight` — Content weight: system `bodyMedium` weight.                                                           |
| `letterSpacing`        | `--md-comp-snackbar-letter-spacing`         | `letter-spacing` — Content tracking: system `bodyMedium` tracking.                                                    |
| `messagePaddingBlock`  | `--md-comp-snackbar-message-padding-block`  | `message-padding-block` — Message block padding: `14px`.                                                              |
| `actionGap`            | `--md-comp-snackbar-action-gap`             | `action-gap` — Action/close spacing: `8px`.                                                                           |
| `actionColor`          | `--md-comp-snackbar-action-color`           | `action-color` — Private contextual text-Button color: system `inversePrimary`; public Button tokens take precedence. |
| `focusIndicatorColor`  | `--md-comp-snackbar-focus-indicator-color`  | `focus-indicator-color` — Focus outline color: system `inversePrimary`.                                               |
| `focusIndicatorWidth`  | `--md-comp-snackbar-focus-indicator-width`  | `focus-indicator-width` — Focus outline width: `2px`.                                                                 |
| `focusIndicatorOffset` | `--md-comp-snackbar-focus-indicator-offset` | `focus-indicator-offset` — Focus outline offset: `2px`.                                                               |

<!-- customization-contract:end -->
