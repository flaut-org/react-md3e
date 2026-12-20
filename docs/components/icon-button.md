# IconButton

`IconButton` renders a single icon as a button or toggle. The server renders the button HTML.
Base UI Button and the press ripple hydrate for interaction. Compiled CSS inherits the nearest
theme without React context.

Give the button an accessible name through `slotProps.root`. See [IconButton slots](../slots/icon-button.md).

```tsx
import { IconButton } from '@flaut-travel/react-md3e';

<IconButton
  variant="tonal"
  slotProps={{
    root: {
      'aria-label': 'Save',
    },
  }}
>
  <svg viewBox="0 0 24 24" focusable="false">
    <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
  </svg>
</IconButton>;
```

For a direct import, use `@flaut-travel/react-md3e/icon-button`. Supply your own icon. The component
does not require an icon package or font.

## API

| Prop                                                    | Values / behavior                                                               |
| ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `variant`                                               | filled (default), tonal, outlined, standard                                     |
| `size`                                                  | extraSmall, small (default), medium, large, extraLarge                          |
| `width`                                                 | narrow, default (default), wide                                                 |
| `shape`                                                 | round (default), square                                                         |
| `children`                                              | Decorative icon content; hidden from assistive technology                       |
| `slotProps.root` with `aria-label` or `aria-labelledby` | At least one is required in TypeScript and must be nonempty at runtime          |
| `selected`                                              | Controlled toggle state, reflected as aria-pressed; omit for an ordinary action |
| `disableRipple`                                         | Disable press animation without losing focus feedback; default false            |
| `slotProps.root.type`                                   | Native button type; default button                                              |
| `disabled`, `slotProps.root`                            | Native button behavior and React 19 ref forwarding                              |
| `slotProps.root.className`, `slotProps.root.style`      | Standard React composition                                                      |

Keep a toggle button's name stable. Manage selection and callbacks in a Client Component,
for example `selected={favorite}` and `slotProps={{ root: { onClick: () => setFavorite(!favorite) } }}`. Selection changes
both color and resting shape. Round changes to square; square changes to round. Pressing uses a
smaller corner token. `aria-labelledby` references must point to existing meaningful text.

## Measurements and theme

| Size         | Visual height | Icon | Narrow / default / wide visual width | Square corner     | Pressed corner |
| ------------ | ------------- | ---- | ------------------------------------ | ----------------- | -------------- |
| `extraSmall` | 32px          | 20px | 28 / 32 / 40px                       | medium / 12px     | small / 8px    |
| `small`      | 40px          | 24px | 32 / 40 / 52px                       | medium / 12px     | small / 8px    |
| `medium`     | 56px          | 24px | 48 / 56 / 72px                       | large / 16px      | medium / 12px  |
| `large`      | 96px          | 32px | 64 / 96 / 128px                      | extraLarge / 28px | large / 16px   |
| `extraLarge` | 136px         | 40px | 104 / 136 / 184px                    | extraLarge / 28px | large / 16px   |

The actual button occupies at least **48×48px**, while the inner container retains the specified
visual dimensions. This reserves interaction space in layout instead of overlapping neighboring
buttons. Outline widths are 1px for the first three sizes, 2px for large, and 3px for extraLarge.
Color and corner roles inherit the nearest theme, including nested and system-mode themes.

Ordinary filled uses primary/onPrimary; an unselected filled toggle uses surfaceContainer/
onSurfaceVariant. Tonal uses secondaryContainer/onSecondaryContainer and selected secondary/
onSecondary. Outlined uses outlineVariant/onSurfaceVariant and selected inverseSurface/
inverseOnSurface. Standard uses onSurfaceVariant and selected primary. AppBar sets the standard
navigation icon to onSurface and trailing icons to onSurfaceVariant.

