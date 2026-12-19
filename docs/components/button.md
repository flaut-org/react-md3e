# Button

In forced-color mode, selected buttons use the paired `Highlight`/`HighlightText` system colors.
Those controls preserve that palette through nested label spans without browser text backplates
obscuring the glyphs. Disabled controls retain `GrayText`. The focused adjustment follows
[CSS Color Adjustment](https://www.w3.org/TR/css-color-adjust-1/#forced-color-adjust-prop): automatic
recoloring is disabled only where the component already supplies the user's system-color pair.

Native DOM props now belong in the relevant `slotProps` entry. See the
[slot API and Material UI compatibility notes](../slots/button.md) for the current
own-prop contract, native routing, replacement parts and documented adaptations.

Button composes `@base-ui/react/button` and adds MD3 Expressive appearance, shape motion, and a
bounded press ripple. It is a client component because Base UI and the ripple need interaction
logic. Server Components may import it; HTML is server-rendered and the button then hydrates. The
compiled styles and ThemeProvider do not introduce a client boundary.

```tsx
import { Button } from '@flaut-travel/react-md3e';

<Button variant="filled" size="medium" shape="round">
  Continue
</Button>;
```

Alternatively import Button from `@flaut-travel/react-md3e/button`. Its precompiled styles and dependencies load automatically. CSS-variable fallbacks provide the default appearance even without a
ThemeProvider; use a provider for scoped or system-mode themes.

## API

| Prop                                               | Values / behavior                                                                   |
| -------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `variant`                                          | filled (default), tonal, outlined, text, elevated                                   |
| `size`                                             | extraSmall, small (default), medium, large, extraLarge                              |
| `shape`                                            | round (default), square                                                             |
| `selected`                                         | Controlled toggle state; omit for an ordinary button. Not supported by text buttons |
| `startIcon`, `endIcon`                             | Decorative leading/trailing icons, hidden from assistive technology                 |
| `disableRipple`                                    | Disable press animation; keyboard focus ring remains. Default false                 |
| `slotProps.root.type`                              | Native type; defaults to button to avoid accidental form submission                 |
| `disabled`, `slotProps.root`                       | Native button behavior; React 19 ref forwarding                                     |
| `slotProps.root.className`, `slotProps.root.style` | Normal React composition                                                            |

There is no MD2 `contained` alias, runtime `sx` or component-specific theme override registry.
Loading and link composition are documented below.

Toggle state is owned by the consumer:

```tsx
'use client';
import { useState } from 'react';
import { Button } from '@flaut-travel/react-md3e';

export function FavoriteButton() {
  const [selected, setSelected] = useState(false);
  return (
    <Button
      variant="tonal"
      selected={selected}
      slotProps={{
        root: {
          onClick: () => setSelected(!selected),
        },
      }}
    >
      Favorite
    </Button>
  );
}
```

`aria-pressed` is derived from `selected`, and changing selection also changes the color roles and
resting shape. React event handlers still require the usual client boundary in the consumer. Styling
never adds that boundary.

## Token behavior

| Size       | Visual height | Icon | Padding | Square corner     | Pressed corner |
| ---------- | ------------- | ---- | ------- | ----------------- | -------------- |
| extraSmall | 32px          | 20px | 16px    | medium / 12px     | small / 8px    |
| small      | 40px          | 20px | 16px    | medium / 12px     | small / 8px    |
| medium     | 56px          | 24px | 24px    | large / 16px      | medium / 12px  |
| large      | 96px          | 32px | 48px    | extraLarge / 28px | large / 16px   |
| extraLarge | 136px         | 40px | 64px    | extraLarge / 28px | large / 16px   |

Corner tokens, color roles, and typography follow the enclosing theme. Small visual buttons extend
their pointer target to at least 48px vertically. Round buttons use the effective half-height radius
so transitions can visibly morph from round to square.

Filled uses primary/onPrimary; tonal uses secondaryContainer/onSecondaryContainer; elevated uses
surfaceContainerLow/primary; outlined uses outlineVariant/onSurfaceVariant; text uses primary.
Toggle selections use the role pairs in the current specification. Disabled, hovered, focused, and
pressed states have static CSS state layers. Focus has a visible ring.

Shape motion uses the themed fast spatial CSS `linear()` approximation, sampled from the selected MD3
scheme (expressive defaults: stiffness 800, damping 0.6). It has no animation JavaScript and does not model
velocity-preserving spring retargeting. Reduced motion disables transitions; forced colors retain
visible boundaries and focus.

## Ripple

Pressing starts a bounded ripple from the pointer position; keyboard and assistive activations start
at the center. Following the pinned m3e reference, a blurred disk stays at that origin while a
450ms linear CSS keyframe expands it from scale 0 to 4. Its initial radius reaches the farthest
corner; blur is 20px and opacity is 0.1. Release immediately starts a 350ms opacity fade with
cubic-bezier(0, 0, 0.2, 0.1), including quick presses; held presses remain until release. Touch input waits
150ms to avoid flashing during scrolling; quick taps still animate, and pointer cancellation clears
the press. Disabled buttons and `disableRipple` suppress it. Reduced motion and forced colors use
static state/focus feedback instead.

The private hook creates transient spans inside an aria-hidden layer and sets only predeclared CSS
variables for geometry. React owns the layer; the hook exclusively owns its empty subtree and cleans
it up on disable/unmount. Base UI's mergeProps composes consumer and internal handlers. No style
element, stylesheet rule, animation library, or frame-by-frame JavaScript is created.

This is a web ripple, not an Android sparkle shader. State layers and the keyboard focus ring remain
independent of ripple. A visible ripple supplies the pressed feedback without stacking a second
solid pressed layer. When ripple is disabled or suppressed, the static pressed layer remains.

## Source provenance

Read on 2026-11-15:

- [Official button specification](https://m3.material.io/components/buttons/specs), rendered in a
  browser, including configuration, selected roles, measurements, and shape morphs.
- [Base UI Button](https://base-ui.com/react/components/button) and installed 1.9.0 source: client
  boundary, native button semantics, disabled behavior, and ref/event composition.

Read on 2026-11-24: ripple presentation/geometry now adapt
[m3e RippleElement.ts](https://github.com/matraic/m3e/blob/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/core/shared/primitives/RippleElement.ts)
and its tokens at revision `7520f333699ceeaaf9eb7704a54fe28e14cf08af` (MIT, Copyright (c) 2025–2026
matraic). The full license is included in the package. Seventeen synchronized source-rendered
reference frames are compared in both schemes; input and accessibility adaptations are documented
in [Motion](../motion.md). The previous Material Web growth/fade/minimum-press policy is superseded.

Earlier interaction reference:

- [Google Material Web ripple reference](https://github.com/material-components/material-web/blob/main/ripple/internal/ripple.ts):
  pointer-origin/centered activation and retained 150ms touch-scroll delay. The React controller
  remains independent; no Lit runtime is used.
- [Official Android button guide](https://github.com/material-components/material-components-android/blob/master/docs/components/CommonButton.md).
- AndroidX revision `89d9aa6a5b9fc6e4847002be42f3c6891b091c9e`:
  [button size tokens](https://github.com/androidx/androidx/tree/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens),
  `TypeScaleTokens.kt` v0_11_0, and `ExpressiveMotionTokens.kt` v0_14_0.

Numeric measurements are adapted to CSS px and rem. Figma was not read; pixel-perfect visual parity
with a particular Figma node is not claimed. No MUI source was copied.

## Loading and navigation

`loading` disables activation and exposes aria-busy while preserving the button's accessible name
and layout width. The default indicator is a private compiled CSS circular spinner;
`loadingIndicator` can supply an application-owned visual (the wrapper is aria-hidden). This is a
web loading state, not an implementation of the separate Expressive LoadingIndicator shape catalog.
`fullWidth` fills its containing block.

`href` renders a native anchor with link semantics. `component="a"` is supported, as are custom
routing links such as `component={Link}` with href. Custom components must forward DOM attributes,
events and refs. Native button/link props and refs in `slotProps.root` follow the selected component's TypeScript type.
For non-link actions, an intrinsic `div` or `span` receives button semantics. Custom roots supplied through
`component` or `slots.root` resolve their actual DOM tag when the forwarded ref attaches during hydration.
A forwarded `button` keeps native form behavior; other non-link hosts use the same Enter, Space and
disabled behavior as an intrinsic non-button root. Prefer a native button for pre-hydration interaction.
Disabled/loading links remove href, expose aria-disabled and leave the tab order. Import
ButtonLinkProps for the native href shorthand, or ButtonProps<typeof Link> for a routing component.

Current motion token mapping and web adaptation are documented in [Motion](../motion.md).

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Button

Export: `buttonClasses`. [Authoritative slot and class contract](../slots/button.md).

| Key                | Stable class                   | Target, state or fallback                                                                                                                                                                             |
| ------------------ | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Button-root`             | Native root props; custom button roots stay composed through Base UI. Existing guarded anchor behavior is retained.                                                                                   |
| `startIcon`        | `md3e-Button-startIcon`        | Existing decorative startIcon wrapper; rendered only when startIcon is supplied.                                                                                                                      |
| `endIcon`          | `md3e-Button-endIcon`          | Existing decorative endIcon wrapper; rendered only when endIcon is supplied.                                                                                                                          |
| `label`            | `md3e-Button-label`            | Library-specific text wrapper preserving MD3 content layout.                                                                                                                                          |
| `loadingIndicator` | `md3e-Button-loadingIndicator` | Existing centered loading wrapper; rendered while loading; retains spinner fallback.                                                                                                                  |
| `loadingSpinner`   | `md3e-Button-loadingSpinner`   | `buttonClasses.loadingSpinner` (`md3e-Button-loadingSpinner`) identifies the built-in decorative spinner, present only when loading without a custom indicator. It is a styling part, not a new slot. |
| `filled`           | `md3e-Button-filled`           | The resolved `variant`; exactly one is present.                                                                                                                                                       |
| `tonal`            | `md3e-Button-tonal`            | The resolved `variant`; exactly one is present.                                                                                                                                                       |
| `outlined`         | `md3e-Button-outlined`         | The resolved `variant`; exactly one is present.                                                                                                                                                       |
| `text`             | `md3e-Button-text`             | The resolved `variant`; exactly one is present.                                                                                                                                                       |
| `elevated`         | `md3e-Button-elevated`         | The resolved `variant`; exactly one is present.                                                                                                                                                       |
| `sizeExtraSmall`   | `md3e-Button-sizeExtraSmall`   | The resolved `size`; exactly one is present.                                                                                                                                                          |
| `sizeSmall`        | `md3e-Button-sizeSmall`        | The resolved `size`; exactly one is present.                                                                                                                                                          |
| `sizeMedium`       | `md3e-Button-sizeMedium`       | The resolved `size`; exactly one is present.                                                                                                                                                          |
| `sizeLarge`        | `md3e-Button-sizeLarge`        | The resolved `size`; exactly one is present.                                                                                                                                                          |
| `sizeExtraLarge`   | `md3e-Button-sizeExtraLarge`   | The resolved `size`; exactly one is present.                                                                                                                                                          |
| `round`            | `md3e-Button-round`            | The resolved `shape`; exactly one is present.                                                                                                                                                         |
| `square`           | `md3e-Button-square`           | The resolved `shape`; exactly one is present.                                                                                                                                                         |
| `selected`         | `md3e-Button-selected`         | `selected === true` / `selected === false`; neither on an ordinary button.                                                                                                                            |
| `unselected`       | `md3e-Button-unselected`       | `selected === true` / `selected === false`; neither on an ordinary button.                                                                                                                            |
| `disabled`         | `md3e-Button-disabled`         | Activation is unavailable through `disabled` or `loading`.                                                                                                                                            |
| `loading`          | `md3e-Button-loading`          | `loading === true`.                                                                                                                                                                                   |
| `fullWidth`        | `md3e-Button-fullWidth`        | `fullWidth === true`.                                                                                                                                                                                 |

Export: `buttonTokens`.

| Key                              | CSS custom property                                  | Target, state or fallback                                                                                                                                                                                       |
| -------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `height`                         | `--md-comp-button-height`                            | Container/content geometry. Existing per-size MD3 values remain the fallback; minimum width is 48px. The icon token also sizes the built-in loading spinner.                                                    |
| `minWidth`                       | `--md-comp-button-min-width`                         | Container/content geometry. Existing per-size MD3 values remain the fallback; minimum width is 48px. The icon token also sizes the built-in loading spinner.                                                    |
| `paddingInline`                  | `--md-comp-button-padding-inline`                    | Container/content geometry. Existing per-size MD3 values remain the fallback; minimum width is 48px. The icon token also sizes the built-in loading spinner.                                                    |
| `contentGap`                     | `--md-comp-button-content-gap`                       | Container/content geometry. Existing per-size MD3 values remain the fallback; minimum width is 48px. The icon token also sizes the built-in loading spinner.                                                    |
| `iconSize`                       | `--md-comp-button-icon-size`                         | Container/content geometry. Existing per-size MD3 values remain the fallback; minimum width is 48px. The icon token also sizes the built-in loading spinner.                                                    |
| `outlineWidth`                   | `--md-comp-button-outline-width`                     | Container/content geometry. Existing per-size MD3 values remain the fallback; minimum width is 48px. The icon token also sizes the built-in loading spinner.                                                    |
| `containerShape`                 | `--md-comp-button-container-shape`                   | Resting corner override, square/selected corner role, and active corner override. Existing round/selection/size morphs remain the fallback. `pressedShape` takes precedence over `containerShape` while active. |
| `squareShape`                    | `--md-comp-button-square-shape`                      | Resting corner override, square/selected corner role, and active corner override. Existing round/selection/size morphs remain the fallback. `pressedShape` takes precedence over `containerShape` while active. |
| `pressedShape`                   | `--md-comp-button-pressed-shape`                     | Resting corner override, square/selected corner role, and active corner override. Existing round/selection/size morphs remain the fallback. `pressedShape` takes precedence over `containerShape` while active. |
| `labelFontFamily`                | `--md-comp-button-label-font-family`                 | Typography; existing per-size system-role values remain the fallback.                                                                                                                                           |
| `labelFontSize`                  | `--md-comp-button-label-font-size`                   | Typography; existing per-size system-role values remain the fallback.                                                                                                                                           |
| `labelLineHeight`                | `--md-comp-button-label-line-height`                 | Typography; existing per-size system-role values remain the fallback.                                                                                                                                           |
| `labelFontWeight`                | `--md-comp-button-label-font-weight`                 | Typography; existing per-size system-role values remain the fallback.                                                                                                                                           |
| `labelLetterSpacing`             | `--md-comp-button-label-letter-spacing`              | Typography; existing per-size system-role values remain the fallback.                                                                                                                                           |
| `containerColor`                 | `--md-comp-button-container-color`                   | General container, foreground, outline and shadow values across variants/states; existing color roles, transparent outline/background and elevation remain the fallback.                                        |
| `labelColor`                     | `--md-comp-button-label-color`                       | General container, foreground, outline and shadow values across variants/states; existing color roles, transparent outline/background and elevation remain the fallback.                                        |
| `outlineColor`                   | `--md-comp-button-outline-color`                     | General container, foreground, outline and shadow values across variants/states; existing color roles, transparent outline/background and elevation remain the fallback.                                        |
| `elevation`                      | `--md-comp-button-elevation`                         | General container, foreground, outline and shadow values across variants/states; existing color roles, transparent outline/background and elevation remain the fallback.                                        |
| `focusIndicatorColor`            | `--md-comp-button-focus-indicator-color`             | Focus ring; defaults to secondary, 3px and 3px respectively.                                                                                                                                                    |
| `focusIndicatorWidth`            | `--md-comp-button-focus-indicator-width`             | Focus ring; defaults to secondary, 3px and 3px respectively.                                                                                                                                                    |
| `focusIndicatorOffset`           | `--md-comp-button-focus-indicator-offset`            | Focus ring; defaults to secondary, 3px and 3px respectively.                                                                                                                                                    |
| `disabledContainerColor`         | `--md-comp-button-disabled-container-color`          | Unavailable-state overrides, then general color tokens, then the existing disabled role/opacity defaults. Text/outlined disabled containers still default to transparent.                                       |
| `disabledLabelColor`             | `--md-comp-button-disabled-label-color`              | Unavailable-state overrides, then general color tokens, then the existing disabled role/opacity defaults. Text/outlined disabled containers still default to transparent.                                       |
| `disabledOutlineColor`           | `--md-comp-button-disabled-outline-color`            | Unavailable-state overrides, then general color tokens, then the existing disabled role/opacity defaults. Text/outlined disabled containers still default to transparent.                                       |
| `tonalContainerColor`            | `--md-comp-button-tonal-container-color`             | Existing variant/selection tokens retain their original names and behavior. An explicitly set specific token takes precedence over its corresponding general color token.                                       |
| `tonalColor`                     | `--md-comp-button-tonal-color`                       | Existing variant/selection tokens retain their original names and behavior. An explicitly set specific token takes precedence over its corresponding general color token.                                       |
| `textColor`                      | `--md-comp-button-text-color`                        | Existing variant/selection tokens retain their original names and behavior. An explicitly set specific token takes precedence over its corresponding general color token.                                       |
| `filledUnselectedContainerColor` | `--md-comp-button-filled-unselected-container-color` | Existing variant/selection tokens retain their original names and behavior. An explicitly set specific token takes precedence over its corresponding general color token.                                       |
| `filledUnselectedColor`          | `--md-comp-button-filled-unselected-color`           | Existing variant/selection tokens retain their original names and behavior. An explicitly set specific token takes precedence over its corresponding general color token.                                       |
| `tonalSelectedContainerColor`    | `--md-comp-button-tonal-selected-container-color`    | Existing variant/selection tokens retain their original names and behavior. An explicitly set specific token takes precedence over its corresponding general color token.                                       |
| `tonalSelectedColor`             | `--md-comp-button-tonal-selected-color`              | Existing variant/selection tokens retain their original names and behavior. An explicitly set specific token takes precedence over its corresponding general color token.                                       |

<!-- customization-contract:end -->
