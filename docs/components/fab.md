# Floating action buttons

Use `Fab` for an icon action, `ExtendedFab` for an action with a label, or `FabMenu` for a group
of `FabMenuItem` actions. Import from the package root, `/fab`, `/extended-fab`, or `/fab-menu`.
Component imports load the compiled CSS.

Pass native attributes, events, styles, and refs through the corresponding slots:
[Fab](../slots/fab.md), [ExtendedFab](../slots/extended-fab.md),
[FabMenu](../slots/fab-menu.md), and [FabMenuItem](../slots/fab-menu-item.md).
The example uses icon components supplied by the application.

```tsx
<>
  <Fab
    slotProps={{
      root: {
        'aria-label': 'Create document',
      },
    }}
  >
    <AddIcon />
  </Fab>
  <ExtendedFab startIcon={<EditIcon />}>Compose</ExtendedFab>
  <FabMenu label="Create" closeLabel="Close create menu" icon={<AddIcon />}>
    <FabMenuItem icon={<DocumentIcon />}>Document</FabMenuItem>
    <FabMenuItem icon={<FolderIcon />}>Folder</FabMenuItem>
  </FabMenu>
</>
```

## Buttons

| Component/size                  | Container | Icon | Corner | Label         | Extended inset / icon gap |
| ------------------------------- | --------- | ---- | ------ | ------------- | ------------------------- |
| Fab small (legacy)              | 40px      | 24px | 12px   | —             | —                         |
| Fab regular / ExtendedFab small | 56px      | 24px | 16px   | titleMedium   | 16px / 8px                |
| medium                          | 80px      | 28px | 20px   | titleLarge    | 26px / 12px               |
| large                           | 96px      | 36px | 28px   | headlineSmall | 28px / 16px               |

Fab centers text and SVG icons in the same fixed-size box. Increasing the root font size
does not enlarge the icon or shift it within the button.

Fab defaults to `regular`. ExtendedFab defaults to `small`. Both are 56px high.
For new designs, prefer `regular`, `medium`, or `large` to the legacy 40px Fab.
A small ExtendedFab uses `titleMedium`, not the earlier `labelLarge` role. Large icons follow
the 36px measurement in the Material specification rather than the older 32px AndroidX token.

`color` is primaryContainer (default), secondaryContainer, tertiaryContainer, primary, secondary,
tertiary or legacy surface. Container names are explicit and are not aliases for tone colors.
`lowered` changes resting/hover elevation from 3/4 to 1/2. Focus and press retain resting elevation;
the rounded rectangle does not morph on press. Disabled styling, native refs/forms, `href`,
target/rel/download and ripple reuse Button. Fab requires aria-label or aria-labelledby in slotProps.root; its icon
is decorative. Tooltip composes separately. Applications own placement and scroll behavior.
Use one primary floating action per screen, normally at the bottom trailing edge with 16px margins
(24px on larger windows). FAB menus group related actions rather than primary navigation.

ExtendedFab takes a text label and optional `startIcon`. `extended={false}` requires an icon and
keeps the accessible name while collapsing to the matching Fab size. Plain string labels supply
that name; complex labels need aria-label/aria-labelledby when collapsed. Intrinsic width,
padding and label opacity interpolate with CSS; there is no DOM measurement or runtime styling.
The minimum width matches the container height, including for short text-only labels.
The leading icon area centers SVG and text/font icons at the size-specific icon size; collapsed
buttons keep equal leading and trailing insets in both directions.

## FAB menu

FabMenu owns its toggle, accepts 2–6 flat FabMenuItem actions (fragments/conditional items allowed),
and opens above its trailing edge. It accepts regular/medium/large and primary/secondary/tertiary.
The closed button uses the family container role; opening changes it to a 56px circular close
button with the tone role and 20px close icon. The close button shares the original FAB's **top
trailing corner**, including for larger sizes. The layout reserves the original button's size.