Disabled states, hover/focus/press layers, and focus rings use compiled CSS. Shape motion uses the
same sampled Expressive spring as Button. The private ripple hook is shared with Button; it measures
the visual container so the larger interaction target does not distort the ink. See
[Button's ripple contract](button.md#ripple). Reduced motion disables ripple and transitions; forced
colors retain native system contrast and visible focus.

## Sources

Read on 2026-11-15:

- [Official icon-button specifications](https://m3.material.io/components/icon-buttons/specs),
  rendered in a browser: four variants, default filled appearance, width options, shape morphs,
  selected states, and 48px interaction targets.
- [Base UI Button](https://base-ui.com/react/components/button), also verified against version 1.9.0.
- [AndroidX tokens at revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e](https://github.com/androidx/androidx/tree/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens):
  XSmall/Small/Medium/XLargeIconButtonTokens and variant tokens 14_1_0;
  LargeIconButtonTokens v0_11_0 (its Uniform width supplies the default width).

Numeric measurements are adapted to CSS. No upstream component source or SVG icon was copied.
Figma node parity is not claimed.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### IconButton

Export: `iconButtonClasses`. [Authoritative slot and class contract](../slots/icon-button.md).

| Key              | Stable class                     | Target, state or fallback                                                             |
| ---------------- | -------------------------------- | ------------------------------------------------------------------------------------- |
| `root`           | `md3e-IconButton-root`           | The interactive native root, preserving slotProps.root composition.                   |
| `container`      | `md3e-IconButton-container`      | The existing decorative visual container; also anchors the focus outline.             |
| `icon`           | `md3e-IconButton-icon`           | The existing icon-content wrapper; its dimensions and font size follow iconSize.      |
| `filled`         | `md3e-IconButton-filled`         | Root when variant is filled.                                                          |
| `tonal`          | `md3e-IconButton-tonal`          | Root when variant is tonal.                                                           |
| `outlined`       | `md3e-IconButton-outlined`       | Root when variant is outlined.                                                        |
| `standard`       | `md3e-IconButton-standard`       | Root when variant is standard.                                                        |
| `sizeExtraSmall` | `md3e-IconButton-sizeExtraSmall` | Root for size extraSmall.                                                             |
| `sizeSmall`      | `md3e-IconButton-sizeSmall`      | Root for size small.                                                                  |
| `sizeMedium`     | `md3e-IconButton-sizeMedium`     | Root for size medium.                                                                 |
| `sizeLarge`      | `md3e-IconButton-sizeLarge`      | Root for size large.                                                                  |
| `sizeExtraLarge` | `md3e-IconButton-sizeExtraLarge` | Root for size extraLarge.                                                             |
| `widthNarrow`    | `md3e-IconButton-widthNarrow`    | Root for width narrow.                                                                |
| `widthDefault`   | `md3e-IconButton-widthDefault`   | Root for width default.                                                               |
| `widthWide`      | `md3e-IconButton-widthWide`      | Root for width wide.                                                                  |
| `round`          | `md3e-IconButton-round`          | Root for shape round.                                                                 |
| `square`         | `md3e-IconButton-square`         | Root for shape square.                                                                |
| `selected`       | `md3e-IconButton-selected`       | Root when selected is explicitly true.                                                |
| `unselected`     | `md3e-IconButton-unselected`     | Root when selected is explicitly false; omitted ordinary actions do not receive this. |
| `disabled`       | `md3e-IconButton-disabled`       | Root when disabled is true; native/ARIA semantics are unchanged.                      |

Export: `iconButtonTokens`.

| Key                              | CSS custom property                                       | Target, state or fallback                                                                                       |
| -------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `height`                         | `--md-comp-icon-button-height`                            | Visual container height; size-specific default, independent of the >=48px hit target.                           |
| `width`                          | `--md-comp-icon-button-width`                             | Visual width; by default effective icon size plus effective padding.                                            |
| `iconSize`                       | `--md-comp-icon-button-icon-size`                         | Icon wrapper inline/block size and font size; existing size-specific default.                                   |
| `paddingInline`                  | `--md-comp-icon-button-padding-inline`                    | General visual horizontal padding, used when no width-specific token is set.                                    |
| `narrowPaddingInline`            | `--md-comp-icon-button-narrow-padding-inline`             | Narrow-width padding; overrides paddingInline.                                                                  |
| `defaultPaddingInline`           | `--md-comp-icon-button-default-padding-inline`            | Default-width padding; overrides paddingInline.                                                                 |
| `widePaddingInline`              | `--md-comp-icon-button-wide-padding-inline`               | Wide-width padding; overrides paddingInline.                                                                    |
| `borderRadius`                   | `--md-comp-icon-button-border-radius`                     | General visual radius, including selection; default existing round/square geometry.                             |
| `squareBorderRadius`             | `--md-comp-icon-button-square-border-radius`              | Square resting geometry, also selected round geometry; falls back to borderRadius.                              |
| `pressedBorderRadius`            | `--md-comp-icon-button-pressed-border-radius`             | Active pressed geometry; falls back to borderRadius, then size-specific pressed corner.                         |
| `outlineWidth`                   | `--md-comp-icon-button-outline-width`                     | Visual border width; existing per-size 1/2/3px default.                                                         |
| `containerColor`                 | `--md-comp-icon-button-container-color`                   | General background color across variants and states.                                                            |
| `iconColor`                      | `--md-comp-icon-button-icon-color`                        | General foreground color inherited by decorative icon content.                                                  |
| `outlineColor`                   | `--md-comp-icon-button-outline-color`                     | General outline color across variants and states.                                                               |
| `selectedContainerColor`         | `--md-comp-icon-button-selected-container-color`          | Selected background, ahead of containerColor.                                                                   |
| `selectedIconColor`              | `--md-comp-icon-button-selected-icon-color`               | Selected foreground, ahead of iconColor.                                                                        |
| `selectedOutlineColor`           | `--md-comp-icon-button-selected-outline-color`            | Selected outline, ahead of outlineColor.                                                                        |
| `disabledContainerColor`         | `--md-comp-icon-button-disabled-container-color`          | Disabled background, ahead of containerColor.                                                                   |
| `disabledIconColor`              | `--md-comp-icon-button-disabled-icon-color`               | Disabled foreground, ahead of iconColor.                                                                        |
| `disabledOutlineColor`           | `--md-comp-icon-button-disabled-outline-color`            | Disabled outline, ahead of outlineColor.                                                                        |
| `focusRingColor`                 | `--md-comp-icon-button-focus-ring-color`                  | Keyboard-visible focus outline color; default theme secondary.                                                  |
| `focusRingWidth`                 | `--md-comp-icon-button-focus-ring-width`                  | Keyboard-visible focus outline width; default 3px.                                                              |
| `focusRingOffset`                | `--md-comp-icon-button-focus-ring-offset`                 | Keyboard-visible focus outline offset; default 3px.                                                             |
| `tonalContainerColor`            | `--md-comp-icon-button-tonal-container-color`             | Tonal background. Falls back to `containerColor`, the enclosing component's default, then `secondaryContainer`. |
| `tonalColor`                     | `--md-comp-icon-button-tonal-color`                       | Tonal icon. Falls back to `iconColor`, contextual defaults, then `onSecondaryContainer`.                        |
| `standardColor`                  | `--md-comp-icon-button-standard-color`                    | Standard icon. Falls back to `iconColor`, contextual defaults, then `onSurfaceVariant`.                         |
| `filledUnselectedContainerColor` | `--md-comp-icon-button-filled-unselected-container-color` | Existing filled-toggle-unselected background; ahead of containerColor.                                          |
| `filledUnselectedColor`          | `--md-comp-icon-button-filled-unselected-color`           | Existing filled-toggle-unselected foreground; ahead of iconColor.                                               |
| `tonalSelectedContainerColor`    | `--md-comp-icon-button-tonal-selected-container-color`    | Existing tonal-selected background; ahead of selectedContainerColor.                                            |
| `tonalSelectedColor`             | `--md-comp-icon-button-tonal-selected-color`              | Existing tonal-selected foreground; ahead of selectedIconColor.                                                 |
| `standardSelectedColor`          | `--md-comp-icon-button-standard-selected-color`           | Existing standard-selected foreground; ahead of selectedIconColor.                                              |

<!-- customization-contract:end -->
