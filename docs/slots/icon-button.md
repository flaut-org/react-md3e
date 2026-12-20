# IconButton slots

| Slot   | Default                           | Props / behavior                                                                                                                        |
| ------ | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `root` | Base UI Button rendering `button` | Native button props, data attributes, class/style, events, ref, and required accessible name. Replaced with Base UI render composition. |

```tsx
<IconButton
  variant="tonal"
  selected={favorite}
  slots={{ root: CustomButton }}
  slotProps={{
    root: (state) => ({
      'aria-label': 'Favorite',
      'className': state.selected ? 'selected-action' : 'action',
      'onClick': () => setFavorite(!favorite),
      'ref': buttonRef,
    }),
  }}
>
  <FavoriteIcon />
</IconButton>
```

`slotProps` and its named `root` entry are required. Both a static object and an owner-state callback
must provide `aria-label` or `aria-labelledby`; resolved values are also checked for nonempty text
at runtime. `aria-labelledby` must reference existing meaningful text. Children stay decorative.

Own props are `children`, `variant`, `size`, `shape`, `width`, `selected`, `disabled`, `disableRipple`,
`slots`, and `slotProps`. Every native decoration goes to `slotProps.root`: accessible name and other
ARIA attributes, `id`, `dir`, `type`, `name`, `value`, `form`, `className`, `style`, events and ref.
The default native `type` stays `button`; use `slotProps.root.type="submit"` for form submission.

Owner state contains resolved `variant`, `size`, `shape`, `width`, `disabled`, `disableRipple`, and
the current optional `selected`. A root callback resolves once per render. Classes and styles merge;
consumer event handlers compose before internal ripple handlers. Selected/disabled semantics, button
role and required visual data attributes remain component-owned even if slot props conflict.

Custom roots must forward native props and ref to their actual control and retain supplied children.
A forwarding native button preserves the existing native disabled visuals and form behavior. Other
intrinsic tags use Base UI's nonnative button behavior; anchor navigation is not an IconButton feature.
Default slot prop types describe a button; replacing the root does not introduce unrestricted props
or promise a different ref type. Registered own-prop-only library replacements receive native props
through the internal slot bridge. The bridge also routes primitive-injected native decorations into
IconButton's root while retaining its own size/variant and translating injected `aria-pressed` to
the controlled `selected` state.

See [IconButton](../components/icon-button.md) for MD3 dimensions and token sources.
Figma parity remains unverified.

## Sources and adaptations

The 2026-12-03 review used these sources:

- [Official Material UI IconButton API](https://mui.com/material-ui/api/icon-button/).
- [Material UI 9.6.0 IconButton source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/IconButton/IconButton.js)
  and [current master source](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/IconButton/IconButton.js).
- [Base UI Button 1.9.0](https://base-ui.com/react/components/button).
- [WAI-ARIA button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/).

Only MUI's `root` part applies to this component's current anatomy. MUI's `loadingIndicator` and
`loadingWrapper` accompany a loading feature that this IconButton does not implement; there are no
inert loading slots. The MD3 visual container and icon wrapper expose styling-only classes below,
not replacement slots; the ripple surface remains private.
No MUI source is copied, no `.Mui*` classes are generated, and MUI's MD2 dimensions, size values,
negative-margin edge behavior and ButtonBase/native prop inheritance are not compatibility promises.

<!-- customization-contract:start -->

## CSS customization

Import `iconButtonClasses` / `IconButtonClassKey` and `iconButtonTokens` /
`IconButtonTokenKey` from `@flaut-travel/react-md3e/icon-button` or the package root.
These are readonly literal constants, not generated hashes or a styling runtime.
The [customization contract](../customization.md) defines reset/library/app layer order.

### Stable classes

| Key              | Stable class                     | Target and purpose                                                                    |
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

Only root is a replacement slot. Container/icon are existing styling-only parts, not new slots.
The ripple implementation and user-supplied SVG content are not exposed as structural class API.
Native focus/active/hover and transient ripple-ink detection remain CSS-driven. Compatible native
and diagnostic attributes remain in markup but are not the structural styling API.

### Component tokens

Declare these on the root or an ancestor; defaults are consumed through CSS fallbacks and never
redeclared as public descendant/inline defaults. More specific state/width controls outrank general
controls, then fall back to the original system role or size-specific literal. Forced-colors rules
retain the native system palette over authored color tokens.

Toggle-color predicates use `:where()` so their weight matches the base variant rules. Later
disabled rules therefore retain priority over selected/unselected colors without selector repetition;
disabled-specific tokens also win over legacy selected-color controls. Browser press/focus state
selectors are not replaced by newly synchronized React state.

| Key                              | Custom property                                           | Meaning and fallback                                                                                            |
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

The native root remains at least 48px in each dimension. The visual container can be intentionally
customized through tokens without enlarging or shrinking the interaction target below that floor.

```tsx
import { IconButton, iconButtonClasses, iconButtonTokens } from '@flaut-travel/react-md3e/icon-button';

<IconButton slotProps={{ root: { 'aria-label': 'Save', 'className': 'save-action' } }}>
  <SaveIcon />
</IconButton>;
```

Use `iconButtonTokens.iconSize` as a computed property name in a CSS object, or the corresponding
custom-property string in plain CSS. Use `iconButtonClasses.container` to target the visual surface
without relying on a child span selector or the private compiled class. No Linaria compiler is
required for plain CSS consumers.

<!-- customization-contract:end -->