Items hug their content, with 56px minimum height, 24px leading/trailing insets, 24px icons,
titleMedium labels, 8px icon gaps and 4px between items. The button/item gap is 8px.
RTL mirrors alignment and icon placement. Long labels wrap rather than truncate. The default corner
radius stops at 28px, so a 56px item has full corners and taller items keep every line visible. The viewport
constrains and scrolls the popup; the close button stays outside its scrolling area.

This API intentionally adapts native floating-pill presentation to the web. Official web guidance
uses FAB + Menu; this implementation composes the existing Menu and MenuItem, retaining their
menu/menuitem semantics, keyboard navigation, typeahead, outside/Escape/Tab dismissal, canceled
activation and focus restoration. Pointer opening initially focuses Menu; keyboard opening selects
an item. It does not copy Android's initial focus on the close button. Native web Menu styling can
also be composed directly with Fab as its trigger.

`open`, `defaultOpen`, `onOpenChange` and `onClose` follow Menu's cancelable native-event contract.
`label` names the closed toggle and popup; `closeLabel` (default "Close menu") names the expanded
toggle. `slotProps.fab` decorates the toggle; legacy `fabProps` retains native button props/ref and disableRipple; the toggle always has
type="button". `menuProps` supplies remaining popup options, including naming, container, offset,
collision padding, keepMounted, modal and finalFocus. Native div props/ref apply to the wrapper through `slotProps.root`.
Actions use FabMenuItem's native link and cancelable onClick support, not nested menus or settings
controls. Item disabled state and disableRipple remain independently available.
Disabled items remain discoverable by keyboard and cannot activate, following Menu's behavior.

## Motion and boundaries

Button size/shape and icon changes use fast spatial springs; color/opacity use fast effects.
The positioner reserves the width of the widest action's content. The popup and items expand
from its trailing edge without moving the anchor. The reveal clips content instead of scaling
it, so glyphs retain their dimensions. Stagger thresholds are computed **at build time**
from the AndroidX slow-effects visibility counter and emitted for the finite 2–6 item cases. They
reference the shared slow-effects duration. Opening reveals bottom to top; closing reverses this
order. Popup visibility retains the DOM through the last item exit because Base UI observes the
popup's own transition lifecycle. All finite transitions honor reduced motion. Forced colors retain
button/item boundaries and focus. No UI spring solver, style insertion or mandatory provider is added.

Fab/ExtendedFab and the shared private FabButton are passive server-compatible wrappers around
Button's existing client boundary. FabMenu owns actual open state and is a client entry; its item
wrapper stays passive and delegates to MenuItem. Root exports remain server importable.

## Sources

Read/rendered in Chromium on 2026-11-23:

- Official FAB [overview](https://m3.material.io/components/floating-action-button/overview),
  [specs](https://m3.material.io/components/floating-action-button/specs),
  [guidelines](https://m3.material.io/components/floating-action-button/guidelines),
  [accessibility](https://m3.material.io/components/floating-action-button/accessibility).
- Official Extended FAB [overview](https://m3.material.io/components/extended-fab/overview),
  [specs](https://m3.material.io/components/extended-fab/specs),
  [guidelines](https://m3.material.io/components/extended-fab/guidelines).
- The official [Extended FAB measurement illustration](https://lh3.googleusercontent.com/9IwzFk5XDN4m9vzImfQxg0mR1AtQJ86eAkPH3xC5h2GPFNLw5Wqd0VWHGgMOUOSFF32Iv3M3ypdaXDq9lJRUf9xBuZXQcPS3iw7oWPLa3zqV_A=s0)
  verifies 8/12/16px icon-label gaps, rather than the older generated token values 8/16/20px.
- Official FAB Menu [overview](https://m3.material.io/components/fab-menu/overview),
  [specs](https://m3.material.io/components/fab-menu/specs),
  [guidelines](https://m3.material.io/components/fab-menu/guidelines),
  [accessibility](https://m3.material.io/components/fab-menu/accessibility).
- AndroidX [FloatingActionButton.kt](https://github.com/androidx/androidx/blob/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButton.kt),
  [FloatingActionButtonMenu.kt](https://github.com/androidx/androidx/blob/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButtonMenu.kt)
  and FAB/ExtendedFab/FabMenu token tables (v0_14_0) at that revision. Numerical data and semantic
  motion assignments informed the independent CSS implementation.
- [m3e FAB](https://matraic.github.io/m3e/components/fab.html) and
  [FAB Menu](https://matraic.github.io/m3e/components/fab-menu.html), source revision
  [54bb59c2a8270dd6fde905b68761d3e968cad81a](https://github.com/matraic/m3e/tree/54bb59c2a8270dd6fde905b68761d3e968cad81a/packages/web/src).
  Official measurements and Kotlin corrections of stale generated gap/icon tokens take precedence
  over differing m3e values (including its large 20px icon gap). No m3e/AndroidX implementation or icon source was copied.

See [Button](button.md), [Menu](menu.md) and [motion](../motion.md) for reused behavior, provenance,
Figma access and sampled-spring limitations. Exact Figma/video parity, physical velocity
preservation and untested browsers are not claimed.

Colocated behavior/type checks exercise native forms/links/refs, current size and color tokens,
controlled cancellation, repeated/interrupted opening, keyboard focus, typeahead, RTL, dark portals,
viewport scrolling, reduced motion, forced colors, RSC and streaming. Motion samples cover both
schemes and verify unscaled glyphs and complete exits. Open-popup axe checks exclude Base UI's
visually hidden focus sentinels, whose purpose is to redirect Tab immediately. Package checks verify
CSS dependency closure, passive wrappers and absence of a UI spring solver. Browser evidence is
limited to Chromium; intrinsic-width interpolation uses the browser's `interpolate-size` support.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Fab

Export: `fabClasses`. [Authoritative slot and class contract](../slots/fab.md).

| Key                       | Stable class                       | Target, state or fallback                                                                                                    |
| ------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-Fab-root`                    | Actual Button/Base UI button or link, including native, forwarding and registered root replacements; consumer classes merge. |
| `icon`                    | `md3e-Fab-icon`                    | Existing decorative icon wrapper, including replacements; no new wrapper.                                                    |
| `sizeSmall`               | `md3e-Fab-sizeSmall`               | `md3e-Fab-<key>` — Root; exactly one class for normalized own `size`.                                                        |
| `sizeRegular`             | `md3e-Fab-sizeRegular`             | `md3e-Fab-<key>` — Root; exactly one class for normalized own `size`.                                                        |
| `sizeMedium`              | `md3e-Fab-sizeMedium`              | `md3e-Fab-<key>` — Root; exactly one class for normalized own `size`.                                                        |
| `sizeLarge`               | `md3e-Fab-sizeLarge`               | `md3e-Fab-<key>` — Root; exactly one class for normalized own `size`.                                                        |
| `colorPrimaryContainer`   | `md3e-Fab-colorPrimaryContainer`   | `md3e-Fab-<key>` — Root; exactly one class for normalized own `color`.                                                       |
| `colorSecondaryContainer` | `md3e-Fab-colorSecondaryContainer` | `md3e-Fab-<key>` — Root; exactly one class for normalized own `color`.                                                       |
| `colorTertiaryContainer`  | `md3e-Fab-colorTertiaryContainer`  | `md3e-Fab-<key>` — Root; exactly one class for normalized own `color`.                                                       |
| `colorPrimary`            | `md3e-Fab-colorPrimary`            | `md3e-Fab-<key>` — Root; exactly one class for normalized own `color`.                                                       |
| `colorSecondary`          | `md3e-Fab-colorSecondary`          | `md3e-Fab-<key>` — Root; exactly one class for normalized own `color`.                                                       |
| `colorTertiary`           | `md3e-Fab-colorTertiary`           | `md3e-Fab-<key>` — Root; exactly one class for normalized own `color`.                                                       |
| `colorSurface`            | `md3e-Fab-colorSurface`            | `md3e-Fab-<key>` — Root; exactly one class for normalized own `color`.                                                       |
| `lowered`                 | `md3e-Fab-lowered`                 | Root when own `lowered` is true.                                                                                             |
| `disabled`                | `md3e-Fab-disabled`                | Root when own `disabled` is true; native/ARIA semantics remain authoritative.                                                |

Export: `fabTokens`.

| Key                      | CSS custom property                      | Target, state or fallback                                                                                                                    |
| ------------------------ | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerSize`          | `--md-comp-fab-container-size`           | Both square dimensions in every size: small 40px, regular 56px, medium 80px, large 96px.                                                     |
| `containerShape`         | `--md-comp-fab-container-shape`          | Resting/pressed corner radius in every size: system medium/large/large-increased/extra-large, with 12/16/20/28px fallbacks. No press morph.  |
| `iconSize`               | `--md-comp-fab-icon-size`                | Icon wrapper dimensions/font size and default direct SVG sizing: 24/24/28/36px. Consumer inline SVG sizing retains normal inline precedence. |
| `containerColor`         | `--md-comp-fab-container-color`          | All seven color roles and disabled fallback. Original role is the explicit container/tone; surface uses surfaceContainerHigh.                |
| `color`                  | `--md-comp-fab-color`                    | All seven foreground roles and disabled fallback. Original role is the matching on-role; surface uses primary.                               |
| `elevation`              | `--md-comp-fab-elevation`                | General shadow in resting, lowered, hover and disabled states; original resting level 3.                                                     |
| `hoverElevation`         | `--md-comp-fab-hover-elevation`          | Hover shadow before general elevation; original level 4.                                                                                     |
| `loweredElevation`       | `--md-comp-fab-lowered-elevation`        | Lowered resting shadow before general elevation; original level 1.                                                                           |
| `loweredHoverElevation`  | `--md-comp-fab-lowered-hover-elevation`  | Lowered hover shadow before hoverElevation, loweredElevation and elevation; original level 2.                                                |
| `disabledContainerColor` | `--md-comp-fab-disabled-container-color` | Disabled background before containerColor; original onSurface 10% / transparent.                                                             |
| `disabledColor`          | `--md-comp-fab-disabled-color`           | Disabled foreground before color; original onSurface 38% / transparent.                                                                      |
| `disabledElevation`      | `--md-comp-fab-disabled-elevation`       | Disabled shadow before elevation; original none. Disabled ignores hover/lowered-specific controls.                                           |

### ExtendedFab

Export: `extendedFabClasses`. [Authoritative slot and class contract](../slots/extended-fab.md).

| Key                       | Stable class                               | Target, state or fallback                                                                                                                        |
| ------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `root`                    | `md3e-ExtendedFab-root`                    | Actual Button/Base UI button or link, including native, forwarding and registered root replacements; consumer classes merge.                     |
| `icon`                    | `md3e-ExtendedFab-icon`                    | Existing leading Button icon wrapper, only with startIcon; decorative, including replacements, without a new wrapper.                            |
| `label`                   | `md3e-ExtendedFab-label`                   | Existing ExtendedFab label/opacity-transition target, including replacements; contains owned children and is aria-hidden when collapsed.         |
| `sizeSmall`               | `md3e-ExtendedFab-sizeSmall`               | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own size. Small maps to shared FAB regular geometry, not the legacy 40px size. |
| `sizeMedium`              | `md3e-ExtendedFab-sizeMedium`              | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own size. Small maps to shared FAB regular geometry, not the legacy 40px size. |
| `sizeLarge`               | `md3e-ExtendedFab-sizeLarge`               | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own size. Small maps to shared FAB regular geometry, not the legacy 40px size. |
| `colorPrimaryContainer`   | `md3e-ExtendedFab-colorPrimaryContainer`   | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own color.                                                                     |
| `colorSecondaryContainer` | `md3e-ExtendedFab-colorSecondaryContainer` | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own color.                                                                     |
| `colorTertiaryContainer`  | `md3e-ExtendedFab-colorTertiaryContainer`  | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own color.                                                                     |
| `colorPrimary`            | `md3e-ExtendedFab-colorPrimary`            | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own color.                                                                     |
| `colorSecondary`          | `md3e-ExtendedFab-colorSecondary`          | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own color.                                                                     |
| `colorTertiary`           | `md3e-ExtendedFab-colorTertiary`           | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own color.                                                                     |
| `colorSurface`            | `md3e-ExtendedFab-colorSurface`            | `md3e-ExtendedFab-<key>` — Root; exactly one class for normalized own color.                                                                     |
| `expanded`                | `md3e-ExtendedFab-expanded`                | `md3e-ExtendedFab-<key>` — Root; exactly one class matching own extended (true/false), not animation progress.                                   |
| `collapsed`               | `md3e-ExtendedFab-collapsed`               | `md3e-ExtendedFab-<key>` — Root; exactly one class matching own extended (true/false), not animation progress.                                   |
| `lowered`                 | `md3e-ExtendedFab-lowered`                 | Root when own lowered is true.                                                                                                                   |
| `disabled`                | `md3e-ExtendedFab-disabled`                | Root when own disabled is true; native/ARIA semantics remain authoritative.                                                                      |

Export: `extendedFabTokens`.

| Key                      | CSS custom property                               | Target, state or fallback                                                                                                           |
| ------------------------ | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `minWidth`               | `--md-comp-extended-fab-min-width`                | Root minimum inline size in both modes; shared effective container height (56/80/96px by size).                                     |
| `paddingInline`          | `--md-comp-extended-fab-padding-inline`           | General root inline padding in every size/mode. Expanded defaults are shared size-specific insets 16/26/28px.                       |
| `contentGap`             | `--md-comp-extended-fab-content-gap`              | General root icon/content gap in every size/mode. Expanded defaults are shared size-specific gaps 8/12/16px.                        |
| `collapsedPaddingInline` | `--md-comp-extended-fab-collapsed-padding-inline` | Collapsed padding before paddingInline; original `(effective container height - effective icon size) / 2`, preserving equal insets. |
| `collapsedContentGap`    | `--md-comp-extended-fab-collapsed-content-gap`    | Collapsed gap before contentGap; original 0px.                                                                                      |
| `labelFontFamily`        | `--md-comp-extended-fab-label-font-family`        | Owned label font family; original inherited titleMedium/titleLarge/headlineSmall family by size.                                    |
| `labelFontSize`          | `--md-comp-extended-fab-label-font-size`          | Owned label font size; original inherited size-specific role (1/1.375/1.5rem).                                                      |
| `labelLineHeight`        | `--md-comp-extended-fab-label-line-height`        | Owned label line height; original inherited size-specific role (1.5/1.75/2rem).                                                     |
| `labelFontWeight`        | `--md-comp-extended-fab-label-font-weight`        | Owned label weight; original inherited size-specific role (500/400/400).                                                            |
| `labelLetterSpacing`     | `--md-comp-extended-fab-label-letter-spacing`     | Owned label tracking; original inherited size-specific role (0.0125/0/0rem).                                                        |

### FabMenu

Export: `fabMenuClasses`. [Authoritative slot and class contract](../slots/fab-menu.md).

| Key              | Stable class                  | Target, state or fallback                                                                                  |
| ---------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-FabMenu-root`           | Existing outer native square-reservation element, including replacements.                                  |
| `fab`            | `md3e-FabMenu-fab`            | Actual native FabButton/Button toggle, including forwarding/registered replacements.                       |
| `icons`          | `md3e-FabMenu-icons`          | Existing inner icon-choreography span, including replacements.                                             |
| `icon`           | `md3e-FabMenu-icon`           | Existing action-icon span, including replacements.                                                         |
| `openIcon`       | `md3e-FabMenu-openIcon`       | Existing close SVG/path container, including replacements.                                                 |
| `portal`         | `md3e-FabMenu-portal`         | Menu's native portal root, when mounted.                                                                   |
| `backdrop`       | `md3e-FabMenu-backdrop`       | Optional configured native Base UI backdrop; absent by default.                                            |
| `positioner`     | `md3e-FabMenu-positioner`     | Actual Menu native positioner, when mounted.                                                               |
| `actions`        | `md3e-FabMenu-actions`        | All three classes on the same actual native popup/menu; no extra wrapper.                                  |
| `paper`          | `md3e-FabMenu-paper`          | All three classes on the same actual native popup/menu; no extra wrapper.                                  |
| `list`           | `md3e-FabMenu-list`           | All three classes on the same actual native popup/menu; no extra wrapper.                                  |
| `sizeRegular`    | `md3e-FabMenu-sizeRegular`    | Exactly one normalized own-size class on root, toggle and popup.                                           |
| `sizeMedium`     | `md3e-FabMenu-sizeMedium`     | Exactly one normalized own-size class on root, toggle and popup.                                           |
| `sizeLarge`      | `md3e-FabMenu-sizeLarge`      | Exactly one normalized own-size class on root, toggle and popup.                                           |
| `colorPrimary`   | `md3e-FabMenu-colorPrimary`   | Exactly one normalized own-color class on root, toggle and popup.                                          |
| `colorSecondary` | `md3e-FabMenu-colorSecondary` | Exactly one normalized own-color class on root, toggle and popup.                                          |
| `colorTertiary`  | `md3e-FabMenu-colorTertiary`  | Exactly one normalized own-color class on root, toggle and popup.                                          |
| `itemCount2`     | `md3e-FabMenu-itemCount2`     | Exactly one accepted flattened action-count class on root, toggle and popup; finite stagger configuration. |
| `itemCount3`     | `md3e-FabMenu-itemCount3`     | Exactly one accepted flattened action-count class on root, toggle and popup; finite stagger configuration. |
| `itemCount4`     | `md3e-FabMenu-itemCount4`     | Exactly one accepted flattened action-count class on root, toggle and popup; finite stagger configuration. |
| `itemCount5`     | `md3e-FabMenu-itemCount5`     | Exactly one accepted flattened action-count class on root, toggle and popup; finite stagger configuration. |
| `itemCount6`     | `md3e-FabMenu-itemCount6`     | Exactly one accepted flattened action-count class on root, toggle and popup; finite stagger configuration. |
| `open`           | `md3e-FabMenu-open`           | Exactly one accepted effective-state class on root, toggle and popup. Disabled forces closed.              |
| `closed`         | `md3e-FabMenu-closed`         | Exactly one accepted effective-state class on root, toggle and popup. Disabled forces closed.              |
| `lowered`        | `md3e-FabMenu-lowered`        | Root, toggle and popup when own lowered is true.                                                           |
| `disabled`       | `md3e-FabMenu-disabled`       | Root, toggle and popup when own disabled is true; native semantics remain authoritative.                   |

Export: `fabMenuTokens`.

| Key                  | CSS custom property                       | Target, state or fallback                                                                                                                         |
| -------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reservedSize`       | `--md-comp-fab-menu-reserved-size`        | Both outer reservation dimensions, all states; public Fab containerSize, then regular/medium/large 56/80/96px.                                    |
| `openContainerSize`  | `--md-comp-fab-menu-open-container-size`  | Open toggle dimensions; public Fab containerSize, then 56px.                                                                                      |
| `openContainerShape` | `--md-comp-fab-menu-open-container-shape` | Open toggle radius; public Fab containerShape, then full corner capped at half effective height.                                                  |
| `openIconSize`       | `--md-comp-fab-menu-open-icon-size`       | Open shared icon-wrapper size; public Fab iconSize, then 20px.                                                                                    |
| `openContainerColor` | `--md-comp-fab-menu-open-container-color` | Open toggle background; public Fab containerColor, then primary/secondary/tertiary tone.                                                          |
| `openColor`          | `--md-comp-fab-menu-open-color`           | Open toggle foreground; public Fab color, then matching on-tone.                                                                                  |
| `openElevation`      | `--md-comp-fab-menu-open-elevation`       | Open resting shadow; applicable public Fab loweredElevation/elevation, then original level 3.                                                     |
| `openHoverElevation` | `--md-comp-fab-menu-open-hover-elevation` | Open hover shadow before applicable Fab hover/lowered controls and general openElevation/Fab elevation; original level 4, including lowered open. |
| `openZIndex`         | `--md-comp-fab-menu-open-z-index`         | Open outer root stacking level, original 1401; no closed stacking level is imposed.                                                               |
| `actionsGap`         | `--md-comp-fab-menu-actions-gap`          | Native popup gap between actions, original 4px. Trigger offset remains Menu's native offset option (8px default), not a CSS token.                |
| `actionsFilter`      | `--md-comp-fab-menu-actions-filter`       | Popup group elevation filter, original two themed drop shadows; forced colors preserves none.                                                     |

### FabMenuItem

Export: `fabMenuItemClasses`. [Authoritative slot and class contract](../slots/fab-menu-item.md).

| Key           | Stable class                   | Target, state or fallback                                                                 |
| ------------- | ------------------------------ | ----------------------------------------------------------------------------------------- |
| `root`        | `md3e-FabMenuItem-root`        | Actual MenuItem native div/anchor action; also the parent's width/opacity stagger target. |
| `fab`         | `md3e-FabMenuItem-fab`         | Alias class on that same native action, not an extra FAB or wrapper.                      |
| `content`     | `md3e-FabMenuItem-content`     | Existing inverse-scale body span containing the icon and primary label.                   |
| `leadingIcon` | `md3e-FabMenuItem-leadingIcon` | Decorative leading native slot, mounted only when `icon` exists.                          |
| `label`       | `md3e-FabMenuItem-label`       | Existing native primary-label slot, inside MenuItem's primary text wrapper.               |

Export: `fabMenuItemTokens`.

| Key                      | CSS custom property                                | Target, state or fallback                                                                                                |
| ------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `minHeight`              | `--md-comp-fab-menu-item-min-height`               | Both action and content minimum block size: 56px.                                                                        |
| `minWidth`               | `--md-comp-fab-menu-item-min-width`                | Content minimum inline size: 56px.                                                                                       |
| `paddingBlock`           | `--md-comp-fab-menu-item-padding-block`            | Content block insets: 16px.                                                                                              |
| `paddingInline`          | `--md-comp-fab-menu-item-padding-inline`           | Content leading/trailing insets: 24px.                                                                                   |
| `contentGap`             | `--md-comp-fab-menu-item-content-gap`              | Content icon/label gap: 8px.                                                                                             |
| `containerShape`         | `--md-comp-fab-menu-item-container-shape`          | All action corners: system full corner capped at half the action's minimum height (28px by default).                     |
| `containerColor`         | `--md-comp-fab-menu-item-container-color`          | Action background: parent primary/secondary/tertiary container role; disabled falls back to onSurface 10% / transparent. |
| `disabledContainerColor` | `--md-comp-fab-menu-item-disabled-container-color` | Disabled background before `containerColor`; original onSurface 10% / transparent.                                       |
| `iconSize`               | `--md-comp-fab-menu-item-icon-size`                | Leading icon's width, height and font size: 24px.                                                                        |
| `labelFontFamily`        | `--md-comp-fab-menu-item-label-font-family`        | Label font family: system titleMedium.                                                                                   |
| `labelFontSize`          | `--md-comp-fab-menu-item-label-font-size`          | Label font size: system titleMedium (1rem).                                                                              |
| `labelLineHeight`        | `--md-comp-fab-menu-item-label-line-height`        | Label line height: system titleMedium (1.5rem).                                                                          |
| `labelFontWeight`        | `--md-comp-fab-menu-item-label-font-weight`        | Label weight: system titleMedium (500).                                                                                  |
| `labelLetterSpacing`     | `--md-comp-fab-menu-item-label-letter-spacing`     | Label tracking: system titleMedium (0.0125rem).                                                                          |

<!-- customization-contract:end -->
