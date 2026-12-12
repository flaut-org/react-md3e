# Snackbar

See the [slot contract](../slots/snackbar.md) for root/content targets, real replacement parts,
owner-state callbacks and Material UI adaptations. Native toast attributes belong in `slotProps.content`.

Transient messages on [Base UI Toast](https://base-ui.com/react/components/toast), exported from the
root or `/snackbar`. Each Snackbar owns a Toast provider; no mandatory application provider is needed.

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

`message` is required. `open`/`defaultOpen` control visibility; default closed. `onClose(event,reason)`
reports timeout, escapeKeyDown or closeButtonClick. `onOpenChange(false,event)` follows an accepted
close request. Either callback can return false or newly prevent the event to veto. A timeout has a
null event. A controlled parent must update open; the primitive never dismisses around its veto.

`autoHideDuration` is a non-negative millisecond value or null (default: persistent). Pointer hover,
focus inside and window blur pause the remaining duration. `disableWindowBlurListener` opts out of
window pausing. Localize the region with notificationsLabel and close action with closeText.
`showCloseButton` defaults false; `action` accepts application-owned actions. `priority` is polite
(default) or assertive; reserve assertive for urgent information. `anchorOrigin` selects top/bottom
and left/center/right, default bottom-center. `container` overrides the nearest CSS theme host.
Native div props/ref apply to the message container.

The live region announces without taking focus. Escape from the focused message/actions requests
close. Swipe dismissal and queue management are deliberately outside the public API. Render one
active notification per application position; multiple independent instances do not arrange a stack.
Keep critical information available elsewhere and provide sufficient time or persistent dismissal
for actions. Button actions are regular library components, with inversePrimary text in the Snackbar.

Precompiled appearance follows inverseSurface/inverseOnSurface, 4px corners, 48px minimum height,
viewport-safe width, and reduced-motion/forced-colors behavior. The portal body mounts after hydration
and inherits the CSS theme. Reference: [MD3 Snackbar specs](https://m3.material.io/components/snackbar/specs).

Supporting text uses the active `bodyMedium` typography, without browser heading margins, even though
the registered message element defaults to `h2`. Standard text is 14px/20px, regular weight; single-line
and two-line surfaces are 48px and 68px at that scale. Custom/larger typography can increase the height.

Sizing was checked against the [Material kit examples supplied for this review](https://www.figma.com/design/ynHnytFp5SVgnzDU69WuoR/?node-id=53977-34279)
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
