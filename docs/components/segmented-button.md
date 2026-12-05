# SegmentedButton

Baseline Material 3 outlined segmented selection, exported as SegmentedButton and ButtonSegment from
the package root or `/segmented-button`. Component styles, including shared ripple, load automatically. ThemeProvider loads theme defaults.

```tsx
import { ButtonSegment, SegmentedButton } from '@flaut-travel/react-md3e/segmented-button';

<SegmentedButton slotProps={{ root: { 'aria-label': 'Calendar view' } }} defaultValue="week" name="view">
  <ButtonSegment value="day">Day</ButtonSegment>
  <ButtonSegment value="week">Week</ButtonSegment>
  <ButtonSegment value="month">Month</ButtonSegment>
</SegmentedButton>;
```

Use two to five direct ButtonSegment children, optionally through fragments. Each needs a unique,
nonempty string value. Keep labels short and consistent; avoid mixing text and icon-only labels.
The horizontal row does not wrap. Icons are decorative; icon-only segments require aria-label or
aria-labelledby, and the group always requires one of those accessible names.

## API

| Prop                     | Default   | Contract                                                                                                             |
| ------------------------ | --------- | -------------------------------------------------------------------------------------------------------------------- |
| `selectionMode`          | `single`  | Single uses string/null values; multiple uses string arrays.                                                         |
| `value`, `defaultValue`  | unset     | Controlled selection or initial uncontrolled selection. Supply an initial value when a choice should start selected. |
| `onChange(event, value)` | unset     | Observes an attempted change. Returning false or newly preventing the event cancels it.                              |
| `allowEmpty`             | false     | Allows deselecting the current single choice. Multiple selection always permits all or none.                         |
| `disabled`               | false     | Disables the entire group; individual ButtonSegment children also accept disabled.                                   |
| `readOnly`               | false     | Keeps focus/navigation available while preventing changes and ripple.                                                |
| `hideSelectionIndicator` | false     | Hides the checkmark; provide another non-color selection cue when using this option.                                 |
| `selectedIcon`           | checkmark | Replaces the decorative checkmark.                                                                                   |
| `fullWidth`              | false     | Fills the containing pane while preserving equal segment widths. Prefer a constrained container on large screens.    |
| `name`, `form`           | unset     | Submit selected, enabled values through hidden inputs; form can identify an external form.                           |

Native div attributes, handlers and ref belong to SegmentedButton's `slotProps.root`; `slots.root`
replaces its actual root through Base UI while retaining selection and keyboard behavior.
The required group accessible name belongs to that root slot. See [the slot contract](../slots/segmented-button.md).
Native button attributes/ref belong in ButtonSegment's `slotProps.root`, except selection roles,
form naming and button type, which the group owns. ButtonSegment adds `icon` and `disableRipple`.
Its native type is always button, so activation does not submit a surrounding form. A segment's
`slotProps.root.onClick` can prevent selection with preventDefault(). The
[ButtonSegment slot contract](../slots/button-segment.md) exposes its existing visual and hidden-input parts.

With text and an icon, selection crossfades the icon to a checkmark. Without a leading icon, the
checkmark enters beside the text; reserved space avoids changing the group's width. Icon-only
segments keep their identifying icon and add a checkmark alongside it.

Uncontrolled groups restore defaultValue on native form reset, including external form ownership;
a prevented reset leaves selection intact. Controlled values stay application-owned, including on
reset. Reset does not invoke onChange. Disabled values are excluded from submission. Hidden inputs
provide form data, without native required-field validation or a public input-ref API.

## Interaction and rendering

Base UI 1.9.0 ToggleGroup/Toggle own roving focus, wrapping arrows, Home/End, disabled-item skipping
and native Enter/Space activation. The adapter applies radiogroup/radio roles for single selection
and group/checkbox roles for multiple selection, using aria-checked rather than aria-pressed.
Initial Tab entry is the first enabled segment. Arrows move focus; Enter/Space commit selection.
This follows the segmented-button keyboard guidance rather than changing selection on every arrow.
Explicit or inherited HTML dir controls logical corners and arrow direction.

Both components are interactive client entries with server-rendered HTML, usable from an RSC.
ThemeProvider remains a server-compatible CSS scope. Styles are extracted at build time; the browser
only interpolates inherited CSS spring tokens and transient ripple geometry. Color/opacity use fast
effects and indicator/content transforms use fast spatial motion. Reduced motion disables transitions
and ripple animation; forced colors use system outlines, selection colors and visible checkmarks.

## Design sources and adaptations

Read on 2026-11-19:

- Official [overview](https://m3.material.io/components/segmented-buttons/overview),
  [specs](https://m3.material.io/components/segmented-buttons/specs),
  [guidelines](https://m3.material.io/components/segmented-buttons/guidelines) and
  [accessibility](https://m3.material.io/components/segmented-buttons/accessibility), rendered in Chromium.
  These living references have no revision identifier.
- AndroidX [OutlinedSegmentedButtonTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/OutlinedSegmentedButtonTokens.kt),
  token version v0_162, and [SegmentedButton.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SegmentedButton.kt).
  Numerical/color references: 40px visual height, 48px target, 1px outline, full outer corners,
  labelLarge, 18px icons, 12px minimum inline padding and 8px content spacing. Selected colors are
  secondaryContainer/onSecondaryContainer, unselected content is onSurface, borders use outline.
  Disabled content uses 38% onSurface and borders 12% onSurface; selected fill remains visible.
- Requested [M3E CSS reference](https://matraic.github.io/m3e/#/components/segmented-button.html),
  inspected through [ButtonSegmentElement.ts](https://github.com/matraic/m3e/blob/aa2f9ad252c06301e8874d3188d486464e8cc170/packages/web/src/segmented-button/ButtonSegmentElement.ts)
  and [SegmentedButtonElement.ts](https://github.com/matraic/m3e/blob/aa2f9ad252c06301e8874d3188d486464e8cc170/packages/web/src/segmented-button/SegmentedButtonElement.ts).
  Shared outlines, logical corners, icon replacement and a separate visual/touch area informed the
  independent object-CSS implementation. No upstream implementation or icon asset was copied.
- Google's [Material 3 Figma kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit)
  is identified as a design reference; its nodes were not accessible or inspected. No Figma parity
  or pixel-perfect conformance is claimed.

The official May 2025 Expressive update recommends connected button groups for new Expressive UI.
This component intentionally supplies the requested baseline segmented design; the existing
ButtonGroup retains its separate Expressive appearance and API.

Web adaptations include CSS grid for equal segment widths, one shared divider instead of doubled
borders, explicit composition, hidden form values and precomputed theme springs. There are no MD2
aliases, density presets, vertical layouts or Expressive size variants on this baseline component.

The Next fixture `/segmented-buttons`, Storybook Components/SegmentedButton and colocated browser/type
tests cover the public contract. Browser evidence is Chromium only.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### SegmentedButton

Export: `segmentedButtonClasses`. [Authoritative slot and class contract](../slots/segmented-button.md).

| Key         | Stable class                     | Target, state or fallback                                                                       |
| ----------- | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| `root`      | `md3e-SegmentedButton-root`      | Actual Base UI ToggleGroup root; native attributes, handlers, class, style, direction and ref.  |
| `fullWidth` | `md3e-SegmentedButton-fullWidth` | Same root when `fullWidth` is true; fills the containing pane with equal-width segment columns. |

Export: `segmentedButtonTokens`.

| Key                    | CSS custom property                                  | Target, state or fallback                                                                                                                                                 |
| ---------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `segmentMinInlineSize` | `--md-comp-segmented-button-segment-min-inline-size` | `48px`; shared equal-column minimum and each segment's minimum inline size.                                                                                               |
| `containerShape`       | `--md-comp-segmented-button-container-shape`         | `--md-sys-shape-corner-full`, then `9999px`; logical outside corners on the first and last segment. Interior corners stay square.                                         |
| `outlineWidth`         | `--md-comp-segmented-button-outline-width`           | `1px`; each visual outline, the first shared start edge and its state-layer inset consume the same effective width.                                                       |
| `outlineColor`         | `--md-comp-segmented-button-outline-color`           | `--md-sys-color-outline`; all outlines, including the enabled divider beside a disabled segment.                                                                          |
| `disabledOutlineColor` | `--md-comp-segmented-button-disabled-outline-color`  | General `outlineColor`, then 12% `--md-sys-color-on-surface` mixed with transparency; disabled outlines only. The enabled-neighbor divider still consumes `outlineColor`. |

### ButtonSegment

Export: `buttonSegmentClasses`. [Authoritative slot and class contract](../slots/button-segment.md).

| Key                      | Stable class                                | Target, state or fallback                                                                    |
| ------------------------ | ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `root`                   | `md3e-ButtonSegment-root`                   | Actual Base UI Toggle button, with radio/checkbox semantics.                                 |
| `container`              | `md3e-ButtonSegment-container`              | Existing 40px visual surface inside the 48px interaction target.                             |
| `ripple`                 | `md3e-ButtonSegment-ripple`                 | Existing decorative press-feedback surface, sibling of content.                              |
| `content`                | `md3e-ButtonSegment-content`                | Existing layout wrapper for icon container and label/icon.                                   |
| `iconContainer`          | `md3e-ButtonSegment-iconContainer`          | Existing decorative selection/leading-icon stack, when the indicator or leading icon exists. |
| `selectedIcon`           | `md3e-ButtonSegment-selectedIcon`           | Existing group-selectedIcon/checkmark wrapper, unless hideSelectionIndicator.                |
| `icon`                   | `md3e-ButtonSegment-icon`                   | Existing leading-icon wrapper, or icon-only identifying wrapper.                             |
| `label`                  | `md3e-ButtonSegment-label`                  | Existing text-content wrapper, when children are supplied.                                   |
| `input`                  | `md3e-ButtonSegment-input`                  | Existing hidden successful form value, only when group name is supplied.                     |
| `selected`               | `md3e-ButtonSegment-selected`               | Actual native root when Base UI reports pressed/selected, including uncontrolled state.      |
| `disabled`               | `md3e-ButtonSegment-disabled`               | Actual native root when Base UI reports disabled, including group disabled.                  |
| `readOnly`               | `md3e-ButtonSegment-readOnly`               | Actual native root when the owning group is readOnly.                                        |
| `iconOnly`               | `md3e-ButtonSegment-iconOnly`               | Actual native root when children are absent.                                                 |
| `leadingIcon`            | `md3e-ButtonSegment-leadingIcon`            | Actual native root when a leading icon accompanies text.                                     |
| `hideSelectionIndicator` | `md3e-ButtonSegment-hideSelectionIndicator` | Actual native root when its group hides the checkmark.                                       |

Export: `buttonSegmentTokens`.

| Key                        | CSS custom property                                    | Target, state or fallback                                                                                          |
| -------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `minInlineSize`            | `--md-comp-button-segment-min-inline-size`             | Leaf minimum inline size; group `segmentMinInlineSize`, then `48px`. The group grid still owns equal track widths. |
| `minBlockSize`             | `--md-comp-button-segment-min-block-size`              | Native interaction-target minimum height; `48px` (retains existing `4px` block padding).                           |
| `containerMinBlockSize`    | `--md-comp-button-segment-container-min-block-size`    | Visual surface minimum height; `40px`.                                                                             |
| `containerPaddingBlock`    | `--md-comp-button-segment-container-padding-block`     | Surface block padding; `9px`.                                                                                      |
| `containerPaddingInline`   | `--md-comp-button-segment-container-padding-inline`    | Surface inline padding; `12px`.                                                                                    |
| `contentGap`               | `--md-comp-button-segment-content-gap`                 | Icon/label content gap; `8px`; coupled with `iconSize` for resting label centering.                                |
| `iconSize`                 | `--md-comp-button-segment-icon-size`                   | Selection stack, leading/identifying icon and checkmark width/height/font size; `18px`.                            |
| `labelFontFamily`          | `--md-comp-button-segment-label-font-family`           | Native root inherited label font; system `labelLarge` family.                                                      |
| `labelFontSize`            | `--md-comp-button-segment-label-font-size`             | Native root inherited label size; system `labelLarge` size.                                                        |
| `labelLineHeight`          | `--md-comp-button-segment-label-line-height`           | Native root inherited label line height; system `labelLarge` line height.                                          |
| `labelFontWeight`          | `--md-comp-button-segment-label-font-weight`           | Native root inherited label weight; system `labelLarge` weight.                                                    |
| `labelLetterSpacing`       | `--md-comp-button-segment-label-letter-spacing`        | Native root inherited tracking; system `labelLarge` tracking.                                                      |
| `outlineWidth`             | `--md-comp-button-segment-outline-width`               | Effective shared-start/container outline and state-layer inset; group `outlineWidth`, then `1px`.                  |
| `outlineColor`             | `--md-comp-button-segment-outline-color`               | General outline and enabled-neighbor divider; group `outlineColor`, then system `outline`.                         |
| `disabledOutlineColor`     | `--md-comp-button-segment-disabled-outline-color`      | Disabled outline; group disabled token, then leaf general token, group general token, then 12% `onSurface`.        |
| `containerColor`           | `--md-comp-button-segment-container-color`             | General surface fill; `transparent`.                                                                               |
| `selectedContainerColor`   | `--md-comp-button-segment-selected-container-color`    | Selected fill; general `containerColor`, then `secondaryContainer`. Disabled selected fill remains visible.        |
| `contentColor`             | `--md-comp-button-segment-content-color`               | General inherited icon/label color; system `onSurface`.                                                            |
| `selectedContentColor`     | `--md-comp-button-segment-selected-content-color`      | Selected content; general `contentColor`, then `onSecondaryContainer`.                                             |
| `disabledContentColor`     | `--md-comp-button-segment-disabled-content-color`      | Disabled content, even when selected; general `contentColor`, then 38% `onSurface`.                                |
| `focusIndicatorColor`      | `--md-comp-button-segment-focus-indicator-color`       | Focus-visible outline; system `secondary`.                                                                         |
| `focusIndicatorWidth`      | `--md-comp-button-segment-focus-indicator-width`       | Focus-visible outline width; `3px`.                                                                                |
| `focusIndicatorOffset`     | `--md-comp-button-segment-focus-indicator-offset`      | Focus-visible outline offset; `3px`.                                                                               |
| `hoverStateLayerOpacity`   | `--md-comp-button-segment-hover-state-layer-opacity`   | Enabled hover state-layer opacity; `0.08`.                                                                         |
| `focusStateLayerOpacity`   | `--md-comp-button-segment-focus-state-layer-opacity`   | Enabled focus-visible state-layer opacity; `0.1`.                                                                  |
| `pressedStateLayerOpacity` | `--md-comp-button-segment-pressed-state-layer-opacity` | Enabled active state-layer opacity without ripple, excluding readOnly; `0.1`.                                      |

<!-- customization-contract:end -->
