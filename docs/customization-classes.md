# Component class and token reference

Generated from the explicit public class/token maps and authoritative slot guides by
`npm run docs:customization`. Do not edit this generated view directly. See
[CSS customization](customization.md) for layers, inheritance and compatibility.

## Breadcrumbs

Export: `breadcrumbsClasses`. [Authoritative slot and class contract](slots/breadcrumbs.md).

| Key                | Stable class                        | Target, state or fallback                                             |
| ------------------ | ----------------------------------- | --------------------------------------------------------------------- |
| `root`             | `md3e-Breadcrumbs-root`             | Native navigation root                                                |
| `list`             | `md3e-Breadcrumbs-list`             | Ordered list and local horizontal scroll container                    |
| `item`             | `md3e-Breadcrumbs-item`             | Destination li and its preceding separator; reserves48px touch height |
| `lastItem`         | `md3e-Breadcrumbs-lastItem`         | Final li's static/inheriting text color; no generated ARIA state      |
| `separator`        | `md3e-Breadcrumbs-separator`        | Decorative span preceding every level after the first                 |
| `defaultSeparator` | `md3e-Breadcrumbs-defaultSeparator` | Span with built-in bidi-mirrored chevron                              |
| `noWrap`           | `md3e-Breadcrumbs-noWrap`           | Root when wrap=false                                                  |

Export: `breadcrumbsTokens`.

| Key              | CSS custom property                     | Target, state or fallback                                            |
| ---------------- | --------------------------------------- | -------------------------------------------------------------------- |
| `color`          | `--md-comp-breadcrumbs-color`           | Static/inheriting root text: onSurfaceVariant; Button owns its color |
| `currentColor`   | `--md-comp-breadcrumbs-current-color`   | Last static/inheriting label: general color, then onSurface          |
| `fontFamily`     | `--md-comp-breadcrumbs-font-family`     | Root static/inheriting text: labelLarge font; Button owns its font   |
| `fontSize`       | `--md-comp-breadcrumbs-font-size`       | Root static/inheriting text: labelLarge size                         |
| `lineHeight`     | `--md-comp-breadcrumbs-line-height`     | Root static/inheriting text: labelLarge line height                  |
| `fontWeight`     | `--md-comp-breadcrumbs-font-weight`     | Root static/inheriting text: labelLarge weight                       |
| `letterSpacing`  | `--md-comp-breadcrumbs-letter-spacing`  | Root static/inheriting text: labelLarge tracking                     |
| `gap`            | `--md-comp-breadcrumbs-gap`             | 8px between item groups and separator/following control              |
| `rowGap`         | `--md-comp-breadcrumbs-row-gap`         | 4px between wrapped rows                                             |
| `separatorColor` | `--md-comp-breadcrumbs-separator-color` | General color, then onSurfaceVariant                                 |
| `separatorSize`  | `--md-comp-breadcrumbs-separator-size`  | 18px default chevron box/glyph; custom content intrinsic size        |

## Button

Export: `buttonClasses`. [Authoritative slot and class contract](slots/button.md).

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

## Fab

Export: `fabClasses`. [Authoritative slot and class contract](slots/fab.md).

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

## ExtendedFab

Export: `extendedFabClasses`. [Authoritative slot and class contract](slots/extended-fab.md).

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

## FabMenu

Export: `fabMenuClasses`. [Authoritative slot and class contract](slots/fab-menu.md).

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

## FabMenuItem

Export: `fabMenuItemClasses`. [Authoritative slot and class contract](slots/fab-menu-item.md).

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
| `containerShape`         | `--md-comp-fab-menu-item-container-shape`          | All action corners, including first/last items: system full corner (9999px).                                             |
| `containerColor`         | `--md-comp-fab-menu-item-container-color`          | Action background: parent primary/secondary/tertiary container role; disabled falls back to onSurface 10% / transparent. |
| `disabledContainerColor` | `--md-comp-fab-menu-item-disabled-container-color` | Disabled background before `containerColor`; original onSurface 10% / transparent.                                       |
| `iconSize`               | `--md-comp-fab-menu-item-icon-size`                | Leading icon's width, height and font size: 24px.                                                                        |
| `labelFontFamily`        | `--md-comp-fab-menu-item-label-font-family`        | Label font family: system titleMedium.                                                                                   |
| `labelFontSize`          | `--md-comp-fab-menu-item-label-font-size`          | Label font size: system titleMedium (1rem).                                                                              |
| `labelLineHeight`        | `--md-comp-fab-menu-item-label-line-height`        | Label line height: system titleMedium (1.5rem).                                                                          |
| `labelFontWeight`        | `--md-comp-fab-menu-item-label-font-weight`        | Label weight: system titleMedium (500).                                                                                  |
| `labelLetterSpacing`     | `--md-comp-fab-menu-item-label-letter-spacing`     | Label tracking: system titleMedium (0.0125rem).                                                                          |

## SplitButton

Export: `splitButtonClasses`. [Authoritative slot and class contract](slots/split-button.md).

| Key                | Stable class                        | Target, state or fallback                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-SplitButton-root`             | Actual group div or root replacement.                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `button`           | `md3e-SplitButton-button`           | Primary native Button button/anchor or replacement.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `menuButton`       | `md3e-SplitButton-menuButton`       | Trailing native Button/Menu trigger or replacement.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `icon`             | `md3e-SplitButton-icon`             | Decorative chevron SVG or replacement.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `startIcon`        | `md3e-SplitButton-startIcon`        | Optional primary leading-icon span or replacement.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `label`            | `md3e-SplitButton-label`            | Primary label span or replacement.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `loadingIndicator` | `md3e-SplitButton-loadingIndicator` | Primary loading-indicator span or replacement, while loading.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `portal`           | `md3e-SplitButton-portal`           | Menu's native portal div or replacement, when mounted.                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `backdrop`         | `md3e-SplitButton-backdrop`         | Optional configured native Menu backdrop or replacement.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `positioner`       | `md3e-SplitButton-positioner`       | Native Menu collision positioner or replacement, when mounted.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `paper`            | `md3e-SplitButton-paper`            | Both classes on the same native Menu popup, including aliases/replacements.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `list`             | `md3e-SplitButton-list`             | Both classes on the same native Menu popup, including aliases/replacements.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `filled`           | `md3e-SplitButton-filled`           | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `tonal`            | `md3e-SplitButton-tonal`            | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `outlined`         | `md3e-SplitButton-outlined`         | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `elevated`         | `md3e-SplitButton-elevated`         | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `sizeExtraSmall`   | `md3e-SplitButton-sizeExtraSmall`   | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `sizeSmall`        | `md3e-SplitButton-sizeSmall`        | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `sizeMedium`       | `md3e-SplitButton-sizeMedium`       | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `sizeLarge`        | `md3e-SplitButton-sizeLarge`        | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `sizeExtraLarge`   | `md3e-SplitButton-sizeExtraLarge`   | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `disabled`         | `md3e-SplitButton-disabled`         | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `loading`          | `md3e-SplitButton-loading`          | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |
| `fullWidth`        | `md3e-SplitButton-fullWidth`        | Root state keys are `filled`, `tonal`, `outlined`, `elevated` for variant; `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` for size; `disabled` when the whole pair is unavailable through disabled/loading; `loading` and `fullWidth` for those own props. Values are `md3e-SplitButton-<key>`. Per-action disabling remains visible on Button's native disabled/ARIA state and Button classes; the group does not infer that both actions are unavailable from one action. |

Export: `splitButtonTokens`.

| Key                         | CSS custom property                                   | Target, state or fallback                                                                                                                                                                                                  |
| --------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                       | `--md-comp-split-button-gap`                          | `gap` — `2px` between native actions, including full-width and unavailable states.                                                                                                                                         |
| `primaryPaddingInlineStart` | `--md-comp-split-button-primary-padding-inline-start` | `primary-padding-inline-start` — `12px` / `16px` / `24px` / `48px` / `64px` leading inset, minus Button's outline width.                                                                                                   |
| `primaryPaddingInlineEnd`   | `--md-comp-split-button-primary-padding-inline-end`   | `primary-padding-inline-end` — `10px` / `12px` / `24px` / `48px` / `64px` trailing inset, minus outline width.                                                                                                             |
| `menuButtonPaddingInline`   | `--md-comp-split-button-menu-button-padding-inline`   | `menu-button-padding-inline` — `13px` / `13px` / `15px` / `29px` / `43px`; controls trailing inset minus outline and its coupled width.                                                                                    |
| `outerShape`                | `--md-comp-split-button-outer-shape`                  | `outer-shape` — `min(var(--md-sys-shape-corner-full, 9999px), calc(Button height / 2))`; both outer corners.                                                                                                               |
| `innerShape`                | `--md-comp-split-button-inner-shape`                  | `inner-shape` — Resting extra-small corner (`4px`), small (`8px`) for large, medium (`12px`) for extraLarge; general control for resting, interactive and expanded inner corners.                                          |
| `interactiveInnerShape`     | `--md-comp-split-button-interactive-inner-shape`      | `interactive-inner-shape` — Falls back to `innerShape`, then small (`8px`) for extraSmall, medium (`12px`) for small/medium, large-increased (`20px`) for large/extraLarge. Hover/focus/press; held press wins open shape. |
| `expandedInnerShape`        | `--md-comp-split-button-expanded-inner-shape`         | `expanded-inner-shape` — Falls back to `innerShape`, then effective `outerShape`; trailing open inner corners.                                                                                                             |
| `iconSize`                  | `--md-comp-split-button-icon-size`                    | `icon-size` — `22px` / `22px` / `26px` / `38px` / `50px`; chevron square and coupled trailing width in every state.                                                                                                        |
| `closedIconOffset`          | `--md-comp-split-button-closed-icon-offset`           | `closed-icon-offset` — `-1px` / `-1px` / `-2px` / `-3px` / `-6px`, mirrored for RTL. Applies only while closed; open remains centered at `0px`.                                                                            |
| `iconStrokeWidth`           | `--md-comp-split-button-icon-stroke-width`            | `icon-stroke-width` — Unitless `2`, decorative chevron stroke.                                                                                                                                                             |

## Calendar

Export: `calendarClasses`. [Authoritative slot and class contract](slots/calendar.md).

| Key                       | Stable class                            | Target, state or fallback                                                                                                         |
| ------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-Calendar-root`                    | `div` — Calendar group; native id, dir, ref, classes, styles, events and group accessible name.                                   |
| `calendarHeader`          | `md3e-Calendar-calendarHeader`          | `div` — Existing header wrapper with its calendar-owned heading and controls.                                                     |
| `heading`                 | `md3e-Calendar-heading`                 | Header wrapper, its existing heading wrapper and live heading span.                                                               |
| `headingLabel`            | `md3e-Calendar-headingLabel`            | Header wrapper, its existing heading wrapper and live heading span.                                                               |
| `previousIconButton`      | `md3e-Calendar-previousIconButton`      | `button` — Existing standard IconButton defaults; replacement roots retain Base UI Button behavior.                               |
| `nextIconButton`          | `md3e-Calendar-nextIconButton`          | `button` — Existing standard IconButton defaults; replacement roots retain Base UI Button behavior.                               |
| `leftArrowIcon`           | `md3e-Calendar-leftArrowIcon`           | `svg` — Decorative navigation icons; required arrow marker/hidden semantics remain owned.                                         |
| `rightArrowIcon`          | `md3e-Calendar-rightArrowIcon`          | `svg` — Decorative navigation icons; required arrow marker/hidden semantics remain owned.                                         |
| `switchViewButton`        | `md3e-Calendar-switchViewButton`        | `button` — Heading/view switch through Base UI Button; rendered when multiple views are available.                                |
| `switchViewIcon`          | `md3e-Calendar-switchViewIcon`          | `svg` — Decorative indicator inside the view switch.                                                                              |
| `day`                     | `md3e-Calendar-day`                     | CalendarDay's `button` — Existing semantic day replacement/decorations, including range/preview state.                            |
| `grid`                    | `md3e-Calendar-grid`                    | `div` — Day-grid ARIA, including `aria-multiselectable`; also wraps the active month/year view.                                   |
| `weekdays`                | `md3e-Calendar-weekdays`                | Stationary weekday row and each weekday columnheader.                                                                             |
| `weekdayLabel`            | `md3e-Calendar-weekdayLabel`            | Stationary weekday row and each weekday columnheader.                                                                             |
| `weekNumber`              | `md3e-Calendar-weekNumber`              | Optional week-number columnheader and rowheaders.                                                                                 |
| `table`                   | `md3e-Calendar-table`                   | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `tableBody`               | `md3e-Calendar-tableBody`               | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `weekRow`                 | `md3e-Calendar-weekRow`                 | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `dayCell`                 | `md3e-Calendar-dayCell`                 | Existing presentation table, body, week rows and all day cells, including empty outside cells.                                    |
| `cellInRange`             | `md3e-Calendar-cellInRange`             | Day cells with the corresponding semantic range flag.                                                                             |
| `cellRangeStart`          | `md3e-Calendar-cellRangeStart`          | Day cells with the corresponding semantic range flag.                                                                             |
| `cellRangeEnd`            | `md3e-Calendar-cellRangeEnd`            | Day cells with the corresponding semantic range flag.                                                                             |
| `previewRow`              | `md3e-Calendar-previewRow`              | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `previewStart`            | `md3e-Calendar-previewStart`            | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `previewEnd`              | `md3e-Calendar-previewEnd`              | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `previewStartSelected`    | `md3e-Calendar-previewStartSelected`    | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `previewEndSelected`      | `md3e-Calendar-previewEndSelected`      | Preview week row, and its endpoint/cap conditions. Numeric preview-index attributes remain geometry inputs, not structural hooks. |
| `choices`                 | `md3e-Calendar-choices`                 | Existing month/year radiogroup and its actual choice buttons, including replacements.                                             |
| `monthButton`             | `md3e-Calendar-monthButton`             | `button` — Individual Base UI radio choices; selection, validation and roving keyboard state remain owned.                        |
| `yearButton`              | `md3e-Calendar-yearButton`              | `button` — Individual Base UI radio choices; selection, validation and roving keyboard state remain owned.                        |
| `fourColumns`             | `md3e-Calendar-fourColumns`             | Month/year radiogroup configured with four columns.                                                                               |
| `viewTransitionContainer` | `md3e-Calendar-viewTransitionContainer` | `div` — Existing page viewport; CSS class, transition state and presentation role remain owned.                                   |
| `currentView`             | `md3e-Calendar-currentView`             | Existing transition viewport, interactive frame, inert outgoing frame (when mounted), and six-week day frame.                     |
| `previousView`            | `md3e-Calendar-previousView`            | Existing transition viewport, interactive frame, inert outgoing frame (when mounted), and six-week day frame.                     |
| `dayView`                 | `md3e-Calendar-dayView`                 | Existing transition viewport, interactive frame, inert outgoing frame (when mounted), and six-week day frame.                     |
| `transitionForward`       | `md3e-Calendar-transitionForward`       | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `transitionBackward`      | `md3e-Calendar-transitionBackward`      | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `transitionActive`        | `md3e-Calendar-transitionActive`        | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `reduceAnimations`        | `md3e-Calendar-reduceAnimations`        | Transition viewport's existing direction, active and explicit reduced-animation states.                                           |
| `loading`                 | `md3e-Calendar-loading`                 | Existing status region replacing the grid while loading.                                                                          |
| `weekNumbers`             | `md3e-Calendar-weekNumbers`             | Root, weekday row and table when their optional eighth column is enabled.                                                         |

Export: `calendarTokens`.

| Key                            | CSS custom property                                  | Target, state or fallback                                                                                                                                                                                                                       |
| ------------------------------ | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerInlineSize`          | `--md-comp-calendar-container-inline-size`           | Width/minimum width and single-length padding. Width otherwise derives from seven/eight `cellSize` columns plus twice the 12px padding (360px/408px). An explicit width remains consumer-owned and does not compress the targets.               |
| `padding`                      | `--md-comp-calendar-padding`                         | Width/minimum width and single-length padding. Width otherwise derives from seven/eight `cellSize` columns plus twice the 12px padding (360px/408px). An explicit width remains consumer-owned and does not compress the targets.               |
| `cellSize`                     | `--md-comp-calendar-cell-size`                       | Shared 48px target and 40px date/range/preview geometry. `CalendarDay.targetSize` / `indicatorSize` tokens are more specific than these Calendar controls. Six target rows reserve the day frame; seven reserve month/year choices and loading. |
| `cellIndicatorSize`            | `--md-comp-calendar-cell-indicator-size`             | Shared 48px target and 40px date/range/preview geometry. `CalendarDay.targetSize` / `indicatorSize` tokens are more specific than these Calendar controls. Six target rows reserve the day frame; seven reserve month/year choices and loading. |
| `fontFamily`                   | `--md-comp-calendar-font-family`                     | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `fontSize`                     | `--md-comp-calendar-font-size`                       | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `lineHeight`                   | `--md-comp-calendar-line-height`                     | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `fontWeight`                   | `--md-comp-calendar-font-weight`                     | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `letterSpacing`                | `--md-comp-calendar-letter-spacing`                  | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `color`                        | `--md-comp-calendar-color`                           | General typography/color, consumed by root, weekdays and choices. Fallbacks retain bodyLarge, labelLarge headings, labelSmall week numbers and each part's original color. CalendarDay's own tokens take precedence over these general tokens.  |
| `headerMinBlockSize`           | `--md-comp-calendar-header-min-block-size`           | 56px header minimum, 12px heading inset, 4px grid gap. Navigation columns share `cellSize`; IconButton owns its control skin/tokens.                                                                                                            |
| `headerPaddingInlineStart`     | `--md-comp-calendar-header-padding-inline-start`     | 56px header minimum, 12px heading inset, 4px grid gap. Navigation columns share `cellSize`; IconButton owns its control skin/tokens.                                                                                                            |
| `headerGap`                    | `--md-comp-calendar-header-gap`                      | 56px header minimum, 12px heading inset, 4px grid gap. Navigation columns share `cellSize`; IconButton owns its control skin/tokens.                                                                                                            |
| `headingFontFamily`            | `--md-comp-calendar-heading-font-family`             | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingFontSize`              | `--md-comp-calendar-heading-font-size`               | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingLineHeight`            | `--md-comp-calendar-heading-line-height`             | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingFontWeight`            | `--md-comp-calendar-heading-font-weight`             | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingLetterSpacing`         | `--md-comp-calendar-heading-letter-spacing`          | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `headingColor`                 | `--md-comp-calendar-heading-color`                   | Heading-specific controls, then general typography/color, then existing labelLarge and static/switch color defaults.                                                                                                                            |
| `switchViewGap`                | `--md-comp-calendar-switch-view-gap`                 | 8px switch content gap, 20px shape and original 8% onSurfaceVariant hover layer.                                                                                                                                                                |
| `switchViewShape`              | `--md-comp-calendar-switch-view-shape`               | 8px switch content gap, 20px shape and original 8% onSurfaceVariant hover layer.                                                                                                                                                                |
| `switchViewHoverColor`         | `--md-comp-calendar-switch-view-hover-color`         | 8px switch content gap, 20px shape and original 8% onSurfaceVariant hover layer.                                                                                                                                                                |
| `iconSize`                     | `--md-comp-calendar-icon-size`                       | 24px header icons; weekday onSurface and week-number onSurfaceVariant, with general color fallback.                                                                                                                                             |
| `weekdayColor`                 | `--md-comp-calendar-weekday-color`                   | 24px header icons; weekday onSurface and week-number onSurfaceVariant, with general color fallback.                                                                                                                                             |
| `weekNumberColor`              | `--md-comp-calendar-week-number-color`               | 24px header icons; weekday onSurface and week-number onSurfaceVariant, with general color fallback.                                                                                                                                             |
| `choiceColumnGap`              | `--md-comp-calendar-choice-column-gap`               | 8px column gap, 4px row gap and 8px choice-grid padding.                                                                                                                                                                                        |
| `choiceRowGap`                 | `--md-comp-calendar-choice-row-gap`                  | 8px column gap, 4px row gap and 8px choice-grid padding.                                                                                                                                                                                        |
| `choicePadding`                | `--md-comp-calendar-choice-padding`                  | 8px column gap, 4px row gap and 8px choice-grid padding.                                                                                                                                                                                        |
| `choiceIndicatorWidth`         | `--md-comp-calendar-choice-indicator-width`          | 72×36px capsule, with half-height shape by default; target height shares `cellSize`.                                                                                                                                                            |
| `choiceIndicatorHeight`        | `--md-comp-calendar-choice-indicator-height`         | 72×36px capsule, with half-height shape by default; target height shares `cellSize`.                                                                                                                                                            |
| `choiceIndicatorShape`         | `--md-comp-calendar-choice-indicator-shape`          | 72×36px capsule, with half-height shape by default; target height shares `cellSize`.                                                                                                                                                            |
| `choiceColor`                  | `--md-comp-calendar-choice-color`                    | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `choiceSelectedColor`          | `--md-comp-calendar-choice-selected-color`           | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `choiceSelectedContainerColor` | `--md-comp-calendar-choice-selected-container-color` | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `choiceHoverColor`             | `--md-comp-calendar-choice-hover-color`              | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `choiceHoverContainerColor`    | `--md-comp-calendar-choice-hover-container-color`    | Original onSurfaceVariant, onPrimary/primary and onSecondaryContainer/secondaryContainer choice states. Specific foregrounds fall back to general color.                                                                                        |
| `disabledOpacity`              | `--md-comp-calendar-disabled-opacity`                | 0.38 switch/choice disabled opacity and secondary/3px focus outline. Native disabled behavior and forced-color replacements remain intact.                                                                                                      |
| `focusRingColor`               | `--md-comp-calendar-focus-ring-color`                | 0.38 switch/choice disabled opacity and secondary/3px focus outline. Native disabled behavior and forced-color replacements remain intact.                                                                                                      |
| `focusRingWidth`               | `--md-comp-calendar-focus-ring-width`                | 0.38 switch/choice disabled opacity and secondary/3px focus outline. Native disabled behavior and forced-color replacements remain intact.                                                                                                      |
| `rangeContainerColor`          | `--md-comp-calendar-range-container-color`           | secondaryContainer range bands and outline preview dashes. Band/cap sizes share the effective day indicator geometry; forced colors retain system colors.                                                                                       |
| `previewColor`                 | `--md-comp-calendar-preview-color`                   | secondaryContainer range bands and outline preview dashes. Band/cap sizes share the effective day indicator geometry; forced colors retain system colors.                                                                                       |
| `slideDuration`                | `--md-comp-calendar-slide-duration`                  | Full-width opaque paging timing; fall back through existing `--md-calendar-slide-duration` / `--md-calendar-slide-easing`, then 375ms / cubic-bezier(0.35, 0.8, 0.4, 1). Reduced motion still removes motion.                                   |
| `slideEasing`                  | `--md-comp-calendar-slide-easing`                    | Full-width opaque paging timing; fall back through existing `--md-calendar-slide-duration` / `--md-calendar-slide-easing`, then 375ms / cubic-bezier(0.35, 0.8, 0.4, 1). Reduced motion still removes motion.                                   |

## CalendarDay

Export: `calendarDayClasses`. [Authoritative slot and class contract](slots/calendar-day.md).

| Key                   | Stable class                           | Target, state or fallback                                                                                                                                                       |
| --------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`                | `md3e-CalendarDay-root`                | Actual day button/replacement; native props, children and ref.                                                                                                                  |
| `selected`            | `md3e-CalendarDay-selected`            | `md3e-CalendarDay-<key>` when the corresponding semantic prop is true. — The same root.                                                                                         |
| `today`               | `md3e-CalendarDay-today`               | `md3e-CalendarDay-<key>` when the corresponding semantic prop is true. — The same root.                                                                                         |
| `outsideCurrentMonth` | `md3e-CalendarDay-outsideCurrentMonth` | `md3e-CalendarDay-<key>` when the corresponding semantic prop is true. — The same root.                                                                                         |
| `disabled`            | `md3e-CalendarDay-disabled`            | The same root; native disabled semantics remain authoritative.                                                                                                                  |
| `inRange`             | `md3e-CalendarDay-inRange`             | `md3e-CalendarDay-<key>` for `isHighlighting`, `isStartOfHighlighting`, `isEndOfHighlighting` respectively. — The same root; range bands belong to Calendar's cells.            |
| `rangeStart`          | `md3e-CalendarDay-rangeStart`          | `md3e-CalendarDay-<key>` for `isHighlighting`, `isStartOfHighlighting`, `isEndOfHighlighting` respectively. — The same root; range bands belong to Calendar's cells.            |
| `rangeEnd`            | `md3e-CalendarDay-rangeEnd`            | `md3e-CalendarDay-<key>` for `isHighlighting`, `isStartOfHighlighting`, `isEndOfHighlighting` respectively. — The same root; range bands belong to Calendar's cells.            |
| `preview`             | `md3e-CalendarDay-preview`             | `md3e-CalendarDay-<key>` for `isPreviewing`, `isStartOfPreviewing`, `isEndOfPreviewing` respectively. — The same root; the continuous dashed outline belongs to Calendar's row. |
| `previewStart`        | `md3e-CalendarDay-previewStart`        | `md3e-CalendarDay-<key>` for `isPreviewing`, `isStartOfPreviewing`, `isEndOfPreviewing` respectively. — The same root; the continuous dashed outline belongs to Calendar's row. |
| `previewEnd`          | `md3e-CalendarDay-previewEnd`          | `md3e-CalendarDay-<key>` for `isPreviewing`, `isStartOfPreviewing`, `isEndOfPreviewing` respectively. — The same root; the continuous dashed outline belongs to Calendar's row. |

Export: `calendarDayTokens`.

| Key                              | CSS custom property                                        | Target, state or fallback                                                                                                           |
| -------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `targetSize`                     | `--md-comp-calendar-day-target-size`                       | Day block-size and target radius; Calendar's `cellSize`, inherited Calendar geometry, then 48px.                                    |
| `indicatorSize`                  | `--md-comp-calendar-day-indicator-size`                    | Both date-circle/state-layer dimensions and centered inset; Calendar's `cellIndicatorSize`, inherited Calendar geometry, then 40px. |
| `indicatorShape`                 | `--md-comp-calendar-day-indicator-shape`                   | Date-circle/state-layer radius; system full corner / 9999px.                                                                        |
| `fontFamily`                     | `--md-comp-calendar-day-font-family`                       | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `fontSize`                       | `--md-comp-calendar-day-font-size`                         | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `lineHeight`                     | `--md-comp-calendar-day-line-height`                       | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `fontWeight`                     | `--md-comp-calendar-day-font-weight`                       | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `letterSpacing`                  | `--md-comp-calendar-day-letter-spacing`                    | Day label typography, then corresponding general Calendar control, then bodyLarge.                                                  |
| `color`                          | `--md-comp-calendar-day-color`                             | General foreground, then Calendar `color`, then onSurface.                                                                          |
| `containerColor`                 | `--md-comp-calendar-day-container-color`                   | General circle fill; transparent.                                                                                                   |
| `outsideMonthColor`              | `--md-comp-calendar-day-outside-month-color`               | Outside-month foreground; general Day/Calendar color, then onSurfaceVariant.                                                        |
| `inRangeColor`                   | `--md-comp-calendar-day-in-range-color`                    | Highlighted range foreground; general Day/Calendar color, then onSecondaryContainer.                                                |
| `todayColor`                     | `--md-comp-calendar-day-today-color`                       | Today's foreground; general Day/Calendar color, then primary.                                                                       |
| `todayOutlineColor`              | `--md-comp-calendar-day-today-outline-color`               | Today circle outline; `todayColor`, general Day/Calendar color, then primary.                                                       |
| `todayOutlineWidth`              | `--md-comp-calendar-day-today-outline-width`               | Today circle outline width; 1px.                                                                                                    |
| `selectedColor`                  | `--md-comp-calendar-day-selected-color`                    | Selected foreground; general Day/Calendar color, then onPrimary.                                                                    |
| `selectedContainerColor`         | `--md-comp-calendar-day-selected-container-color`          | Selected circle fill/border; general `containerColor`, then primary.                                                                |
| `disabledColor`                  | `--md-comp-calendar-day-disabled-color`                    | Unavailable foreground, overriding ordinary selected/today/range controls; general Day/Calendar color, then 38% onSurface.          |
| `disabledSelectedContainerColor` | `--md-comp-calendar-day-disabled-selected-container-color` | Unavailable selected fill, overriding `selectedContainerColor`; general `containerColor`, then 12% onSurface.                       |
| `stateLayerColor`                | `--md-comp-calendar-day-state-layer-color`                 | Hover/press circle; currentColor.                                                                                                   |
| `hoverOpacity`                   | `--md-comp-calendar-day-hover-opacity`                     | Enabled hover/press layer alpha; 0.08 / 0.12.                                                                                       |
| `pressedOpacity`                 | `--md-comp-calendar-day-pressed-opacity`                   | Enabled hover/press layer alpha; 0.08 / 0.12.                                                                                       |
| `focusRingColor`                 | `--md-comp-calendar-day-focus-ring-color`                  | Focus-visible outline; general Day color, Calendar focus/general color, then secondary.                                             |
| `focusRingWidth`                 | `--md-comp-calendar-day-focus-ring-width`                  | Focus-visible width and matching negative offset; Calendar focus width, then 3px.                                                   |

## RangeCalendar

Export: `rangeCalendarClasses`. [Authoritative slot and class contract](slots/range-calendar.md).

| Key                       | Stable class                                 | Target, state or fallback                                                                       |
| ------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-RangeCalendar-root`                    | The single outer range group; native id, dir, ref, classes, styles, events and accessible name. |
| `monthContainer`          | `md3e-RangeCalendar-monthContainer`          | Each Calendar panel root, without adding a wrapper around its header/grid.                      |
| `calendarHeader`          | `md3e-RangeCalendar-calendarHeader`          | Each panel's existing header wrapper and calendar-owned navigation/heading.                     |
| `previousIconButton`      | `md3e-RangeCalendar-previousIconButton`      | Each panel's actual previous navigation button, including visually hidden inner controls.       |
| `nextIconButton`          | `md3e-RangeCalendar-nextIconButton`          | Each panel's actual next navigation button, including visually hidden inner controls.           |
| `leftArrowIcon`           | `md3e-RangeCalendar-leftArrowIcon`           | The previous button's actual decorative SVG.                                                    |
| `rightArrowIcon`          | `md3e-RangeCalendar-rightArrowIcon`          | The next button's actual decorative SVG.                                                        |
| `day`                     | `md3e-RangeCalendar-day`                     | Existing semantic day replacement/decorations, localized children and range/preview flags.      |
| `grid`                    | `md3e-RangeCalendar-grid`                    | Each day grid, with its heading association and range-owned aria-multiselectable.               |
| `viewTransitionContainer` | `md3e-RangeCalendar-viewTransitionContainer` | Each existing page viewport, preserving transition classes/data and presentation role.          |
| `multipleCalendars`       | `md3e-RangeCalendar-multipleCalendars`       | Outer root only when `calendars` is 2 or 3; enables centered multi-panel headers.               |
| `dragging`                | `md3e-RangeCalendar-dragging`                | Outer root only during the existing mouse/pen endpoint drag; disables text selection.           |

Export: `rangeCalendarTokens`.

| Key                        | CSS custom property                                    | Target, state or fallback                                                                                                                                                                            |
| -------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                      | `--md-comp-range-calendar-gap`                         | General inter-panel gap, 0px; root or ancestor.                                                                                                                                                      |
| `columnGap`                | `--md-comp-range-calendar-column-gap`                  | Inline panel gap, then `gap`, then 0px; root or ancestor.                                                                                                                                            |
| `rowGap`                   | `--md-comp-range-calendar-row-gap`                     | Wrapped-panel block gap, then `gap`, then 0px; root or ancestor.                                                                                                                                     |
| `maxInlineSize`            | `--md-comp-range-calendar-max-inline-size`             | Outer group maximum inline size, 100%; root or ancestor. Panels retain their own minimum size and may need a consumer scroller.                                                                      |
| `headerControlSize`        | `--md-comp-range-calendar-header-control-size`         | Multi-panel header's equal outer grid-column widths, then CalendarDay `targetSize`, Calendar `cellSize`, inherited effective Calendar target size, then 48px. Does not resize the IconButton itself. |
| `headerPaddingInlineStart` | `--md-comp-range-calendar-header-padding-inline-start` | Multi-panel header start padding, then Calendar `headerPaddingInlineStart`, then 0px. Single-panel headers remain Calendar-owned.                                                                    |

## ThemeProvider

Export: `themeProviderClasses`. [Authoritative slot and class contract](slots/theme-provider.md).

| Key       | Stable class                 | Target, state or fallback                                                       |
| --------- | ---------------------------- | ------------------------------------------------------------------------------- |
| `root`    | `md3e-ThemeProvider-root`    | The one CSS scope element, including native and forwarding replacements         |
| `light`   | `md3e-ThemeProvider-light`   | Root when `colorScheme="light"`; selects the light scheme                       |
| `dark`    | `md3e-ThemeProvider-dark`    | Root when `colorScheme="dark"`; selects the dark scheme                         |
| `system`  | `md3e-ThemeProvider-system`  | Root when `colorScheme="system"` or omitted; follows the OS preference          |
| `inherit` | `md3e-ThemeProvider-inherit` | Root when `colorScheme="inherit"`; follows the nearest ancestor/document scheme |

Export: `themeProviderTokens`.

| Key               | CSS custom property                         | Target, state or fallback                                 |
| ----------------- | ------------------------------------------- | --------------------------------------------------------- |
| `color`           | `--md-comp-theme-provider-color`            | `color` — `var(--md-sys-color-on-surface)`                |
| `backgroundColor` | `--md-comp-theme-provider-background-color` | `background-color` — `var(--md-sys-color-surface)`        |
| `fontFamily`      | `--md-comp-theme-provider-font-family`      | `font-family` — `var(--md-sys-typescale-body-large-font)` |

## IconButton

Export: `iconButtonClasses`. [Authoritative slot and class contract](slots/icon-button.md).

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

| Key                              | CSS custom property                                       | Target, state or fallback                                                               |
| -------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `height`                         | `--md-comp-icon-button-height`                            | Visual container height; size-specific default, independent of the >=48px hit target.   |
| `width`                          | `--md-comp-icon-button-width`                             | Visual width; by default effective icon size plus effective padding.                    |
| `iconSize`                       | `--md-comp-icon-button-icon-size`                         | Icon wrapper inline/block size and font size; existing size-specific default.           |
| `paddingInline`                  | `--md-comp-icon-button-padding-inline`                    | General visual horizontal padding, used when no width-specific token is set.            |
| `narrowPaddingInline`            | `--md-comp-icon-button-narrow-padding-inline`             | Narrow-width padding; overrides paddingInline.                                          |
| `defaultPaddingInline`           | `--md-comp-icon-button-default-padding-inline`            | Default-width padding; overrides paddingInline.                                         |
| `widePaddingInline`              | `--md-comp-icon-button-wide-padding-inline`               | Wide-width padding; overrides paddingInline.                                            |
| `borderRadius`                   | `--md-comp-icon-button-border-radius`                     | General visual radius, including selection; default existing round/square geometry.     |
| `squareBorderRadius`             | `--md-comp-icon-button-square-border-radius`              | Square resting geometry, also selected round geometry; falls back to borderRadius.      |
| `pressedBorderRadius`            | `--md-comp-icon-button-pressed-border-radius`             | Active pressed geometry; falls back to borderRadius, then size-specific pressed corner. |
| `outlineWidth`                   | `--md-comp-icon-button-outline-width`                     | Visual border width; existing per-size 1/2/3px default.                                 |
| `containerColor`                 | `--md-comp-icon-button-container-color`                   | General background color across variants and states.                                    |
| `iconColor`                      | `--md-comp-icon-button-icon-color`                        | General foreground color inherited by decorative icon content.                          |
| `outlineColor`                   | `--md-comp-icon-button-outline-color`                     | General outline color across variants and states.                                       |
| `selectedContainerColor`         | `--md-comp-icon-button-selected-container-color`          | Selected background, ahead of containerColor.                                           |
| `selectedIconColor`              | `--md-comp-icon-button-selected-icon-color`               | Selected foreground, ahead of iconColor.                                                |
| `selectedOutlineColor`           | `--md-comp-icon-button-selected-outline-color`            | Selected outline, ahead of outlineColor.                                                |
| `disabledContainerColor`         | `--md-comp-icon-button-disabled-container-color`          | Disabled background, ahead of containerColor.                                           |
| `disabledIconColor`              | `--md-comp-icon-button-disabled-icon-color`               | Disabled foreground, ahead of iconColor.                                                |
| `disabledOutlineColor`           | `--md-comp-icon-button-disabled-outline-color`            | Disabled outline, ahead of outlineColor.                                                |
| `focusRingColor`                 | `--md-comp-icon-button-focus-ring-color`                  | Keyboard-visible focus outline color; default theme secondary.                          |
| `focusRingWidth`                 | `--md-comp-icon-button-focus-ring-width`                  | Keyboard-visible focus outline width; default 3px.                                      |
| `focusRingOffset`                | `--md-comp-icon-button-focus-ring-offset`                 | Keyboard-visible focus outline offset; default 3px.                                     |
| `tonalContainerColor`            | `--md-comp-icon-button-tonal-container-color`             | See the authoritative slot guide for its native target, state or fallback.              |
| `tonalColor`                     | `--md-comp-icon-button-tonal-color`                       | See the authoritative slot guide for its native target, state or fallback.              |
| `standardColor`                  | `--md-comp-icon-button-standard-color`                    | See the authoritative slot guide for its native target, state or fallback.              |
| `filledUnselectedContainerColor` | `--md-comp-icon-button-filled-unselected-container-color` | Existing filled-toggle-unselected background; ahead of containerColor.                  |
| `filledUnselectedColor`          | `--md-comp-icon-button-filled-unselected-color`           | Existing filled-toggle-unselected foreground; ahead of iconColor.                       |
| `tonalSelectedContainerColor`    | `--md-comp-icon-button-tonal-selected-container-color`    | Existing tonal-selected background; ahead of selectedContainerColor.                    |
| `tonalSelectedColor`             | `--md-comp-icon-button-tonal-selected-color`              | Existing tonal-selected foreground; ahead of selectedIconColor.                         |
| `standardSelectedColor`          | `--md-comp-icon-button-standard-selected-color`           | Existing standard-selected foreground; ahead of selectedIconColor.                      |

## AppBar

Export: `appBarClasses`. [Authoritative slot and class contract](slots/app-bar.md).

| Key                        | Stable class                           | Target, state or fallback                                                                     |
| -------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------- |
| `root`                     | `md3e-AppBar-root`                     | Native header surface inside the positioning frame; `slotProps.root` target.                  |
| `navigationIcon`           | `md3e-AppBar-navigationIcon`           | Wrapper around the supplied navigation control.                                               |
| `actions`                  | `md3e-AppBar-actions`                  | Wrapper around supplied action controls.                                                      |
| `title`                    | `md3e-AppBar-title`                    | Rendered title slot, including native/replacement heading elements.                           |
| `subtitle`                 | `md3e-AppBar-subtitle`                 | Rendered subtitle slot; absent for search/custom children.                                    |
| `scrollFrame`              | `md3e-AppBar-scrollFrame`              | Existing outer positioning/scroll-reservation frame.                                          |
| `content`                  | `md3e-AppBar-content`                  | Existing header content wrapper.                                                              |
| `row`                      | `md3e-AppBar-row`                      | Existing leading/title-or-search/actions grid.                                                |
| `label`                    | `md3e-AppBar-label`                    | Single title/subtitle/custom-content wrapper; absent for search.                              |
| `search`                   | `md3e-AppBar-search`                   | Search-variant persistent-field wrapper; absent for title variants.                           |
| `small`                    | `md3e-AppBar-small`                    | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `searchVariant`            | `md3e-AppBar-searchVariant`            | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `mediumFlexible`           | `md3e-AppBar-mediumFlexible`           | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `largeFlexible`            | `md3e-AppBar-largeFlexible`            | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `positionFixed`            | `md3e-AppBar-positionFixed`            | Exactly one corresponding `position`.                                                         |
| `positionAbsolute`         | `md3e-AppBar-positionAbsolute`         | Exactly one corresponding `position`.                                                         |
| `positionSticky`           | `md3e-AppBar-positionSticky`           | Exactly one corresponding `position`.                                                         |
| `positionStatic`           | `md3e-AppBar-positionStatic`           | Exactly one corresponding `position`.                                                         |
| `positionRelative`         | `md3e-AppBar-positionRelative`         | Exactly one corresponding `position`.                                                         |
| `titleAlignStart`          | `md3e-AppBar-titleAlignStart`          | Exactly one corresponding `titleAlign`.                                                       |
| `titleAlignCenter`         | `md3e-AppBar-titleAlignCenter`         | Exactly one corresponding `titleAlign`.                                                       |
| `hasSubtitle`              | `md3e-AppBar-hasSubtitle`              | The ordinary title/subtitle composition actually renders a subtitle.                          |
| `scrollNone`               | `md3e-AppBar-scrollNone`               | Exactly one resolved `scrollBehavior`.                                                        |
| `scrollPinned`             | `md3e-AppBar-scrollPinned`             | Exactly one resolved `scrollBehavior`.                                                        |
| `scrollEnterAlways`        | `md3e-AppBar-scrollEnterAlways`        | Exactly one resolved `scrollBehavior`.                                                        |
| `scrollExitUntilCollapsed` | `md3e-AppBar-scrollExitUntilCollapsed` | Exactly one resolved `scrollBehavior`.                                                        |

Export: `appBarTokens`.

| Key                                      | CSS custom property                                              | Target, state or fallback                                                                                                                                                                                                                |
| ---------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerHeight`                        | `--md-comp-app-bar-container-height`                             | `container-height` — 64px compact/search minimum and top-row minimum; general fallback for flexible variants.                                                                                                                            |
| `mediumContainerHeight`                  | `--md-comp-app-bar-medium-container-height`                      | `medium-container-height`, `large-container-height` — 112px / 120px flexible minimum.                                                                                                                                                    |
| `largeContainerHeight`                   | `--md-comp-app-bar-large-container-height`                       | `medium-container-height`, `large-container-height` — 112px / 120px flexible minimum.                                                                                                                                                    |
| `mediumWithSubtitleContainerHeight`      | `--md-comp-app-bar-medium-with-subtitle-container-height`        | `medium-with-subtitle-container-height`, `large-with-subtitle-container-height` — 136px / 152px flexible-with-subtitle minimum.                                                                                                          |
| `largeWithSubtitleContainerHeight`       | `--md-comp-app-bar-large-with-subtitle-container-height`         | `medium-with-subtitle-container-height`, `large-with-subtitle-container-height` — 136px / 152px flexible-with-subtitle minimum.                                                                                                          |
| `expandedLabelPaddingInline`             | `--md-comp-app-bar-expanded-label-padding-inline`                | `expanded-label-padding-inline` — 16px expanded label inset, coupled to its interpolated scroll placement.                                                                                                                               |
| `expandedLabelPaddingBlockEnd`           | `--md-comp-app-bar-expanded-label-padding-block-end`             | `expanded-label-padding-block-end` — 12px expanded label bottom inset.                                                                                                                                                                   |
| `mediumWithSubtitleLabelPaddingBlockEnd` | `--md-comp-app-bar-medium-with-subtitle-label-padding-block-end` | `medium-with-subtitle-label-padding-block-end`, `large-with-subtitle-label-padding-block-end` — 16px / 20px, then general expanded bottom inset when explicitly supplied.                                                                |
| `largeWithSubtitleLabelPaddingBlockEnd`  | `--md-comp-app-bar-large-with-subtitle-label-padding-block-end`  | `medium-with-subtitle-label-padding-block-end`, `large-with-subtitle-label-padding-block-end` — 16px / 20px, then general expanded bottom inset when explicitly supplied.                                                                |
| `containerShape`                         | `--md-comp-app-bar-container-shape`                              | `container-shape`, `z-index` — 0 radius / 1100 positioned stacking.                                                                                                                                                                      |
| `zIndex`                                 | `--md-comp-app-bar-z-index`                                      | `container-shape`, `z-index` — 0 radius / 1100 positioned stacking.                                                                                                                                                                      |
| `containerColor`                         | `--md-comp-app-bar-container-color`                              | `container-color`, `scrolled-container-color` — surface / surfaceContainer; scrolled falls back to an explicit general color. Same current-theme numeric scroll blend; no background-color scheme fade.                                  |
| `scrolledContainerColor`                 | `--md-comp-app-bar-scrolled-container-color`                     | `container-color`, `scrolled-container-color` — surface / surfaceContainer; scrolled falls back to an explicit general color. Same current-theme numeric scroll blend; no background-color scheme fade.                                  |
| `contentColor`                           | `--md-comp-app-bar-content-color`                                | `content-color`, `title-color` — onSurface / inherited color.                                                                                                                                                                            |
| `titleColor`                             | `--md-comp-app-bar-title-color`                                  | `content-color`, `title-color` — onSurface / inherited color.                                                                                                                                                                            |
| `navigationIconColor`                    | `--md-comp-app-bar-navigation-icon-color`                        | `navigation-icon-color`, `search-navigation-icon-color` — onSurface / onSurfaceVariant. Search-specific falls back to an explicit general navigation color; icon-button adaptation uses the same effective color.                        |
| `searchNavigationIconColor`              | `--md-comp-app-bar-search-navigation-icon-color`                 | `navigation-icon-color`, `search-navigation-icon-color` — onSurface / onSurfaceVariant. Search-specific falls back to an explicit general navigation color; icon-button adaptation uses the same effective color.                        |
| `actionsColor`                           | `--md-comp-app-bar-actions-color`                                | `actions-color`, `subtitle-color` — onSurfaceVariant.                                                                                                                                                                                    |
| `subtitleColor`                          | `--md-comp-app-bar-subtitle-color`                               | `actions-color`, `subtitle-color` — onSurfaceVariant.                                                                                                                                                                                    |
| `scrolledElevation`                      | `--md-comp-app-bar-scrolled-elevation`                           | `scrolled-elevation` — Existing level-2 two-part shadow; search remains flat.                                                                                                                                                            |
| `searchContainerColor`                   | `--md-comp-app-bar-search-container-color`                       | `search-container-color`, `scrolled-search-container-color`, `search-leading-icon-color` — surfaceContainer / surfaceContainerHighest / onSurfaceVariant; specific scrolled search color falls back to an explicit general search color. |
| `scrolledSearchContainerColor`           | `--md-comp-app-bar-scrolled-search-container-color`              | `search-container-color`, `scrolled-search-container-color`, `search-leading-icon-color` — surfaceContainer / surfaceContainerHighest / onSurfaceVariant; specific scrolled search color falls back to an explicit general search color. |
| `searchLeadingIconColor`                 | `--md-comp-app-bar-search-leading-icon-color`                    | `search-container-color`, `scrolled-search-container-color`, `search-leading-icon-color` — surfaceContainer / surfaceContainerHighest / onSurfaceVariant; specific scrolled search color falls back to an explicit general search color. |
| `titleFontFamily`                        | `--md-comp-app-bar-title-font-family`                            | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `titleFontSize`                          | `--md-comp-app-bar-title-font-size`                              | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `titleLineHeight`                        | `--md-comp-app-bar-title-line-height`                            | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `titleFontWeight`                        | `--md-comp-app-bar-title-font-weight`                            | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `titleLetterSpacing`                     | `--md-comp-app-bar-title-letter-spacing`                         | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `subtitleFontFamily`                     | `--md-comp-app-bar-subtitle-font-family`                         | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |
| `subtitleFontSize`                       | `--md-comp-app-bar-subtitle-font-size`                           | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |
| `subtitleLineHeight`                     | `--md-comp-app-bar-subtitle-line-height`                         | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |
| `subtitleFontWeight`                     | `--md-comp-app-bar-subtitle-font-weight`                         | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |
| `subtitleLetterSpacing`                  | `--md-comp-app-bar-subtitle-letter-spacing`                      | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |

## Dialog

Export: `dialogClasses`. [Authoritative slot and class contract](slots/dialog.md).

| Key             | Stable class                | Target, state or fallback                                                                                                                      |
| --------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`          | `md3e-Dialog-root`          | Actual Base UI portal div; owns portal stacking and inherited slot tokens                                                                      |
| `backdrop`      | `md3e-Dialog-backdrop`      | Actual Base UI backdrop div; scrim and primitive-owned opacity transition                                                                      |
| `container`     | `md3e-Dialog-container`     | Actual Base UI viewport div; positioning, gutters and scroll viewport                                                                          |
| `paper`         | `md3e-Dialog-paper`         | Actual Base UI popup div; modal semantics, surface, sizing and motion                                                                          |
| `fullScreen`    | `md3e-Dialog-fullScreen`    | Container and paper when `fullScreen=true`                                                                                                     |
| `fullWidth`     | `md3e-Dialog-fullWidth`     | Paper when `fullWidth=true`                                                                                                                    |
| `scrollPaper`   | `md3e-Dialog-scrollPaper`   | Container and paper with effective paper scrolling (including all full-screen dialogs)                                                         |
| `scrollBody`    | `md3e-Dialog-scrollBody`    | Container and paper with effective body scrolling                                                                                              |
| `maxWidthXs`    | `md3e-Dialog-maxWidthXs`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthSm`    | `md3e-Dialog-maxWidthSm`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthMd`    | `md3e-Dialog-maxWidthMd`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthLg`    | `md3e-Dialog-maxWidthLg`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthXl`    | `md3e-Dialog-maxWidthXl`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthFalse` | `md3e-Dialog-maxWidthFalse` | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |

Export: `dialogTokens`.

| Key                      | CSS custom property                          | Target, state or fallback                                                                                                                              |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `zIndex`                 | `--md-comp-dialog-z-index`                   | Portal z-index; `1300`                                                                                                                                 |
| `backdropColor`          | `--md-comp-dialog-backdrop-color`            | Backdrop background; scrim color mixed at `32%` with transparent                                                                                       |
| `viewportPadding`        | `--md-comp-dialog-viewport-padding`          | Container padding; `clamp(24px, calc(24px + 100vi - var(--md-breakpoint-sm, 600px)), 56px)` for basic, `0` full-screen                                 |
| `minWidth`               | `--md-comp-dialog-min-width`                 | Paper desired minimum; `280px`, still bounded by cap and available width                                                                               |
| `maxWidth`               | `--md-comp-dialog-max-width`                 | Paper width cap; `560px` omitted, named theme breakpoint for explicit cap (`xs`: `max(444px, breakpoint-xs)`), `100%` for `false`; ignored full-screen |
| `width`                  | `--md-comp-dialog-width`                     | Paper inline-size; `fit-content`, or `100%` with fullWidth/fullScreen; always bounded by applicable max-inline-size                                    |
| `maxHeight`              | `--md-comp-dialog-max-height`                | Paper max-block-size; `100%`, or `none` for body scrolling; full-screen restores `100%`                                                                |
| `borderRadius`           | `--md-comp-dialog-border-radius`             | Paper radius; theme extraLarge corner (`28px`), or `0` full-screen                                                                                     |
| `containerColor`         | `--md-comp-dialog-container-color`           | Paper background; theme surfaceContainerHigh                                                                                                           |
| `color`                  | `--md-comp-dialog-color`                     | Paper inherited text color; theme onSurface; independently styled public leaves own their color controls                                               |
| `boxShadow`              | `--md-comp-dialog-box-shadow`                | Paper level-3 shadow: `0 1px 3px` shadow at 30%, `0 4px 8px 3px` shadow at 15%; `none` full-screen                                                     |
| `fontFamily`             | `--md-comp-dialog-font-family`               | Paper font-family; bodyMedium font                                                                                                                     |
| `fontSize`               | `--md-comp-dialog-font-size`                 | Paper font-size; bodyMedium size                                                                                                                       |
| `lineHeight`             | `--md-comp-dialog-line-height`               | Paper line-height; bodyMedium line height                                                                                                              |
| `fontWeight`             | `--md-comp-dialog-font-weight`               | Paper font-weight; bodyMedium weight                                                                                                                   |
| `letterSpacing`          | `--md-comp-dialog-letter-spacing`            | Paper letter-spacing; bodyMedium tracking                                                                                                              |
| `fullScreenBorderRadius` | `--md-comp-dialog-full-screen-border-radius` | Full-screen paper radius; general borderRadius token, then `0`                                                                                         |
| `fullScreenBoxShadow`    | `--md-comp-dialog-full-screen-box-shadow`    | Full-screen paper shadow; general boxShadow token, then `none`                                                                                         |

## DialogTitle

Export: `dialogTitleClasses`. [Authoritative slot and class contract](slots/dialog-title.md).

| Key       | Stable class               | Target, state or fallback                                                               |
| --------- | -------------------------- | --------------------------------------------------------------------------------------- |
| `root`    | `md3e-DialogTitle-root`    | Actual Base UI Title heading; names its surrounding Dialog                              |
| `icon`    | `md3e-DialogTitle-icon`    | Existing optional decorative icon wrapper above the heading content; MD3 extension      |
| `hasIcon` | `md3e-DialogTitle-hasIcon` | Heading root when a non-nullish decorative icon is supplied; centers the basic headline |

Export: `dialogTitleTokens`.

| Key             | CSS custom property                     | Target, state or fallback                                        |
| --------------- | --------------------------------------- | ---------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-dialog-title-font-family`    | `headlineSmall` family; `titleLarge` in fullscreen               |
| `fontSize`      | `--md-comp-dialog-title-font-size`      | `headlineSmall` size; `titleLarge` in fullscreen                 |
| `lineHeight`    | `--md-comp-dialog-title-line-height`    | `headlineSmall` line height; `titleLarge` in fullscreen          |
| `fontWeight`    | `--md-comp-dialog-title-font-weight`    | `headlineSmall` weight; `titleLarge` in fullscreen               |
| `letterSpacing` | `--md-comp-dialog-title-letter-spacing` | `headlineSmall` tracking; `titleLarge` in fullscreen             |
| `color`         | `--md-comp-dialog-title-color`          | `onSurface`; applies to the heading text                         |
| `minHeight`     | `--md-comp-dialog-title-min-height`     | `auto` in normal block layout; `56px` fullscreen title row       |
| `gap`           | `--md-comp-dialog-title-gap`            | `normal` in normal block layout; `8px` in fullscreen flex layout |
| `paddingBlock`  | `--md-comp-dialog-title-padding-block`  | `24px 16px`; `24px` when last child; `4px` fullscreen            |
| `paddingInline` | `--md-comp-dialog-title-padding-inline` | `24px` in both layouts                                           |
| `iconSize`      | `--md-comp-dialog-title-icon-size`      | `24px`, shared inline/block size of the decorative wrapper       |
| `iconColor`     | `--md-comp-dialog-title-icon-color`     | `secondary`; decorative icon only                                |
| `iconGap`       | `--md-comp-dialog-title-icon-gap`       | `16px`, icon wrapper's block-end margin                          |

## DialogContent

Export: `dialogContentClasses`. [Authoritative slot and class contract](slots/dialog-content.md).

| Key        | Stable class                  | Target, state or fallback                                                                                        |
| ---------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`     | `md3e-DialogContent-root`     | Actual dialog body root; content typography/insets/scroll styling and native attributes, events, class/style/ref |
| `dividers` | `md3e-DialogContent-dividers` | Same native root only when `dividers` is true; top/bottom boundaries and divided-body insets                     |

Export: `dialogContentTokens`.

| Key                 | CSS custom property                            | Target, state or fallback                                                                                                                    |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `fontFamily`        | `--md-comp-dialog-content-font-family`         | `bodyMedium` system font family                                                                                                              |
| `fontSize`          | `--md-comp-dialog-content-font-size`           | `bodyMedium` system font size                                                                                                                |
| `lineHeight`        | `--md-comp-dialog-content-line-height`         | `bodyMedium` system line height                                                                                                              |
| `fontWeight`        | `--md-comp-dialog-content-font-weight`         | `bodyMedium` system weight                                                                                                                   |
| `letterSpacing`     | `--md-comp-dialog-content-letter-spacing`      | `bodyMedium` system tracking                                                                                                                 |
| `color`             | `--md-comp-dialog-content-color`               | `onSurfaceVariant` system color on the body root; nested independently styled parts retain their own color controls                          |
| `paddingInline`     | `--md-comp-dialog-content-padding-inline`      | `24px` at both logical inline edges in every state                                                                                           |
| `paddingBlockStart` | `--md-comp-dialog-content-padding-block-start` | Normal body `0px`; first-child body `24px`; divided body `16px` (including first child); fullscreen body's private contextual default `24px` |
| `paddingBlockEnd`   | `--md-comp-dialog-content-padding-block-end`   | `24px` normally; `16px` with dividers, including fullscreen                                                                                  |
| `dividerColor`      | `--md-comp-dialog-content-divider-color`       | `outlineVariant` system color when `dividers` is true                                                                                        |
| `dividerWidth`      | `--md-comp-dialog-content-divider-width`       | `1px` at both logical block boundaries when `dividers` is true                                                                               |

## DialogContentText

Export: `dialogContentTextClasses`. [Authoritative slot and class contract](slots/dialog-content-text.md).

| Key    | Stable class                  | Target, state or fallback                                                               |
| ------ | ----------------------------- | --------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogContentText-root` | Actual Base UI description paragraph, compiled text class, native attributes/events/ref |

Export: `dialogContentTextTokens`.

| Key             | CSS custom property                            | Target, state or fallback                                               |
| --------------- | ---------------------------------------------- | ----------------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-dialog-content-text-font-family`    | Description `bodyMedium` system family; `Roboto, system-ui, sans-serif` |
| `fontSize`      | `--md-comp-dialog-content-text-font-size`      | Description `bodyMedium` system size; `0.875rem`                        |
| `lineHeight`    | `--md-comp-dialog-content-text-line-height`    | Description `bodyMedium` system line height; `1.25rem`                  |
| `fontWeight`    | `--md-comp-dialog-content-text-font-weight`    | Description `bodyMedium` system weight; `400`                           |
| `letterSpacing` | `--md-comp-dialog-content-text-letter-spacing` | Description `bodyMedium` system tracking; `0.0125rem`                   |
| `color`         | `--md-comp-dialog-content-text-color`          | `onSurfaceVariant`; fallback `light-dark(#615d68, #aea9b4)`             |
| `margin`        | `--md-comp-dialog-content-text-margin`         | Description margin shorthand; `0px` on all edges                        |

## DialogActions

Export: `dialogActionsClasses`. [Authoritative slot and class contract](slots/dialog-actions.md).

| Key       | Stable class                 | Target, state or fallback                                                                             |
| --------- | ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| `root`    | `md3e-DialogActions-root`    | Actual action layout root; native attributes, ARIA/data, generic events, class/style/ref              |
| `stacked` | `md3e-DialogActions-stacked` | Same native root only when `stacked` is true; reversed-column layout without changing DOM child order |

Export: `dialogActionsTokens`.

| Key                 | CSS custom property                            | Target, state or fallback                                                                                                                                                              |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`               | `--md-comp-dialog-actions-gap`                 | `8px` between actions, including wrapped and stacked layouts                                                                                                                           |
| `justifyContent`    | `--md-comp-dialog-actions-justify-content`     | `flex-end` on the native action container                                                                                                                                              |
| `alignItems`        | `--md-comp-dialog-actions-align-items`         | `center` normally; `flex-end` when stacked                                                                                                                                             |
| `minHeight`         | `--md-comp-dialog-actions-min-height`          | `auto` normally; fullscreen private contextual default `56px`                                                                                                                          |
| `paddingInline`     | `--md-comp-dialog-actions-padding-inline`      | `24px` on both logical inline edges                                                                                                                                                    |
| `paddingBlock`      | `--md-comp-dialog-actions-padding-block`       | General value for both block edges; accepts **one CSS length/percentage**, not a two-edge shorthand; exact edge defaults below                                                         |
| `paddingBlockStart` | `--md-comp-dialog-actions-padding-block-start` | General paddingBlock token, then `0px` normally, `24px` as first child/after divided Content, `8px` directly after Title; fullscreen contextual default `4px` wins over these defaults |
| `paddingBlockEnd`   | `--md-comp-dialog-actions-padding-block-end`   | General paddingBlock token, then `24px` normally; fullscreen contextual default `4px`                                                                                                  |

## List

Export: `listClasses`. [Authoritative slot and class contract](slots/list.md).

| Key                  | Stable class                   | Target, state or fallback                                                                |
| -------------------- | ------------------------------ | ---------------------------------------------------------------------------------------- |
| `root`               | `md3e-List-root`               | Static list or selectable Base UI ToggleGroup/listbox native root.                       |
| `standard`           | `md3e-List-standard`           | Exactly one resolved visual variant.                                                     |
| `segmented`          | `md3e-List-segmented`          | Exactly one resolved visual variant.                                                     |
| `disablePadding`     | `md3e-List-disablePadding`     | `disablePadding=true`; defaults become zero without suppressing supplied padding tokens. |
| `selectionNone`      | `md3e-List-selectionNone`      | Exactly one resolved selection configuration, not current selected values.               |
| `selectionSingle`    | `md3e-List-selectionSingle`    | Exactly one resolved selection configuration, not current selected values.               |
| `selectionMultiple`  | `md3e-List-selectionMultiple`  | Exactly one resolved selection configuration, not current selected values.               |
| `disabled`           | `md3e-List-disabled`           | Corresponding true selectable-list prop; never emitted by a static list.                 |
| `readOnly`           | `md3e-List-readOnly`           | Corresponding true selectable-list prop; never emitted by a static list.                 |
| `controlStart`       | `md3e-List-controlStart`       | Resolved selectable indicator position; neither is emitted by a static list.             |
| `controlEnd`         | `md3e-List-controlEnd`         | Resolved selectable indicator position; neither is emitted by a static list.             |
| `indicatorRadio`     | `md3e-List-indicatorRadio`     | Resolved selectable indicator, including the mode's default; absent in static mode.      |
| `indicatorCheckbox`  | `md3e-List-indicatorCheckbox`  | Resolved selectable indicator, including the mode's default; absent in static mode.      |
| `indicatorCheckmark` | `md3e-List-indicatorCheckmark` | Resolved selectable indicator, including the mode's default; absent in static mode.      |

Export: `listTokens`.

| Key                                   | CSS custom property                                                  | Target, state or fallback                                                                                                                                                                                       |
| ------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                                 | `--md-comp-list-gap`                                                 | Root item gap: segmented `2px`, standard `0px`.                                                                                                                                                                 |
| `paddingBlock`                        | `--md-comp-list-padding-block`                                       | Root block padding `8px`; `0px` with `disablePadding`.                                                                                                                                                          |
| `paddingInline`                       | `--md-comp-list-padding-inline`                                      | Root inline padding `0px`, including `disablePadding`.                                                                                                                                                          |
| `innerCornerRadius`                   | `--md-comp-list-inner-corner-radius`                                 | Segmented inner row corners use `--md-sys-shape-corner-extra-small` / `4px`; standard `0px`.                                                                                                                    |
| `outerCornerRadius`                   | `--md-comp-list-outer-corner-radius`                                 | Segmented first/last outer row corners use `--md-sys-shape-corner-large` / `16px`; standard `0px`.                                                                                                              |
| `expandedSegmentedItemContainerColor` | `--md-comp-list-expand-expanded-list-item-segmented-container-color` | Existing expanded segmented row surface role (`--md-sys-color-surface`); the legacy name remains supported. Explicit ListItem expanded/general container colors take precedence over this composition fallback. |

## ListItem

Export: `listItemClasses`. [Authoritative slot and class contract](slots/list-item.md).

| Key                  | Stable class                       | Target, state or fallback                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `root`               | `md3e-ListItem-root`               | Native li in every static, selectable, action and disclosure branch.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `action`             | `md3e-ListItem-action`             | Native option/button/link/disclosure trigger, not its li.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `content`            | `md3e-ListItem-content`            | Shared label-content span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `primary`            | `md3e-ListItem-primary`            | Primary label span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `secondary`          | `md3e-ListItem-secondary`          | Optional supporting-text span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `overline`           | `md3e-ListItem-overline`           | Optional overline span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `leading`            | `md3e-ListItem-leading`            | Optional aria-hidden decorative span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `trailing`           | `md3e-ListItem-trailing`           | Optional decorative content/indicator span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `selectionIndicator` | `md3e-ListItem-selectionIndicator` | Shared decorative indicator span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `actionRow`          | `md3e-ListItem-actionRow`          | Div containing primary/supplementary actions.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `leadingAction`      | `md3e-ListItem-leadingAction`      | Independent leading-action span wrapper.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `secondaryAction`    | `md3e-ListItem-secondaryAction`    | Independent trailing-action span wrapper.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `expansionIndicator` | `md3e-ListItem-expansionIndicator` | Decorative disclosure-icon span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `expansionPanel`     | `md3e-ListItem-expansionPanel`     | Native Base UI panel div.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `expansionContent`   | `md3e-ListItem-expansionContent`   | Panel's content div.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `ripple`             | `md3e-ListItem-ripple`             | Native press-feedback span.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `static`             | `md3e-ListItem-static`             | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `selectable`         | `md3e-ListItem-selectable`         | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `actionable`         | `md3e-ListItem-actionable`         | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `expandable`         | `md3e-ListItem-expandable`         | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `divider`            | `md3e-ListItem-divider`            | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `disabled`           | `md3e-ListItem-disabled`           | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `readOnly`           | `md3e-ListItem-readOnly`           | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `lines1`             | `md3e-ListItem-lines1`             | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `lines2`             | `md3e-ListItem-lines2`             | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |
| `lines3`             | `md3e-ListItem-lines3`             | Root state keys are `static`, `selectable`, `actionable`, `expandable`, `divider`, `disabled`, `readOnly`, and `lines1` / `lines2` / `lines3`, with values `md3e-ListItem-<key>`. `actionable` also mounts on disclosure rows; `expandable` additionally identifies those rows. Resolved parent-disabled/readOnly selection values control their corresponding classes. The resolved line class also mounts on `actionRow` for its three-line alignment. Selected state stays driven by the option's real `aria-selected`; expansion uses Base UI `data-open`/`aria-expanded`. Browser focus, hover, pressed, reduced-motion and forced-colors states remain CSS inputs, without mirrored hooks. |

Export: `listItemTokens`.

| Key                                        | CSS custom property                                                       | Target, state or fallback                                                                                                                                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                                | `--md-comp-list-item-min-height`                                          | 56px / 72px / 88px; two/three-line values fall back to `minHeight` before their defaults. Wrapping may increase height.                                                                                               |
| `twoLineMinHeight`                         | `--md-comp-list-item-two-line-min-height`                                 | 56px / 72px / 88px; two/three-line values fall back to `minHeight` before their defaults. Wrapping may increase height.                                                                                               |
| `threeLineMinHeight`                       | `--md-comp-list-item-three-line-min-height`                               | 56px / 72px / 88px; two/three-line values fall back to `minHeight` before their defaults. Wrapping may increase height.                                                                                               |
| `paddingBlock`                             | `--md-comp-list-item-padding-block`                                       | 10px / 16px / 12px; shared by the static row and primary interactive control. `gap` also controls supplementary-adjacent action insets.                                                                               |
| `paddingInline`                            | `--md-comp-list-item-padding-inline`                                      | 10px / 16px / 12px; shared by the static row and primary interactive control. `gap` also controls supplementary-adjacent action insets.                                                                               |
| `gap`                                      | `--md-comp-list-item-gap`                                                 | 10px / 16px / 12px; shared by the static row and primary interactive control. `gap` also controls supplementary-adjacent action insets.                                                                               |
| `containerShape`                           | `--md-comp-list-item-container-shape`                                     | One corner radius; falls back to List's inherited inner/outer radii (standalone 4px). Selected/disclosure shapes use their own fallback before this general control.                                                  |
| `containerColor`                           | `--md-comp-list-item-container-color`                                     | surface / onSurface / onSurfaceVariant / onSurfaceVariant; root private channels feed shared text/decorative presentation.                                                                                            |
| `labelColor`                               | `--md-comp-list-item-label-color`                                         | surface / onSurface / onSurfaceVariant / onSurfaceVariant; root private channels feed shared text/decorative presentation.                                                                                            |
| `supportingColor`                          | `--md-comp-list-item-supporting-color`                                    | surface / onSurface / onSurfaceVariant / onSurfaceVariant; root private channels feed shared text/decorative presentation.                                                                                            |
| `iconColor`                                | `--md-comp-list-item-icon-color`                                          | surface / onSurface / onSurfaceVariant / onSurfaceVariant; root private channels feed shared text/decorative presentation.                                                                                            |
| `selectedContainerColor`                   | `--md-comp-list-item-selected-container-color`                            | secondaryContainer / onSecondaryContainer / onSecondaryContainer / onSecondaryContainer / large (16px). Each falls back to its general counterpart.                                                                   |
| `selectedLabelColor`                       | `--md-comp-list-item-selected-label-color`                                | secondaryContainer / onSecondaryContainer / onSecondaryContainer / onSecondaryContainer / large (16px). Each falls back to its general counterpart.                                                                   |
| `selectedSupportingColor`                  | `--md-comp-list-item-selected-supporting-color`                           | secondaryContainer / onSecondaryContainer / onSecondaryContainer / onSecondaryContainer / large (16px). Each falls back to its general counterpart.                                                                   |
| `selectedIconColor`                        | `--md-comp-list-item-selected-icon-color`                                 | secondaryContainer / onSecondaryContainer / onSecondaryContainer / onSecondaryContainer / large (16px). Each falls back to its general counterpart.                                                                   |
| `selectedContainerShape`                   | `--md-comp-list-item-selected-container-shape`                            | secondaryContainer / onSecondaryContainer / onSecondaryContainer / onSecondaryContainer / large (16px). Each falls back to its general counterpart.                                                                   |
| `disabledContainerColor`                   | `--md-comp-list-item-disabled-container-color`                            | onSurface at 10% / onSurface at 38% / onSurface at 38%; disabled-selected container falls back to disabled container, then general container. Disabled foreground falls back to its corresponding general foreground. |
| `disabledSelectedContainerColor`           | `--md-comp-list-item-disabled-selected-container-color`                   | onSurface at 10% / onSurface at 38% / onSurface at 38%; disabled-selected container falls back to disabled container, then general container. Disabled foreground falls back to its corresponding general foreground. |
| `disabledColor`                            | `--md-comp-list-item-disabled-color`                                      | onSurface at 10% / onSurface at 38% / onSurface at 38%; disabled-selected container falls back to disabled container, then general container. Disabled foreground falls back to its corresponding general foreground. |
| `dividerColor`                             | `--md-comp-list-item-divider-color`                                       | outlineVariant / 1px / 16px. Decorative divider only.                                                                                                                                                                 |
| `dividerWidth`                             | `--md-comp-list-item-divider-width`                                       | outlineVariant / 1px / 16px. Decorative divider only.                                                                                                                                                                 |
| `dividerInset`                             | `--md-comp-list-item-divider-inset`                                       | outlineVariant / 1px / 16px. Decorative divider only.                                                                                                                                                                 |
| `stateLayerColor`                          | `--md-comp-list-item-state-layer-color`                                   | onSurface / .08 / .1 / .1. Primary control's existing state layer; disabled state suppresses it.                                                                                                                      |
| `hoverStateLayerOpacity`                   | `--md-comp-list-item-hover-state-layer-opacity`                           | onSurface / .08 / .1 / .1. Primary control's existing state layer; disabled state suppresses it.                                                                                                                      |
| `focusStateLayerOpacity`                   | `--md-comp-list-item-focus-state-layer-opacity`                           | onSurface / .08 / .1 / .1. Primary control's existing state layer; disabled state suppresses it.                                                                                                                      |
| `pressedStateLayerOpacity`                 | `--md-comp-list-item-pressed-state-layer-opacity`                         | onSurface / .08 / .1 / .1. Primary control's existing state layer; disabled state suppresses it.                                                                                                                      |
| `focusIndicatorColor`                      | `--md-comp-list-item-focus-indicator-color`                               | secondary / 3px. The inset outline offset tracks the width.                                                                                                                                                           |
| `focusIndicatorWidth`                      | `--md-comp-list-item-focus-indicator-width`                               | secondary / 3px. The inset outline offset tracks the width.                                                                                                                                                           |
| `supplementaryActionMinSize`               | `--md-comp-list-item-supplementary-action-min-size`                       | 48px / 8px. Wrapper target reservation and balanced inline inset; supplied controls own their skin/state.                                                                                                             |
| `supplementaryActionPaddingInline`         | `--md-comp-list-item-supplementary-action-padding-inline`                 | 48px / 8px. Wrapper target reservation and balanced inline inset; supplied controls own their skin/state.                                                                                                             |
| `expandedContainerColor`                   | `--md-comp-list-expand-expanded-list-item-container-color`                | See the authoritative slot guide for its native target, state or fallback.                                                                                                                                            |
| `expandedContainerShape`                   | `--md-comp-list-expand-container-shape`                                   | See the authoritative slot guide for its native target, state or fallback.                                                                                                                                            |
| `expansionIndicatorContainerColor`         | `--md-comp-list-expand-collapsed-list-item-trailing-icon-container-color` | See the authoritative slot guide for its native target, state or fallback.                                                                                                                                            |
| `expandedExpansionIndicatorContainerColor` | `--md-comp-list-expand-expanded-list-item-trailing-icon-container-color`  | See the authoritative slot guide for its native target, state or fallback.                                                                                                                                            |
| `expansionIndicatorColor`                  | `--md-comp-list-expand-collapsed-list-item-trailing-icon-icon-color`      | See the authoritative slot guide for its native target, state or fallback.                                                                                                                                            |
| `expandedExpansionIndicatorColor`          | `--md-comp-list-expand-expanded-list-item-trailing-icon-icon-color`       | See the authoritative slot guide for its native target, state or fallback.                                                                                                                                            |
| `expansionIndicatorShape`                  | `--md-comp-list-expand-trailing-icon-shape`                               | See the authoritative slot guide for its native target, state or fallback.                                                                                                                                            |
| `expansionIndicatorSize`                   | `--md-comp-list-item-expansion-indicator-size`                            | 40px / 20px. The decorative indicator and its SVG; no extra interactive target.                                                                                                                                       |
| `expansionIndicatorIconSize`               | `--md-comp-list-item-expansion-indicator-icon-size`                       | 40px / 20px. The decorative indicator and its SVG; no extra interactive target.                                                                                                                                       |
| `expansionContentColor`                    | `--md-comp-list-item-expansion-content-color`                             | onSurface / 16px / 10px; inner panel content, whose top padding stays 0.                                                                                                                                              |
| `expansionContentPaddingInline`            | `--md-comp-list-item-expansion-content-padding-inline`                    | onSurface / 16px / 10px; inner panel content, whose top padding stays 0.                                                                                                                                              |
| `expansionContentPaddingBlockEnd`          | `--md-comp-list-item-expansion-content-padding-block-end`                 | onSurface / 16px / 10px; inner panel content, whose top padding stays 0.                                                                                                                                              |

## Checkbox

Export: `checkboxClasses`. [Authoritative slot and class contract](slots/checkbox.md).

| Key             | Stable class                  | Target, state or fallback                                              |
| --------------- | ----------------------------- | ---------------------------------------------------------------------- |
| `root`          | `md3e-Checkbox-root`          | Visible `slots.root` control.                                          |
| `indicator`     | `md3e-Checkbox-indicator`     | Decorative box/check/mixed `slots.indicator`.                          |
| `ripple`        | `md3e-Checkbox-ripple`        | Decorative `slots.ripple` press-feedback surface.                      |
| `checked`       | `md3e-Checkbox-checked`       | Root when Base UI reports checked and not indeterminate.               |
| `indeterminate` | `md3e-Checkbox-indeterminate` | Root when Base UI reports indeterminate; supersedes the checked class. |
| `disabled`      | `md3e-Checkbox-disabled`      | Root when Base UI reports effective disabled, including field context. |
| `readOnly`      | `md3e-Checkbox-readOnly`      | Root when Base UI reports readOnly.                                    |
| `error`         | `md3e-Checkbox-error`         | Root when the own `error` prop is true.                                |

Export: `checkboxTokens`.

| Key                        | CSS custom property                              | Target, state or fallback                                                                                   |
| -------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `touchTargetSize`          | `--md-comp-checkbox-touch-target-size`           | `touch-target-size` — Both root dimensions; `48px`.                                                         |
| `stateLayerInset`          | `--md-comp-checkbox-state-layer-inset`           | `state-layer-inset` — Shared state-layer and ripple inset; `4px` (40px at default target).                  |
| `indicatorSize`            | `--md-comp-checkbox-indicator-size`              | `indicator-size` — Both box dimensions; `18px`; the SVG mark scales with the box.                           |
| `indicatorBorderRadius`    | `--md-comp-checkbox-indicator-border-radius`     | `indicator-border-radius` — Box corner radius; `2px`.                                                       |
| `indicatorOutlineWidth`    | `--md-comp-checkbox-indicator-outline-width`     | `indicator-outline-width` — Box outline width; `2px`.                                                       |
| `indicatorColor`           | `--md-comp-checkbox-indicator-color`             | `indicator-color` — General outline/selected box color; resting `onSurfaceVariant`.                         |
| `selectedIndicatorColor`   | `--md-comp-checkbox-selected-indicator-color`    | `selected-indicator-color` — Selected box; general indicator color, then `primary`.                         |
| `errorIndicatorColor`      | `--md-comp-checkbox-error-indicator-color`       | `error-indicator-color` — Error outline/selected box; general indicator color, then `error`.                |
| `disabledIndicatorColor`   | `--md-comp-checkbox-disabled-indicator-color`    | `disabled-indicator-color` — Disabled outline/selected box; general indicator color, then onSurface at 38%. |
| `markColor`                | `--md-comp-checkbox-mark-color`                  | `mark-color` — Selected check/mixed mark; `onPrimary`.                                                      |
| `errorMarkColor`           | `--md-comp-checkbox-error-mark-color`            | `error-mark-color` — Error mark; general mark color, then `onError`.                                        |
| `disabledMarkColor`        | `--md-comp-checkbox-disabled-mark-color`         | `disabled-mark-color` — Disabled mark; general mark color, then `surface`.                                  |
| `stateLayerColor`          | `--md-comp-checkbox-state-layer-color`           | `state-layer-color` — General root/ripple/hover color; resting `onSurface`.                                 |
| `selectedStateLayerColor`  | `--md-comp-checkbox-selected-state-layer-color`  | `selected-state-layer-color` — Checked/mixed state layer; general state-layer color, then `primary`.        |
| `errorStateLayerColor`     | `--md-comp-checkbox-error-state-layer-color`     | `error-state-layer-color` — Error state layer; general state-layer color, then `error`.                     |
| `hoverStateLayerOpacity`   | `--md-comp-checkbox-hover-state-layer-opacity`   | `hover-state-layer-opacity` — Enabled hover overlay; `0.08`.                                                |
| `pressedStateLayerOpacity` | `--md-comp-checkbox-pressed-state-layer-opacity` | `pressed-state-layer-opacity` — Enabled fallback press overlay; `0.1`.                                      |
| `focusOutlineColor`        | `--md-comp-checkbox-focus-outline-color`         | `focus-outline-color` — Keyboard outline; `secondary`.                                                      |
| `focusOutlineWidth`        | `--md-comp-checkbox-focus-outline-width`         | `focus-outline-width` — Keyboard outline width; `3px`.                                                      |
| `focusOutlineOffset`       | `--md-comp-checkbox-focus-outline-offset`        | `focus-outline-offset` — Keyboard outline offset; `-3px`.                                                   |

## Switch

Export: `switchClasses`. [Authoritative slot and class contract](slots/switch.md).

| Key          | Stable class             | Target, state or fallback                                           |
| ------------ | ------------------------ | ------------------------------------------------------------------- |
| `root`       | `md3e-Switch-root`       | Visible span / Base UI Switch.Root, the 52×48 switch hit target     |
| `switchBase` | `md3e-Switch-switchBase` | Moving span containing the ripple and thumb                         |
| `track`      | `md3e-Switch-track`      | Decorative track span                                               |
| `thumb`      | `md3e-Switch-thumb`      | Base UI Switch.Thumb rendered as a span                             |
| `ripple`     | `md3e-Switch-ripple`     | Existing native span that clips private press ink inside switchBase |
| `icon`       | `md3e-Switch-icon`       | Existing native span around the current optional decorative icon    |

Export: `switchTokens`.

| Key                                | CSS custom property                                     | Target, state or fallback                                                                                                            |
| ---------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `trackColor`                       | `--md-comp-switch-track-color`                          | `track-color` — `surfaceContainerHighest`; general track background across states                                                    |
| `checkedTrackColor`                | `--md-comp-switch-checked-track-color`                  | `checked-track-color` — `trackColor` → `primary`                                                                                     |
| `disabledTrackColor`               | `--md-comp-switch-disabled-track-color`                 | `disabled-track-color` — `trackColor` → 12% `surfaceContainerHighest` / transparent                                                  |
| `disabledCheckedTrackColor`        | `--md-comp-switch-disabled-checked-track-color`         | `disabled-checked-track-color` — `disabledTrackColor` → `trackColor` → 12% `onSurface` / transparent                                 |
| `trackOutlineColor`                | `--md-comp-switch-track-outline-color`                  | `track-outline-color` — `outline`; general track boundary across states                                                              |
| `checkedTrackOutlineColor`         | `--md-comp-switch-checked-track-outline-color`          | `checked-track-outline-color` — `trackOutlineColor` → transparent                                                                    |
| `disabledTrackOutlineColor`        | `--md-comp-switch-disabled-track-outline-color`         | `disabled-track-outline-color` — `trackOutlineColor` → 12% `onSurface` / transparent                                                 |
| `disabledCheckedTrackOutlineColor` | `--md-comp-switch-disabled-checked-track-outline-color` | `disabled-checked-track-outline-color` — `disabledTrackOutlineColor` → `trackOutlineColor` → transparent                             |
| `thumbColor`                       | `--md-comp-switch-thumb-color`                          | `thumb-color` — `outline`; general handle background across states                                                                   |
| `checkedThumbColor`                | `--md-comp-switch-checked-thumb-color`                  | `checked-thumb-color` — `thumbColor` → `onPrimary`                                                                                   |
| `interactionThumbColor`            | `--md-comp-switch-interaction-thumb-color`              | `interaction-thumb-color` — `thumbColor` → `onSurfaceVariant` for hover/focus/press/drag                                             |
| `checkedInteractionThumbColor`     | `--md-comp-switch-checked-interaction-thumb-color`      | `checked-interaction-thumb-color` — `interactionThumbColor` → `checkedThumbColor` → `thumbColor` → `primaryContainer`                |
| `disabledThumbColor`               | `--md-comp-switch-disabled-thumb-color`                 | `disabled-thumb-color` — `thumbColor` → 38% `onSurface` / transparent                                                                |
| `disabledCheckedThumbColor`        | `--md-comp-switch-disabled-checked-thumb-color`         | `disabled-checked-thumb-color` — `disabledThumbColor` → `thumbColor` → `surface`                                                     |
| `iconColor`                        | `--md-comp-switch-icon-color`                           | `icon-color` — `surfaceContainerHighest`; general icon foreground across states                                                      |
| `checkedIconColor`                 | `--md-comp-switch-checked-icon-color`                   | `checked-icon-color` — `iconColor` → `onPrimaryContainer`                                                                            |
| `disabledIconColor`                | `--md-comp-switch-disabled-icon-color`                  | `disabled-icon-color` — `iconColor` → 38% `surfaceContainerHighest` / transparent                                                    |
| `disabledCheckedIconColor`         | `--md-comp-switch-disabled-checked-icon-color`          | `disabled-checked-icon-color` — `disabledIconColor` → `iconColor` → 38% `onSurface` / transparent                                    |
| `stateLayerColor`                  | `--md-comp-switch-state-layer-color`                    | `state-layer-color` — `onSurface`; general state layer and ripple color                                                              |
| `checkedStateLayerColor`           | `--md-comp-switch-checked-state-layer-color`            | `checked-state-layer-color` — `stateLayerColor` → `primary`                                                                          |
| `stateLayerOpacity`                | `--md-comp-switch-state-layer-opacity`                  | `state-layer-opacity` — 0.08 hover; 0.1 focus/press/drag; affects the existing CSS state-layer pseudo-element, not shared ripple ink |
| `trackOutlineWidth`                | `--md-comp-switch-track-outline-width`                  | `track-outline-width` — 2px, every track state                                                                                       |
| `trackBorderRadius`                | `--md-comp-switch-track-border-radius`                  | `track-border-radius` — `--md-sys-shape-corner-full` → 9999px, every track state                                                     |
| `thumbBorderRadius`                | `--md-comp-switch-thumb-border-radius`                  | `thumb-border-radius` — `--md-sys-shape-corner-full` → 9999px, every handle state/size                                               |
| `iconSize`                         | `--md-comp-switch-icon-size`                            | `icon-size` — 16px inline/block/font size in either icon state; keep within the handle                                               |
| `focusOutlineColor`                | `--md-comp-switch-focus-outline-color`                  | `focus-outline-color` — `secondary`; forced colors use Highlight                                                                     |
| `focusOutlineWidth`                | `--md-comp-switch-focus-outline-width`                  | `focus-outline-width` — 3px on the moving 40px frame                                                                                 |
| `focusOutlineOffset`               | `--md-comp-switch-focus-outline-offset`                 | `focus-outline-offset` — 2px outside that frame                                                                                      |

## Slider

Export: `sliderClasses`. [Authoritative slot and class contract](slots/slider.md).

| Key                | Stable class                   | Target, state or fallback                                                                                                                                                                     |
| ------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Slider-root`             | Base UI group wrapper. SliderOwnerState contains resolved variant, size, orientation, disabled, bounds, increments, marks, current values, active thumb index, dragging and value-label mode. |
| `rail`             | `md3e-Slider-rail`             | Each inactive split-track segment; adds index, part, percentage from/to and active. Standard has one, centered/range have two.                                                                |
| `track`            | `md3e-Slider-track`            | Selected split-track segment; same segment state as rail.                                                                                                                                     |
| `thumb`            | `md3e-Slider-thumb`            | Each Base UI thumb target; adds index, scalar value, active, focused and label open.                                                                                                          |
| `input`            | `md3e-Slider-input`            | Each registered native range input inside its thumb; same state as thumb.                                                                                                                     |
| `mark`             | `md3e-Slider-mark`             | Step/custom stop dots and Material endpoint dots; adds index, value, active.                                                                                                                  |
| `markLabel`        | `md3e-Slider-markLabel`        | Each supplied mark's decorative label; adds that mark's index, value, active.                                                                                                                 |
| `valueLabel`       | `md3e-Slider-valueLabel`       | Each thumb's formatted value pill, mounted when display is auto/on; same state as thumb.                                                                                                      |
| `label`            | `md3e-Slider-label`            | Owned visible field label, when `label` is supplied.                                                                                                                                          |
| `control`          | `md3e-Slider-control`          | Native Base UI pointer/keyboard control containing the track and thumb targets.                                                                                                               |
| `trackContainer`   | `md3e-Slider-trackContainer`   | Shared absolute canvas containing all visible track segments and mark labels.                                                                                                                 |
| `stops`            | `md3e-Slider-stops`            | Clipped stop-dot container inside each rail/track segment.                                                                                                                                    |
| `handle`           | `md3e-Slider-handle`           | Visible handle line inside each thumb target.                                                                                                                                                 |
| `insetIcon`        | `md3e-Slider-insetIcon`        | Active and inactive copies of the optional decorative icon.                                                                                                                                   |
| `markLabelContent` | `md3e-Slider-markLabelContent` | Owned text span inside each supplied mark label.                                                                                                                                              |
| `standard`         | `md3e-Slider-standard`         | `md3e-Slider-<key>` — Root matching the resolved `variant`.                                                                                                                                   |
| `centered`         | `md3e-Slider-centered`         | `md3e-Slider-<key>` — Root matching the resolved `variant`.                                                                                                                                   |
| `range`            | `md3e-Slider-range`            | `md3e-Slider-<key>` — Root matching the resolved `variant`.                                                                                                                                   |
| `sizeExtraSmall`   | `md3e-Slider-sizeExtraSmall`   | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `sizeSmall`        | `md3e-Slider-sizeSmall`        | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `sizeMedium`       | `md3e-Slider-sizeMedium`       | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `sizeLarge`        | `md3e-Slider-sizeLarge`        | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `sizeExtraLarge`   | `md3e-Slider-sizeExtraLarge`   | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `horizontal`       | `md3e-Slider-horizontal`       | `md3e-Slider-<key>` — Root matching the resolved orientation.                                                                                                                                 |
| `vertical`         | `md3e-Slider-vertical`         | `md3e-Slider-<key>` — Root matching the resolved orientation.                                                                                                                                 |
| `disabled`         | `md3e-Slider-disabled`         | Root when the primitive reports disabled. Native input and Base UI disabled attributes remain authoritative.                                                                                  |
| `marked`           | `md3e-Slider-marked`           | Root when at least one resolved mark has a label.                                                                                                                                             |
| `rtl`              | `md3e-Slider-rtl`              | Root when the existing direction resolver reports RTL, including `slotProps.root.dir`.                                                                                                        |

Export: `sliderTokens`.

| Key                         | CSS custom property                             | Target, state or fallback                                                                                                                                                            |
| --------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `trackSize`                 | `--md-comp-slider-track-size`                   | `track-size` — Root-coupled thickness, 16/24/40/56/96px for extraSmall/small/medium/large/extraLarge; applies in both orientations.                                                  |
| `handleSize`                | `--md-comp-slider-handle-size`                  | `handle-size` — Root-coupled handle length, 44/44/52/68/108px by size; also controls target cross-size, value/mark-label placement and field-label clearance.                        |
| `targetSize`                | `--md-comp-slider-target-size`                  | `target-size` — 48px. Shared native target/control minimum, root end space and thumb centering; keep at least 48px for accessible targets.                                           |
| `trackShape`                | `--md-comp-slider-track-shape`                  | `track-shape` — Outer track corners use system small/medium/large/extra-large (8/12/16/28px); inner handle-facing corners remain fixed 2px.                                          |
| `handleThickness`           | `--md-comp-slider-handle-thickness`             | `handle-thickness` — 4px resting handle, both orientations. The track gap includes half this thickness.                                                                              |
| `activeHandleThickness`     | `--md-comp-slider-active-handle-thickness`      | `active-handle-thickness` — 2px focused/pressed handle, both orientations. Native focus and existing primitive state select it.                                                      |
| `handleGap`                 | `--md-comp-slider-handle-gap`                   | `handle-gap` — 6px clearance from the resting handle edge to split track ends; coupled to resting thickness.                                                                         |
| `markSize`                  | `--md-comp-slider-mark-size`                    | `mark-size` — 4px stop-dot width/height; centering uses the same effective size.                                                                                                     |
| `activeColor`               | `--md-comp-slider-active-color`                 | `active-color` — System primary for active track and, absent `handleColor`, handle.                                                                                                  |
| `inactiveColor`             | `--md-comp-slider-inactive-color`               | `inactive-color` — System secondaryContainer for inactive segments.                                                                                                                  |
| `activeMarkColor`           | `--md-comp-slider-active-mark-color`            | `active-mark-color` — System onPrimary for active stop dots.                                                                                                                         |
| `inactiveMarkColor`         | `--md-comp-slider-inactive-mark-color`          | `inactive-mark-color` — System onSecondaryContainer for inactive stop dots.                                                                                                          |
| `handleColor`               | `--md-comp-slider-handle-color`                 | `handle-color` — `activeColor`, then system primary.                                                                                                                                 |
| `disabledActiveColor`       | `--md-comp-slider-disabled-active-color`        | `disabled-active-color` — `activeColor`, then 38% system onSurface for disabled active segments and handle.                                                                          |
| `disabledInactiveColor`     | `--md-comp-slider-disabled-inactive-color`      | `disabled-inactive-color` — `inactiveColor`, then 12% system onSurface for disabled inactive segments.                                                                               |
| `disabledActiveMarkColor`   | `--md-comp-slider-disabled-active-mark-color`   | `disabled-active-mark-color` — `activeMarkColor`, then system inverseOnSurface.                                                                                                      |
| `disabledInactiveMarkColor` | `--md-comp-slider-disabled-inactive-mark-color` | `disabled-inactive-mark-color` — `inactiveMarkColor`, then system onSurface.                                                                                                         |
| `disabledHandleColor`       | `--md-comp-slider-disabled-handle-color`        | `disabled-handle-color` — `disabledActiveColor`, `handleColor`, `activeColor`, then 38% system onSurface.                                                                            |
| `labelColor`                | `--md-comp-slider-label-color`                  | `label-color` — System onSurface for the owned visible field label.                                                                                                                  |
| `labelGap`                  | `--md-comp-slider-label-gap`                    | `label-gap` — 8px compact field-label gap and readable clearance above a horizontal value pill.                                                                                      |
| `markLabelColor`            | `--md-comp-slider-mark-label-color`             | `mark-label-color` — System onSurfaceVariant for decorative mark labels.                                                                                                             |
| `valueLabelContainerColor`  | `--md-comp-slider-value-label-container-color`  | `value-label-container-color` — System inverseSurface for the value pill.                                                                                                            |
| `valueLabelColor`           | `--md-comp-slider-value-label-color`            | `value-label-color` — System inverseOnSurface for value-pill text.                                                                                                                   |
| `valueLabelFontFamily`      | `--md-comp-slider-value-label-font-family`      | `value-label-font-family` — System labelLarge font family.                                                                                                                           |
| `valueLabelFontSize`        | `--md-comp-slider-value-label-font-size`        | `value-label-font-size` — System labelLarge font size.                                                                                                                               |
| `valueLabelLineHeight`      | `--md-comp-slider-value-label-line-height`      | `value-label-line-height` — System labelLarge line-height; shared with the horizontal field-label clearance calculation.                                                             |
| `valueLabelFontWeight`      | `--md-comp-slider-value-label-font-weight`      | `value-label-font-weight` — System labelLarge font weight.                                                                                                                           |
| `valueLabelLetterSpacing`   | `--md-comp-slider-value-label-letter-spacing`   | `value-label-letter-spacing` — System labelLarge letter spacing.                                                                                                                     |
| `valueLabelMinBlockSize`    | `--md-comp-slider-value-label-min-block-size`   | `value-label-min-block-size` — 44px minimum pill height; shared with clearance. The inline minimum remains 48px.                                                                     |
| `valueLabelPaddingBlock`    | `--md-comp-slider-value-label-padding-block`    | `value-label-padding-block` — 8px per block edge, a single CSS length; shared with clearance.                                                                                        |
| `valueLabelPaddingInline`   | `--md-comp-slider-value-label-padding-inline`   | `value-label-padding-inline` — 12px per inline edge.                                                                                                                                 |
| `valueLabelOffset`          | `--md-comp-slider-value-label-offset`           | `value-label-offset` — 12px from the handle end to the pill, both orientations; shared with horizontal clearance. The scale-origin offset remains 6px beyond the pill's facing edge. |

## Radio

Export: `radioClasses`. [Authoritative slot and class contract](slots/radio.md).

| Key         | Stable class           | Target, state or fallback                                                 |
| ----------- | ---------------------- | ------------------------------------------------------------------------- |
| `root`      | `md3e-Radio-root`      | Visible `slots.root` radio control.                                       |
| `indicator` | `md3e-Radio-indicator` | Decorative ring/dot `slots.indicator`; the dot is its CSS pseudo-element. |
| `ripple`    | `md3e-Radio-ripple`    | Decorative `slots.ripple` press-feedback surface.                         |
| `checked`   | `md3e-Radio-checked`   | Root when Base UI reports the group's actual checked item.                |
| `disabled`  | `md3e-Radio-disabled`  | Root when Base UI reports effective disabled, including group context.    |
| `readOnly`  | `md3e-Radio-readOnly`  | Root when Base UI reports effective readOnly, including group context.    |
| `error`     | `md3e-Radio-error`     | Root when the own `error` prop is true.                                   |

Export: `radioTokens`.

| Key                        | CSS custom property                           | Target, state or fallback                                                                       |
| -------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `touchTargetSize`          | `--md-comp-radio-touch-target-size`           | `touch-target-size` — Both root dimensions; `48px`.                                             |
| `stateLayerInset`          | `--md-comp-radio-state-layer-inset`           | `state-layer-inset` — Shared state-layer/ripple inset; `4px` (40px at default target).          |
| `indicatorSize`            | `--md-comp-radio-indicator-size`              | `indicator-size` — Both circular ring dimensions; `20px`.                                       |
| `indicatorOutlineWidth`    | `--md-comp-radio-indicator-outline-width`     | `indicator-outline-width` — Ring outline width; `2px`.                                          |
| `dotSize`                  | `--md-comp-radio-dot-size`                    | `dot-size` — Both selected-dot dimensions; `10px`.                                              |
| `indicatorColor`           | `--md-comp-radio-indicator-color`             | `indicator-color` — General ring/dot color; resting ring `onSurfaceVariant`.                    |
| `selectedIndicatorColor`   | `--md-comp-radio-selected-indicator-color`    | `selected-indicator-color` — Selected ring/dot; general indicator color, then `primary`.        |
| `errorIndicatorColor`      | `--md-comp-radio-error-indicator-color`       | `error-indicator-color` — Error ring/dot; general indicator color, then `error`.                |
| `disabledIndicatorColor`   | `--md-comp-radio-disabled-indicator-color`    | `disabled-indicator-color` — Disabled ring/dot; general indicator color, then onSurface at 38%. |
| `stateLayerColor`          | `--md-comp-radio-state-layer-color`           | `state-layer-color` — General root/ripple/hover color; resting `onSurface`.                     |
| `selectedStateLayerColor`  | `--md-comp-radio-selected-state-layer-color`  | `selected-state-layer-color` — Selected state layer; general state-layer color, then `primary`. |
| `errorStateLayerColor`     | `--md-comp-radio-error-state-layer-color`     | `error-state-layer-color` — Error state layer; general state-layer color, then `error`.         |
| `hoverStateLayerOpacity`   | `--md-comp-radio-hover-state-layer-opacity`   | `hover-state-layer-opacity` — Enabled hover overlay; `0.08`.                                    |
| `pressedStateLayerOpacity` | `--md-comp-radio-pressed-state-layer-opacity` | `pressed-state-layer-opacity` — Enabled fallback press overlay; `0.1`.                          |
| `focusOutlineColor`        | `--md-comp-radio-focus-outline-color`         | `focus-outline-color` — Keyboard outline; `secondary`.                                          |
| `focusOutlineWidth`        | `--md-comp-radio-focus-outline-width`         | `focus-outline-width` — Keyboard outline width; `3px`.                                          |
| `focusOutlineOffset`       | `--md-comp-radio-focus-outline-offset`        | `focus-outline-offset` — Keyboard outline offset; `-3px`.                                       |

## RadioGroup

Export: `radioGroupClasses`. [Authoritative slot and class contract](slots/radio-group.md).

| Key    | Stable class           | Target, state or fallback                                                             |
| ------ | ---------------------- | ------------------------------------------------------------------------------------- |
| `root` | `md3e-RadioGroup-root` | Actual Base UI group container, including forwarding and registered replacement roots |
| `row`  | `md3e-RadioGroup-row`  | The same native root only when `row` is true; selects horizontal layout with wrapping |

Export: `radioGroupTokens`.

| Key   | CSS custom property         | Target, state or fallback                                                |
| ----- | --------------------------- | ------------------------------------------------------------------------ |
| `gap` | `--md-comp-radio-group-gap` | Root `gap`, falling back to `8px` for vertical, row and wrapped row gaps |

## Avatar

Export: `avatarClasses`. [Authoritative slot and class contract](slots/avatar.md).

| Key          | Stable class             | Target, state or fallback                                                                                                                                                                                                                                  |
| ------------ | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`       | `md3e-Avatar-root`       | Whole avatar: id, dir, raw ARIA, className, style, native events and root ref. Own alt supplies its accessible name unless root ARIA supplies one.                                                                                                         |
| `img`        | `md3e-Avatar-img`        | Actual Base UI image, mounted in server HTML when own src or srcSet is present. Accepts loading, sizes, decoding, native load/error callbacks and image ref.                                                                                               |
| `fallback`   | `md3e-Avatar-fallback`   | Base UI fallback containing children, the first Unicode code point of trimmed alt or the existing person icon. Without an image, default content remains directly inside the root; explicitly configuring this slot adds its requested fallback container. |
| `icon`       | `md3e-Avatar-icon`       | Existing native SVG person silhouette, only when children and a usable alt initial are absent; not its internal circle/path or arbitrary consumer icons.                                                                                                   |
| `sizeSmall`  | `md3e-Avatar-sizeSmall`  | Root with `size="small"`.                                                                                                                                                                                                                                  |
| `sizeMedium` | `md3e-Avatar-sizeMedium` | Root with `size="medium"`, including the default.                                                                                                                                                                                                          |
| `sizeLarge`  | `md3e-Avatar-sizeLarge`  | Root with `size="large"`.                                                                                                                                                                                                                                  |
| `circular`   | `md3e-Avatar-circular`   | Root with `variant="circular"`, including the default.                                                                                                                                                                                                     |
| `rounded`    | `md3e-Avatar-rounded`    | Root with `variant="rounded"`.                                                                                                                                                                                                                             |
| `square`     | `md3e-Avatar-square`     | Root with `variant="square"`.                                                                                                                                                                                                                              |
| `hasImage`   | `md3e-Avatar-hasImage`   | Root when own `src` or `srcSet` is nonempty; this is source configuration, not load success.                                                                                                                                                               |

Export: `avatarTokens`.

| Key              | CSS custom property                 | Target, state or fallback                                                                                                            |
| ---------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `containerSize`  | `--md-comp-avatar-container-size`   | Root inline and block size: `40px` medium, `32px` small, `56px` large; one override remains effective in every size.                 |
| `containerShape` | `--md-comp-avatar-container-shape`  | Root border radius: system `corner-full`, then `9999px` for circular; system `corner-small`, then `8px` for rounded; `0` for square. |
| `containerColor` | `--md-comp-avatar-container-color`  | System `primary-container` on the root, with the existing generated light/dark fallback.                                             |
| `contentColor`   | `--md-comp-avatar-content-color`    | System `on-primary-container` on the root, inherited by text and default icon.                                                       |
| `fontFamily`     | `--md-comp-avatar-font-family`      | System `title-medium-font`, then the generated default font family.                                                                  |
| `fontSize`       | `--md-comp-avatar-font-size`        | System `title-medium-size`, then `1rem`.                                                                                             |
| `lineHeight`     | `--md-comp-avatar-line-height`      | System `title-medium-line-height`, then `1.5rem`.                                                                                    |
| `fontWeight`     | `--md-comp-avatar-font-weight`      | System `title-medium-weight`, then `500`.                                                                                            |
| `letterSpacing`  | `--md-comp-avatar-letter-spacing`   | System `title-medium-tracking`, then `0.0125rem`.                                                                                    |
| `iconSize`       | `--md-comp-avatar-icon-size`        | `60%` inline/block size for the default silhouette and existing consumer SVG fallback content.                                       |
| `imageObjectFit` | `--md-comp-avatar-image-object-fit` | `cover` on the actual native image.                                                                                                  |

## Badge

Export: `badgeClasses`. [Authoritative slot and class contract](slots/badge.md).

| Key         | Stable class           | Target, state or fallback                                                                       |
| ----------- | ---------------------- | ----------------------------------------------------------------------------------------------- |
| `root`      | `md3e-Badge-root`      | Actual root, including replacements; places anchor children before the indicator.               |
| `badge`     | `md3e-Badge-badge`     | Actual decorative indicator, including replacements and hidden/empty branches.                  |
| `anchored`  | `md3e-Badge-anchored`  | Root when children provide an anchor, including numeric zero; absent for null/boolean children. |
| `small`     | `md3e-Badge-small`     | Indicator when the resolved variant is `small`, including inferred defaults.                    |
| `large`     | `md3e-Badge-large`     | Indicator when the resolved variant is `large`, including inferred content variants.            |
| `invisible` | `md3e-Badge-invisible` | Indicator when effectively hidden, including zero, invalid/empty large content and `invisible`. |

Export: `badgeTokens`.

| Key                  | CSS custom property                    | Target, state or fallback                                                          |
| -------------------- | -------------------------------------- | ---------------------------------------------------------------------------------- |
| `containerColor`     | `--md-comp-badge-container-color`      | Indicator background; system `error` with the existing theme fallback.             |
| `labelColor`         | `--md-comp-badge-label-color`          | Indicator text; system `onError` with the existing theme fallback.                 |
| `containerShape`     | `--md-comp-badge-container-shape`      | Border radius; `var(--md-sys-shape-corner-full, 9999px)`.                          |
| `smallSize`          | `--md-comp-badge-small-size`           | Small minimum and explicit inline/block size; `6px` for every dimension.           |
| `largeMinSize`       | `--md-comp-badge-large-min-size`       | Large minimum inline/block size; `16px`. Label/line height may require more room.  |
| `largePaddingInline` | `--md-comp-badge-large-padding-inline` | Large horizontal padding; `4px`. Small padding stays zero.                         |
| `labelFontFamily`    | `--md-comp-badge-label-font-family`    | Font family; existing system `labelSmall` font with its generated fallback.        |
| `labelFontSize`      | `--md-comp-badge-label-font-size`      | Font size; existing system `labelSmall` size with its generated fallback.          |
| `labelLineHeight`    | `--md-comp-badge-label-line-height`    | Line height; existing system `labelSmall` line height with its generated fallback. |
| `labelFontWeight`    | `--md-comp-badge-label-font-weight`    | Font weight; existing system `labelSmall` weight with its generated fallback.      |
| `labelLetterSpacing` | `--md-comp-badge-label-letter-spacing` | Tracking; existing system `labelSmall` tracking with its generated fallback.       |
| `smallInlineOffset`  | `--md-comp-badge-small-inline-offset`  | Anchored small inline overlap in `calc(100% - offset)`; `6px`.                     |
| `smallBlockOffset`   | `--md-comp-badge-small-block-offset`   | Anchored small block overlap in `calc(100% - offset)`; `6px`.                      |
| `largeInlineOffset`  | `--md-comp-badge-large-inline-offset`  | Anchored large inline overlap in `calc(100% - offset)`; `12px`.                    |
| `largeBlockOffset`   | `--md-comp-badge-large-block-offset`   | Anchored large block overlap in `calc(100% - offset)`; `14px`.                     |

## TextField

Export: `textFieldClasses`. [Authoritative slot and class contract](slots/text-field.md).

| Key                 | Stable class                       | Target, state or fallback                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`              | `md3e-TextField-root`              | Outer field's native attributes, className, style, dir, ref and events.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `input`             | `md3e-TextField-input`             | MD3 input container. Native container props/ref and startAdornment/endAdornment; input-component props listed below route to the actual control.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `htmlInput`         | `md3e-TextField-htmlInput`         | Native control attributes, validation constraints, ARIA/data attributes, events and ref.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `inputLabel`        | `md3e-TextField-inputLabel`        | Label native props/ref plus shrink; the association id and htmlFor remain coherent with the control.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `formHelperText`    | `md3e-TextField-formHelperText`    | Supporting text native props/ref; its id is included in the control's aria-describedby.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `startAdornment`    | `md3e-TextField-startAdornment`    | Existing leading adornment span, only when supplied.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `endAdornment`      | `md3e-TextField-endAdornment`      | Existing trailing adornment span, only when supplied.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `notchedOutline`    | `md3e-TextField-notchedOutline`    | Existing outlined fieldset; decorative and aria-hidden.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `notch`             | `md3e-TextField-notch`             | Existing hidden legend that supplies native notch width.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `notchText`         | `md3e-TextField-notchText`         | Existing legend text span; shares the effective floating typography.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `filled`            | `md3e-TextField-filled`            | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |
| `outlined`          | `md3e-TextField-outlined`          | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |
| `error`             | `md3e-TextField-error`             | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |
| `disabled`          | `md3e-TextField-disabled`          | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |
| `fullWidth`         | `md3e-TextField-fullWidth`         | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |
| `hasLabel`          | `md3e-TextField-hasLabel`          | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |
| `hasStartAdornment` | `md3e-TextField-hasStartAdornment` | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |
| `hasEndAdornment`   | `md3e-TextField-hasEndAdornment`   | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |
| `multiline`         | `md3e-TextField-multiline`         | `tsx <TextField   label="Traveler"   helperText="Name shown on your booking"   slots={{ root: 'section' }}   slotProps={{     root: { className: 'traveler-field' },     input: { startAdornment: '→', inputProps: { maxLength: 80 } },     htmlInput: { id: 'traveler', autoComplete: 'name', maxLength: 60 },     inputLabel: (state) => (state.multiline ? { shrink: true } : {}),     formHelperText: { id: 'traveler-help' },   }} /> `                                                                                                                                                          |
| `shrink`            | `md3e-TextField-shrink`            | The existing `InputProps`, `InputLabelProps.shrink` and `inputProps` aliases still work. Precedence:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `notShrink`         | `md3e-TextField-notShrink`         | Root-only prop-derived state keys are `filled`, `outlined`, `error`, `disabled`, `fullWidth`, `hasLabel`, `hasStartAdornment`, `hasEndAdornment`, `multiline`, `shrink` and `notShrink`. Each value is `md3e-TextField-<key>`, present only when its corresponding resolved condition holds. `shrink` and `notShrink` represent explicit true/false label props, not browser focus or value state. The native `:focus`, `:placeholder-shown` and `:autofill` conditions remain CSS-driven. Error/disabled classes follow the effective native-control state; no new focus/value hooks are introduced. |

Export: `textFieldTokens`.

| Key                            | CSS custom property                                     | Target, state or fallback                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `labelFontFamily`              | `--md-comp-text-field-label-font-family`                | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelFontSize`                | `--md-comp-text-field-label-font-size`                  | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelLineHeight`              | `--md-comp-text-field-label-line-height`                | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelFontWeight`              | `--md-comp-text-field-label-font-weight`                | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelLetterSpacing`           | `--md-comp-text-field-label-letter-spacing`             | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `labelTextTransform`           | `--md-comp-text-field-label-text-transform`             | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`, `label-text-transform` — Both resting and floating label metrics. Existing bodyLarge/bodySmall system roles are fallbacks; transform inherits unless overridden.                                                                                      |
| `floatingLabelFontFamily`      | `--md-comp-text-field-floating-label-font-family`       | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelFontSize`        | `--md-comp-text-field-floating-label-font-size`         | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelLineHeight`      | `--md-comp-text-field-floating-label-line-height`       | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelFontWeight`      | `--md-comp-text-field-floating-label-font-weight`       | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelLetterSpacing`   | `--md-comp-text-field-floating-label-letter-spacing`    | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelTextTransform`   | `--md-comp-text-field-floating-label-text-transform`    | `floating-label-font-family`, `floating-label-font-size`, `floating-label-line-height`, `floating-label-font-weight`, `floating-label-letter-spacing`, `floating-label-text-transform` — Floating-only metrics, taking precedence over corresponding general label tokens, then bodySmall defaults. The same effective metrics/casing style the outline notch.  |
| `floatingLabelInsetBlockStart` | `--md-comp-text-field-floating-label-inset-block-start` | `floating-label-inset-block-start` — Floating label block-start position, default 0 outlined / 8px filled; the outlined notch follows the same offset and logical inline positioning remains native.                                                                                                                                                            |
| `width`                        | `--md-comp-text-field-width`                            | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `minHeight`                    | `--md-comp-text-field-min-height`                       | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `borderRadius`                 | `--md-comp-text-field-border-radius`                    | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `paddingInline`                | `--md-comp-text-field-padding-inline`                   | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `gap`                          | `--md-comp-text-field-gap`                              | `width`, `min-height`, `border-radius`, `padding-inline`, `gap` — Root preferred width and container geometry, retaining 280px / 56px / extraSmall shape / 16px / 12px defaults. fullWidth still means 100%.                                                                                                                                                    |
| `containerColor`               | `--md-comp-text-field-container-color`                  | `container-color`, `disabled-container-color` — Filled background, default surfaceContainerHighest; disabled-specific falls back to the general token, then the existing disabled surface mix.                                                                                                                                                                  |
| `disabledContainerColor`       | `--md-comp-text-field-disabled-container-color`         | `container-color`, `disabled-container-color` — Filled background, default surfaceContainerHighest; disabled-specific falls back to the general token, then the existing disabled surface mix.                                                                                                                                                                  |
| `inputColor`                   | `--md-comp-text-field-input-color`                      | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `labelColor`                   | `--md-comp-text-field-label-color`                      | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `helperTextColor`              | `--md-comp-text-field-helper-text-color`                | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `caretColor`                   | `--md-comp-text-field-caret-color`                      | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `placeholderColor`             | `--md-comp-text-field-placeholder-color`                | `input-color`, `label-color`, `helper-text-color`, `caret-color`, `placeholder-color` — Text/label/support/caret/placeholder colors using existing MD3 system roles as defaults.                                                                                                                                                                                |
| `focusedLabelColor`            | `--md-comp-text-field-focused-label-color`              | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `errorLabelColor`              | `--md-comp-text-field-error-label-color`                | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `disabledLabelColor`           | `--md-comp-text-field-disabled-label-color`             | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `errorHelperTextColor`         | `--md-comp-text-field-error-helper-text-color`          | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `disabledHelperTextColor`      | `--md-comp-text-field-disabled-helper-text-color`       | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `errorCaretColor`              | `--md-comp-text-field-error-caret-color`                | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `disabledInputColor`           | `--md-comp-text-field-disabled-input-color`             | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `disabledPlaceholderColor`     | `--md-comp-text-field-disabled-placeholder-color`       | `focused-label-color`, `error-label-color`, `disabled-label-color`, `error-helper-text-color`, `disabled-helper-text-color`, `error-caret-color`, `disabled-input-color`, `disabled-placeholder-color` — State-specific colors fall back to the relevant general token, then the existing state color/mix. Forced-colors continues to use native system colors. |
| `outlineColor`                 | `--md-comp-text-field-outline-color`                    | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `focusedOutlineColor`          | `--md-comp-text-field-focused-outline-color`            | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `errorOutlineColor`            | `--md-comp-text-field-error-outline-color`              | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `disabledOutlineColor`         | `--md-comp-text-field-disabled-outline-color`           | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `hoveredOutlineColor`          | `--md-comp-text-field-hovered-outline-color`            | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `hoveredErrorOutlineColor`     | `--md-comp-text-field-hovered-error-outline-color`      | `outline-color`, `focused-outline-color`, `error-outline-color`, `disabled-outline-color`, `hovered-outline-color`, `hovered-error-outline-color` — Variant/state outline colors, preserving original MD3 defaults and specific-state precedence.                                                                                                               |
| `outlineWidth`                 | `--md-comp-text-field-outline-width`                    | `outline-width`, `focused-outline-width` — Resting/disabled outline thickness defaults to 1px; focused defaults to 2px, falling back to general outlineWidth when supplied.                                                                                                                                                                                     |
| `focusedOutlineWidth`          | `--md-comp-text-field-focused-outline-width`            | `outline-width`, `focused-outline-width` — Resting/disabled outline thickness defaults to 1px; focused defaults to 2px, falling back to general outlineWidth when supplied.                                                                                                                                                                                     |

## Autocomplete

Export: `autocompleteClasses`. [Authoritative slot and class contract](slots/autocomplete.md).

| Key                  | Stable class                           | Target, state or fallback                                                         |
| -------------------- | -------------------------------------- | --------------------------------------------------------------------------------- |
| `root`               | `md3e-Autocomplete-root`               | Outer native field wrapper.                                                       |
| `listbox`            | `md3e-Autocomplete-listbox`            | Base UI native listbox collection.                                                |
| `paper`              | `md3e-Autocomplete-paper`              | Actual popup surface, including replacement surfaces.                             |
| `popper`             | `md3e-Autocomplete-popper`             | Positioned popup native wrapper.                                                  |
| `clearIndicator`     | `md3e-Autocomplete-clearIndicator`     | Actual clear button or its compatible replacement.                                |
| `popupIndicator`     | `md3e-Autocomplete-popupIndicator`     | Actual popup toggle button or its replacement.                                    |
| `chip`               | `md3e-Autocomplete-chip`               | Actual selected Chip root, including complete replacements.                       |
| `status`             | `md3e-Autocomplete-status`             | Inner empty/loading message inside the persistent announcing parent.              |
| `input`              | `md3e-Autocomplete-input`              | Actual native Combobox input supplied through the TextField adapter.              |
| `option`             | `md3e-Autocomplete-option`             | Actual option native root, including renderOption output forwarding native props. |
| `optionBody`         | `md3e-Autocomplete-optionBody`         | Existing motion-compensated body around option content.                           |
| `statusBody`         | `md3e-Autocomplete-statusBody`         | Existing motion-compensated status text body.                                     |
| `actionIcon`         | `md3e-Autocomplete-actionIcon`         | Owned SVG inside clear and popup controls.                                        |
| `multiple`           | `md3e-Autocomplete-multiple`           | Outer root when multiple selection is enabled.                                    |
| `fullWidth`          | `md3e-Autocomplete-fullWidth`          | Outer root for full-width layout.                                                 |
| `disabled`           | `md3e-Autocomplete-disabled`           | Outer root when disabled.                                                         |
| `readOnly`           | `md3e-Autocomplete-readOnly`           | Outer root when read-only.                                                        |
| `open`               | `md3e-Autocomplete-open`               | Outer root while effective popup state is open.                                   |
| `loading`            | `md3e-Autocomplete-loading`            | Outer root while loading.                                                         |
| `optionSelected`     | `md3e-Autocomplete-optionSelected`     | Option root when Base UI reports selection.                                       |
| `optionDisabled`     | `md3e-Autocomplete-optionDisabled`     | Option root when disabled.                                                        |
| `optionFocusVisible` | `md3e-Autocomplete-optionFocusVisible` | Option root while keyboard-highlighted with the existing focus-visible state.     |

Export: `autocompleteTokens`.

| Key                                   | CSS custom property                                               | Target, state or fallback                                                        |
| ------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `width`                               | `--md-comp-autocomplete-width`                                    | Outer field width (280px).                                                       |
| `multipleGap`                         | `--md-comp-autocomplete-multiple-gap`                             | Multiple-selection container gap (8px).                                          |
| `multiplePaddingBlock`                | `--md-comp-autocomplete-multiple-padding-block`                   | Multiple-selection container block padding (8px).                                |
| `multipleLabelInsetInlineStart`       | `--md-comp-autocomplete-multiple-label-inset-inline-start`        | Multiple outlined label start inset (16px).                                      |
| `multipleFilledLabelInsetInlineStart` | `--md-comp-autocomplete-multiple-filled-label-inset-inline-start` | Multiple filled label start inset (52px).                                        |
| `multipleInputMinWidth`               | `--md-comp-autocomplete-multiple-input-min-width`                 | Multiple input basis and width (64px).                                           |
| `multipleInputPaddingBlock`           | `--md-comp-autocomplete-multiple-input-padding-block`             | Multiple input block padding (8px).                                              |
| `popupZIndex`                         | `--md-comp-autocomplete-popup-z-index`                            | Positioner stack level (1400).                                                   |
| `popupWidth`                          | `--md-comp-autocomplete-popup-width`                              | Positioner width (anchor width).                                                 |
| `popupMaxWidth`                       | `--md-comp-autocomplete-popup-max-width`                          | Positioner width limit (available width).                                        |
| `popupMaxHeight`                      | `--md-comp-autocomplete-popup-max-height`                         | Surface block limit (min(480px, available height)).                              |
| `popupPadding`                        | `--md-comp-autocomplete-popup-padding`                            | Surface padding (4px).                                                           |
| `popupBorderRadius`                   | `--md-comp-autocomplete-popup-border-radius`                      | Surface and coupled first/last item corner source (system large corner).         |
| `popupBoxShadow`                      | `--md-comp-autocomplete-popup-box-shadow`                         | Surface shadow (existing elevation 3).                                           |
| `popupContainerColor`                 | `--md-comp-autocomplete-popup-container-color`                    | Surface fill (surfaceContainerLow).                                              |
| `popupLabelColor`                     | `--md-comp-autocomplete-popup-label-color`                        | Ordinary option label color (onSurface).                                         |
| `popupIconColor`                      | `--md-comp-autocomplete-popup-icon-color`                         | Ordinary option leading icon color (onSurfaceVariant).                           |
| `popupSupportingTextColor`            | `--md-comp-autocomplete-popup-supporting-text-color`              | Option/supporting color (onSurfaceVariant).                                      |
| `popupSelectedContainerColor`         | `--md-comp-autocomplete-popup-selected-container-color`           | Selected option fill (tertiaryContainer).                                        |
| `popupSelectedLabelColor`             | `--md-comp-autocomplete-popup-selected-label-color`               | Selected option label/icon/support color (onTertiaryContainer).                  |
| `popupDisabledColor`                  | `--md-comp-autocomplete-popup-disabled-color`                     | Disabled foreground source (onSurface, then existing 38% blend).                 |
| `listboxGap`                          | `--md-comp-autocomplete-listbox-gap`                              | Listbox option gap (2px).                                                        |
| `optionMinHeight`                     | `--md-comp-autocomplete-option-min-height`                        | Option minimum block size (48px).                                                |
| `optionPaddingBlock`                  | `--md-comp-autocomplete-option-padding-block`                     | Option block padding (8px).                                                      |
| `optionPaddingInline`                 | `--md-comp-autocomplete-option-padding-inline`                    | Option inline padding (16px).                                                    |
| `optionGap`                           | `--md-comp-autocomplete-option-gap`                               | Option/body content gap (12px).                                                  |
| `optionBorderRadius`                  | `--md-comp-autocomplete-option-border-radius`                     | Ordinary option corner (system extra-small).                                     |
| `optionSelectedBorderRadius`          | `--md-comp-autocomplete-option-selected-border-radius`            | Selected option corner; falls back to general option radius, then system medium. |
| `statusFontFamily`                    | `--md-comp-autocomplete-status-font-family`                       | Status bodyMedium font family.                                                   |
| `statusFontSize`                      | `--md-comp-autocomplete-status-font-size`                         | Status bodyMedium font size.                                                     |
| `statusLineHeight`                    | `--md-comp-autocomplete-status-line-height`                       | Status bodyMedium line height.                                                   |
| `statusFontWeight`                    | `--md-comp-autocomplete-status-font-weight`                       | Status bodyMedium weight.                                                        |
| `statusLetterSpacing`                 | `--md-comp-autocomplete-status-letter-spacing`                    | Status bodyMedium tracking.                                                      |
| `statusPadding`                       | `--md-comp-autocomplete-status-padding`                           | Status padding (16px).                                                           |
| `statusColor`                         | `--md-comp-autocomplete-status-color`                             | Status color (surface supporting color).                                         |
| `indicatorSize`                       | `--md-comp-autocomplete-indicator-size`                           | Clear/toggle hit target size (48px).                                             |
| `indicatorIconSize`                   | `--md-comp-autocomplete-indicator-icon-size`                      | Owned indicator SVG size (24px).                                                 |
| `indicatorColor`                      | `--md-comp-autocomplete-indicator-color`                          | Indicator foreground (onSurfaceVariant).                                         |
| `indicatorBorderRadius`               | `--md-comp-autocomplete-indicator-border-radius`                  | Indicator state-layer corner (50%).                                              |
| `indicatorStateInset`                 | `--md-comp-autocomplete-indicator-state-inset`                    | State-layer inset (4px).                                                         |
| `indicatorFocusRingColor`             | `--md-comp-autocomplete-indicator-focus-ring-color`               | Focus ring foreground (secondary).                                               |
| `indicatorDisabledOpacity`            | `--md-comp-autocomplete-indicator-disabled-opacity`               | Disabled opacity (0.38).                                                         |
| `indicatorHoverOpacity`               | `--md-comp-autocomplete-indicator-hover-opacity`                  | Hover state opacity (0.08).                                                      |
| `indicatorFocusOpacity`               | `--md-comp-autocomplete-indicator-focus-opacity`                  | Keyboard focus state opacity (0.1).                                              |
| `indicatorPressedOpacity`             | `--md-comp-autocomplete-indicator-pressed-opacity`                | Pressed state opacity (0.1).                                                     |

## Popover

Export: `popoverClasses`. [Authoritative slot and class contract](slots/popover.md).

| Key                | Stable class                    | Target, state or fallback                                                                                                                                                       |
| ------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Popover-root`             | Actual theme-inheriting Base UI portal.                                                                                                                                         |
| `paper`            | `md3e-Popover-paper`            | Actual Base UI popup and the target for previous top-level native props.                                                                                                        |
| `backdrop`         | `md3e-Popover-backdrop`         | Real Base UI backdrop, mounted only when a replacement or slot props are supplied. Defaults to a transparent fixed viewport overlay; native events and styles are configurable. |
| `positioner`       | `md3e-Popover-positioner`       | Existing Base UI positioned wrapper; an extension for this anatomy.                                                                                                             |
| `dismiss`          | `md3e-Popover-dismiss`          | Existing visually hidden modal fallback close control; present only with modal.                                                                                                 |
| `matchAnchorWidth` | `md3e-Popover-matchAnchorWidth` | Paper when `matchAnchorWidth` is true; changes its width fallback to the anchor width.                                                                                          |
| `noPadding`        | `md3e-Popover-noPadding`        | Paper when `disablePadding` is true; changes its padding fallback to zero.                                                                                                      |

Export: `popoverTokens`.

| Key                     | CSS custom property                          | Target, state or fallback                                                                                                                   |
| ----------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `zIndex`                | `--md-comp-popover-z-index`                  | `z-index` — Portal and positioner, `1400`.                                                                                                  |
| `width`                 | `--md-comp-popover-width`                    | `width` — Paper inline size, `320px`, or Base UI `--anchor-width` when matched.                                                             |
| `maxWidth`              | `--md-comp-popover-max-width`                | `max-width` — Paper inline cap, `560px`, still bounded by Base UI `--available-width`.                                                      |
| `maxHeight`             | `--md-comp-popover-max-height`               | `max-height` — Paper block cap, `80dvh`, still bounded by Base UI `--available-height`.                                                     |
| `padding`               | `--md-comp-popover-padding`                  | `padding` — Paper inset, `16px`; `0px` with `disablePadding`. The token remains effective in both states.                                   |
| `borderRadius`          | `--md-comp-popover-border-radius`            | `border-radius` — Paper shape, `--md-sys-shape-corner-large`, then `16px`.                                                                  |
| `containerColor`        | `--md-comp-popover-container-color`          | `container-color` — Paper background, `surfaceContainerHigh` system color and existing light/dark fallback.                                 |
| `color`                 | `--md-comp-popover-color`                    | `color` — Paper foreground, `onSurface` system color and existing light/dark fallback.                                                      |
| `boxShadow`             | `--md-comp-popover-box-shadow`               | `box-shadow` — Paper elevation, existing two-layer shadow using the `shadow` system role at 30% / 15%.                                      |
| `fontFamily`            | `--md-comp-popover-font-family`              | `font-family` — Paper `bodyLarge` font system token, then existing generated theme family.                                                  |
| `fontSize`              | `--md-comp-popover-font-size`                | `font-size` — Paper `bodyLarge` size system token, then `1rem`.                                                                             |
| `lineHeight`            | `--md-comp-popover-line-height`              | `line-height` — Paper `bodyLarge` line-height system token, then `1.5rem`.                                                                  |
| `fontWeight`            | `--md-comp-popover-font-weight`              | `font-weight` — Paper `bodyLarge` weight system token, then `400`.                                                                          |
| `letterSpacing`         | `--md-comp-popover-letter-spacing`           | `letter-spacing` — Paper `bodyLarge` tracking system token, then `0.03125rem`.                                                              |
| `backdropColor`         | `--md-comp-popover-backdrop-color`           | `backdrop-color` — Opt-in fixed backdrop background, `transparent`.                                                                         |
| `dismissContainerColor` | `--md-comp-popover-dismiss-container-color`  | `dismiss-container-color` — Modal fallback dismiss background, `primary` system role.                                                       |
| `dismissColor`          | `--md-comp-popover-dismiss-color`            | `dismiss-color` — Modal fallback dismiss foreground, `onPrimary` system role.                                                               |
| `dismissBorderRadius`   | `--md-comp-popover-dismiss-border-radius`    | `dismiss-border-radius` — Modal fallback dismiss shape, `--md-sys-shape-corner-full`, then `9999px`.                                        |
| `dismissFontFamily`     | `--md-comp-popover-dismiss-font-family`      | `dismiss-font-family` — Dismiss `labelLarge` font system token, then existing generated theme family.                                       |
| `dismissFontSize`       | `--md-comp-popover-dismiss-font-size`        | `dismiss-font-size` — Dismiss `labelLarge` size system token, then `0.875rem`.                                                              |
| `dismissLineHeight`     | `--md-comp-popover-dismiss-line-height`      | `dismiss-line-height` — Dismiss `labelLarge` line-height system token, then `1.25rem`.                                                      |
| `dismissFontWeight`     | `--md-comp-popover-dismiss-font-weight`      | `dismiss-font-weight` — Dismiss `labelLarge` weight system token, then `500`.                                                               |
| `dismissLetterSpacing`  | `--md-comp-popover-dismiss-letter-spacing`   | `dismiss-letter-spacing` — Dismiss `labelLarge` tracking system token, then `0.00625rem`.                                                   |
| `dismissMinHeight`      | `--md-comp-popover-dismiss-min-height`       | `dismiss-min-height` — Keyboard-focused visible dismiss minimum block size, `48px`; hidden geometry remains unchanged.                      |
| `dismissPadding`        | `--md-comp-popover-dismiss-padding`          | `dismiss-padding` — Keyboard-focused visible dismiss inset, `12px 20px`; hidden geometry remains unchanged.                                 |
| `dismissFocusRingColor` | `--md-comp-popover-dismiss-focus-ring-color` | `dismiss-focus-ring-color` — Keyboard-focused dismiss outline color, `secondary` system role; existing `3px` width and `2px` offset remain. |

## PopoverClose

Export: `popoverCloseClasses`. [Authoritative slot and class contract](slots/popover-close.md).

| Key                | Stable class                         | Target, state or fallback                                                 |
| ------------------ | ------------------------------------ | ------------------------------------------------------------------------- |
| `root`             | `md3e-PopoverClose-root`             | Actual native close control, composed with Base UI Close and Button       |
| `startIcon`        | `md3e-PopoverClose-startIcon`        | Existing decorative leading wrapper, when startIcon is supplied           |
| `endIcon`          | `md3e-PopoverClose-endIcon`          | Existing decorative trailing wrapper, when endIcon is supplied            |
| `label`            | `md3e-PopoverClose-label`            | Existing MD3 content wrapper; an extension beyond MUI's formal Button API |
| `loadingIndicator` | `md3e-PopoverClose-loadingIndicator` | Existing centered loading wrapper and fallback, while loading             |

## Surface

Export: `surfaceClasses`. [Authoritative slot and class contract](slots/surface.md).

| Key                            | Stable class                                | Target, state or fallback                                                           |
| ------------------------------ | ------------------------------------------- | ----------------------------------------------------------------------------------- |
| `root`                         | `md3e-Surface-root`                         | Native root; retains the structural tag and consumer class.                         |
| `shapeNone`                    | `md3e-Surface-shapeNone`                    | Root when shape=none.                                                               |
| `shapeExtraSmall`              | `md3e-Surface-shapeExtraSmall`              | Root when shape=extraSmall.                                                         |
| `shapeSmall`                   | `md3e-Surface-shapeSmall`                   | Root when shape=small.                                                              |
| `shapeMedium`                  | `md3e-Surface-shapeMedium`                  | Root when shape=medium.                                                             |
| `shapeLarge`                   | `md3e-Surface-shapeLarge`                   | Root when shape=large.                                                              |
| `shapeLargeIncreased`          | `md3e-Surface-shapeLargeIncreased`          | Root when shape=largeIncreased.                                                     |
| `shapeExtraLarge`              | `md3e-Surface-shapeExtraLarge`              | Root when shape=extraLarge.                                                         |
| `shapeExtraLargeIncreased`     | `md3e-Surface-shapeExtraLargeIncreased`     | Root when shape=extraLargeIncreased.                                                |
| `shapeExtraExtraLarge`         | `md3e-Surface-shapeExtraExtraLarge`         | Root when shape=extraExtraLarge.                                                    |
| `shapeFull`                    | `md3e-Surface-shapeFull`                    | Root when shape=full.                                                               |
| `colorSurface`                 | `md3e-Surface-colorSurface`                 | Root when color=surface; pairs container and content system colors.                 |
| `colorSurfaceDim`              | `md3e-Surface-colorSurfaceDim`              | Root when color=surfaceDim; pairs container and content system colors.              |
| `colorSurfaceBright`           | `md3e-Surface-colorSurfaceBright`           | Root when color=surfaceBright; pairs container and content system colors.           |
| `colorSurfaceContainerLowest`  | `md3e-Surface-colorSurfaceContainerLowest`  | Root when color=surfaceContainerLowest; pairs container and content system colors.  |
| `colorSurfaceContainerLow`     | `md3e-Surface-colorSurfaceContainerLow`     | Root when color=surfaceContainerLow; pairs container and content system colors.     |
| `colorSurfaceContainer`        | `md3e-Surface-colorSurfaceContainer`        | Root when color=surfaceContainer; pairs container and content system colors.        |
| `colorSurfaceContainerHigh`    | `md3e-Surface-colorSurfaceContainerHigh`    | Root when color=surfaceContainerHigh; pairs container and content system colors.    |
| `colorSurfaceContainerHighest` | `md3e-Surface-colorSurfaceContainerHighest` | Root when color=surfaceContainerHighest; pairs container and content system colors. |
| `colorInverseSurface`          | `md3e-Surface-colorInverseSurface`          | Root when color=inverseSurface; pairs container and content system colors.          |
| `colorPrimary`                 | `md3e-Surface-colorPrimary`                 | Root when color=primary; pairs container and content system colors.                 |
| `colorPrimaryContainer`        | `md3e-Surface-colorPrimaryContainer`        | Root when color=primaryContainer; pairs container and content system colors.        |
| `colorSecondary`               | `md3e-Surface-colorSecondary`               | Root when color=secondary; pairs container and content system colors.               |
| `colorSecondaryContainer`      | `md3e-Surface-colorSecondaryContainer`      | Root when color=secondaryContainer; pairs container and content system colors.      |
| `colorTertiary`                | `md3e-Surface-colorTertiary`                | Root when color=tertiary; pairs container and content system colors.                |
| `colorTertiaryContainer`       | `md3e-Surface-colorTertiaryContainer`       | Root when color=tertiaryContainer; pairs container and content system colors.       |
| `colorError`                   | `md3e-Surface-colorError`                   | Root when color=error; pairs container and content system colors.                   |
| `colorErrorContainer`          | `md3e-Surface-colorErrorContainer`          | Root when color=errorContainer; pairs container and content system colors.          |
| `elevation0`                   | `md3e-Surface-elevation0`                   | Root when elevation=0.                                                              |
| `elevation1`                   | `md3e-Surface-elevation1`                   | Root when elevation=1.                                                              |
| `elevation2`                   | `md3e-Surface-elevation2`                   | Root when elevation=2.                                                              |
| `elevation3`                   | `md3e-Surface-elevation3`                   | Root when elevation=3.                                                              |
| `elevation4`                   | `md3e-Surface-elevation4`                   | Root when elevation=4.                                                              |
| `elevation5`                   | `md3e-Surface-elevation5`                   | Root when elevation=5.                                                              |
| `filled`                       | `md3e-Surface-filled`                       | Root when variant=filled.                                                           |
| `outlined`                     | `md3e-Surface-outlined`                     | Root when variant=outlined.                                                         |
| `clip`                         | `md3e-Surface-clip`                         | Root while clip=true; clips descendants without adding wrappers.                    |

Export: `surfaceTokens`.

| Key                      | CSS custom property                          | Target, state or fallback                                                                   |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `containerColor`         | `--md-comp-surface-container-color`          | Container color for every color role; role-specific MD3 container fallback.                 |
| `color`                  | `--md-comp-surface-color`                    | Content foreground paired with the selected container role.                                 |
| `outlinedContainerColor` | `--md-comp-surface-outlined-container-color` | Outlined-only container override, then containerColor, then the selected role.              |
| `outlinedColor`          | `--md-comp-surface-outlined-color`           | Outlined-only foreground override, then color, then the paired role.                        |
| `outlineColor`           | `--md-comp-surface-outline-color`            | Border color; transparent for filled and outlineVariant for outlined by default.            |
| `outlineWidth`           | `--md-comp-surface-outline-width`            | Border width; 0px for filled and 1px for outlined by default.                               |
| `borderRadius`           | `--md-comp-surface-border-radius`            | Corner radius overriding the selected shape; falls back to the exact shape role.            |
| `boxShadow`              | `--md-comp-surface-box-shadow`               | General shadow override used at every elevation level.                                      |
| `elevation0Shadow`       | `--md-comp-surface-elevation-0-shadow`       | Selected elevation 0 shadow override, then boxShadow, then the existing MD3 level 0 shadow. |
| `elevation1Shadow`       | `--md-comp-surface-elevation-1-shadow`       | Selected elevation 1 shadow override, then boxShadow, then the existing MD3 level 1 shadow. |
| `elevation2Shadow`       | `--md-comp-surface-elevation-2-shadow`       | Selected elevation 2 shadow override, then boxShadow, then the existing MD3 level 2 shadow. |
| `elevation3Shadow`       | `--md-comp-surface-elevation-3-shadow`       | Selected elevation 3 shadow override, then boxShadow, then the existing MD3 level 3 shadow. |
| `elevation4Shadow`       | `--md-comp-surface-elevation-4-shadow`       | Selected elevation 4 shadow override, then boxShadow, then the existing MD3 level 4 shadow. |
| `elevation5Shadow`       | `--md-comp-surface-elevation-5-shadow`       | Selected elevation 5 shadow override, then boxShadow, then the existing MD3 level 5 shadow. |

## Card

Export: `cardClasses`. [Authoritative slot and class contract](slots/card.md).

| Key        | Stable class         | Target, state or fallback                                                |
| ---------- | -------------------- | ------------------------------------------------------------------------ |
| `root`     | `md3e-Card-root`     | Actual native Surface container; no extra Card wrapper.                  |
| `filled`   | `md3e-Card-filled`   | Root when variant=filled, including the default.                         |
| `elevated` | `md3e-Card-elevated` | Root when variant=elevated; Surface's underlying variant remains filled. |
| `outlined` | `md3e-Card-outlined` | Root when variant=outlined.                                              |
| `dragged`  | `md3e-Card-dragged`  | Root only while the controlled dragged prop is true.                     |

Export: `cardTokens`.

| Key                        | CSS custom property                          | Target, state or fallback                                                                                                                                                       |
| -------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `disabledContainerColor`   | `--md-comp-card-disabled-container-color`    | Background inherited privately by a disabled primary action: surfaceContainerHighest for filled; surface for elevated/outlined. Does not disable Card or sibling controls.      |
| `focusOutlineColor`        | `--md-comp-card-focus-outline-color`         | Outlined Card border while a direct enabled primary action is focus-visible; then Surface outlineColor, then onSurface. The action's inset focus ring remains separately owned. |
| `hoverBoxShadow`           | `--md-comp-card-hover-box-shadow`            | Shadow while a direct enabled primary action is hovered and not focus-visible. Filled/outlined fall back to delegated Surface level1 shadow; elevated falls back to level2.     |
| `elevatedHoverBoxShadow`   | `--md-comp-card-elevated-hover-box-shadow`   | Elevated-only hover shadow, then hoverBoxShadow, then delegated Surface level2 shadow.                                                                                          |
| `draggedBoxShadow`         | `--md-comp-card-dragged-box-shadow`          | Controlled dragged shadow for filled/outlined; then delegated Surface level3 shadow. Also acts as the general elevated dragged override.                                        |
| `elevatedDraggedBoxShadow` | `--md-comp-card-elevated-dragged-box-shadow` | Elevated-only dragged shadow, then draggedBoxShadow, then delegated Surface level4 shadow.                                                                                      |

## CardContent

Export: `cardContentClasses`. [Authoritative slot and class contract](slots/card-content.md).

| Key    | Stable class            | Target, state or fallback                                                                                          |
| ------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `root` | `md3e-CardContent-root` | Actual native body root, including forwarding/registered replacements; private and consumer classes remain merged. |

Export: `cardContentTokens`.

| Key             | CSS custom property                     | Target, state or fallback                                                                            |
| --------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `paddingBlock`  | `--md-comp-card-content-padding-block`  | Root logical block padding; `16px` on both block edges. Accepts CSS one/two-value logical padding.   |
| `paddingInline` | `--md-comp-card-content-padding-inline` | Root logical inline padding; `16px` on both inline edges. Accepts CSS one/two-value logical padding. |

## CardActions

Export: `cardActionsClasses`. [Authoritative slot and class contract](slots/card-actions.md).

| Key              | Stable class                      | Target, state or fallback                                                                                        |
| ---------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-CardActions-root`           | Actual native wrapping action container, including replacement roots; private and consumer classes merge.        |
| `disableSpacing` | `md3e-CardActions-disableSpacing` | Same root only when `disableSpacing` is true; defaults the inter-action gap to zero, preserving token overrides. |

Export: `cardActionsTokens`.

| Key              | CSS custom property                      | Target, state or fallback                                                                      |
| ---------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `padding`        | `--md-comp-card-actions-padding`         | Root padding shorthand; `16px`. Accepts ordinary CSS padding values.                           |
| `gap`            | `--md-comp-card-actions-gap`             | Root wrapping flex gap in both spacing states; `8px`, or `0px` while `disableSpacing` is true. |
| `alignItems`     | `--md-comp-card-actions-align-items`     | Root cross-axis alignment; `center`.                                                           |
| `justifyContent` | `--md-comp-card-actions-justify-content` | Root main-axis alignment; `flex-end`, which remains trailing in RTL.                           |

## CardMedia

Export: `cardMediaClasses`. [Authoritative slot and class contract](slots/card-media.md).

| Key    | Stable class          | Target, state or fallback                                                                                               |
| ------ | --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-CardMedia-root` | Actual native image, including forwarding and registered replacement roots; private and consumer classes remain merged. |

Export: `cardMediaTokens`.

| Key         | CSS custom property               | Target, state or fallback            |
| ----------- | --------------------------------- | ------------------------------------ |
| `width`     | `--md-comp-card-media-width`      | Logical inline size; `100%`.         |
| `maxWidth`  | `--md-comp-card-media-max-width`  | Logical maximum inline size; `100%`. |
| `objectFit` | `--md-comp-card-media-object-fit` | Native image object fit; `cover`.    |

## CardActionArea

Export: `cardActionAreaClasses`. [Authoritative slot and class contract](slots/card-action-area.md).

| Key      | Stable class                 | Target, state or fallback                                                                                               |
| -------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `root`   | `md3e-CardActionArea-root`   | Actual native button or anchor, including forwarding/registered replacements; also owns the state-layer pseudo-element. |
| `ripple` | `md3e-CardActionArea-ripple` | Decorative native ripple surface inside either branch, including replacements; no additional wrapper.                   |

Export: `cardActionAreaTokens`.

| Key                        | CSS custom property                                      | Target, state or fallback                                                                                                     |
| -------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                | `--md-comp-card-action-area-min-height`                  | Root logical minimum block size; `48px`. Content may grow taller.                                                             |
| `stateLayerColor`          | `--md-comp-card-action-area-state-layer-color`           | Root `::before` background for hover/focus/press; system `onSurface`.                                                         |
| `hoverStateLayerOpacity`   | `--md-comp-card-action-area-hover-state-layer-opacity`   | Enabled, hovered, non-focus-visible state layer on hover-capable devices; `0.08`.                                             |
| `focusStateLayerOpacity`   | `--md-comp-card-action-area-focus-state-layer-opacity`   | Focus-visible state layer; `0.1`. A simultaneous active state without ripple ink uses the pressed opacity.                    |
| `pressedStateLayerOpacity` | `--md-comp-card-action-area-pressed-state-layer-opacity` | Active state layer while no ripple ink exists; `0.1`. Disabled always suppresses the layer.                                   |
| `focusOutlineColor`        | `--md-comp-card-action-area-focus-outline-color`         | Inset focus-visible outline; system `secondary`. Forced colors uses `Highlight`.                                              |
| `focusOutlineWidth`        | `--md-comp-card-action-area-focus-outline-width`         | Focus-visible outline width; `3px`. Its negative offset consumes the same width, keeping the ring inside the area.            |
| `disabledContainerColor`   | `--md-comp-card-action-area-disabled-container-color`    | Disabled root background; inherited private `--_card-disabled-background` from Card. No standalone public default is written. |
| `disabledColor`            | `--md-comp-card-action-area-disabled-color`              | Disabled root foreground; system `onSurface` at 38% mixed with transparent. Forced colors uses `GrayText`.                    |
| `disabledMediaOpacity`     | `--md-comp-card-action-area-disabled-media-opacity`      | Descendant CardMedia opacity while the action is disabled; `0.38`. Does not dim independent sibling actions.                  |

## Shape

Export: `shapeClasses`. [Authoritative slot and class contract](slots/shape.md).

| Key                            | Stable class                              | Target, state or fallback                                                                                                          |
| ------------------------------ | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `root`                         | `md3e-Shape-root`                         | The sole native illustration/decorative root.                                                                                      |
| `variantCircle`                | `md3e-Shape-variantCircle`                | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantSquare`                | `md3e-Shape-variantSquare`                | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantSlanted`               | `md3e-Shape-variantSlanted`               | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantArch`                  | `md3e-Shape-variantArch`                  | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantFan`                   | `md3e-Shape-variantFan`                   | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantArrow`                 | `md3e-Shape-variantArrow`                 | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantSemiCircle`            | `md3e-Shape-variantSemiCircle`            | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantOval`                  | `md3e-Shape-variantOval`                  | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantPill`                  | `md3e-Shape-variantPill`                  | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantTriangle`              | `md3e-Shape-variantTriangle`              | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantDiamond`               | `md3e-Shape-variantDiamond`               | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantClamShell`             | `md3e-Shape-variantClamShell`             | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantPentagon`              | `md3e-Shape-variantPentagon`              | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantGem`                   | `md3e-Shape-variantGem`                   | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantSunny`                 | `md3e-Shape-variantSunny`                 | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantVerySunny`             | `md3e-Shape-variantVerySunny`             | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantCookie4Sided`          | `md3e-Shape-variantCookie4Sided`          | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantCookie6Sided`          | `md3e-Shape-variantCookie6Sided`          | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantCookie7Sided`          | `md3e-Shape-variantCookie7Sided`          | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantCookie9Sided`          | `md3e-Shape-variantCookie9Sided`          | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantCookie12Sided`         | `md3e-Shape-variantCookie12Sided`         | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantGhostish`              | `md3e-Shape-variantGhostish`              | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantClover4Leaf`           | `md3e-Shape-variantClover4Leaf`           | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantClover8Leaf`           | `md3e-Shape-variantClover8Leaf`           | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantBurst`                 | `md3e-Shape-variantBurst`                 | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantSoftBurst`             | `md3e-Shape-variantSoftBurst`             | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantBoom`                  | `md3e-Shape-variantBoom`                  | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantSoftBoom`              | `md3e-Shape-variantSoftBoom`              | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantFlower`                | `md3e-Shape-variantFlower`                | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantPuffy`                 | `md3e-Shape-variantPuffy`                 | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantPuffyDiamond`          | `md3e-Shape-variantPuffyDiamond`          | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantPixelCircle`           | `md3e-Shape-variantPixelCircle`           | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantPixelTriangle`         | `md3e-Shape-variantPixelTriangle`         | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantBun`                   | `md3e-Shape-variantBun`                   | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `variantHeart`                 | `md3e-Shape-variantHeart`                 | `md3e-Shape-<key>`; exactly one, selected by `variant` — Existing compiled silhouette; `variantCookie9Sided` by default.           |
| `sizeSmall`                    | `md3e-Shape-sizeSmall`                    | `md3e-Shape-<key>`; exactly one, selected by `size` — Existing 40/80/120px root size; medium by default.                           |
| `sizeMedium`                   | `md3e-Shape-sizeMedium`                   | `md3e-Shape-<key>`; exactly one, selected by `size` — Existing 40/80/120px root size; medium by default.                           |
| `sizeLarge`                    | `md3e-Shape-sizeLarge`                    | `md3e-Shape-<key>`; exactly one, selected by `size` — Existing 40/80/120px root size; medium by default.                           |
| `colorSurface`                 | `md3e-Shape-colorSurface`                 | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSurfaceDim`              | `md3e-Shape-colorSurfaceDim`              | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSurfaceBright`           | `md3e-Shape-colorSurfaceBright`           | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSurfaceContainerLowest`  | `md3e-Shape-colorSurfaceContainerLowest`  | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSurfaceContainerLow`     | `md3e-Shape-colorSurfaceContainerLow`     | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSurfaceContainer`        | `md3e-Shape-colorSurfaceContainer`        | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSurfaceContainerHigh`    | `md3e-Shape-colorSurfaceContainerHigh`    | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSurfaceContainerHighest` | `md3e-Shape-colorSurfaceContainerHighest` | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorInverseSurface`          | `md3e-Shape-colorInverseSurface`          | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorPrimary`                 | `md3e-Shape-colorPrimary`                 | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorPrimaryContainer`        | `md3e-Shape-colorPrimaryContainer`        | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSecondary`               | `md3e-Shape-colorSecondary`               | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorSecondaryContainer`      | `md3e-Shape-colorSecondaryContainer`      | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorTertiary`                | `md3e-Shape-colorTertiary`                | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorTertiaryContainer`       | `md3e-Shape-colorTertiaryContainer`       | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorError`                   | `md3e-Shape-colorError`                   | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `colorErrorContainer`          | `md3e-Shape-colorErrorContainer`          | `md3e-Shape-<key>`; exactly one, selected by `color` — Existing Surface container/content color pair; primaryContainer by default. |
| `morphEnabled`                 | `md3e-Shape-morphEnabled`                 | `md3e-Shape-<key>`; exactly one, selected by `morph` — Compatible polygon morph or exact static SVG mask. Enabled by default.      |
| `morphDisabled`                | `md3e-Shape-morphDisabled`                | `md3e-Shape-<key>`; exactly one, selected by `morph` — Compatible polygon morph or exact static SVG mask. Enabled by default.      |

Export: `shapeTokens`.

| Key              | CSS custom property                | Target, state or fallback                                                                                                                                          |
| ---------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `size`           | `--md-comp-shape-size`             | Root inline size: 40px, 80px or 120px according to `size`; applies to all three sizes. The aspect ratio remains 1:1 unless native consumer CSS changes dimensions. |
| `containerColor` | `--md-comp-shape-container-color`  | Root background: selected Surface role, primaryContainer by default.                                                                                               |
| `color`          | `--md-comp-shape-color`            | Root foreground: selected paired role, onPrimaryContainer by default; direct SVG fill follows currentColor.                                                        |
| `imageObjectFit` | `--md-comp-shape-image-object-fit` | Direct caller-owned `img` object-fit: cover; image box remains 100% in both axes.                                                                                  |
| `iconSize`       | `--md-comp-shape-icon-size`        | Direct caller-owned `svg` inline/block size: 40% of the Shape box.                                                                                                 |
| `morphDuration`  | `--md-comp-shape-morph-duration`   | Enabled supported morph duration: legacy `--md3e-shape-morph-duration`, then the theme default-spatial duration.                                                   |
| `morphEasing`    | `--md-comp-shape-morph-easing`     | Enabled supported morph easing: legacy `--md3e-shape-morph-easing`, then the theme default-spatial spring easing.                                                  |

## Search

Export: `searchClasses`. [Authoritative slot and class contract](slots/search.md).

| Key                | Stable class                   | Target, state or fallback                                                  |
| ------------------ | ------------------------------ | -------------------------------------------------------------------------- |
| `root`             | `md3e-Search-root`             | Persistent enclosing Search layout and generated root id                   |
| `anchor`           | `md3e-Search-anchor`           | Outer-margin wrapper that hides during expanded-view handoff               |
| `bar`              | `md3e-Search-bar`              | Persistent SearchBar's native surface                                      |
| `input`            | `md3e-Search-input`            | Persistent Base UI Input's actual searchbox                                |
| `leading`          | `md3e-Search-leading`          | Persistent leading adornment wrapper, when present                         |
| `trailing`         | `md3e-Search-trailing`         | Persistent trailing adornment wrapper, when present                        |
| `clearButton`      | `md3e-Search-clearButton`      | Persistent clear IconButton's native root, when clearable                  |
| `portal`           | `md3e-Search-portal`           | Actual Base UI Dialog portal root                                          |
| `backdrop`         | `md3e-Search-backdrop`         | Actual Base UI Dialog backdrop                                             |
| `paper`            | `md3e-Search-paper`            | Actual Base UI Dialog popup, including header/results/status               |
| `header`           | `md3e-Search-header`           | Expanded header containing its live bar and private inert source picture   |
| `viewBar`          | `md3e-Search-viewBar`          | Expanded SearchBar's native surface                                        |
| `viewInput`        | `md3e-Search-viewInput`        | Expanded Base UI Input's actual searchbox                                  |
| `viewLeading`      | `md3e-Search-viewLeading`      | Expanded leading wrapper containing Back                                   |
| `viewTrailing`     | `md3e-Search-viewTrailing`     | Expanded trailing wrapper around viewActions                               |
| `viewClearButton`  | `md3e-Search-viewClearButton`  | Expanded clear IconButton's native root, when clearable                    |
| `backButton`       | `md3e-Search-backButton`       | IconButton root composed with the actual Base UI Dialog Close              |
| `backIcon`         | `md3e-Search-backIcon`         | Existing decorative Back SVG; styling-only, not a replacement slot         |
| `viewActions`      | `md3e-Search-viewActions`      | Inner measured/fading wrapper for viewTrailing content                     |
| `results`          | `md3e-Search-results`          | Rounded results surface and its owned busy state                           |
| `resultsContent`   | `md3e-Search-resultsContent`   | Named, focusable, scrolling results region and arrow-key delegation        |
| `loadingIndicator` | `md3e-Search-loadingIndicator` | Progressbar rendered while loading                                         |
| `empty`            | `md3e-Search-empty`            | Fallback when children are absent and loading/empty text is present        |
| `status`           | `md3e-Search-status`           | Polite, atomic live status                                                 |
| `fullWidth`        | `md3e-Search-fullWidth`        | Persistent root when fullWidth is true                                     |
| `expanded`         | `md3e-Search-expanded`         | Anchor while the measured expanded view or its exit handoff is present     |
| `layoutAuto`       | `md3e-Search-layoutAuto`       | Popup when layout is auto, including the CSS compact breakpoint            |
| `layoutDocked`     | `md3e-Search-layoutDocked`     | Popup when layout is docked                                                |
| `layoutFullScreen` | `md3e-Search-layoutFullScreen` | Popup when layout is fullScreen                                            |
| `keyboardReturn`   | `md3e-Search-keyboardReturn`   | Popup when the existing interaction state retains the keyboard focus frame |

Export: `searchTokens`.

| Key                         | CSS custom property                              | Target, state or fallback                                                                                   |
| --------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `containerWidth`            | `--md-comp-search-container-width`               | 408px persistent root, including two 24px outer margins                                                     |
| `fullWidthMaxWidth`         | `--md-comp-search-full-width-max-width`          | 768px persistent full-width root cap                                                                        |
| `anchorMargin`              | `--md-comp-search-anchor-margin`                 | 24px persistent anchor inline margin                                                                        |
| `zIndex`                    | `--md-comp-search-z-index`                       | 1400 portal stacking level; unitless                                                                        |
| `backdropColor`             | `--md-comp-search-backdrop-color`                | System scrim mixed at 32% with transparent                                                                  |
| `viewMaxWidth`              | `--md-comp-search-view-max-width`                | 720px docked popup width cap                                                                                |
| `viewViewportMargin`        | `--md-comp-search-view-viewport-margin`          | 12px docked viewport gutter and fullscreen results inline/bottom margins                                    |
| `viewWidthIncrease`         | `--md-comp-search-view-width-increase`           | 24px added to measured anchor width before the docked cap                                                   |
| `viewMinAvailableHeight`    | `--md-comp-search-view-min-available-height`     | 240px reserved when clamping the docked top near a viewport edge                                            |
| `viewGap`                   | `--md-comp-search-view-gap`                      | 2px between header and results                                                                              |
| `viewContentColor`          | `--md-comp-search-view-content-color`            | System onSurface; inherited popup text                                                                      |
| `fullScreenContainerColor`  | `--md-comp-search-full-screen-container-color`   | System surfaceContainerLow fullscreen popup background                                                      |
| `fullScreenHeaderMinHeight` | `--md-comp-search-full-screen-header-min-height` | 72px fullscreen header minimum                                                                              |
| `fullScreenHeaderPadding`   | `--md-comp-search-full-screen-header-padding`    | 8px 12px fullscreen header inset                                                                            |
| `resultsMinHeight`          | `--md-comp-search-results-min-height`            | min(182px, calc(100dvh - 84px)) docked results minimum                                                      |
| `resultsMaxHeight`          | `--md-comp-search-results-max-height`            | min(calc(100dvh * 0.6667 - 58px), calc(100dvh - 84px)) docked results cap; fullscreen fills available space |
| `resultsPadding`            | `--md-comp-search-results-padding`               | 4px results inset                                                                                           |
| `resultsShape`              | `--md-comp-search-results-shape`                 | System extra-large corner, 28px fallback                                                                    |
| `resultsContainerColor`     | `--md-comp-search-results-container-color`       | System surfaceContainerHigh                                                                                 |
| `resultsContentColor`       | `--md-comp-search-results-content-color`         | Explicit viewContentColor, then system onSurface                                                            |
| `resultsFocusColor`         | `--md-comp-search-results-focus-color`           | System secondary for the result region focus-visible outline                                                |
| `loadingIndicatorHeight`    | `--md-comp-search-loading-indicator-height`      | 4px progressbar block size                                                                                  |
| `loadingIndicatorShape`     | `--md-comp-search-loading-indicator-shape`       | 2px progressbar corner                                                                                      |
| `loadingIndicatorColor`     | `--md-comp-search-loading-indicator-color`       | System primary                                                                                              |
| `emptyPadding`              | `--md-comp-search-empty-padding`                 | 16px loading/empty fallback padding                                                                         |
| `viewFontFamily`            | `--md-comp-search-view-font-family`              | System bodyLarge font family on popup content                                                               |
| `viewFontSize`              | `--md-comp-search-view-font-size`                | System bodyLarge size on popup content                                                                      |
| `viewLineHeight`            | `--md-comp-search-view-line-height`              | System bodyLarge line height on popup content                                                               |
| `viewFontWeight`            | `--md-comp-search-view-font-weight`              | System bodyLarge weight on popup content                                                                    |
| `viewLetterSpacing`         | `--md-comp-search-view-letter-spacing`           | System bodyLarge tracking on popup content                                                                  |

## SearchBar

Export: `searchBarClasses`. [Authoritative slot and class contract](slots/search-bar.md).

| Key           | Stable class                 | Target, state or fallback                                       |
| ------------- | ---------------------------- | --------------------------------------------------------------- |
| `root`        | `md3e-SearchBar-root`        | Rounded SearchBar surface and pointer-to-input focus delegation |
| `input`       | `md3e-SearchBar-input`       | Actual Base UI Input searchbox                                  |
| `leading`     | `md3e-SearchBar-leading`     | Leading adornment wrapper; absent for leading={null}            |
| `trailing`    | `md3e-SearchBar-trailing`    | Trailing adornment wrapper when content is present              |
| `clearButton` | `md3e-SearchBar-clearButton` | Actual clear IconButton native root when clearable              |
| `disabled`    | `md3e-SearchBar-disabled`    | Root while the `disabled` prop is true                          |
| `fullWidth`   | `md3e-SearchBar-fullWidth`   | Root while the `fullWidth` prop is true                         |

Export: `searchBarTokens`.

| Key                      | CSS custom property                              | Target, state or fallback                                                                   |
| ------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `containerWidth`         | `--md-comp-search-bar-container-width`           | `360px`; `fullWidth` intentionally selects `100%`                                           |
| `containerMaxWidth`      | `--md-comp-search-bar-container-max-width`       | `min(100%, 720px)` on the root                                                              |
| `containerHeight`        | `--md-comp-search-bar-container-height`          | `56px`; shared with Search header geometry                                                  |
| `containerPadding`       | `--md-comp-search-bar-container-padding`         | `4px` root padding                                                                          |
| `contentGap`             | `--md-comp-search-bar-content-gap`               | `4px` between native parts                                                                  |
| `containerShape`         | `--md-comp-search-bar-container-shape`           | System `corner-full`, then `9999px`                                                         |
| `containerColor`         | `--md-comp-search-bar-container-color`           | Private composed Search/AppBar color, then system `surface-container-high`                  |
| `hoverContainerColor`    | `--md-comp-search-bar-hover-container-color`     | Existing 8% onSurface mix over the effective container color; enabled, unfocused hover only |
| `contentColor`           | `--md-comp-search-bar-content-color`             | System `on-surface`; inherited by the native input                                          |
| `focusColor`             | `--md-comp-search-bar-focus-color`               | System `secondary`; native and retained focus                                               |
| `focusWidth`             | `--md-comp-search-bar-focus-width`               | `2px` inset focus frame and forced-color outline                                            |
| `disabledOpacity`        | `--md-comp-search-bar-disabled-opacity`          | `0.38` on disabled roots                                                                    |
| `inputPaddingInline`     | `--md-comp-search-bar-input-padding-inline`      | `4px` native input inline padding                                                           |
| `inputEdgePaddingInline` | `--md-comp-search-bar-input-edge-padding-inline` | `12px` where the native input is the first/last child                                       |
| `placeholderColor`       | `--md-comp-search-bar-placeholder-color`         | System `on-surface-variant`                                                                 |
| `leadingWidth`           | `--md-comp-search-bar-leading-width`             | `48px` leading wrapper minimum inline size                                                  |
| `leadingHeight`          | `--md-comp-search-bar-leading-height`            | `48px` leading wrapper block size                                                           |
| `leadingColor`           | `--md-comp-search-bar-leading-color`             | Private composed leading color, then system `on-surface`                                    |
| `trailingColor`          | `--md-comp-search-bar-trailing-color`            | System `on-surface-variant` on the trailing wrapper                                         |
| `iconSize`               | `--md-comp-search-bar-icon-size`                 | `24px` for a direct leading SVG                                                             |
| `fontFamily`             | `--md-comp-search-bar-font-family`               | System bodyLarge font family                                                                |
| `fontSize`               | `--md-comp-search-bar-font-size`                 | System bodyLarge font size                                                                  |
| `lineHeight`             | `--md-comp-search-bar-line-height`               | System bodyLarge line height                                                                |
| `fontWeight`             | `--md-comp-search-bar-font-weight`               | System bodyLarge font weight                                                                |
| `letterSpacing`          | `--md-comp-search-bar-letter-spacing`            | System bodyLarge tracking                                                                   |

## Typography

Export: `typographyClasses`. [Authoritative slot and class contract](slots/typography.md).

| Key                            | Stable class                                   | Target, state or fallback                                                                   |
| ------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `root`                         | `md3e-Typography-root`                         | The existing native or forwarding custom root.                                              |
| `displayLarge`                 | `md3e-Typography-displayLarge`                 | The root when variant=displayLarge; visual style remains independent from HTML semantics.   |
| `displayMedium`                | `md3e-Typography-displayMedium`                | The root when variant=displayMedium; visual style remains independent from HTML semantics.  |
| `displaySmall`                 | `md3e-Typography-displaySmall`                 | The root when variant=displaySmall; visual style remains independent from HTML semantics.   |
| `headlineLarge`                | `md3e-Typography-headlineLarge`                | The root when variant=headlineLarge; visual style remains independent from HTML semantics.  |
| `headlineMedium`               | `md3e-Typography-headlineMedium`               | The root when variant=headlineMedium; visual style remains independent from HTML semantics. |
| `headlineSmall`                | `md3e-Typography-headlineSmall`                | The root when variant=headlineSmall; visual style remains independent from HTML semantics.  |
| `titleLarge`                   | `md3e-Typography-titleLarge`                   | The root when variant=titleLarge; visual style remains independent from HTML semantics.     |
| `titleMedium`                  | `md3e-Typography-titleMedium`                  | The root when variant=titleMedium; visual style remains independent from HTML semantics.    |
| `titleSmall`                   | `md3e-Typography-titleSmall`                   | The root when variant=titleSmall; visual style remains independent from HTML semantics.     |
| `bodyLarge`                    | `md3e-Typography-bodyLarge`                    | The root when variant=bodyLarge; visual style remains independent from HTML semantics.      |
| `bodyMedium`                   | `md3e-Typography-bodyMedium`                   | The root when variant=bodyMedium; visual style remains independent from HTML semantics.     |
| `bodySmall`                    | `md3e-Typography-bodySmall`                    | The root when variant=bodySmall; visual style remains independent from HTML semantics.      |
| `labelLarge`                   | `md3e-Typography-labelLarge`                   | The root when variant=labelLarge; visual style remains independent from HTML semantics.     |
| `labelMedium`                  | `md3e-Typography-labelMedium`                  | The root when variant=labelMedium; visual style remains independent from HTML semantics.    |
| `labelSmall`                   | `md3e-Typography-labelSmall`                   | The root when variant=labelSmall; visual style remains independent from HTML semantics.     |
| `inherit`                      | `md3e-Typography-inherit`                      | The root when variant=inherit; visual style remains independent from HTML semantics.        |
| `emphasized`                   | `md3e-Typography-emphasized`                   | The root when emphasized=true; inherit variant still inherits its metrics.                  |
| `noWrap`                       | `md3e-Typography-noWrap`                       | The root when noWrap=true; complete DOM/accessibility text is retained.                     |
| `colorInherit`                 | `md3e-Typography-colorInherit`                 | The root when color=inherit.                                                                |
| `colorPrimary`                 | `md3e-Typography-colorPrimary`                 | The root when color=primary.                                                                |
| `colorOnPrimary`               | `md3e-Typography-colorOnPrimary`               | The root when color=onPrimary.                                                              |
| `colorPrimaryContainer`        | `md3e-Typography-colorPrimaryContainer`        | The root when color=primaryContainer.                                                       |
| `colorOnPrimaryContainer`      | `md3e-Typography-colorOnPrimaryContainer`      | The root when color=onPrimaryContainer.                                                     |
| `colorInversePrimary`          | `md3e-Typography-colorInversePrimary`          | The root when color=inversePrimary.                                                         |
| `colorSecondary`               | `md3e-Typography-colorSecondary`               | The root when color=secondary.                                                              |
| `colorOnSecondary`             | `md3e-Typography-colorOnSecondary`             | The root when color=onSecondary.                                                            |
| `colorSecondaryContainer`      | `md3e-Typography-colorSecondaryContainer`      | The root when color=secondaryContainer.                                                     |
| `colorOnSecondaryContainer`    | `md3e-Typography-colorOnSecondaryContainer`    | The root when color=onSecondaryContainer.                                                   |
| `colorTertiary`                | `md3e-Typography-colorTertiary`                | The root when color=tertiary.                                                               |
| `colorOnTertiary`              | `md3e-Typography-colorOnTertiary`              | The root when color=onTertiary.                                                             |
| `colorTertiaryContainer`       | `md3e-Typography-colorTertiaryContainer`       | The root when color=tertiaryContainer.                                                      |
| `colorOnTertiaryContainer`     | `md3e-Typography-colorOnTertiaryContainer`     | The root when color=onTertiaryContainer.                                                    |
| `colorError`                   | `md3e-Typography-colorError`                   | The root when color=error.                                                                  |
| `colorOnError`                 | `md3e-Typography-colorOnError`                 | The root when color=onError.                                                                |
| `colorErrorContainer`          | `md3e-Typography-colorErrorContainer`          | The root when color=errorContainer.                                                         |
| `colorOnErrorContainer`        | `md3e-Typography-colorOnErrorContainer`        | The root when color=onErrorContainer.                                                       |
| `colorSurface`                 | `md3e-Typography-colorSurface`                 | The root when color=surface.                                                                |
| `colorOnSurface`               | `md3e-Typography-colorOnSurface`               | The root when color=onSurface.                                                              |
| `colorSurfaceDim`              | `md3e-Typography-colorSurfaceDim`              | The root when color=surfaceDim.                                                             |
| `colorSurfaceBright`           | `md3e-Typography-colorSurfaceBright`           | The root when color=surfaceBright.                                                          |
| `colorSurfaceContainerLowest`  | `md3e-Typography-colorSurfaceContainerLowest`  | The root when color=surfaceContainerLowest.                                                 |
| `colorSurfaceContainerLow`     | `md3e-Typography-colorSurfaceContainerLow`     | The root when color=surfaceContainerLow.                                                    |
| `colorSurfaceContainer`        | `md3e-Typography-colorSurfaceContainer`        | The root when color=surfaceContainer.                                                       |
| `colorSurfaceContainerHigh`    | `md3e-Typography-colorSurfaceContainerHigh`    | The root when color=surfaceContainerHigh.                                                   |
| `colorSurfaceContainerHighest` | `md3e-Typography-colorSurfaceContainerHighest` | The root when color=surfaceContainerHighest.                                                |
| `colorOnSurfaceVariant`        | `md3e-Typography-colorOnSurfaceVariant`        | The root when color=onSurfaceVariant.                                                       |
| `colorOutline`                 | `md3e-Typography-colorOutline`                 | The root when color=outline.                                                                |
| `colorOutlineVariant`          | `md3e-Typography-colorOutlineVariant`          | The root when color=outlineVariant.                                                         |
| `colorInverseSurface`          | `md3e-Typography-colorInverseSurface`          | The root when color=inverseSurface.                                                         |
| `colorInverseOnSurface`        | `md3e-Typography-colorInverseOnSurface`        | The root when color=inverseOnSurface.                                                       |
| `colorShadow`                  | `md3e-Typography-colorShadow`                  | The root when color=shadow.                                                                 |
| `colorScrim`                   | `md3e-Typography-colorScrim`                   | The root when color=scrim.                                                                  |
| `colorSurfaceTint`             | `md3e-Typography-colorSurfaceTint`             | The root when color=surfaceTint.                                                            |
| `colorPrimaryFixed`            | `md3e-Typography-colorPrimaryFixed`            | The root when color=primaryFixed.                                                           |
| `colorPrimaryFixedDim`         | `md3e-Typography-colorPrimaryFixedDim`         | The root when color=primaryFixedDim.                                                        |
| `colorOnPrimaryFixed`          | `md3e-Typography-colorOnPrimaryFixed`          | The root when color=onPrimaryFixed.                                                         |
| `colorOnPrimaryFixedVariant`   | `md3e-Typography-colorOnPrimaryFixedVariant`   | The root when color=onPrimaryFixedVariant.                                                  |
| `colorSecondaryFixed`          | `md3e-Typography-colorSecondaryFixed`          | The root when color=secondaryFixed.                                                         |
| `colorSecondaryFixedDim`       | `md3e-Typography-colorSecondaryFixedDim`       | The root when color=secondaryFixedDim.                                                      |
| `colorOnSecondaryFixed`        | `md3e-Typography-colorOnSecondaryFixed`        | The root when color=onSecondaryFixed.                                                       |
| `colorOnSecondaryFixedVariant` | `md3e-Typography-colorOnSecondaryFixedVariant` | The root when color=onSecondaryFixedVariant.                                                |
| `colorTertiaryFixed`           | `md3e-Typography-colorTertiaryFixed`           | The root when color=tertiaryFixed.                                                          |
| `colorTertiaryFixedDim`        | `md3e-Typography-colorTertiaryFixedDim`        | The root when color=tertiaryFixedDim.                                                       |
| `colorOnTertiaryFixed`         | `md3e-Typography-colorOnTertiaryFixed`         | The root when color=onTertiaryFixed.                                                        |
| `colorOnTertiaryFixedVariant`  | `md3e-Typography-colorOnTertiaryFixedVariant`  | The root when color=onTertiaryFixedVariant.                                                 |
| `alignInherit`                 | `md3e-Typography-alignInherit`                 | The root when align=inherit; start/end use native direction.                                |
| `alignLeft`                    | `md3e-Typography-alignLeft`                    | The root when align=left; start/end use native direction.                                   |
| `alignCenter`                  | `md3e-Typography-alignCenter`                  | The root when align=center; start/end use native direction.                                 |
| `alignRight`                   | `md3e-Typography-alignRight`                   | The root when align=right; start/end use native direction.                                  |
| `alignJustify`                 | `md3e-Typography-alignJustify`                 | The root when align=justify; start/end use native direction.                                |
| `alignStart`                   | `md3e-Typography-alignStart`                   | The root when align=start; start/end use native direction.                                  |
| `alignEnd`                     | `md3e-Typography-alignEnd`                     | The root when align=end; start/end use native direction.                                    |

Export: `typographyTokens`.

| Key             | CSS custom property                   | Target, state or fallback                                              |
| --------------- | ------------------------------------- | ---------------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-typography-font-family`    | Selected baseline/emphasized system font; inherit for variant=inherit. |
| `fontSize`      | `--md-comp-typography-font-size`      | Selected system size; inherit for variant=inherit.                     |
| `lineHeight`    | `--md-comp-typography-line-height`    | Selected system line height; inherit for variant=inherit.              |
| `fontWeight`    | `--md-comp-typography-font-weight`    | Selected system weight; inherit for variant=inherit.                   |
| `letterSpacing` | `--md-comp-typography-letter-spacing` | Selected system tracking; inherit for variant=inherit.                 |
| `color`         | `--md-comp-typography-color`          | Selected MD3 color role, otherwise inherit.                            |
| `textAlign`     | `--md-comp-typography-text-align`     | Selected alignment, otherwise inherit.                                 |

## Link

Export: `linkClasses`. [Authoritative slot and class contract](slots/link.md).

| Key               | Stable class                | Target, state or fallback                 |
| ----------------- | --------------------------- | ----------------------------------------- |
| `root`            | `md3e-Link-root`            | Always on the native root.                |
| `underlineAlways` | `md3e-Link-underlineAlways` | Root when `underline="always"` (default). |
| `underlineHover`  | `md3e-Link-underlineHover`  | Root when `underline="hover"`.            |
| `underlineNone`   | `md3e-Link-underlineNone`   | Root when `underline="none"`.             |

Export: `linkTokens`.

| Key                  | CSS custom property                   | Target, state or fallback                                                                    |
| -------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------- |
| `color`              | `--md-comp-link-color`                | Typography's `color` token, then the selected theme color role; `color="inherit"` inherits.  |
| `underlineColor`     | `--md-comp-link-underline-color`      | `currentColor`, including hover/focus activation.                                            |
| `underlineThickness` | `--md-comp-link-underline-thickness`  | `from-font`, including hover/focus activation.                                               |
| `underlineOffset`    | `--md-comp-link-underline-offset`     | `0.15em`, including hover/focus activation.                                                  |
| `focusOutlineColor`  | `--md-comp-link-focus-outline-color`  | Theme secondary color.                                                                       |
| `focusOutlineWidth`  | `--md-comp-link-focus-outline-width`  | `3px`; supply an explicit CSS length.                                                        |
| `focusOutlineOffset` | `--md-comp-link-focus-outline-offset` | `3px`; supply an explicit CSS length.                                                        |
| `disabledColor`      | `--md-comp-link-disabled-color`       | General Link `color` token, then theme on-surface color. Applies only to native `:disabled`. |
| `disabledOpacity`    | `--md-comp-link-disabled-opacity`     | `0.38`. Applies only to native `:disabled`.                                                  |

## Skeleton

Export: `skeletonClasses`. [Authoritative slot and class contract](slots/skeleton.md).

| Key            | Stable class                 | Target, state or fallback                                                 |
| -------------- | ---------------------------- | ------------------------------------------------------------------------- |
| `root`         | `md3e-Skeleton-root`         | Every native root.                                                        |
| `text`         | `md3e-Skeleton-text`         | Root with `variant="text"` (the default).                                 |
| `rectangular`  | `md3e-Skeleton-rectangular`  | Root with `variant="rectangular"`.                                        |
| `rounded`      | `md3e-Skeleton-rounded`      | Root with `variant="rounded"`.                                            |
| `circular`     | `md3e-Skeleton-circular`     | Root with `variant="circular"`.                                           |
| `pulse`        | `md3e-Skeleton-pulse`        | Root with `animation="pulse"` (the default).                              |
| `wave`         | `md3e-Skeleton-wave`         | Root with `animation="wave"`; its `::after` paints the wave.              |
| `withChildren` | `md3e-Skeleton-withChildren` | Root when `Boolean(children)` is true, matching `ownerState.hasChildren`. |

Export: `skeletonTokens`.

| Key                 | CSS custom property                     | Target, state or fallback                                                                                                                                                    |
| ------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`    | `--md-comp-skeleton-container-color`    | Root `background-color`; `onSurface` mixed at 12% with transparent.                                                                                                          |
| `borderRadius`      | `--md-comp-skeleton-border-radius`      | Root `border-radius` in every variant; rectangular `0px`, text `--md-sys-shape-corner-extra-small` / `4px`, rounded `--md-sys-shape-corner-medium` / `12px`, circular `50%`. |
| `blockSize`         | `--md-comp-skeleton-block-size`         | Root `block-size`; `1em`, or `auto` when an actual direct element child supplies size.                                                                                       |
| `waveColor`         | `--md-comp-skeleton-wave-color`         | The middle color stop of the wave pseudo-element gradient; `onSurface` mixed at 8% with transparent.                                                                         |
| `animationDuration` | `--md-comp-skeleton-animation-duration` | Pulse and wave cycle duration; `1.8s`, preserving their existing easing and trajectories.                                                                                    |

## Divider

Export: `dividerClasses`. [Authoritative slot and class contract](slots/divider.md).

| Key          | Stable class              | Target, state or fallback                                                   |
| ------------ | ------------------------- | --------------------------------------------------------------------------- |
| `root`       | `md3e-Divider-root`       | Every root; native separator attributes, styles, events and ref             |
| `horizontal` | `md3e-Divider-horizontal` | Root when `orientation="horizontal"` (default)                              |
| `vertical`   | `md3e-Divider-vertical`   | Root when `orientation="vertical"`                                          |
| `fullWidth`  | `md3e-Divider-fullWidth`  | Root when `variant="fullWidth"` (default)                                   |
| `inset`      | `md3e-Divider-inset`      | Root when `variant="inset"`                                                 |
| `middle`     | `md3e-Divider-middle`     | Root when `variant="middle"`                                                |
| `flexItem`   | `md3e-Divider-flexItem`   | Root when `flexItem` is true; stretching geometry applies to vertical rules |
| `decorative` | `md3e-Divider-decorative` | Root when `decorative` is true; no visual difference is imposed             |

Export: `dividerTokens`.

| Key         | CSS custom property            | Target, state or fallback                                                                               |
| ----------- | ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `color`     | `--md-comp-divider-color`      | Root background color; existing `outlineVariant` system color fallback. This existing name is retained. |
| `thickness` | `--md-comp-divider-thickness`  | Root block size horizontally and inline size vertically; `1px` fallback.                                |
| `insetSize` | `--md-comp-divider-inset-size` | Inset/middle margin along the rule's length; `16px` fallback. Unused for `fullWidth`.                   |

## Tooltip

Export: `tooltipClasses`. [Authoritative slot and class contract](slots/tooltip.md).

| Key              | Stable class                  | Target, state or fallback                                                                                        |
| ---------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-Tooltip-root`           | Actual portal wrapper; mounts with Base UI presence.                                                             |
| `popper`         | `md3e-Tooltip-popper`         | Actual fixed Base UI positioner; retains collision/anchor tracking.                                              |
| `tooltip`        | `md3e-Tooltip-tooltip`        | Actual Base UI popup, compiled surface/motion and plain/rich semantics.                                          |
| `arrow`          | `md3e-Tooltip-arrow`          | Base UI positioned Material caret, rendered only when arrow is true.                                             |
| `headline`       | `md3e-Tooltip-headline`       | Rich-only nonempty headline, used as the default dialog name.                                                    |
| `body`           | `md3e-Tooltip-body`           | title content in both variants.                                                                                  |
| `actions`        | `md3e-Tooltip-actions`        | Rich-only nonempty actions.                                                                                      |
| `trigger`        | `md3e-Tooltip-trigger`        | Existing native trigger child, including Button/IconButton's native root.                                        |
| `plain`          | `md3e-Tooltip-plain`          | Resolved variant on portal root, trigger, popper, popup and optional caret.                                      |
| `rich`           | `md3e-Tooltip-rich`           | Resolved variant on portal root, trigger, popper, popup and optional caret.                                      |
| `open`           | `md3e-Tooltip-open`           | Accepted open state on portal root, trigger and popup; removed when state closes, even if exit presence remains. |
| `disabled`       | `md3e-Tooltip-disabled`       | Effective disabled/empty-title state on portal root, trigger and popup; never disables the child action.         |
| `persistent`     | `md3e-Tooltip-persistent`     | Persistent rich mode on portal root, trigger and popup.                                                          |
| `noninteractive` | `md3e-Tooltip-noninteractive` | Resolved plain-only disableInteractive/alias on portal root, trigger and popup.                                  |
| `withArrow`      | `md3e-Tooltip-withArrow`      | Arrow prop enabled on portal root, trigger and popup. The optional caret still mounts only with popup presence.  |

Export: `tooltipTokens`.

| Key                     | CSS custom property                         | Target, state or fallback                                                                                                                                             |
| ----------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `zIndex`                | `--md-comp-tooltip-z-index`                 | Portal root and popper stacking: `1700`.                                                                                                                              |
| `maxWidth`              | `--md-comp-tooltip-max-width`               | Popper inline limit: plain `200px`; rich `richMaxWidth` → `maxWidth` → `320px`. Both retain available-width/viewport constraints.                                     |
| `richMaxWidth`          | `--md-comp-tooltip-rich-max-width`          | Popper inline limit: plain `200px`; rich `richMaxWidth` → `maxWidth` → `320px`. Both retain available-width/viewport constraints.                                     |
| `minWidth`              | `--md-comp-tooltip-min-width`               | Popup minimum inline/block sizes: `40px` (still limited by available width) / `24px`.                                                                                 |
| `minHeight`             | `--md-comp-tooltip-min-height`              | Popup minimum inline/block sizes: `40px` (still limited by available width) / `24px`.                                                                                 |
| `padding`               | `--md-comp-tooltip-padding`                 | Popup padding: plain `4px 8px`; rich `richPadding` → `padding` → `12px 16px 8px`.                                                                                     |
| `richPadding`           | `--md-comp-tooltip-rich-padding`            | Popup padding: plain `4px 8px`; rich `richPadding` → `padding` → `12px 16px 8px`.                                                                                     |
| `borderRadius`          | `--md-comp-tooltip-border-radius`           | Popup corners: plain extraSmall (`4px`); rich-specific → general → medium (`12px`).                                                                                   |
| `richBorderRadius`      | `--md-comp-tooltip-rich-border-radius`      | Popup corners: plain extraSmall (`4px`); rich-specific → general → medium (`12px`).                                                                                   |
| `containerColor`        | `--md-comp-tooltip-container-color`         | Shared popup/caret background: plain inverseSurface; rich-specific → general → surfaceContainer.                                                                      |
| `richContainerColor`    | `--md-comp-tooltip-rich-container-color`    | Shared popup/caret background: plain inverseSurface; rich-specific → general → surfaceContainer.                                                                      |
| `color`                 | `--md-comp-tooltip-color`                   | Popup foreground: plain inverseOnSurface; rich-specific → general → onSurfaceVariant.                                                                                 |
| `richColor`             | `--md-comp-tooltip-rich-color`              | Popup foreground: plain inverseOnSurface; rich-specific → general → onSurfaceVariant.                                                                                 |
| `boxShadow`             | `--md-comp-tooltip-box-shadow`              | Popup elevation: plain `none`; rich-specific → general → existing elevation 2.                                                                                        |
| `richBoxShadow`         | `--md-comp-tooltip-rich-box-shadow`         | Popup elevation: plain `none`; rich-specific → general → existing elevation 2.                                                                                        |
| `fontFamily`            | `--md-comp-tooltip-font-family`             | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `fontSize`              | `--md-comp-tooltip-font-size`               | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `lineHeight`            | `--md-comp-tooltip-line-height`             | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `fontWeight`            | `--md-comp-tooltip-font-weight`             | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `letterSpacing`         | `--md-comp-tooltip-letter-spacing`          | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `headlineFontFamily`    | `--md-comp-tooltip-headline-font-family`    | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineFontSize`      | `--md-comp-tooltip-headline-font-size`      | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineLineHeight`    | `--md-comp-tooltip-headline-line-height`    | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineFontWeight`    | `--md-comp-tooltip-headline-font-weight`    | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineLetterSpacing` | `--md-comp-tooltip-headline-letter-spacing` | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineGap`           | `--md-comp-tooltip-headline-gap`            | Headline bottom margin: `4px`.                                                                                                                                        |
| `linkColor`             | `--md-comp-tooltip-link-color`              | Links within body content: primary. This styles user-authored native links, not a library structural slot.                                                            |
| `actionsFontFamily`     | `--md-comp-tooltip-actions-font-family`     | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsFontSize`       | `--md-comp-tooltip-actions-font-size`       | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsLineHeight`     | `--md-comp-tooltip-actions-line-height`     | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsFontWeight`     | `--md-comp-tooltip-actions-font-weight`     | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsLetterSpacing`  | `--md-comp-tooltip-actions-letter-spacing`  | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsGap`            | `--md-comp-tooltip-actions-gap`             | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |
| `actionsMinHeight`      | `--md-comp-tooltip-actions-min-height`      | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |
| `actionsSpacing`        | `--md-comp-tooltip-actions-spacing`         | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |
| `actionsColor`          | `--md-comp-tooltip-actions-color`           | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |

## Collapsible

Export: `collapsibleClasses`. [Authoritative slot and class contract](slots/collapsible.md).

| Key            | Stable class                    | Target, state or fallback                                            |
| -------------- | ------------------------------- | -------------------------------------------------------------------- |
| `root`         | `md3e-Collapsible-root`         | Existing Base UI grouping root containing trigger and panel          |
| `trigger`      | `md3e-Collapsible-trigger`      | Actual optional supplied disclosure button; absent without a trigger |
| `wrapper`      | `md3e-Collapsible-wrapper`      | Existing measured/animated Base UI Panel                             |
| `wrapperInner` | `md3e-Collapsible-wrapperInner` | Existing flow-root content wrapper inside the panel                  |

Export: `collapsibleTokens`.

| Key                 | CSS custom property                        | Target, state or fallback                                                                                         |
| ------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `overflow`          | `--md-comp-collapsible-overflow`           | `wrapper` overflow; `hidden` in every mounted state                                                               |
| `heightTransition`  | `--md-comp-collapsible-height-transition`  | Height transition duration/easing (optional delay); shared default spatial spring, `motion('spatial', 'default')` |
| `opacityTransition` | `--md-comp-collapsible-opacity-transition` | Opacity transition duration/easing (optional delay); shared fast effects spring, `motion('effects')`              |

## ButtonGroup

Export: `buttonGroupClasses`. [Authoritative slot and class contract](slots/button-group.md).

| Key          | Stable class                  | Target, state or fallback                                            |
| ------------ | ----------------------------- | -------------------------------------------------------------------- |
| `root`       | `md3e-ButtonGroup-root`       | Named container; actual Base UI ToggleGroup root in selection modes. |
| `connected`  | `md3e-ButtonGroup-connected`  | Root when `variant="connected"` (default).                           |
| `standard`   | `md3e-ButtonGroup-standard`   | Root when `variant="standard"`.                                      |
| `horizontal` | `md3e-ButtonGroup-horizontal` | Root when `orientation="horizontal"` (default).                      |
| `vertical`   | `md3e-ButtonGroup-vertical`   | Root when `orientation="vertical"`.                                  |
| `fullWidth`  | `md3e-ButtonGroup-fullWidth`  | Root when `fullWidth` is true.                                       |

Export: `buttonGroupTokens`.

| Key                           | CSS custom property                                     | Target, state or fallback                                                                                       |
| ----------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `maxInlineSize`               | `--md-comp-button-group-max-inline-size`                | Root maximum inline size; `100%`.                                                                               |
| `gap`                         | `--md-comp-button-group-gap`                            | General gap; connected `2px`, standard `12px`.                                                                  |
| `connectedGap`                | `--md-comp-button-group-connected-gap`                  | Connected gap; `gap`, then `2px`.                                                                               |
| `standardGap`                 | `--md-comp-button-group-standard-gap`                   | Standard gap; `gap`, then `12px`.                                                                               |
| `buttonMinInlineSize`         | `--md-comp-button-group-button-min-inline-size`         | Direct Button-family child minimum inline size; `48px`.                                                         |
| `buttonFlexGrow`              | `--md-comp-button-group-button-flex-grow`               | General direct-child flex growth; resting `1`, active standard `1.3`, adjacent standard `0.7`. Unitless number. |
| `activeButtonFlexGrow`        | `--md-comp-button-group-active-button-flex-grow`        | Enabled active standard child; `buttonFlexGrow`, then `1.3`. Unitless number.                                   |
| `adjacentButtonFlexGrow`      | `--md-comp-button-group-adjacent-button-flex-grow`      | Standard sibling adjacent to enabled active child; `buttonFlexGrow`, then `0.7`. Unitless number.               |
| `connectedCornerSize`         | `--md-comp-button-group-connected-corner-size`          | General connected corners; inner system small (`--md-sys-shape-corner-small`, `8px`), outer/selected `9999px`.  |
| `connectedOuterCornerSize`    | `--md-comp-button-group-connected-outer-corner-size`    | First/last child's outer logical corners; `connectedCornerSize`, then `9999px`.                                 |
| `connectedSelectedCornerSize` | `--md-comp-button-group-connected-selected-corner-size` | Selected connected child's corners; `connectedCornerSize`, then `9999px`.                                       |

## ButtonGroupButton

Export: `buttonGroupButtonClasses`. [Authoritative slot and class contract](slots/button-group-button.md).

| Key                | Stable class                              | Target, state or fallback                                                           |
| ------------------ | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `root`             | `md3e-ButtonGroupButton-root`             | Actual Button root composed with Base UI Toggle in single/multiple selection modes. |
| `startIcon`        | `md3e-ButtonGroupButton-startIcon`        | Existing decorative start-icon wrapper, present when startIcon is supplied.         |
| `endIcon`          | `md3e-ButtonGroupButton-endIcon`          | Existing decorative end-icon wrapper, present when endIcon is supplied.             |
| `label`            | `md3e-ButtonGroupButton-label`            | Existing MD3 text/content wrapper.                                                  |
| `loadingIndicator` | `md3e-ButtonGroupButton-loadingIndicator` | Existing decorative centered loading wrapper, present while loading.                |

## SegmentedButton

Export: `segmentedButtonClasses`. [Authoritative slot and class contract](slots/segmented-button.md).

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

## ButtonSegment

Export: `buttonSegmentClasses`. [Authoritative slot and class contract](slots/button-segment.md).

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

## BottomSheet

Export: `bottomSheetClasses`. [Authoritative slot and class contract](slots/bottom-sheet.md).

| Key                   | Stable class                           | Target, state or fallback                                                |
| --------------------- | -------------------------------------- | ------------------------------------------------------------------------ |
| `root`                | `md3e-BottomSheet-root`                | MUI root convention adapted to the existing Base UI portal host.         |
| `docked`              | `md3e-BottomSheet-docked`              | Standard-only alias of root, matching MUI's docked naming.               |
| `portal`              | `md3e-BottomSheet-portal`              | Alias of root in modal; separate inner portal host in standard.          |
| `backdrop`            | `md3e-BottomSheet-backdrop`            | Modal scrim; MUI name retained.                                          |
| `viewport`            | `md3e-BottomSheet-viewport`            | Existing positioning and gesture container.                              |
| `paper`               | `md3e-BottomSheet-paper`               | Named panel; MUI paper convention without a dependency on MUI Paper.     |
| `dragHandle`          | `md3e-BottomSheet-dragHandle`          | Present only when showDragHandle is true.                                |
| `dragHandleIndicator` | `md3e-BottomSheet-dragHandleIndicator` | Existing visual handle inside dragHandle.                                |
| `header`              | `md3e-BottomSheet-header`              | Present when header content or a close button exists.                    |
| `headerContent`       | `md3e-BottomSheet-headerContent`       | Existing host whenever the header row exists; may be empty beside close. |
| `closeButton`         | `md3e-BottomSheet-closeButton`         | Present when showCloseButton is true.                                    |
| `closeIcon`           | `md3e-BottomSheet-closeIcon`           | Existing close glyph; protected hidden/focus semantics.                  |
| `content`             | `md3e-BottomSheet-content`             | Scrollable sheet body with component-owned children.                     |
| `actions`             | `md3e-BottomSheet-actions`             | Present when actions exists.                                             |
| `trigger`             | `md3e-BottomSheet-trigger`             | Actual Base UI trigger button when the trigger element exists.           |
| `modal`               | `md3e-BottomSheet-modal`               | Modal root/portal, viewport and paper, from `variant="modal"`.           |
| `standard`            | `md3e-BottomSheet-standard`            | Standard root/docked, portal, viewport and paper.                        |

Export: `bottomSheetTokens`.

| Key                               | CSS custom property                                          | Target, state or fallback                                                                          |
| --------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `zIndex`                          | `--md-comp-bottom-sheet-z-index`                             | Modal portal stacking level; `1400`.                                                               |
| `backdropColor`                   | `--md-comp-bottom-sheet-backdrop-color`                      | Modal scrim; `color-mix(in srgb, scrim 32%, transparent)` using the system scrim role.             |
| `width`                           | `--md-comp-bottom-sheet-width`                               | Paper inline size; `100%`, or `calc(100% - 112px)` for modal viewports at least 641px wide.        |
| `maxHeight`                       | `--md-comp-bottom-sheet-max-height`                          | Paper block-size cap; `calc(100dvh - 72px)`, desktop modal `calc(100dvh - 56px)`, standard `none`. |
| `borderRadius`                    | `--md-comp-bottom-sheet-border-radius`                       | Modal top corners; system extra-large corner (`28px`); general standard shape override.            |
| `standardBorderRadius`            | `--md-comp-bottom-sheet-standard-border-radius`              | Standard paper corners; general `borderRadius`, then system large corner (`16px`).                 |
| `containerColor`                  | `--md-comp-bottom-sheet-container-color`                     | Paper fill; system `surfaceContainerLow`.                                                          |
| `color`                           | `--md-comp-bottom-sheet-color`                               | Inherited paper foreground; system `onSurface`.                                                    |
| `fontFamily`                      | `--md-comp-bottom-sheet-font-family`                         | Paper typography; system `bodyLarge` font family.                                                  |
| `fontSize`                        | `--md-comp-bottom-sheet-font-size`                           | Paper typography; system `bodyLarge` size.                                                         |
| `lineHeight`                      | `--md-comp-bottom-sheet-line-height`                         | Paper typography; system `bodyLarge` line height.                                                  |
| `fontWeight`                      | `--md-comp-bottom-sheet-font-weight`                         | Paper typography; system `bodyLarge` weight.                                                       |
| `letterSpacing`                   | `--md-comp-bottom-sheet-letter-spacing`                      | Paper typography; system `bodyLarge` tracking.                                                     |
| `dragHandleHeight`                | `--md-comp-bottom-sheet-drag-handle-height`                  | Decorative handle region height; `48px`.                                                           |
| `dragHandleIndicatorWidth`        | `--md-comp-bottom-sheet-drag-handle-indicator-width`         | Indicator inline size; `32px`.                                                                     |
| `dragHandleIndicatorHeight`       | `--md-comp-bottom-sheet-drag-handle-indicator-height`        | Indicator block size; `4px`.                                                                       |
| `dragHandleIndicatorBorderRadius` | `--md-comp-bottom-sheet-drag-handle-indicator-border-radius` | Indicator corners; `2px`.                                                                          |
| `dragHandleIndicatorColor`        | `--md-comp-bottom-sheet-drag-handle-indicator-color`         | Indicator fill; system `onSurfaceVariant`.                                                         |
| `dragHandleIndicatorOpacity`      | `--md-comp-bottom-sheet-drag-handle-indicator-opacity`       | Indicator opacity; `0.4`.                                                                          |
| `headerGap`                       | `--md-comp-bottom-sheet-header-gap`                          | Header row spacing; `12px`.                                                                        |
| `headerPadding`                   | `--md-comp-bottom-sheet-header-padding`                      | Header padding; `16px 24px 0`.                                                                     |
| `contentPadding`                  | `--md-comp-bottom-sheet-content-padding`                     | Scrollable body padding; `24px`.                                                                   |
| `actionsGap`                      | `--md-comp-bottom-sheet-actions-gap`                         | Action spacing; `8px`.                                                                             |
| `actionsPadding`                  | `--md-comp-bottom-sheet-actions-padding`                     | Action padding; `16px 24px 24px`.                                                                  |

## SideSheet

Export: `sideSheetClasses`. [Authoritative slot and class contract](slots/side-sheet.md).

| Key             | Stable class                   | Target, state or fallback                                      |
| --------------- | ------------------------------ | -------------------------------------------------------------- |
| `root`          | `md3e-SideSheet-root`          | MUI root convention adapted to the existing Base UI host.      |
| `docked`        | `md3e-SideSheet-docked`        | Standard-only alias of root, using MUI's name.                 |
| `portal`        | `md3e-SideSheet-portal`        | Modal root alias; separate inner portal host in standard.      |
| `backdrop`      | `md3e-SideSheet-backdrop`      | Modal scrim; MUI name retained.                                |
| `viewport`      | `md3e-SideSheet-viewport`      | Existing positioning and gesture container.                    |
| `paper`         | `md3e-SideSheet-paper`         | Named panel; MUI convention without a dependency on MUI Paper. |
| `header`        | `md3e-SideSheet-header`        | Present when header content or a close button exists.          |
| `headerContent` | `md3e-SideSheet-headerContent` | Header-content host; may be empty in a close-only row.         |
| `closeButton`   | `md3e-SideSheet-closeButton`   | Present when showCloseButton is true.                          |
| `closeIcon`     | `md3e-SideSheet-closeIcon`     | Existing glyph with protected hidden/focus semantics.          |
| `content`       | `md3e-SideSheet-content`       | Scrollable sheet body with component-owned children.           |
| `actions`       | `md3e-SideSheet-actions`       | Present when actions exists.                                   |
| `trigger`       | `md3e-SideSheet-trigger`       | Actual Base UI Trigger native button, including a replacement. |
| `modal`         | `md3e-SideSheet-modal`         | Modal root/portal alias, viewport and paper.                   |
| `standard`      | `md3e-SideSheet-standard`      | Standard root/docked alias, inner portal, viewport and paper.  |
| `left`          | `md3e-SideSheet-left`          | Viewport and paper when the resolved physical edge is left.    |
| `right`         | `md3e-SideSheet-right`         | Viewport and paper when the resolved physical edge is right.   |

Export: `sideSheetTokens`.

| Key                    | CSS custom property                           | Target, state or fallback                                                             |
| ---------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| `zIndex`               | `--md-comp-side-sheet-z-index`                | Modal portal stacking; `1400`. Standard layout does not create a stacking context.    |
| `backdropColor`        | `--md-comp-side-sheet-backdrop-color`         | Modal scrim; system `scrim` mixed at `32%` with transparent.                          |
| `width`                | `--md-comp-side-sheet-width`                  | Paper inline size; `360px`.                                                           |
| `maxWidth`             | `--md-comp-side-sheet-max-width`              | Paper maximum inline size; modal `min(400px, calc(100vw - 16px))`, standard `100%`.   |
| `height`               | `--md-comp-side-sheet-height`                 | Paper block size; modal `100dvh`, standard `auto`.                                    |
| `maxHeight`            | `--md-comp-side-sheet-max-height`             | Paper maximum block size; modal `100dvh`, standard `none`.                            |
| `borderRadius`         | `--md-comp-side-sheet-border-radius`          | Modal inward corners and general standard shape; system large corner (`16px`).        |
| `standardBorderRadius` | `--md-comp-side-sheet-standard-border-radius` | Standard all-corner shape; general `borderRadius`, then system large corner (`16px`). |
| `containerColor`       | `--md-comp-side-sheet-container-color`        | Paper fill; system `surfaceContainerLow`.                                             |
| `color`                | `--md-comp-side-sheet-color`                  | Inherited paper foreground; system `onSurface`.                                       |
| `fontFamily`           | `--md-comp-side-sheet-font-family`            | Paper typography; system `bodyLarge` family.                                          |
| `fontSize`             | `--md-comp-side-sheet-font-size`              | Paper typography; system `bodyLarge` size.                                            |
| `lineHeight`           | `--md-comp-side-sheet-line-height`            | Paper typography; system `bodyLarge` line height.                                     |
| `fontWeight`           | `--md-comp-side-sheet-font-weight`            | Paper typography; system `bodyLarge` weight.                                          |
| `letterSpacing`        | `--md-comp-side-sheet-letter-spacing`         | Paper typography; system `bodyLarge` tracking.                                        |
| `headerGap`            | `--md-comp-side-sheet-header-gap`             | Header row gap; `12px`.                                                               |
| `headerPadding`        | `--md-comp-side-sheet-header-padding`         | Header padding; `16px 24px 0`.                                                        |
| `contentPadding`       | `--md-comp-side-sheet-content-padding`        | Scrollable body padding; `24px`.                                                      |
| `actionsGap`           | `--md-comp-side-sheet-actions-gap`            | Action spacing; `8px`.                                                                |
| `actionsPadding`       | `--md-comp-side-sheet-actions-padding`        | Action padding; `16px 24px 24px`.                                                     |

## Snackbar

Export: `snackbarClasses`. [Authoritative slot and class contract](slots/snackbar.md).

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

## LoadingIndicator

Export: `loadingIndicatorClasses`. [Authoritative slot and class contract](slots/loading-indicator.md).

| Key              | Stable class                           | Target, state or fallback                             |
| ---------------- | -------------------------------------- | ----------------------------------------------------- |
| `root`           | `md3e-LoadingIndicator-root`           | Native frame/progressbar, including root replacements |
| `rotor`          | `md3e-LoadingIndicator-rotor`          | Native centered, aria-hidden rotating carrier         |
| `shape`          | `md3e-LoadingIndicator-shape`          | Native CSS-clipped contour inside the carrier         |
| `uncontained`    | `md3e-LoadingIndicator-uncontained`    | Root; exactly one resolved `variant`                  |
| `contained`      | `md3e-LoadingIndicator-contained`      | Root; exactly one resolved `variant`                  |
| `colorPrimary`   | `md3e-LoadingIndicator-colorPrimary`   | Root; exactly one resolved `color`                    |
| `colorSecondary` | `md3e-LoadingIndicator-colorSecondary` | Root; exactly one resolved `color`                    |
| `colorTertiary`  | `md3e-LoadingIndicator-colorTertiary`  | Root; exactly one resolved `color`                    |
| `colorInherit`   | `md3e-LoadingIndicator-colorInherit`   | Root; exactly one resolved `color`                    |
| `indeterminate`  | `md3e-LoadingIndicator-indeterminate`  | Root; absent/null versus validated numeric `value`    |
| `determinate`    | `md3e-LoadingIndicator-determinate`    | Root; absent/null versus validated numeric `value`    |

Export: `loadingIndicatorTokens`.

| Key              | CSS custom property                           | Target, state or fallback                                                                                                                                                                                                                                                                                           |
| ---------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `size`           | `--md-comp-loading-indicator-size`            | Root inline/block size → legacy `--md-loading-indicator-size` → `48px`; centered carrier keeps its existing 38/48 proportion. Explicit `size` or slot inline/block size retains precedence.                                                                                                                         |
| `color`          | `--md-comp-loading-indicator-color`           | Root ink in **every** color/variant; contour uses `currentColor`. Primary uncontained → legacy `--md-loading-indicator-color` → system primary; contained primary → that legacy control → system onPrimaryContainer; secondary/tertiary → matching system role or contained on-container role; inherit → `inherit`. |
| `containerColor` | `--md-comp-loading-indicator-container-color` | Contained root background in **every** color; primary/inherit → legacy `--md-loading-indicator-container-color` → system primaryContainer; secondary/tertiary → matching system container. No surface is introduced in the uncontained variant.                                                                     |
| `borderRadius`   | `--md-comp-loading-indicator-border-radius`   | Root corners → `--md-sys-shape-corner-full` → `9999px`; controls the optional contained surface, not the morph contour.                                                                                                                                                                                             |

## ProgressIndicator

Export: `progressIndicatorClasses`. [Authoritative slot and class contract](slots/progress-indicator.md).

| Key              | Stable class                            | Target, state or fallback                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-ProgressIndicator-root`           | Outer progressbar and width/diameter scope, both geometries.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `svg`            | `md3e-ProgressIndicator-svg`            | Existing decorative drawing surface, both geometries.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `track`          | `md3e-ProgressIndicator-track`          | Remaining linear rectangle or circular path.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `bar1`           | `md3e-ProgressIndicator-bar1`           | Primary active linear rectangle in either variant.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `bar2`           | `md3e-ProgressIndicator-bar2`           | Secondary active linear rectangle, mounted only when indeterminate.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `circle`         | `md3e-ProgressIndicator-circle`         | Active circular contour, circular only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `orbit`          | `md3e-ProgressIndicator-orbit`          | Existing coupled circular track/active-path group, circular only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `stopIndicator`  | `md3e-ProgressIndicator-stopIndicator`  | Existing linear completion marker; CSS hides it in unknown/complete states.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `linear`         | `md3e-ProgressIndicator-linear`         | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `circular`       | `md3e-ProgressIndicator-circular`       | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `determinate`    | `md3e-ProgressIndicator-determinate`    | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `indeterminate`  | `md3e-ProgressIndicator-indeterminate`  | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `flat`           | `md3e-ProgressIndicator-flat`           | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `wavy`           | `md3e-ProgressIndicator-wavy`           | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `thickness4`     | `md3e-ProgressIndicator-thickness4`     | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `thickness8`     | `md3e-ProgressIndicator-thickness8`     | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `colorPrimary`   | `md3e-ProgressIndicator-colorPrimary`   | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `colorSecondary` | `md3e-ProgressIndicator-colorSecondary` | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `colorTertiary`  | `md3e-ProgressIndicator-colorTertiary`  | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `colorInherit`   | `md3e-ProgressIndicator-colorInherit`   | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `empty`          | `md3e-ProgressIndicator-empty`          | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `complete`       | `md3e-ProgressIndicator-complete`       | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |
| `trackHidden`    | `md3e-ProgressIndicator-trackHidden`    | `ProgressIndicatorSlots`, `ProgressIndicatorSlotProps`, `ProgressIndicatorRootSlotProps` and `ProgressIndicatorOwnerState` describe this API. Every mounted slot accepts a static native prop object or owner-state callback, resolved once per component render. Absent geometry-specific parts do not invoke callbacks. The linear stop remains mounted even when its CSS state hides it. Owner state contains normalized type/variant/appearance/color/thickness, supplied size, clamped value, actual min/max, fraction, indeterminate, wave and trackVisible. Unknown mode has value=undefined and fraction=0; no CSS animation playhead or estimated progress is invented. `trackVisible` describes default visibility from the normalized props: false for flat circular indeterminate progress, true for other indeterminate configurations, and dependent on the remaining range/gap for determinate progress. The root's `trackHidden` class and `data-track-visible` marker report that same state. A hidden track stays mounted and its slot callback still runs. Consumer CSS/native slot overrides may intentionally change presentation; they are not measured at runtime. |
| `waveActive`     | `md3e-ProgressIndicator-waveActive`     | The root carries `linear` / `circular`, `determinate` / `indeterminate`, `flat` / `wavy`, `thickness4` / `thickness8`, and `colorPrimary` / `colorSecondary` / `colorTertiary` / `colorInherit`. It also carries `empty` at a normalized zero value, `complete` at a normalized full value, `trackHidden` for flat circular indeterminate progress, when the remaining circular track cannot fit its gaps, or when progress is complete, and `waveActive` when a wavy appearance has an enabled wave phase. Unknown progress is neither empty nor complete. The svg also carries its mode, appearance, thickness and `waveActive` classes for its native drawing rules. Every value is `md3e-ProgressIndicator-<key>`. These are render-known states, not an animation playhead; compatibility data markers remain present but are not structural hooks.                                                                                                                                                                                                                                                                                                                                  |

Export: `progressIndicatorTokens`.

| Key                 | CSS custom property                                | Target, state or fallback                                                                                                                                        |
| ------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeColor`       | `--md-comp-progress-indicator-active-color`        | Primary: legacy `--md-progress-active-color`, then system primary. Secondary/tertiary: their system role; inherit: inherited color. Applies in every color prop. |
| `trackColor`        | `--md-comp-progress-indicator-track-color`         | Legacy `--md-progress-track-color`, then system secondaryContainer. Both geometries.                                                                             |
| `size`              | `--md-comp-progress-indicator-size`                | Linear width: 100%. Circular diameter: legacy `--md-progress-size`, then 40px flat / 48px wavy.                                                                  |
| `stopIndicatorSize` | `--md-comp-progress-indicator-stop-indicator-size` | 4px in both dimensions of the existing linear stop marker, including thick tracks.                                                                               |

## Menu

Export: `menuClasses`. [Authoritative slot and class contract](slots/menu.md).

| Key               | Stable class                | Target, state or fallback                                                                                      |
| ----------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `root`            | `md3e-Menu-root`            | Base UI Portal div, not a new wrapper around the trigger.                                                      |
| `positioner`      | `md3e-Menu-positioner`      | Anchor/collision positioner div.                                                                               |
| `paper`           | `md3e-Menu-paper`           | Combined surface and menu div.                                                                                 |
| `list`            | `md3e-Menu-list`            | The same combined surface and menu div.                                                                        |
| `backdrop`        | `md3e-Menu-backdrop`        | Optional pointer-transparent backdrop div.                                                                     |
| `trigger`         | `md3e-Menu-trigger`         | Supplied trigger's actual native button.                                                                       |
| `variantStandard` | `md3e-Menu-variantStandard` | Combined paper/list and positioner for resolved `variant`.                                                     |
| `variantVibrant`  | `md3e-Menu-variantVibrant`  | Combined paper/list and positioner for resolved `variant`.                                                     |
| `layoutStandard`  | `md3e-Menu-layoutStandard`  | Combined paper/list and positioner for resolved `layout`.                                                      |
| `layoutGrouped`   | `md3e-Menu-layoutGrouped`   | Combined paper/list and positioner for resolved `layout`.                                                      |
| `density0`        | `md3e-Menu-density0`        | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `densityMinus1`   | `md3e-Menu-densityMinus1`   | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `densityMinus2`   | `md3e-Menu-densityMinus2`   | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `densityMinus3`   | `md3e-Menu-densityMinus3`   | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `disabled`        | `md3e-Menu-disabled`        | Trigger when Menu or supplied trigger is disabled.                                                             |

Export: `menuTokens`.

| Key                      | CSS custom property                       | Target, state or fallback                                                                                                                                                   |
| ------------------------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `zIndex`                 | `--md-comp-menu-z-index`                  | Portal and positioner stacking, `1400`.                                                                                                                                     |
| `minWidth`               | `--md-comp-menu-min-width`                | Popup minimum inline size, `min(112px, var(--available-width))`.                                                                                                            |
| `maxWidth`               | `--md-comp-menu-max-width`                | Popup maximum inline size, `min(280px, var(--available-width))`.                                                                                                            |
| `maxHeight`              | `--md-comp-menu-max-height`               | Popup maximum block size, `min(480px, var(--available-height))`.                                                                                                            |
| `gap`                    | `--md-comp-menu-gap`                      | Popup row/group gap, `2px`.                                                                                                                                                 |
| `padding`                | `--md-comp-menu-padding`                  | Popup inset, `4px`.                                                                                                                                                         |
| `containerShape`         | `--md-comp-menu-container-shape`          | Active popup corner radius, inherited private menu radius then large/`16px`; coupled outer item corners use the same effective shape.                                       |
| `inactiveContainerShape` | `--md-comp-menu-inactive-container-shape` | Parent revealing an open submenu while neither hovered nor focused; falls back to `containerShape`, then small/`8px`.                                                       |
| `containerColor`         | `--md-comp-menu-container-color`          | Combined popup background, existing standard surfaceContainerLow / vibrant tertiaryContainer private default. This controls the popup, not MenuGroup's independent surface. |
| `boxShadow`              | `--md-comp-menu-box-shadow`               | Combined popup shadow, existing level-3 elevation.                                                                                                                          |
| `groupedGap`             | `--md-comp-menu-grouped-gap`              | Grouped popup gap, falls back to `gap`, then `2px`.                                                                                                                         |
| `groupedPadding`         | `--md-comp-menu-grouped-padding`          | Grouped popup inset, falls back to `padding`, then `0px`.                                                                                                                   |
| `groupedContainerShape`  | `--md-comp-menu-grouped-container-shape`  | Grouped transparent popup radius, falls back to `containerShape`, then `0px`; direct groups retain their independent outer shape.                                           |
| `groupedContainerColor`  | `--md-comp-menu-grouped-container-color`  | Grouped popup background, falls back to `containerColor`, then transparent.                                                                                                 |
| `groupedBoxShadow`       | `--md-comp-menu-grouped-box-shadow`       | Grouped popup shadow, falls back to `boxShadow`, then none.                                                                                                                 |
| `groupedFilter`          | `--md-comp-menu-grouped-filter`           | Positioner's contour shadow in grouped layout; existing key/ambient drop shadows, none in forced colors.                                                                    |
| `backdropColor`          | `--md-comp-menu-backdrop-color`           | Optional backdrop background, transparent; does not enable the backdrop or change dismissal.                                                                                |
| `triggerOpenShape`       | `--md-comp-menu-trigger-open-shape`       | Native open trigger radius, existing private pressed shape.                                                                                                                 |
| `triggerOpenStateLayer`  | `--md-comp-menu-trigger-open-state-layer` | Native open trigger background image, existing 10% currentColor gradient; accepts a CSS image or `none`.                                                                    |

## MenuItem

Export: `menuItemClasses`. [Authoritative slot and class contract](slots/menu-item.md).

| Key                       | Stable class                            | Target, state or fallback                                                                                                 |
| ------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-MenuItem-root`                    | Base UI's actual action div, navigation anchor or native replacement root.                                                |
| `content`                 | `md3e-MenuItem-content`                 | Existing row-body span/replacement, preserving inverse unfolding scale.                                                   |
| `leadingIcon`             | `md3e-MenuItem-leadingIcon`             | Decorative leading wrapper/replacement, when leading content exists.                                                      |
| `label`                   | `md3e-MenuItem-label`                   | Primary-label span/replacement, including its accessible-name ID.                                                         |
| `supportingText`          | `md3e-MenuItem-supportingText`          | Optional description span/replacement, including its description ID.                                                      |
| `trailing`                | `md3e-MenuItem-trailing`                | Optional shortcut/content span/replacement.                                                                               |
| `text`                    | `md3e-MenuItem-text`                    | Existing private text-layout span wrapping label and optional description. Styling-only; not a replacement slot.          |
| `labelContainer`          | `md3e-MenuItem-labelContainer`          | Existing native primary-text wrapper outside the label slot. Owns coupled label typography. Styling-only.                 |
| `supportingTextContainer` | `md3e-MenuItem-supportingTextContainer` | Existing optional secondary-text wrapper outside the description slot. Owns coupled description typography. Styling-only. |
| `trailingContainer`       | `md3e-MenuItem-trailingContainer`       | Existing optional native end-content wrapper. Styling-only.                                                               |
| `selected`                | `md3e-MenuItem-selected`                | Root when the own `selected` prop is true; visual current-action state, not checkable semantics.                          |
| `disabled`                | `md3e-MenuItem-disabled`                | Root when own disabled or the owning Menu's disabled context is true.                                                     |

Export: `menuItemTokens`.

| Key                           | CSS custom property                                  | Target, state or fallback                                                                                                                                         |
| ----------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                   | `--md-comp-menu-item-min-height`                     | Inherited Menu minimum row height: 48px normally, 44/40/36px at negative fine-pointer densities; coarse-pointer Menu defaults remain 48px. Text can grow the row. |
| `gap`                         | `--md-comp-menu-item-gap`                            | Root/body element spacing, 12px.                                                                                                                                  |
| `paddingBlock`                | `--md-comp-menu-item-padding-block`                  | Native action padding, 8px / 16px.                                                                                                                                |
| `paddingInline`               | `--md-comp-menu-item-padding-inline`                 | Native action padding, 8px / 16px.                                                                                                                                |
| `containerShape`              | `--md-comp-menu-item-container-shape`                | 4px inner corners; first/last visible outer corners follow Menu's existing radius channel. An explicit token controls all corners.                                |
| `selectedContainerShape`      | `--md-comp-menu-item-selected-container-shape`       | Selected shape, falling back to `containerShape`, then the medium/12px system corner.                                                                             |
| `containerColor`              | `--md-comp-menu-item-container-color`                | Transparent resting background.                                                                                                                                   |
| `selectedContainerColor`      | `--md-comp-menu-item-selected-container-color`       | Selected background, then `containerColor`, then Menu's selected color (tertiaryContainer normally, tertiary in vibrant Menu).                                    |
| `disabledContainerColor`      | `--md-comp-menu-item-disabled-container-color`       | Disabled background, then `containerColor`, then transparent, including selected disabled actions.                                                                |
| `labelColor`                  | `--md-comp-menu-item-label-color`                    | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `iconColor`                   | `--md-comp-menu-item-icon-color`                     | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `supportingTextColor`         | `--md-comp-menu-item-supporting-text-color`          | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `trailingColor`               | `--md-comp-menu-item-trailing-color`                 | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `selectedLabelColor`          | `--md-comp-menu-item-selected-label-color`           | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `selectedIconColor`           | `--md-comp-menu-item-selected-icon-color`            | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `selectedSupportingTextColor` | `--md-comp-menu-item-selected-supporting-text-color` | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `selectedTrailingColor`       | `--md-comp-menu-item-selected-trailing-color`        | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `disabledLabelColor`          | `--md-comp-menu-item-disabled-label-color`           | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `disabledIconColor`           | `--md-comp-menu-item-disabled-icon-color`            | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `disabledSupportingTextColor` | `--md-comp-menu-item-disabled-supporting-text-color` | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `disabledTrailingColor`       | `--md-comp-menu-item-disabled-trailing-color`        | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `fontFamily`                  | `--md-comp-menu-item-font-family`                    | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `fontSize`                    | `--md-comp-menu-item-font-size`                      | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `lineHeight`                  | `--md-comp-menu-item-line-height`                    | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `fontWeight`                  | `--md-comp-menu-item-font-weight`                    | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `letterSpacing`               | `--md-comp-menu-item-letter-spacing`                 | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `supportingTextFontFamily`    | `--md-comp-menu-item-supporting-text-font-family`    | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `supportingTextFontSize`      | `--md-comp-menu-item-supporting-text-font-size`      | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `supportingTextLineHeight`    | `--md-comp-menu-item-supporting-text-line-height`    | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `supportingTextFontWeight`    | `--md-comp-menu-item-supporting-text-font-weight`    | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `supportingTextLetterSpacing` | `--md-comp-menu-item-supporting-text-letter-spacing` | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `iconSize`                    | `--md-comp-menu-item-icon-size`                      | Leading wrapper width/height/font-size, 20px. Consumer SVG/image content keeps existing fill/fit behavior.                                                        |
| `hoverStateLayerOpacity`      | `--md-comp-menu-item-hover-state-layer-opacity`      | Highlight/hover and pressed layers, 0.08 / 0.1. Native disabled actions suppress these layers.                                                                    |
| `pressedStateLayerOpacity`    | `--md-comp-menu-item-pressed-state-layer-opacity`    | Highlight/hover and pressed layers, 0.08 / 0.1. Native disabled actions suppress these layers.                                                                    |
| `focusRingColor`              | `--md-comp-menu-item-focus-ring-color`               | Keyboard focus outline, secondary / 3px / -3px.                                                                                                                   |
| `focusRingWidth`              | `--md-comp-menu-item-focus-ring-width`               | Keyboard focus outline, secondary / 3px / -3px.                                                                                                                   |
| `focusRingOffset`             | `--md-comp-menu-item-focus-ring-offset`              | Keyboard focus outline, secondary / 3px / -3px.                                                                                                                   |

## MenuCheckboxItem

Export: `menuCheckboxItemClasses`. [Authoritative slot and class contract](slots/menu-checkbox-item.md).

| Key                       | Stable class                                    | Target, state or fallback                                                                     |
| ------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-MenuCheckboxItem-root`                    | Actual Base UI menuitemcheckbox div or native replacement.                                    |
| `content`                 | `md3e-MenuCheckboxItem-content`                 | Existing row-body span/replacement, preserving inverse unfolding scale.                       |
| `leadingIcon`             | `md3e-MenuCheckboxItem-leadingIcon`             | Decorative leading wrapper/replacement; the checkmark replaces leading content while checked. |
| `label`                   | `md3e-MenuCheckboxItem-label`                   | Primary-label span/replacement, with its accessible-name ID.                                  |
| `supportingText`          | `md3e-MenuCheckboxItem-supportingText`          | Optional description span/replacement, with its description ID.                               |
| `trailing`                | `md3e-MenuCheckboxItem-trailing`                | Optional shortcut/content span/replacement.                                                   |
| `text`                    | `md3e-MenuCheckboxItem-text`                    | Existing text-layout wrapper; styling-only, not a replacement slot.                           |
| `labelContainer`          | `md3e-MenuCheckboxItem-labelContainer`          | Existing primary-text wrapper, owning coupled label typography; styling-only.                 |
| `supportingTextContainer` | `md3e-MenuCheckboxItem-supportingTextContainer` | Existing optional secondary-text wrapper, owning description typography; styling-only.        |
| `trailingContainer`       | `md3e-MenuCheckboxItem-trailingContainer`       | Existing optional end-content wrapper; styling-only.                                          |
| `checked`                 | `md3e-MenuCheckboxItem-checked`                 | Root when Base UI's live checked state is true, controlled or uncontrolled.                   |
| `disabled`                | `md3e-MenuCheckboxItem-disabled`                | Root when Base UI's live effective disabled state is true, including owning Menu disabled.    |

Export: `menuCheckboxItemTokens`.

| Key                           | CSS custom property                                           | Target, state or fallback                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `minHeight`                   | `--md-comp-menu-checkbox-item-min-height`                     | Menu minimum row height: normally 48px; fine-pointer densities -1/-2/-3 use 44/40/36px, coarse pointers retain Menu's 48px default. Wrapping can grow the row.           |
| `gap`                         | `--md-comp-menu-checkbox-item-gap`                            | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `paddingBlock`                | `--md-comp-menu-checkbox-item-padding-block`                  | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `paddingInline`               | `--md-comp-menu-checkbox-item-padding-inline`                 | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `containerShape`              | `--md-comp-menu-checkbox-item-container-shape`                | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `checkedContainerShape`       | `--md-comp-menu-checkbox-item-checked-container-shape`        | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `containerColor`              | `--md-comp-menu-checkbox-item-container-color`                | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `checkedContainerColor`       | `--md-comp-menu-checkbox-item-checked-container-color`        | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `disabledContainerColor`      | `--md-comp-menu-checkbox-item-disabled-container-color`       | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `labelColor`                  | `--md-comp-menu-checkbox-item-label-color`                    | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `iconColor`                   | `--md-comp-menu-checkbox-item-icon-color`                     | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `supportingTextColor`         | `--md-comp-menu-checkbox-item-supporting-text-color`          | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `trailingColor`               | `--md-comp-menu-checkbox-item-trailing-color`                 | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `checkedLabelColor`           | `--md-comp-menu-checkbox-item-checked-label-color`            | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedIconColor`            | `--md-comp-menu-checkbox-item-checked-icon-color`             | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedSupportingTextColor`  | `--md-comp-menu-checkbox-item-checked-supporting-text-color`  | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedTrailingColor`        | `--md-comp-menu-checkbox-item-checked-trailing-color`         | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `disabledLabelColor`          | `--md-comp-menu-checkbox-item-disabled-label-color`           | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledIconColor`           | `--md-comp-menu-checkbox-item-disabled-icon-color`            | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledSupportingTextColor` | `--md-comp-menu-checkbox-item-disabled-supporting-text-color` | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledTrailingColor`       | `--md-comp-menu-checkbox-item-disabled-trailing-color`        | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `fontFamily`                  | `--md-comp-menu-checkbox-item-font-family`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `fontSize`                    | `--md-comp-menu-checkbox-item-font-size`                      | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `lineHeight`                  | `--md-comp-menu-checkbox-item-line-height`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `fontWeight`                  | `--md-comp-menu-checkbox-item-font-weight`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `letterSpacing`               | `--md-comp-menu-checkbox-item-letter-spacing`                 | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `supportingTextFontFamily`    | `--md-comp-menu-checkbox-item-supporting-text-font-family`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextFontSize`      | `--md-comp-menu-checkbox-item-supporting-text-font-size`      | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextLineHeight`    | `--md-comp-menu-checkbox-item-supporting-text-line-height`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextFontWeight`    | `--md-comp-menu-checkbox-item-supporting-text-font-weight`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextLetterSpacing` | `--md-comp-menu-checkbox-item-supporting-text-letter-spacing` | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `iconSize`                    | `--md-comp-menu-checkbox-item-icon-size`                      | Leading wrapper width/height/font-size, 20px; consumer SVG/image fit behavior is retained. The private checked mark retains its intrinsic 20px geometry.                 |
| `hoverStateLayerOpacity`      | `--md-comp-menu-checkbox-item-hover-state-layer-opacity`      | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `pressedStateLayerOpacity`    | `--md-comp-menu-checkbox-item-pressed-state-layer-opacity`    | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `focusRingColor`              | `--md-comp-menu-checkbox-item-focus-ring-color`               | Focus outline, secondary / 3px / -3px.                                                                                                                                   |
| `focusRingWidth`              | `--md-comp-menu-checkbox-item-focus-ring-width`               | Focus outline, secondary / 3px / -3px.                                                                                                                                   |
| `focusRingOffset`             | `--md-comp-menu-checkbox-item-focus-ring-offset`              | Focus outline, secondary / 3px / -3px.                                                                                                                                   |

## MenuRadioItem

Export: `menuRadioItemClasses`. [Authoritative slot and class contract](slots/menu-radio-item.md).

| Key                       | Stable class                                 | Target, state or fallback                                                                        |
| ------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `root`                    | `md3e-MenuRadioItem-root`                    | Actual Base UI menuitemradio div or native replacement.                                          |
| `content`                 | `md3e-MenuRadioItem-content`                 | Existing row-body span/replacement, preserving inverse unfolding scale.                          |
| `leadingIcon`             | `md3e-MenuRadioItem-leadingIcon`             | Decorative leading wrapper/replacement; the checkmark replaces leading content while checked.    |
| `label`                   | `md3e-MenuRadioItem-label`                   | Primary-label span/replacement, with its accessible-name ID.                                     |
| `supportingText`          | `md3e-MenuRadioItem-supportingText`          | Optional description span/replacement, with its description ID.                                  |
| `trailing`                | `md3e-MenuRadioItem-trailing`                | Optional shortcut/content span/replacement.                                                      |
| `text`                    | `md3e-MenuRadioItem-text`                    | Existing text-layout wrapper; styling-only, not a replacement slot.                              |
| `labelContainer`          | `md3e-MenuRadioItem-labelContainer`          | Existing primary-text wrapper, owning coupled label typography; styling-only.                    |
| `supportingTextContainer` | `md3e-MenuRadioItem-supportingTextContainer` | Existing optional secondary-text wrapper, owning description typography; styling-only.           |
| `trailingContainer`       | `md3e-MenuRadioItem-trailingContainer`       | Existing optional end-content wrapper; styling-only.                                             |
| `checked`                 | `md3e-MenuRadioItem-checked`                 | Root when Base UI's live group selection checks this value, controlled or uncontrolled.          |
| `disabled`                | `md3e-MenuRadioItem-disabled`                | Root when Base UI's live effective disabled state is true, including owning group/Menu disabled. |

Export: `menuRadioItemTokens`.

| Key                           | CSS custom property                                        | Target, state or fallback                                                                                                                                                |
| ----------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `minHeight`                   | `--md-comp-menu-radio-item-min-height`                     | Menu minimum row height: normally 48px; fine-pointer densities -1/-2/-3 use 44/40/36px, coarse pointers retain Menu's 48px default. Wrapping can grow the row.           |
| `gap`                         | `--md-comp-menu-radio-item-gap`                            | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `paddingBlock`                | `--md-comp-menu-radio-item-padding-block`                  | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `paddingInline`               | `--md-comp-menu-radio-item-padding-inline`                 | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `containerShape`              | `--md-comp-menu-radio-item-container-shape`                | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `checkedContainerShape`       | `--md-comp-menu-radio-item-checked-container-shape`        | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `containerColor`              | `--md-comp-menu-radio-item-container-color`                | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `checkedContainerColor`       | `--md-comp-menu-radio-item-checked-container-color`        | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `disabledContainerColor`      | `--md-comp-menu-radio-item-disabled-container-color`       | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `labelColor`                  | `--md-comp-menu-radio-item-label-color`                    | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `iconColor`                   | `--md-comp-menu-radio-item-icon-color`                     | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `supportingTextColor`         | `--md-comp-menu-radio-item-supporting-text-color`          | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `trailingColor`               | `--md-comp-menu-radio-item-trailing-color`                 | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `checkedLabelColor`           | `--md-comp-menu-radio-item-checked-label-color`            | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedIconColor`            | `--md-comp-menu-radio-item-checked-icon-color`             | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedSupportingTextColor`  | `--md-comp-menu-radio-item-checked-supporting-text-color`  | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedTrailingColor`        | `--md-comp-menu-radio-item-checked-trailing-color`         | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `disabledLabelColor`          | `--md-comp-menu-radio-item-disabled-label-color`           | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledIconColor`           | `--md-comp-menu-radio-item-disabled-icon-color`            | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledSupportingTextColor` | `--md-comp-menu-radio-item-disabled-supporting-text-color` | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledTrailingColor`       | `--md-comp-menu-radio-item-disabled-trailing-color`        | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `fontFamily`                  | `--md-comp-menu-radio-item-font-family`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `fontSize`                    | `--md-comp-menu-radio-item-font-size`                      | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `lineHeight`                  | `--md-comp-menu-radio-item-line-height`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `fontWeight`                  | `--md-comp-menu-radio-item-font-weight`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `letterSpacing`               | `--md-comp-menu-radio-item-letter-spacing`                 | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `supportingTextFontFamily`    | `--md-comp-menu-radio-item-supporting-text-font-family`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextFontSize`      | `--md-comp-menu-radio-item-supporting-text-font-size`      | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextLineHeight`    | `--md-comp-menu-radio-item-supporting-text-line-height`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextFontWeight`    | `--md-comp-menu-radio-item-supporting-text-font-weight`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextLetterSpacing` | `--md-comp-menu-radio-item-supporting-text-letter-spacing` | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `iconSize`                    | `--md-comp-menu-radio-item-icon-size`                      | Leading wrapper width/height/font-size, 20px; consumer SVG/image fit behavior is retained. The private checked mark retains its intrinsic 20px geometry.                 |
| `hoverStateLayerOpacity`      | `--md-comp-menu-radio-item-hover-state-layer-opacity`      | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `pressedStateLayerOpacity`    | `--md-comp-menu-radio-item-pressed-state-layer-opacity`    | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `focusRingColor`              | `--md-comp-menu-radio-item-focus-ring-color`               | Focus outline, secondary / 3px / -3px.                                                                                                                                   |
| `focusRingWidth`              | `--md-comp-menu-radio-item-focus-ring-width`               | Focus outline, secondary / 3px / -3px.                                                                                                                                   |
| `focusRingOffset`             | `--md-comp-menu-radio-item-focus-ring-offset`              | Focus outline, secondary / 3px / -3px.                                                                                                                                   |

## MenuRadioGroup

Export: `menuRadioGroupClasses`. [Authoritative slot and class contract](slots/menu-radio-group.md).

| Key     | Stable class                | Target, state or fallback                                                                    |
| ------- | --------------------------- | -------------------------------------------------------------------------------------------- |
| `root`  | `md3e-MenuRadioGroup-root`  | The actual Base UI radio-menu group, retaining role="group" and inherited disabled semantics |
| `label` | `md3e-MenuRadioGroup-label` | The optional Base UI GroupLabel; its existing private text-compensation span remains inside  |

## MenuGroup

Export: `menuGroupClasses`. [Authoritative slot and class contract](slots/menu-group.md).

| Key     | Stable class           | Target, state or fallback                                                                    |
| ------- | ---------------------- | -------------------------------------------------------------------------------------------- |
| `root`  | `md3e-MenuGroup-root`  | Actual Base UI group enclosing the related menu items                                        |
| `label` | `md3e-MenuGroup-label` | Existing optional native group caption; its private text span retains unfolding compensation |

Export: `menuGroupTokens`.

| Key                     | CSS custom property                            | Target, state or fallback                                                                                                               |
| ----------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                   | `--md-comp-menu-group-gap`                     | Spacing between group children, `2px` in both layouts.                                                                                  |
| `groupedPadding`        | `--md-comp-menu-group-grouped-padding`         | Uniform inset of a direct group in a grouped Menu, `4px`; use one length so coupled item corners share the inset.                       |
| `groupedContainerColor` | `--md-comp-menu-group-grouped-container-color` | Grouped surface color, the parent Menu's existing standard/vibrant private container color (Canvas in forced colors).                   |
| `groupedInnerShape`     | `--md-comp-menu-group-grouped-inner-shape`     | Grouped inner corners, system small/`8px`.                                                                                              |
| `groupedOuterShape`     | `--md-comp-menu-group-grouped-outer-shape`     | First/last outer group corners and coupled outer item corners; Menu's effective active/inactive radius, then its private legacy radius. |
| `labelFontFamily`       | `--md-comp-menu-group-label-font-family`       | Caption family, system labelMedium font.                                                                                                |
| `labelFontSize`         | `--md-comp-menu-group-label-font-size`         | Caption size, system labelMedium size.                                                                                                  |
| `labelLineHeight`       | `--md-comp-menu-group-label-line-height`       | Caption line height, system labelMedium line height.                                                                                    |
| `labelFontWeight`       | `--md-comp-menu-group-label-font-weight`       | Caption weight, system labelMedium weight.                                                                                              |
| `labelLetterSpacing`    | `--md-comp-menu-group-label-letter-spacing`    | Caption tracking, system labelMedium tracking.                                                                                          |
| `labelPaddingBlock`     | `--md-comp-menu-group-label-padding-block`     | Caption block inset, `8px`.                                                                                                             |
| `labelPaddingInline`    | `--md-comp-menu-group-label-padding-inline`    | Caption inline inset, `16px`.                                                                                                           |
| `labelColor`            | `--md-comp-menu-group-label-color`             | Caption color, the parent Menu's existing supporting-text color.                                                                        |

## MenuDivider

Export: `menuDividerClasses`. [Authoritative slot and class contract](slots/menu-divider.md).

| Key    | Stable class            | Target, state or fallback                      |
| ------ | ----------------------- | ---------------------------------------------- |
| `root` | `md3e-MenuDivider-root` | Actual horizontal separator between menu items |

Export: `menuDividerTokens`.

| Key            | CSS custom property                    | Target, state or fallback                                                       |
| -------------- | -------------------------------------- | ------------------------------------------------------------------------------- |
| `color`        | `--md-comp-menu-divider-color`         | Painted line color; system `outlineVariant`. Forced colors retain `CanvasText`. |
| `thickness`    | `--md-comp-menu-divider-thickness`     | Horizontal line block size; `1px`.                                              |
| `marginBlock`  | `--md-comp-menu-divider-margin-block`  | Logical block spacing; `8px`.                                                   |
| `marginInline` | `--md-comp-menu-divider-margin-inline` | Logical inline inset; `12px`.                                                   |

## MenuSubmenu

Export: `menuSubmenuClasses`. [Authoritative slot and class contract](slots/menu-submenu.md).

| Key                 | Stable class                         | Target, state or fallback                                                                        |
| ------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `root`              | `md3e-MenuSubmenu-root`              | Child Base UI portal div; not a wrapper around the trigger.                                      |
| `backdrop`          | `md3e-MenuSubmenu-backdrop`          | Optional pointer-transparent backdrop.                                                           |
| `positioner`        | `md3e-MenuSubmenu-positioner`        | Child anchor/collision positioner.                                                               |
| `paper`             | `md3e-MenuSubmenu-paper`             | Combined child popup/menu surface.                                                               |
| `list`              | `md3e-MenuSubmenu-list`              | The same native element as paper.                                                                |
| `trigger`           | `md3e-MenuSubmenu-trigger`           | Actual Base UI submenu-trigger menuitem or native replacement.                                   |
| `content`           | `md3e-MenuSubmenu-content`           | Existing compensated row-body span/replacement.                                                  |
| `leadingIcon`       | `md3e-MenuSubmenu-leadingIcon`       | Existing decorative wrapper when leading content is supplied.                                    |
| `label`             | `md3e-MenuSubmenu-label`             | Primary label span/replacement, retaining its accessible-name ID.                                |
| `trailing`          | `md3e-MenuSubmenu-trailing`          | Existing decorative arrow wrapper/replacement.                                                   |
| `arrow`             | `md3e-MenuSubmenu-arrow`             | Existing hidden, nonfocusable direction-chevron SVG/replacement.                                 |
| `text`              | `md3e-MenuSubmenu-text`              | Existing text-layout wrapper; styling-only, not a replacement slot.                              |
| `labelContainer`    | `md3e-MenuSubmenu-labelContainer`    | Existing primary-text wrapper; owns coupled label typography. Styling-only.                      |
| `trailingContainer` | `md3e-MenuSubmenu-trailingContainer` | Existing end-content wrapper; styling-only.                                                      |
| `disabled`          | `md3e-MenuSubmenu-disabled`          | Trigger when Base UI's live effective disabled state is true, including inherited Menu disabled. |

Export: `menuSubmenuTokens`.

| Key                        | CSS custom property                                  | Target, state or fallback                                                                                                                    |
| -------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                | `--md-comp-menu-submenu-min-height`                  | Trigger minimum height; inherited Menu default 48px, fine-pointer densities -1/-2/-3 44/40/36px, coarse pointers 48px. Wrapping may grow it. |
| `gap`                      | `--md-comp-menu-submenu-gap`                         | Coupled trigger/body spacing, 12px.                                                                                                          |
| `paddingBlock`             | `--md-comp-menu-submenu-padding-block`               | Trigger block inset, 8px.                                                                                                                    |
| `paddingInline`            | `--md-comp-menu-submenu-padding-inline`              | Trigger inline inset, 16px.                                                                                                                  |
| `containerShape`           | `--md-comp-menu-submenu-container-shape`             | All trigger corners; default inner 4px, outer first/last corners follow Menu/group geometry.                                                 |
| `containerColor`           | `--md-comp-menu-submenu-container-color`             | Trigger background, transparent.                                                                                                             |
| `disabledContainerColor`   | `--md-comp-menu-submenu-disabled-container-color`    | Disabled background, then general background, then transparent.                                                                              |
| `labelColor`               | `--md-comp-menu-submenu-label-color`                 | Primary label color, inherited Menu label color.                                                                                             |
| `iconColor`                | `--md-comp-menu-submenu-icon-color`                  | Leading icon color, inherited Menu icon color.                                                                                               |
| `trailingColor`            | `--md-comp-menu-submenu-trailing-color`              | Arrow wrapper color, inherited Menu supporting color.                                                                                        |
| `disabledLabelColor`       | `--md-comp-menu-submenu-disabled-label-color`        | Disabled label, then general label color, then 38% Menu disabled color.                                                                      |
| `disabledIconColor`        | `--md-comp-menu-submenu-disabled-icon-color`         | Disabled icon, then general icon color, then 38% Menu disabled color.                                                                        |
| `disabledTrailingColor`    | `--md-comp-menu-submenu-disabled-trailing-color`     | Disabled arrow wrapper, then general trailing color, then 38% Menu disabled color.                                                           |
| `fontFamily`               | `--md-comp-menu-submenu-font-family`                 | Coupled trigger/label/trailing typography; labelLarge family.                                                                                |
| `fontSize`                 | `--md-comp-menu-submenu-font-size`                   | Coupled typography; labelLarge 14px.                                                                                                         |
| `lineHeight`               | `--md-comp-menu-submenu-line-height`                 | Coupled typography; labelLarge 20px.                                                                                                         |
| `fontWeight`               | `--md-comp-menu-submenu-font-weight`                 | Coupled typography; labelLarge weight 500.                                                                                                   |
| `letterSpacing`            | `--md-comp-menu-submenu-letter-spacing`              | Coupled typography; labelLarge tracking.                                                                                                     |
| `iconSize`                 | `--md-comp-menu-submenu-icon-size`                   | Leading wrapper size/font-size, 20px; also the general fallback for arrow size.                                                              |
| `arrowSize`                | `--md-comp-menu-submenu-arrow-size`                  | Arrow inline/block size, then general iconSize, then 20px.                                                                                   |
| `arrowColor`               | `--md-comp-menu-submenu-arrow-color`                 | SVG fill, then currentColor from the trailing wrapper, including disabled color.                                                             |
| `openStateLayerColor`      | `--md-comp-menu-submenu-open-state-layer-color`      | Open trigger gradient color, inherited Menu state-layer color.                                                                               |
| `openStateLayerOpacity`    | `--md-comp-menu-submenu-open-state-layer-opacity`    | Open gradient opacity, a percentage value; 8%.                                                                                               |
| `hoverStateLayerOpacity`   | `--md-comp-menu-submenu-hover-state-layer-opacity`   | Highlight/hover pseudo-layer opacity, number 0.08. Disabled suppresses it.                                                                   |
| `pressedStateLayerOpacity` | `--md-comp-menu-submenu-pressed-state-layer-opacity` | Pressed pseudo-layer opacity, number 0.1; existing ripple-ink suppression retained.                                                          |
| `focusRingColor`           | `--md-comp-menu-submenu-focus-ring-color`            | Focus outline color, secondary; Highlight in forced colors.                                                                                  |
| `focusRingWidth`           | `--md-comp-menu-submenu-focus-ring-width`            | Focus outline width, 3px.                                                                                                                    |
| `focusRingOffset`          | `--md-comp-menu-submenu-focus-ring-offset`           | Focus outline inset, -3px.                                                                                                                   |

## Tabs

Export: `tabsClasses`. [Authoritative slot and class contract](slots/tabs.md).

| Key         | Stable class          | Target, state or fallback                                                              |
| ----------- | --------------------- | -------------------------------------------------------------------------------------- |
| `root`      | `md3e-Tabs-root`      | The Base UI root grouping the supplied list and panels; root native attributes and ref |
| `primary`   | `md3e-Tabs-primary`   | The same root when normalized `variant` is `primary` (including the default)           |
| `secondary` | `md3e-Tabs-secondary` | The same root when `variant` is `secondary`                                            |

Export: `tabsTokens`.

| Key               | CSS custom property               | Target, state or fallback                                                                                                                                        |
| ----------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeColor`     | `--md-comp-tabs-active-color`     | Selected label/icon color; primary `primary`, secondary `onSurface`. Disabled color retains its own precedence.                                                  |
| `containerColor`  | `--md-comp-tabs-container-color`  | Row surface; `surface`. It is consumed on the actual TabList, not a new parent surface.                                                                          |
| `dividerColor`    | `--md-comp-tabs-divider-color`    | The row's inside 1px divider color; `outlineVariant`. The token does not alter divider geometry.                                                                 |
| `indicatorColor`  | `--md-comp-tabs-indicator-color`  | Both the selected tab's static SSR underline and the measured shared indicator; `primary` in either variant.                                                     |
| `indicatorHeight` | `--md-comp-tabs-indicator-height` | Both underline implementations and selected keyboard-frame bottom clearance; primary `3px`, secondary `2px`. The frame retains its existing extra 1px clearance. |
| `indicatorShape`  | `--md-comp-tabs-indicator-shape`  | Both underline border radii; primary `3px 3px 0 0`, secondary `0px`.                                                                                             |

## TabList

Export: `tabListClasses`. [Authoritative slot and class contract](slots/tab-list.md).

| Key          | Stable class              | Target, state or fallback                                                                   |
| ------------ | ------------------------- | ------------------------------------------------------------------------------------------- |
| `root`       | `md3e-TabList-root`       | The Base UI List element and usual destination for former native props                      |
| `scroller`   | `md3e-TabList-scroller`   | Alias of root; the same node owns native horizontal overflow when scrollable                |
| `list`       | `md3e-TabList-list`       | Alias of root; the same node groups direct tab children and owns tablist semantics          |
| `indicator`  | `md3e-TabList-indicator`  | The actual Base UI Indicator, with its registration and measured coordinates retained       |
| `scrollable` | `md3e-TabList-scrollable` | The same List element only when `scrollable` is true; native overflow and its leading inset |

Export: `tabListTokens`.

| Key              | CSS custom property                  | Target, state or fallback                                                                                                                             |
| ---------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor` | `--md-comp-tab-list-container-color` | List background: own public token, then `tabsTokens.containerColor`, then `var(--md-sys-color-surface, light-dark(#fdf7fe, #0f0d12))`.                |
| `dividerColor`   | `--md-comp-tab-list-divider-color`   | Inside 1px divider color: own public token, then `tabsTokens.dividerColor`, then `var(--md-sys-color-outline-variant, light-dark(#b5b0bb, #4a4650))`. |

## Tab

Export: `tabClasses`. [Authoritative slot and class contract](slots/tab.md).

| Key                 | Stable class                 | Target, state or fallback                                                  |
| ------------------- | ---------------------------- | -------------------------------------------------------------------------- |
| `root`              | `md3e-Tab-root`              | The actual Base UI Tab and destination for former native props             |
| `content`           | `md3e-Tab-content`           | The existing content wrapper used for label measurement                    |
| `icon`              | `md3e-Tab-icon`              | The optional, decorative wrapper around icon                               |
| `label`             | `md3e-Tab-label`             | The optional, measured wrapper around label ?? children                    |
| `badge`             | `md3e-Tab-badge`             | The optional wrapper around badge                                          |
| `ripple`            | `md3e-Tab-ripple`            | The existing ripple surface, preserving the internal interaction ref       |
| `focusRing`         | `md3e-Tab-focusRing`         | The existing keyboard focus ring                                           |
| `selected`          | `md3e-Tab-selected`          | Root when Base UI reports the tab active, including uncontrolled selection |
| `disabled`          | `md3e-Tab-disabled`          | Root when Base UI reports the tab disabled                                 |
| `withIcon`          | `md3e-Tab-withIcon`          | Root when an icon is supplied                                              |
| `withLabel`         | `md3e-Tab-withLabel`         | Root when `label ?? children` is supplied                                  |
| `iconPositionTop`   | `md3e-Tab-iconPositionTop`   | Root only for an explicit `iconPosition="top"`                             |
| `iconPositionStart` | `md3e-Tab-iconPositionStart` | Root only for an explicit `iconPosition="start"`                           |

Export: `tabTokens`.

| Key                  | CSS custom property                  | Target, state or fallback                                                                                      |
| -------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `color`              | `--md-comp-tab-color`                | General content color; resting onSurfaceVariant, unselected hover/focus/press onSurface                        |
| `selectedColor`      | `--md-comp-tab-selected-color`       | Selected content; general `color`, then Tabs `activeColor`, then existing primary/secondary active-color alias |
| `disabledColor`      | `--md-comp-tab-disabled-color`       | Unavailable content, even when selected; general `color`, then onSurface at 38%                                |
| `labelFontFamily`    | `--md-comp-tab-label-font-family`    | titleSmall font family                                                                                         |
| `labelFontSize`      | `--md-comp-tab-label-font-size`      | titleSmall font size                                                                                           |
| `labelLineHeight`    | `--md-comp-tab-label-line-height`    | titleSmall line height                                                                                         |
| `labelFontWeight`    | `--md-comp-tab-label-font-weight`    | titleSmall font weight                                                                                         |
| `labelLetterSpacing` | `--md-comp-tab-label-letter-spacing` | titleSmall tracking                                                                                            |
| `paddingBlock`       | `--md-comp-tab-padding-block`        | Root block padding, 9px                                                                                        |
| `paddingInline`      | `--md-comp-tab-padding-inline`       | Root inline padding, 16px                                                                                      |
| `iconSize`           | `--md-comp-tab-icon-size`            | Existing icon wrapper inline/block/font size, 24px                                                             |
| `stackedGap`         | `--md-comp-tab-stacked-gap`          | Content row gap for stacked icon/label, 2px                                                                    |
| `inlineGap`          | `--md-comp-tab-inline-gap`           | Content column gap for inline icon/label, 8px                                                                  |
| `focusRingColor`     | `--md-comp-tab-focus-ring-color`     | Existing focus frame border, secondary                                                                         |
| `focusRingShape`     | `--md-comp-tab-focus-ring-shape`     | Existing focus frame corner, large (16px)                                                                      |

## TabPanel

Export: `tabPanelClasses`. [Authoritative slot and class contract](slots/tab-panel.md).

| Key    | Stable class         | Target, state or fallback                                                                               |
| ------ | -------------------- | ------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-TabPanel-root` | The actual Base UI Panel root, including native, forwarding-component and registered-root replacements. |

Export: `tabPanelTokens`.

| Key                  | CSS custom property                        | Target, state or fallback                                                                                               |
| -------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `focusOutlineColor`  | `--md-comp-tab-panel-focus-outline-color`  | Root `:focus-visible` outline color; theme `secondary`, then its existing light/dark fallback.                          |
| `focusOutlineWidth`  | `--md-comp-tab-panel-focus-outline-width`  | Root `:focus-visible` solid outline width; `3px`. Supply an explicit CSS length.                                        |
| `focusOutlineOffset` | `--md-comp-tab-panel-focus-outline-offset` | Root `:focus-visible` outline offset; `-3px` keeps the default outline inside the panel. Supply an explicit CSS length. |

## NavigationBar

Export: `navigationBarClasses`. [Authoritative slot and class contract](slots/navigation-bar.md).

| Key                 | Stable class                           | Target, state or fallback                                                                                                                   |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`              | `md3e-NavigationBar-root`              | Actual navigation landmark. Uses the familiar MUI root name; keeps navigation semantics even when replaced.                                 |
| `items`             | `md3e-NavigationBar-items`             | Existing direct child that lays out destinations. An MD3 extension reflecting the actual shared navigation anatomy.                         |
| `flexible`          | `md3e-NavigationBar-flexible`          | The corresponding `variant` on the native root.                                                                                             |
| `baseline`          | `md3e-NavigationBar-baseline`          | The corresponding `variant` on the native root.                                                                                             |
| `iconPositionTop`   | `md3e-NavigationBar-iconPositionTop`   | Resolved `iconPosition` on the root; baseline always resolves to `Top`. `Auto` remains the class during CSS-only responsive layout changes. |
| `iconPositionStart` | `md3e-NavigationBar-iconPositionStart` | Resolved `iconPosition` on the root; baseline always resolves to `Top`. `Auto` remains the class during CSS-only responsive layout changes. |
| `iconPositionAuto`  | `md3e-NavigationBar-iconPositionAuto`  | Resolved `iconPosition` on the root; baseline always resolves to `Top`. `Auto` remains the class during CSS-only responsive layout changes. |
| `positionStatic`    | `md3e-NavigationBar-positionStatic`    | The corresponding `position` on the native root.                                                                                            |
| `positionFixed`     | `md3e-NavigationBar-positionFixed`     | The corresponding `position` on the native root.                                                                                            |
| `positionSticky`    | `md3e-NavigationBar-positionSticky`    | The corresponding `position` on the native root.                                                                                            |

Export: `navigationBarTokens`.

| Key                               | CSS custom property                                            | Target, state or fallback                                                                                                                                                           |
| --------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`                  | `--md-comp-navigation-bar-container-color`                     | Root surface (`surfaceContainer`) and inherited foreground (`onSurfaceVariant`). Forced colors retains Canvas/CanvasText. Destination content has its separate NavigationItem skin. |
| `color`                           | `--md-comp-navigation-bar-color`                               | Root surface (`surfaceContainer`) and inherited foreground (`onSurfaceVariant`). Forced colors retains Canvas/CanvasText. Destination content has its separate NavigationItem skin. |
| `width`                           | `--md-comp-navigation-bar-width`                               | Root inline size, `100%`.                                                                                                                                                           |
| `minHeight`                       | `--md-comp-navigation-bar-min-height`                          | Minimum root height before bottom padding: `64px`, or `80px` baseline.                                                                                                              |
| `paddingBlockEnd`                 | `--md-comp-navigation-bar-padding-block-end`                   | Root bottom padding and the matching added minimum height: `env(safe-area-inset-bottom, 0px)`.                                                                                      |
| `zIndex`                          | `--md-comp-navigation-bar-z-index`                             | Fixed/sticky stacking, `1100`; static positioning does not establish this stacking level.                                                                                           |
| `itemMinHeight`                   | `--md-comp-navigation-bar-item-min-height`                     | Contextual destination minimum height: `64px`, or `80px` baseline; the native 48px interaction floor remains.                                                                       |
| `itemPaddingBlockStart`           | `--md-comp-navigation-bar-item-padding-block-start`            | Contextual destination block padding: `6px`/`6px` stacked flexible, `12px`/`12px` inline flexible, `12px`/`16px` baseline.                                                          |
| `itemPaddingBlockEnd`             | `--md-comp-navigation-bar-item-padding-block-end`              | Contextual destination block padding: `6px`/`6px` stacked flexible, `12px`/`12px` inline flexible, `12px`/`16px` baseline.                                                          |
| `itemPaddingInline`               | `--md-comp-navigation-bar-item-padding-inline`                 | Destination outer inline padding, `0px` stacked or `8px` inline.                                                                                                                    |
| `indicatorMinWidth`               | `--md-comp-navigation-bar-indicator-min-width`                 | Contextual pill minimum width, `56px`, or `64px` baseline.                                                                                                                          |
| `indicatorHeight`                 | `--md-comp-navigation-bar-indicator-height`                    | Contextual pill minimum height, `32px` stacked or `40px` inline.                                                                                                                    |
| `indicatorPaddingInline`          | `--md-comp-navigation-bar-indicator-padding-inline`            | Contextual pill inline padding, `16px` stacked flexible, `20px` inline/baseline.                                                                                                    |
| `stackedLabelGap`                 | `--md-comp-navigation-bar-stacked-label-gap`                   | Gap for the visible label arrangement, `4px`; the hidden arrangement keeps its original zero gap.                                                                                   |
| `inlineLabelGap`                  | `--md-comp-navigation-bar-inline-label-gap`                    | Gap for the visible label arrangement, `4px`; the hidden arrangement keeps its original zero gap.                                                                                   |
| `selectedLabelColor`              | `--md-comp-navigation-bar-selected-label-color`                | Contextual selected label: `secondary` stacked flexible, `onSecondaryContainer` inline flexible, `onSurface` baseline.                                                              |
| `selectedIconColor`               | `--md-comp-navigation-bar-selected-icon-color`                 | Contextual active icon/state layer color, both `onSecondaryContainer`.                                                                                                              |
| `stateLayerColor`                 | `--md-comp-navigation-bar-state-layer-color`                   | Contextual active icon/state layer color, both `onSecondaryContainer`.                                                                                                              |
| `baselineSelectedLabelFontWeight` | `--md-comp-navigation-bar-baseline-selected-label-font-weight` | Selected baseline stacked-label weight, `700`; does not change flexible typography.                                                                                                 |

## NavigationRail

Export: `navigationRailClasses`. [Authoritative slot and class contract](slots/navigation-rail.md).

| Key                  | Stable class                             | Target, state or fallback                                                               |
| -------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| `root`               | `md3e-NavigationRail-root`               | Named landmark; own role and family/presentation data markers remain protected.         |
| `header`             | `md3e-NavigationRail-header`             | Existing optional header wrapper; rendered only when header content is supplied.        |
| `items`              | `md3e-NavigationRail-items`              | Existing destination layout wrapper.                                                    |
| `footer`             | `md3e-NavigationRail-footer`             | Existing optional footer wrapper; rendered only when footer content is supplied.        |
| `portal`             | `md3e-NavigationRail-portal`             | Existing Base UI portal host in modal mode.                                             |
| `backdrop`           | `md3e-NavigationRail-backdrop`           | Existing Base UI modal scrim, with the familiar MUI name.                               |
| `viewport`           | `md3e-NavigationRail-viewport`           | Existing Base UI clipping/placement viewport in modal mode.                             |
| `paper`              | `md3e-NavigationRail-paper`              | Existing Base UI Popup/dialog in modal mode, with the familiar MUI surface name.        |
| `content`            | `md3e-NavigationRail-content`            | Existing Base UI Content wrapper around the landmark in modal mode.                     |
| `trigger`            | `md3e-NavigationRail-trigger`            | Actual modal trigger button, including a registered library Button replacement.         |
| `standard`           | `md3e-NavigationRail-standard`           | `md3e-NavigationRail-<key>` — Corresponding `variant` on the native root.               |
| `modal`              | `md3e-NavigationRail-modal`              | `md3e-NavigationRail-<key>` — Corresponding `variant` on the native root.               |
| `expressive`         | `md3e-NavigationRail-expressive`         | `md3e-NavigationRail-<key>` — Corresponding `appearance` on the native root.            |
| `baseline`           | `md3e-NavigationRail-baseline`           | `md3e-NavigationRail-<key>` — Corresponding `appearance` on the native root.            |
| `expanded`           | `md3e-NavigationRail-expanded`           | `md3e-NavigationRail-<key>` — Resolved expansion on the root; modal is always expanded. |
| `collapsed`          | `md3e-NavigationRail-collapsed`          | `md3e-NavigationRail-<key>` — Resolved expansion on the root; modal is always expanded. |
| `hideWhenCollapsed`  | `md3e-NavigationRail-hideWhenCollapsed`  | Root when that own configuration is enabled, regardless of expansion.                   |
| `alignmentStart`     | `md3e-NavigationRail-alignmentStart`     | `md3e-NavigationRail-<key>` — Corresponding destination alignment on the root.          |
| `alignmentCenter`    | `md3e-NavigationRail-alignmentCenter`    | `md3e-NavigationRail-<key>` — Corresponding destination alignment on the root.          |
| `alignmentEnd`       | `md3e-NavigationRail-alignmentEnd`       | `md3e-NavigationRail-<key>` — Corresponding destination alignment on the root.          |
| `indicatorContent`   | `md3e-NavigationRail-indicatorContent`   | `md3e-NavigationRail-<key>` — Corresponding indicator layout on the root.               |
| `indicatorFullWidth` | `md3e-NavigationRail-indicatorFullWidth` | `md3e-NavigationRail-<key>` — Corresponding indicator layout on the root.               |

Export: `navigationRailTokens`.

| Key                               | CSS custom property                                             | Target, state or fallback                                                                                                                               |
| --------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`                  | `--md-comp-navigation-rail-container-color`                     | Standard root surface; legacy `--md-navigation-rail-container-color`, then `surface`. Also the general fallback for modal surfaces.                     |
| `color`                           | `--md-comp-navigation-rail-color`                               | Root inherited foreground, `onSurfaceVariant`; modal paper uses it after `modalColor`. Destinations own their own skin.                                 |
| `collapsedWidth`                  | `--md-comp-navigation-rail-collapsed-width`                     | Collapsed inline/minimum width, `96px` expressive or `80px` baseline.                                                                                   |
| `expandedWidth`                   | `--md-comp-navigation-rail-expanded-width`                      | Expanded intrinsic width; legacy `--md-navigation-rail-expanded-width`, then `max-content`.                                                             |
| `expandedMinWidth`                | `--md-comp-navigation-rail-expanded-min-width`                  | Expanded bounds, `220px` / `360px`, clamped to the parent inline size or the modal viewport minus its gutter.                                           |
| `expandedMaxWidth`                | `--md-comp-navigation-rail-expanded-max-width`                  | Expanded bounds, `220px` / `360px`, clamped to the parent inline size or the modal viewport minus its gutter.                                           |
| `paddingBlockStart`               | `--md-comp-navigation-rail-padding-block-start`                 | Root top padding, `44px` expressive or `4px` baseline.                                                                                                  |
| `paddingBlockEnd`                 | `--md-comp-navigation-rail-padding-block-end`                   | Root bottom padding, `8px` expressive, `4px` baseline, or `max(8px, env(safe-area-inset-bottom, 0px))` modal.                                           |
| `itemsGap`                        | `--md-comp-navigation-rail-items-gap`                           | Destination layout gap, `4px` collapsed/baseline or `0px` expanded.                                                                                     |
| `itemMinHeight`                   | `--md-comp-navigation-rail-item-min-height`                     | Destination contextual minimum height, `64px` collapsed or `56px` expanded/baseline; the native 48px interaction floor remains.                         |
| `itemPaddingBlockStart`           | `--md-comp-navigation-rail-item-padding-block-start`            | Contextual row padding, `6px` / `6px` collapsed, `0px` / `0px` expanded, `0px` / `4px` baseline.                                                        |
| `itemPaddingBlockEnd`             | `--md-comp-navigation-rail-item-padding-block-end`              | Contextual row padding, `6px` / `6px` collapsed, `0px` / `0px` expanded, `0px` / `4px` baseline.                                                        |
| `itemInset`                       | `--md-comp-navigation-rail-item-inset`                          | Coupled outer inset, `20px` expressive or `12px` baseline. Expressive expansion transfers it from target padding to margin, preserving the icon anchor. |
| `indicatorMinWidth`               | `--md-comp-navigation-rail-indicator-min-width`                 | Contextual pill size/padding, `56px`, `32px` (`56px` expanded), `16px`. Stacked-label width shares the minimum pill width.                              |
| `indicatorHeight`                 | `--md-comp-navigation-rail-indicator-height`                    | Contextual pill size/padding, `56px`, `32px` (`56px` expanded), `16px`. Stacked-label width shares the minimum pill width.                              |
| `indicatorPaddingInline`          | `--md-comp-navigation-rail-indicator-padding-inline`            | Contextual pill size/padding, `56px`, `32px` (`56px` expanded), `16px`. Stacked-label width shares the minimum pill width.                              |
| `stackedLabelGap`                 | `--md-comp-navigation-rail-stacked-label-gap`                   | Visible label arrangement gap, `4px` stacked / `8px` expanded inline. Hidden arrangements retain zero gap.                                              |
| `inlineLabelGap`                  | `--md-comp-navigation-rail-inline-label-gap`                    | Visible label arrangement gap, `4px` stacked / `8px` expanded inline. Hidden arrangements retain zero gap.                                              |
| `selectedLabelColor`              | `--md-comp-navigation-rail-selected-label-color`                | Contextual selected text, `secondary` collapsed, `onSecondaryContainer` expanded, `onSurface` baseline.                                                 |
| `selectedIconColor`               | `--md-comp-navigation-rail-selected-icon-color`                 | Contextual active icon/state-layer color, `onSecondaryContainer`.                                                                                       |
| `stateLayerColor`                 | `--md-comp-navigation-rail-state-layer-color`                   | Contextual active icon/state-layer color, `onSecondaryContainer`.                                                                                       |
| `baselineSelectedLabelFontWeight` | `--md-comp-navigation-rail-baseline-selected-label-font-weight` | Selected baseline stacked-label weight, `700`. Item public typography controls take precedence.                                                         |
| `headerGap`                       | `--md-comp-navigation-rail-header-gap`                          | Header spacing, `8px`, `20px` (`12px` baseline), `40px` (`8px` baseline).                                                                               |
| `headerPaddingInline`             | `--md-comp-navigation-rail-header-padding-inline`               | Header spacing, `8px`, `20px` (`12px` baseline), `40px` (`8px` baseline).                                                                               |
| `headerMarginBlockEnd`            | `--md-comp-navigation-rail-header-margin-block-end`             | Header spacing, `8px`, `20px` (`12px` baseline), `40px` (`8px` baseline).                                                                               |
| `headerIconButtonInset`           | `--md-comp-navigation-rail-header-icon-button-inset`            | Direct header IconButton logical-start inset, `4px`.                                                                                                    |
| `headerFabElevation`              | `--md-comp-navigation-rail-header-fab-elevation`                | Contextual header FAB shadows, `none` / level-1 shadow. FAB public elevation controls win.                                                              |
| `headerFabHoverElevation`         | `--md-comp-navigation-rail-header-fab-hover-elevation`          | Contextual header FAB shadows, `none` / level-1 shadow. FAB public elevation controls win.                                                              |
| `footerPaddingInline`             | `--md-comp-navigation-rail-footer-padding-inline`               | Footer spacing, `20px` / `8px`.                                                                                                                         |
| `footerMarginBlockStart`          | `--md-comp-navigation-rail-footer-margin-block-start`           | Footer spacing, `20px` / `8px`.                                                                                                                         |
| `badgeGap`                        | `--md-comp-navigation-rail-badge-gap`                           | Expanded inline badge spacing, `8px`.                                                                                                                   |
| `modalContainerColor`             | `--md-comp-navigation-rail-modal-container-color`               | Modal paper surface/foreground, after general surface/color controls: `surfaceContainer` / `onSurface`. Modal root surface shares the surface fallback. |
| `modalColor`                      | `--md-comp-navigation-rail-modal-color`                         | Modal paper surface/foreground, after general surface/color controls: `surfaceContainer` / `onSurface`. Modal root surface shares the surface fallback. |
| `modalShape`                      | `--md-comp-navigation-rail-modal-shape`                         | Inward paper corners / box shadow, `--md-sys-shape-corner-large` (`16px`) / level-2 shadow.                                                             |
| `modalElevation`                  | `--md-comp-navigation-rail-modal-elevation`                     | Inward paper corners / box shadow, `--md-sys-shape-corner-large` (`16px`) / level-2 shadow.                                                             |
| `modalViewportGap`                | `--md-comp-navigation-rail-modal-viewport-gap`                  | Space retained beside modal paper, `56px`.                                                                                                              |
| `modalZIndex`                     | `--md-comp-navigation-rail-modal-z-index`                       | Modal portal stacking / scrim, `1200` / `scrim` mixed at 32% with transparent.                                                                          |
| `modalBackdropColor`              | `--md-comp-navigation-rail-modal-backdrop-color`                | Modal portal stacking / scrim, `1200` / `scrim` mixed at 32% with transparent.                                                                          |

## NavigationDrawer

Export: `navigationDrawerClasses`. [Authoritative slot and class contract](slots/navigation-drawer.md).

| Key        | Stable class                     | Target, state or fallback                                                                  |
| ---------- | -------------------------------- | ------------------------------------------------------------------------------------------ |
| `root`     | `md3e-NavigationDrawer-root`     | Actual named navigation landmark in standard and modal variants.                           |
| `header`   | `md3e-NavigationDrawer-header`   | Existing optional header wrapper, present when header content is supplied.                 |
| `items`    | `md3e-NavigationDrawer-items`    | Existing destination layout wrapper.                                                       |
| `footer`   | `md3e-NavigationDrawer-footer`   | Existing optional footer wrapper, present when footer content is supplied.                 |
| `portal`   | `md3e-NavigationDrawer-portal`   | Actual Base UI portal host in modal mode.                                                  |
| `backdrop` | `md3e-NavigationDrawer-backdrop` | Actual Base UI modal scrim, using the MUI name.                                            |
| `viewport` | `md3e-NavigationDrawer-viewport` | Actual Base UI modal clipping and placement viewport.                                      |
| `paper`    | `md3e-NavigationDrawer-paper`    | Actual Base UI Popup/dialog in modal mode, using the MUI surface name.                     |
| `content`  | `md3e-NavigationDrawer-content`  | Actual Base UI Content wrapper around the navigation landmark in modal mode.               |
| `trigger`  | `md3e-NavigationDrawer-trigger`  | Actual modal trigger button, including registered own-only library controls.               |
| `standard` | `md3e-NavigationDrawer-standard` | `md3e-NavigationDrawer-<key>` — Corresponding `variant` on the native navigation landmark. |
| `modal`    | `md3e-NavigationDrawer-modal`    | `md3e-NavigationDrawer-<key>` — Corresponding `variant` on the native navigation landmark. |

Export: `navigationDrawerTokens`.

| Key                          | CSS custom property                                        | Target, state or fallback                                                                                                                               |
| ---------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`             | `--md-comp-navigation-drawer-container-color`              | Standard root surface (`surface`); general fallback for modal root/paper surfaces.                                                                      |
| `color`                      | `--md-comp-navigation-drawer-color`                        | Root inherited foreground (`onSurfaceVariant`); general modal paper foreground fallback. Destinations own their own skin.                               |
| `width`                      | `--md-comp-navigation-drawer-width`                        | Standard root/modal paper inline size; legacy `--md-navigation-drawer-width`, then `360px`. Modal landmark fills its paper.                             |
| `shape`                      | `--md-comp-navigation-drawer-shape`                        | Logical-end root corners; `--md-sys-shape-corner-large` (`16px`), also general modal shape fallback.                                                    |
| `paddingBlock`               | `--md-comp-navigation-drawer-padding-block`                | General root block padding, `12px` standard; a single length shared by both edges.                                                                      |
| `paddingBlockStart`          | `--md-comp-navigation-drawer-padding-block-start`          | Specific root edges precede `paddingBlock`. Start defaults to `12px`; end is `12px` standard or `max(8px, env(safe-area-inset-bottom, 0px))` modal.     |
| `paddingBlockEnd`            | `--md-comp-navigation-drawer-padding-block-end`            | Specific root edges precede `paddingBlock`. Start defaults to `12px`; end is `12px` standard or `max(8px, env(safe-area-inset-bottom, 0px))` modal.     |
| `itemsGap`                   | `--md-comp-navigation-drawer-items-gap`                    | Destination wrapper gap, `0px`.                                                                                                                         |
| `itemMinHeight`              | `--md-comp-navigation-drawer-item-min-height`              | Contextual destination minimum height (`56px`, retaining the native 48px floor) and outer inline inset (`12px`).                                        |
| `itemInset`                  | `--md-comp-navigation-drawer-item-inset`                   | Contextual destination minimum height (`56px`, retaining the native 48px floor) and outer inline inset (`12px`).                                        |
| `indicatorMinWidth`          | `--md-comp-navigation-drawer-indicator-min-width`          | Contextual pill minimum width (`56px`), minimum height (`56px`) and inline padding (`16px`). The indicator still fills the row inside its outer insets. |
| `indicatorHeight`            | `--md-comp-navigation-drawer-indicator-height`             | Contextual pill minimum width (`56px`), minimum height (`56px`) and inline padding (`16px`). The indicator still fills the row inside its outer insets. |
| `indicatorPaddingInline`     | `--md-comp-navigation-drawer-indicator-padding-inline`     | Contextual pill minimum width (`56px`), minimum height (`56px`) and inline padding (`16px`). The indicator still fills the row inside its outer insets. |
| `inlineLabelGap`             | `--md-comp-navigation-drawer-inline-label-gap`             | Contextual inline icon-label gap (`12px`); no-icon destinations retain zero gap.                                                                        |
| `selectedLabelColor`         | `--md-comp-navigation-drawer-selected-label-color`         | Contextual selected destination label/icon color, both `onSecondaryContainer`.                                                                          |
| `selectedIconColor`          | `--md-comp-navigation-drawer-selected-icon-color`          | Contextual selected destination label/icon color, both `onSecondaryContainer`.                                                                          |
| `stateLayerColor`            | `--md-comp-navigation-drawer-state-layer-color`            | Contextual state-layer color: `onSurface` unselected; selected-specific, then general, then `onSecondaryContainer`.                                     |
| `selectedStateLayerColor`    | `--md-comp-navigation-drawer-selected-state-layer-color`   | Contextual state-layer color: `onSurface` unselected; selected-specific, then general, then `onSecondaryContainer`.                                     |
| `unselectedInteractiveColor` | `--md-comp-navigation-drawer-unselected-interactive-color` | Enabled unselected hovered/focused/pressed destination content, `onSurface`. Item public foreground/icon controls take precedence.                      |
| `headerMinHeight`            | `--md-comp-navigation-drawer-header-min-height`            | Header minimum height (`56px`) and inline inset (`28px`).                                                                                               |
| `headerPaddingInline`        | `--md-comp-navigation-drawer-header-padding-inline`        | Header minimum height (`56px`) and inline inset (`28px`).                                                                                               |
| `headerFontFamily`           | `--md-comp-navigation-drawer-header-font-family`           | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `headerFontSize`             | `--md-comp-navigation-drawer-header-font-size`             | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `headerLineHeight`           | `--md-comp-navigation-drawer-header-line-height`           | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `headerFontWeight`           | `--md-comp-navigation-drawer-header-font-weight`           | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `headerLetterSpacing`        | `--md-comp-navigation-drawer-header-letter-spacing`        | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `footerPaddingInline`        | `--md-comp-navigation-drawer-footer-padding-inline`        | Footer padding, `28px` inline / `16px` block.                                                                                                           |
| `footerPaddingBlock`         | `--md-comp-navigation-drawer-footer-padding-block`         | Footer padding, `28px` inline / `16px` block.                                                                                                           |
| `badgeGap`                   | `--md-comp-navigation-drawer-badge-gap`                    | Contextual trailing-badge padding before its text, `12px`; automatic trailing alignment remains. Item public badge spacing wins.                        |
| `modalContainerColor`        | `--md-comp-navigation-drawer-modal-container-color`        | Modal root/paper surface and paper foreground: specific, then general control, then `surfaceContainerLow` / `onSurface`.                                |
| `modalColor`                 | `--md-comp-navigation-drawer-modal-color`                  | Modal root/paper surface and paper foreground: specific, then general control, then `surfaceContainerLow` / `onSurface`.                                |
| `modalShape`                 | `--md-comp-navigation-drawer-modal-shape`                  | Inward paper corners: modal-specific, then `shape`, then large (`16px`). Paper shadow: original level-1 pair.                                           |
| `modalElevation`             | `--md-comp-navigation-drawer-modal-elevation`              | Inward paper corners: modal-specific, then `shape`, then large (`16px`). Paper shadow: original level-1 pair.                                           |
| `modalViewportGap`           | `--md-comp-navigation-drawer-modal-viewport-gap`           | Minimum visible space beyond the modal paper on small viewports, `56px`.                                                                                |
| `modalZIndex`                | `--md-comp-navigation-drawer-modal-z-index`                | Portal stacking (`1200`) and scrim (`scrim` mixed at 32% with transparent).                                                                             |
| `modalBackdropColor`         | `--md-comp-navigation-drawer-modal-backdrop-color`         | Portal stacking (`1200`) and scrim (`scrim` mixed at 32% with transparent).                                                                             |

## NavigationItem

Export: `navigationItemClasses`. [Authoritative slot and class contract](slots/navigation-item.md).

| Key               | Stable class                          | Target, state or fallback                                                               |
| ----------------- | ------------------------------------- | --------------------------------------------------------------------------------------- |
| `root`            | `md3e-NavigationItem-root`            | Existing interactive destination, retaining Base UI Button for button behavior.         |
| `label`           | `md3e-NavigationItem-label`           | Existing inline label wrapper, containing the owned clipping span and destination text. |
| `surface`         | `md3e-NavigationItem-surface`         | Existing pill/content surface containing indicator, icon, label and badge.              |
| `indicator`       | `md3e-NavigationItem-indicator`       | Existing decorative current-destination indicator.                                      |
| `icon`            | `md3e-NavigationItem-icon`            | Existing decorative icon wrapper; selectedIcon/icon content follows current selection.  |
| `bottomLabel`     | `md3e-NavigationItem-bottomLabel`     | Existing stacked visual label copy, always hidden from assistive technology.            |
| `badge`           | `md3e-NavigationItem-badge`           | Existing authored status-content wrapper; present only when badge is supplied.          |
| `ripple`          | `md3e-NavigationItem-ripple`          | Existing decorative ripple host, retaining the internal ripple ref.                     |
| `focusRing`       | `md3e-NavigationItem-focusRing`       | Existing decorative outer keyboard-focus ring.                                          |
| `inlineFocusRing` | `md3e-NavigationItem-inlineFocusRing` | Existing decorative inline keyboard-focus ring inside the surface.                      |
| `selected`        | `md3e-NavigationItem-selected`        | Root when its actual context-derived or explicit selection is current.                  |
| `disabled`        | `md3e-NavigationItem-disabled`        | Root when own `disabled` is true; native disabled/ARIA semantics remain authoritative.  |
| `withIcon`        | `md3e-NavigationItem-withIcon`        | Root when either icon prop is non-null.                                                 |
| `withLabel`       | `md3e-NavigationItem-withLabel`       | Root when `label ?? children` is non-null.                                              |
| `link`            | `md3e-NavigationItem-link`            | Root in the existing href/anchor mode, including a disabled link without href.          |
| `rippleDisabled`  | `md3e-NavigationItem-rippleDisabled`  | Root when own `disableRipple` is true; keyboard focus feedback remains.                 |

Export: `navigationItemTokens`.

| Key                       | CSS custom property                                    | Target, state or fallback                                                                                                                                                     |
| ------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`                   | `--md-comp-navigation-item-color`                      | `color` — Inherited destination foreground: `onSurfaceVariant`; Drawer enabled unselected interaction uses its contextual `onSurface`.                                        |
| `selectedColor`           | `--md-comp-navigation-item-selected-color`             | `selected-color` — Selected destination foreground: specific, then `color`, then the parent's active-label role.                                                              |
| `disabledColor`           | `--md-comp-navigation-item-disabled-color`             | `disabled-color` — Disabled foreground: specific, then `color`, then `onSurface` at 38% opacity.                                                                              |
| `iconColor`               | `--md-comp-navigation-item-icon-color`                 | `icon-color` — Icon foreground, `onSurfaceVariant`; Drawer enabled unselected interaction follows the destination foreground.                                                 |
| `selectedIconColor`       | `--md-comp-navigation-item-selected-icon-color`        | `selected-icon-color` — Selected icon: specific, then `iconColor`, then the parent's active-icon role.                                                                        |
| `disabledIconColor`       | `--md-comp-navigation-item-disabled-icon-color`        | `disabled-icon-color` — Disabled icon: specific, then `iconColor`, then inherited destination foreground.                                                                     |
| `labelFontFamily`         | `--md-comp-navigation-item-label-font-family`          | `label-font-family` — General text family for both label copies, and general fallback below badge-specific family. Original labels use `labelMedium`.                         |
| `labelFontSize`           | `--md-comp-navigation-item-label-font-size`            | `label-font-size` — General label size, also the badge-specific size fallback. Original labels use `labelMedium`.                                                             |
| `labelLineHeight`         | `--md-comp-navigation-item-label-line-height`          | `label-line-height` — General label line height, also the badge-specific line-height fallback. Original labels use `labelMedium`.                                             |
| `labelFontWeight`         | `--md-comp-navigation-item-label-font-weight`          | `label-font-weight` — General label weight, also the badge-specific weight fallback. Original labels use `labelMedium`.                                                       |
| `labelLetterSpacing`      | `--md-comp-navigation-item-label-letter-spacing`       | `label-letter-spacing` — General label tracking, also the badge-specific tracking fallback. Original labels use `labelMedium`.                                                |
| `selectedLabelFontWeight` | `--md-comp-navigation-item-selected-label-font-weight` | `selected-label-font-weight` — Selected inline/stacked label weight, then general weight. Baseline Bar/Rail stacked labels retain contextual `700`; inline role is unchanged. |
| `badgeFontFamily`         | `--md-comp-navigation-item-badge-font-family`          | `badge-font-family` — Badge-specific family, then general label family, then original `labelSmall` (`labelLarge` inside Drawer).                                              |
| `badgeFontSize`           | `--md-comp-navigation-item-badge-font-size`            | `badge-font-size` — Badge-specific size, then general label size, then original badge role.                                                                                   |
| `badgeLineHeight`         | `--md-comp-navigation-item-badge-line-height`          | `badge-line-height` — Badge-specific line height, then general label line height, then original badge role.                                                                   |
| `badgeFontWeight`         | `--md-comp-navigation-item-badge-font-weight`          | `badge-font-weight` — Badge-specific weight, then general label weight, then original badge role.                                                                             |
| `badgeLetterSpacing`      | `--md-comp-navigation-item-badge-letter-spacing`       | `badge-letter-spacing` — Badge-specific tracking, then general label tracking, then original badge role.                                                                      |
| `badgeGap`                | `--md-comp-navigation-item-badge-gap`                  | `badge-gap` — Expanded Rail inline badge margin (`8px`) or Drawer leading badge padding (`12px`). Stacked badge placement remains separate.                                   |
| `minHeight`               | `--md-comp-navigation-item-min-height`                 | `min-height` — Destination minimum block size, retaining a native `48px` floor; otherwise parent's item height.                                                               |
| `paddingBlockStart`       | `--md-comp-navigation-item-padding-block-start`        | `padding-block-start` — Destination top padding, otherwise parent's original item padding. Icon-only items retain zero block padding.                                         |
| `paddingBlockEnd`         | `--md-comp-navigation-item-padding-block-end`          | `padding-block-end` — Destination bottom padding, otherwise parent's original item padding. Icon-only items retain zero block padding.                                        |
| `paddingInline`           | `--md-comp-navigation-item-padding-inline`             | `padding-inline` — Destination inline padding, otherwise parent's inset/expansion channel.                                                                                    |
| `indicatorMinWidth`       | `--md-comp-navigation-item-indicator-min-width`        | `indicator-min-width` — Surface/pill minimum inline size, otherwise parent's original minimum width.                                                                          |
| `indicatorHeight`         | `--md-comp-navigation-item-indicator-height`           | `indicator-height` — Surface/pill minimum block size, otherwise parent's original height.                                                                                     |
| `indicatorPaddingInline`  | `--md-comp-navigation-item-indicator-padding-inline`   | `indicator-padding-inline` — Surface inline padding, otherwise parent's original padding; also positions stacked badges.                                                      |
| `indicatorShape`          | `--md-comp-navigation-item-indicator-shape`            | `indicator-shape` — Surface/indicator and inline focus-ring corners, full (`9999px`).                                                                                         |
| `iconSize`                | `--md-comp-navigation-item-icon-size`                  | `icon-size` — Icon flex basis and both dimensions (`24px`); stacked badge offset retains three-quarters of the icon width beyond surface padding.                             |
| `inlineLabelGap`          | `--md-comp-navigation-item-inline-label-gap`           | `inline-label-gap` — Inline label leading margin, otherwise parent's reveal/gap channel, including zero for iconless Drawer.                                                  |
| `bottomLabelGap`          | `--md-comp-navigation-item-bottom-label-gap`           | `bottom-label-gap` — Stacked label top margin, otherwise parent's reveal/gap channel.                                                                                         |
| `indicatorColor`          | `--md-comp-navigation-item-indicator-color`            | `indicator-color` — Decorative current indicator fill, `secondaryContainer`; disabled indicator remains hidden.                                                               |
| `stateLayerColor`         | `--md-comp-navigation-item-state-layer-color`          | `state-layer-color` — Surface hover/focus/press layer fill, otherwise parent's state-layer role. Existing 8%/10% opacity remains.                                             |
| `selectedStateLayerColor` | `--md-comp-navigation-item-selected-state-layer-color` | `selected-state-layer-color` — Selected surface state layer: specific, then general, then parent's state-layer role.                                                          |
| `focusColor`              | `--md-comp-navigation-item-focus-color`                | `focus-color` — Both keyboard focus frames, `secondary`. Forced colors retain `Highlight`.                                                                                    |
| `focusWidth`              | `--md-comp-navigation-item-focus-width`                | `focus-width` — Resting focus stroke, `3px`; the existing 500ms pulse doubles it at its midpoint.                                                                             |
| `focusShape`              | `--md-comp-navigation-item-focus-shape`                | `focus-shape` — Stacked outer focus-frame corners, medium (`12px`); inline frame follows `indicatorShape`.                                                                    |
| `inlineFocusOffset`       | `--md-comp-navigation-item-inline-focus-offset`        | `inline-focus-offset` — Inline focus outline gap, `2px`.                                                                                                                      |

## Chip

Export: `chipClasses`. [Authoritative slot and class contract](slots/chip.md).

| Key               | Stable class                | Target, state or fallback                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`            | `md3e-Chip-root`            | Chip container; root native attributes, events, classes, styles and ref.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `action`          | `md3e-Chip-action`          | Primary content host: native button when interactive, existing span when passive/readOnly. Base UI owns interactive semantics.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `label`           | `md3e-Chip-label`           | Owned label content, including passive/readOnly chips.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `avatar`          | `md3e-Chip-avatar`          | Input avatar wrapper when avatar is present.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `icon`            | `md3e-Chip-icon`            | Leading decorative glyph wrapper when avatar is absent. Filter keeps its original glyph wrapper while selection shows the check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `selectedIcon`    | `md3e-Chip-selectedIcon`    | Filter check wrapper; selectedIcon owns the content.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `trailingIcon`    | `md3e-Chip-trailingIcon`    | Decorative trailing glyph when supplied.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `deleteButton`    | `md3e-Chip-deleteButton`    | Independent removal action; retains the existing custom primitive composition API.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `deleteIcon`      | `md3e-Chip-deleteIcon`      | Decorative remove glyph inside the existing circular remove surface.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `kindAssist`      | `md3e-Chip-kindAssist`      | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `kindFilter`      | `md3e-Chip-kindFilter`      | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `kindInput`       | `md3e-Chip-kindInput`       | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `kindSuggestion`  | `md3e-Chip-kindSuggestion`  | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `outlined`        | `md3e-Chip-outlined`        | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `elevated`        | `md3e-Chip-elevated`        | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `shapeStandard`   | `md3e-Chip-shapeStandard`   | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `shapeExpressive` | `md3e-Chip-shapeExpressive` | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `selected`        | `md3e-Chip-selected`        | `slots` replaces elements or forwarding components. `slotProps` accepts native props or a callback receiving the current `ChipOwnerState`: `kind`, resolved `variant`/`shape`, current `selected`, `disabled`, `dragged`, `disableRipple`, `readOnly` and effective `removable`. State describes Chip's own props; an enclosing ChipSet additionally owns inherited disabled interaction. Classes/styles merge with compiled defaults, and consumer handlers run before internal behavior. Both native slot refs and primitive internal refs survive custom replacements. Replacements must forward native props, children and ref to their actual element. Slots never receive an `ownerState` DOM attribute.                                                                                                                        |
| `disabled`        | `md3e-Chip-disabled`        | `slots` replaces elements or forwarding components. `slotProps` accepts native props or a callback receiving the current `ChipOwnerState`: `kind`, resolved `variant`/`shape`, current `selected`, `disabled`, `dragged`, `disableRipple`, `readOnly` and effective `removable`. State describes Chip's own props; an enclosing ChipSet additionally owns inherited disabled interaction. Classes/styles merge with compiled defaults, and consumer handlers run before internal behavior. Both native slot refs and primitive internal refs survive custom replacements. Replacements must forward native props, children and ref to their actual element. Slots never receive an `ownerState` DOM attribute.                                                                                                                        |
| `dragged`         | `md3e-Chip-dragged`         | `slots` replaces elements or forwarding components. `slotProps` accepts native props or a callback receiving the current `ChipOwnerState`: `kind`, resolved `variant`/`shape`, current `selected`, `disabled`, `dragged`, `disableRipple`, `readOnly` and effective `removable`. State describes Chip's own props; an enclosing ChipSet additionally owns inherited disabled interaction. Classes/styles merge with compiled defaults, and consumer handlers run before internal behavior. Both native slot refs and primitive internal refs survive custom replacements. Replacements must forward native props, children and ref to their actual element. Slots never receive an `ownerState` DOM attribute.                                                                                                                        |
| `readOnly`        | `md3e-Chip-readOnly`        | `slots` replaces elements or forwarding components. `slotProps` accepts native props or a callback receiving the current `ChipOwnerState`: `kind`, resolved `variant`/`shape`, current `selected`, `disabled`, `dragged`, `disableRipple`, `readOnly` and effective `removable`. State describes Chip's own props; an enclosing ChipSet additionally owns inherited disabled interaction. Classes/styles merge with compiled defaults, and consumer handlers run before internal behavior. Both native slot refs and primitive internal refs survive custom replacements. Replacements must forward native props, children and ref to their actual element. Slots never receive an `ownerState` DOM attribute.                                                                                                                        |
| `removable`       | `md3e-Chip-removable`       | `slots` replaces elements or forwarding components. `slotProps` accepts native props or a callback receiving the current `ChipOwnerState`: `kind`, resolved `variant`/`shape`, current `selected`, `disabled`, `dragged`, `disableRipple`, `readOnly` and effective `removable`. State describes Chip's own props; an enclosing ChipSet additionally owns inherited disabled interaction. Classes/styles merge with compiled defaults, and consumer handlers run before internal behavior. Both native slot refs and primitive internal refs survive custom replacements. Replacements must forward native props, children and ref to their actual element. Slots never receive an `ownerState` DOM attribute.                                                                                                                        |
| `hasAvatar`       | `md3e-Chip-hasAvatar`       | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `hasLeadingIcon`  | `md3e-Chip-hasLeadingIcon`  | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `hasTrailingIcon` | `md3e-Chip-hasTrailingIcon` | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |
| `passive`         | `md3e-Chip-passive`         | Root modifier keys are `kindAssist`, `kindFilter`, `kindInput`, `kindSuggestion`, `outlined`, `elevated`, `shapeStandard`, `shapeExpressive`, `selected`, `disabled`, `dragged`, `readOnly`, `removable`, `hasAvatar`, `hasLeadingIcon` and `hasTrailingIcon`; each maps to `md3e-Chip-<key>` and represents its normalized prop/content condition. `selected` uses the current controlled/uncontrolled selection, not merely the initial prop. `disabled` reflects Chip's own disabled prop; enclosing ChipSet and primitive/native disabled semantics additionally disable interaction and styling without mirrored state. `passive` (`md3e-Chip-passive`) marks the existing passive action span, not the root. Browser focus, hover, active and primitive-owned disabled state remain CSS inputs, not manufactured state classes. |

Export: `chipTokens`.

| Key                      | CSS custom property                       | Target, state or fallback                                                                                                                                                                                                                                                 |
| ------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `height`                 | `--md-comp-chip-height`                   | `height` 32px, `min-width` 48px, `touch-target-size` 48px. Height and outline width couple content, hit expansion and selected expressive rounding.                                                                                                                       |
| `minWidth`               | `--md-comp-chip-min-width`                | `height` 32px, `min-width` 48px, `touch-target-size` 48px. Height and outline width couple content, hit expansion and selected expressive rounding.                                                                                                                       |
| `touchTargetSize`        | `--md-comp-chip-touch-target-size`        | `height` 32px, `min-width` 48px, `touch-target-size` 48px. Height and outline width couple content, hit expansion and selected expressive rounding.                                                                                                                       |
| `containerShape`         | `--md-comp-chip-container-shape`          | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `expressiveShape`        | `--md-comp-chip-expressive-shape`         | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `selectedShape`          | `--md-comp-chip-selected-shape`           | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `pressedShape`           | `--md-comp-chip-pressed-shape`            | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `paddingInline`          | `--md-comp-chip-padding-inline`           | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `paddingInlineStart`     | `--md-comp-chip-padding-inline-start`     | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `paddingInlineEnd`       | `--md-comp-chip-padding-inline-end`       | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `contentGap`             | `--md-comp-chip-content-gap`              | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `iconSize`               | `--md-comp-chip-icon-size`                | `icon-size` 18px; `avatar-size` 24px; `delete-surface-size` 24px. Icon/gap/end-padding jointly size the independent remove button and primary highlight extension; the circle remains centered.                                                                           |
| `avatarSize`             | `--md-comp-chip-avatar-size`              | `icon-size` 18px; `avatar-size` 24px; `delete-surface-size` 24px. Icon/gap/end-padding jointly size the independent remove button and primary highlight extension; the circle remains centered.                                                                           |
| `deleteSurfaceSize`      | `--md-comp-chip-delete-surface-size`      | `icon-size` 18px; `avatar-size` 24px; `delete-surface-size` 24px. Icon/gap/end-padding jointly size the independent remove button and primary highlight extension; the circle remains centered.                                                                           |
| `labelFontFamily`        | `--md-comp-chip-label-font-family`        | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `labelFontSize`          | `--md-comp-chip-label-font-size`          | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `labelLineHeight`        | `--md-comp-chip-label-line-height`        | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `labelFontWeight`        | `--md-comp-chip-label-font-weight`        | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `labelLetterSpacing`     | `--md-comp-chip-label-letter-spacing`     | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `containerColor`         | `--md-comp-chip-container-color`          | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `elevatedContainerColor` | `--md-comp-chip-elevated-container-color` | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `selectedContainerColor` | `--md-comp-chip-selected-container-color` | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `disabledContainerColor` | `--md-comp-chip-disabled-container-color` | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `labelColor`             | `--md-comp-chip-label-color`              | `label-color` onSurface for assist, onSurfaceVariant otherwise; `selected-label-color` onSecondaryContainer; `disabled-label-color` 38% onSurface. Disabled-specific/general colors win over selected colors.                                                             |
| `selectedLabelColor`     | `--md-comp-chip-selected-label-color`     | `label-color` onSurface for assist, onSurfaceVariant otherwise; `selected-label-color` onSecondaryContainer; `disabled-label-color` 38% onSurface. Disabled-specific/general colors win over selected colors.                                                             |
| `disabledLabelColor`     | `--md-comp-chip-disabled-label-color`     | `label-color` onSurface for assist, onSurfaceVariant otherwise; `selected-label-color` onSecondaryContainer; `disabled-label-color` 38% onSurface. Disabled-specific/general colors win over selected colors.                                                             |
| `iconColor`              | `--md-comp-chip-icon-color`               | `icon-color` preserves each existing kind/selected/focus/drag icon role; `disabled-icon-color` falls back to iconColor, then the disabled label color. Leading, selected and trailing/remove glyphs share this design control.                                            |
| `disabledIconColor`      | `--md-comp-chip-disabled-icon-color`      | `icon-color` preserves each existing kind/selected/focus/drag icon role; `disabled-icon-color` falls back to iconColor, then the disabled label color. Leading, selected and trailing/remove glyphs share this design control.                                            |
| `outlineColor`           | `--md-comp-chip-outline-color`            | `outline-color` outlineVariant normally, transparent for filled states, focused label role when outlined; `disabled-outline-color` 12% onSurface for outlined/unselected; `outline-width` 1px. Filled disabled outlines remain transparent.                               |
| `disabledOutlineColor`   | `--md-comp-chip-disabled-outline-color`   | `outline-color` outlineVariant normally, transparent for filled states, focused label role when outlined; `disabled-outline-color` 12% onSurface for outlined/unselected; `outline-width` 1px. Filled disabled outlines remain transparent.                               |
| `outlineWidth`           | `--md-comp-chip-outline-width`            | `outline-color` outlineVariant normally, transparent for filled states, focused label role when outlined; `disabled-outline-color` 12% onSurface for outlined/unselected; `outline-width` 1px. Filled disabled outlines remain transparent.                               |
| `elevation`              | `--md-comp-chip-elevation`                | `elevation` none/level1 by variant; `hover-elevation` level2 elevated or level1 selected outlined filter; `dragged-elevation` level4. Hover/drag fall back to elevation. Disabled elevation stays none.                                                                   |
| `hoverElevation`         | `--md-comp-chip-hover-elevation`          | `elevation` none/level1 by variant; `hover-elevation` level2 elevated or level1 selected outlined filter; `dragged-elevation` level4. Hover/drag fall back to elevation. Disabled elevation stays none.                                                                   |
| `draggedElevation`       | `--md-comp-chip-dragged-elevation`        | `elevation` none/level1 by variant; `hover-elevation` level2 elevated or level1 selected outlined filter; `dragged-elevation` level4. Hover/drag fall back to elevation. Disabled elevation stays none.                                                                   |
| `avatarContainerColor`   | `--md-comp-chip-avatar-container-color`   | `avatar-container-color` primaryContainer; `avatar-color` onPrimaryContainer on the avatar wrapper. Consumer avatar content must forward/inherit styling.                                                                                                                 |
| `avatarColor`            | `--md-comp-chip-avatar-color`             | `avatar-container-color` primaryContainer; `avatar-color` onPrimaryContainer on the avatar wrapper. Consumer avatar content must forward/inherit styling.                                                                                                                 |
| `focusIndicatorColor`    | `--md-comp-chip-focus-indicator-color`    | `focus-indicator-color` secondary, `focus-indicator-width` 3px, `focus-indicator-offset` 2px on primary root. Circular removal ring shares color/width and retains zero offset.                                                                                           |
| `focusIndicatorWidth`    | `--md-comp-chip-focus-indicator-width`    | `focus-indicator-color` secondary, `focus-indicator-width` 3px, `focus-indicator-offset` 2px on primary root. Circular removal ring shares color/width and retains zero offset.                                                                                           |
| `focusIndicatorOffset`   | `--md-comp-chip-focus-indicator-offset`   | `focus-indicator-color` secondary, `focus-indicator-width` 3px, `focus-indicator-offset` 2px on primary root. Circular removal ring shares color/width and retains zero offset.                                                                                           |

## ChipSet

Export: `chipSetClasses`. [Authoritative slot and class contract](slots/chip-set.md).

| Key    | Stable class        | Target, state or fallback                                               |
| ------ | ------------------- | ----------------------------------------------------------------------- |
| `root` | `md3e-ChipSet-root` | The existing actual Base UI Toolbar root containing the authored chips. |

Export: `chipSetTokens`.

| Key                    | CSS custom property                         | Target, state or fallback                                           |
| ---------------------- | ------------------------------------------- | ------------------------------------------------------------------- |
| `columnGap`            | `--md-comp-chip-set-column-gap`             | Flex column gap, 8px.                                               |
| `rowGap`               | `--md-comp-chip-set-row-gap`                | Flex row gap, 16px; also the main-axis gap in vertical orientation. |
| `paddingBlock`         | `--md-comp-chip-set-padding-block`          | Block-axis padding, 8px.                                            |
| `focusIndicatorColor`  | `--md-comp-chip-set-focus-indicator-color`  | Toolbar root keyboard-focus outline, system secondary color.        |
| `focusIndicatorWidth`  | `--md-comp-chip-set-focus-indicator-width`  | Toolbar root focus outline width, 3px.                              |
| `focusIndicatorOffset` | `--md-comp-chip-set-focus-indicator-offset` | Toolbar root focus outline offset, 3px.                             |

## Toolbar

Export: `toolbarClasses`. [Authoritative slot and class contract](slots/toolbar.md).

| Key                 | Stable class                     | Target, state or fallback                                                        |
| ------------------- | -------------------------------- | -------------------------------------------------------------------------------- |
| `root`              | `md3e-Toolbar-root`              | Existing outer placement/token scope; the usual native migration and ref target. |
| `controls`          | `md3e-Toolbar-controls`          | Actual Base UI Toolbar root, or named group for passive keyboard behavior.       |
| `surface`           | `md3e-Toolbar-surface`           | Existing main action surface.                                                    |
| `leading`           | `md3e-Toolbar-leading`           | Leading content; also contains children when primaryAction is present.           |
| `middle`            | `md3e-Toolbar-middle`            | Children region, only without primaryAction and when children are provided.      |
| `primaryAction`     | `md3e-Toolbar-primaryAction`     | Persistent embedded action wrapper, only with primaryAction.                     |
| `trailing`          | `md3e-Toolbar-trailing`          | Trailing content wrapper, only when provided.                                    |
| `fab`               | `md3e-Toolbar-fab`               | Existing separate persistent FAB wrapper, only with a FAB.                       |
| `docked`            | `md3e-Toolbar-docked`            | Normalized variant.                                                              |
| `floating`          | `md3e-Toolbar-floating`          | Normalized variant.                                                              |
| `standard`          | `md3e-Toolbar-standard`          | Color-role scheme.                                                               |
| `vibrant`           | `md3e-Toolbar-vibrant`           | Color-role scheme.                                                               |
| `horizontal`        | `md3e-Toolbar-horizontal`        | Normalized orientation; vertical remains floating-only.                          |
| `vertical`          | `md3e-Toolbar-vertical`          | Normalized orientation; vertical remains floating-only.                          |
| `static`            | `md3e-Toolbar-static`            | Native positioning mode.                                                         |
| `sticky`            | `md3e-Toolbar-sticky`            | Native positioning mode.                                                         |
| `fixed`             | `md3e-Toolbar-fixed`             | Native positioning mode.                                                         |
| `absolute`          | `md3e-Toolbar-absolute`          | Native positioning mode.                                                         |
| `placementTop`      | `md3e-Toolbar-placementTop`      | Logical panel placement.                                                         |
| `placementBottom`   | `md3e-Toolbar-placementBottom`   | Logical panel placement.                                                         |
| `placementStart`    | `md3e-Toolbar-placementStart`    | Logical panel placement.                                                         |
| `placementEnd`      | `md3e-Toolbar-placementEnd`      | Logical panel placement.                                                         |
| `alignStart`        | `md3e-Toolbar-alignStart`        | Normalized alignment.                                                            |
| `alignCenter`       | `md3e-Toolbar-alignCenter`       | Normalized alignment.                                                            |
| `alignEnd`          | `md3e-Toolbar-alignEnd`          | Normalized alignment.                                                            |
| `alignSpaceBetween` | `md3e-Toolbar-alignSpaceBetween` | Normalized alignment.                                                            |
| `alignResponsive`   | `md3e-Toolbar-alignResponsive`   | Normalized alignment.                                                            |
| `fullWidth`         | `md3e-Toolbar-fullWidth`         | Full-width docked layout only.                                                   |
| `square`            | `md3e-Toolbar-square`            | Docked shape and optional dense geometry.                                        |
| `rounded`           | `md3e-Toolbar-rounded`           | Docked shape and optional dense geometry.                                        |
| `dense`             | `md3e-Toolbar-dense`             | Docked shape and optional dense geometry.                                        |
| `elevation0`        | `md3e-Toolbar-elevation0`        | Normalized floating elevation; docked is level 0.                                |
| `elevation1`        | `md3e-Toolbar-elevation1`        | Normalized floating elevation; docked is level 0.                                |
| `elevation2`        | `md3e-Toolbar-elevation2`        | Normalized floating elevation; docked is level 0.                                |
| `elevation3`        | `md3e-Toolbar-elevation3`        | Normalized floating elevation; docked is level 0.                                |
| `withPrimary`       | `md3e-Toolbar-withPrimary`       | A persistent embedded primary action or separate FAB is present.                 |
| `withFab`           | `md3e-Toolbar-withFab`           | A persistent embedded primary action or separate FAB is present.                 |
| `fabPositionStart`  | `md3e-Toolbar-fabPositionStart`  | Logical placement, emitted only with a separate FAB.                             |
| `fabPositionEnd`    | `md3e-Toolbar-fabPositionEnd`    | Logical placement, emitted only with a separate FAB.                             |

Export: `toolbarTokens`.

| Key                        | CSS custom property                            | Target, state or fallback                                                                                               |
| -------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `containerColor`           | `--md-comp-toolbar-container-color`            | `container-color` — Main surface: surfaceContainer standard, primaryContainer vibrant.                                  |
| `contentColor`             | `--md-comp-toolbar-content-color`              | `content-color` — Inherited/control content: primary standard, onPrimaryContainer vibrant.                              |
| `selectedContainerColor`   | `--md-comp-toolbar-selected-container-color`   | `selected-container-color` — Selected tonal control: secondaryContainer standard, surfaceContainer vibrant.             |
| `selectedContentColor`     | `--md-comp-toolbar-selected-content-color`     | `selected-content-color` — Selected tonal content: onSecondaryContainer standard, onSurface vibrant.                    |
| `fabContainerColor`        | `--md-comp-toolbar-fab-container-color`        | `fab-container-color` — Enabled adjacent FAB: secondaryContainer standard, tertiaryContainer vibrant.                   |
| `fabContentColor`          | `--md-comp-toolbar-fab-content-color`          | `fab-content-color` — Enabled adjacent FAB: onSecondaryContainer standard, onTertiaryContainer vibrant.                 |
| `containerSize`            | `--md-comp-toolbar-container-size`             | `container-size` — Surface cross-axis size: 64px normally, 48px dense; padding preserves existing 48px control targets. |
| `dockedContainerPadding`   | `--md-comp-toolbar-docked-container-padding`   | `docked-container-padding` — Docked inline padding, 16px.                                                               |
| `floatingContainerPadding` | `--md-comp-toolbar-floating-container-padding` | `floating-container-padding` — Floating inline padding; both axes vertically, 8px.                                      |
| `itemSpacing`              | `--md-comp-toolbar-item-spacing`               | `item-spacing` — Surface/region spacing, 4px; general fallback for docked region/wrap spacing.                          |
| `dockedItemSpacing`        | `--md-comp-toolbar-docked-item-spacing`        | `docked-item-spacing` — Docked region/wrap spacing: this token, then itemSpacing, then 8px.                             |
| `externalMargin`           | `--md-comp-toolbar-external-margin`            | `external-margin` — Floating outer margin and available-size bounds, 16px horizontal or 24px vertical.                  |
| `verticalExternalMargin`   | `--md-comp-toolbar-vertical-external-margin`   | `vertical-external-margin` — Vertical floating margin: this token, then externalMargin, then 24px.                      |
| `floatingFabBetweenSpace`  | `--md-comp-toolbar-floating-fab-between-space` | `floating-fab-between-space` — Expanded controls/FAB gap, 8px; collapse removes the absent region's gap.                |
| `dockedContainerShape`     | `--md-comp-toolbar-docked-container-shape`     | `docked-container-shape` — Docked surface corners: 0px square, large/16px rounded.                                      |
| `floatingContainerShape`   | `--md-comp-toolbar-floating-container-shape`   | `floating-container-shape` — Floating surface corners, full/9999px.                                                     |
| `containerShadow`          | `--md-comp-toolbar-container-shadow`           | `container-shadow` — Surface shadow at every elevation: none docked/level 0; shared level 1–3 shadows floating.         |

## ToolbarOverflow

Export: `toolbarOverflowClasses`. [Authoritative slot and class contract](slots/toolbar-overflow.md).

| Key                 | Stable class                             | Target, state or fallback                                                             |
| ------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------- |
| `root`              | `md3e-ToolbarOverflow-root`              | Existing available-space root; native/ref migration target.                           |
| `action`            | `md3e-ToolbarOverflow-action`            | Each existing measured control wrapper, including retained hidden controls.           |
| `triggerContainer`  | `md3e-ToolbarOverflow-triggerContainer`  | Existing reserved overflow-button wrapper, inert when no actions overflow.            |
| `trigger`           | `md3e-ToolbarOverflow-trigger`           | Actual standard IconButton native button, still composed with Menu/Base UI.           |
| `icon`              | `md3e-ToolbarOverflow-icon`              | Existing default decorative more-icon host; only when the own icon prop is undefined. |
| `menuItemContainer` | `md3e-ToolbarOverflow-menuItemContainer` | Existing presentation wrapper around each authored overflow menuItem.                 |
| `portal`            | `md3e-ToolbarOverflow-portal`            | Menu's actual root/portal host.                                                       |
| `backdrop`          | `md3e-ToolbarOverflow-backdrop`          | Optional actual Menu backdrop when configured.                                        |
| `positioner`        | `md3e-ToolbarOverflow-positioner`        | Existing Menu anchor/collision positioner.                                            |
| `paper`             | `md3e-ToolbarOverflow-paper`             | Actual Menu popup/menu host, shared with list.                                        |
| `list`              | `md3e-ToolbarOverflow-list`              | The same actual Menu popup/menu host, not a nested list.                              |
| `horizontal`        | `md3e-ToolbarOverflow-horizontal`        | Root when inherited orientation normalizes to horizontal.                             |
| `vertical`          | `md3e-ToolbarOverflow-vertical`          | Root when inherited orientation normalizes to vertical.                               |
| `overflowed`        | `md3e-ToolbarOverflow-overflowed`        | Measured action wrapper when its representation is in the overflow menu.              |
| `empty`             | `md3e-ToolbarOverflow-empty`             | Trigger container when no actions overflow; existing inert behavior is retained.      |

Export: `toolbarOverflowTokens`.

| Key                          | CSS custom property                                         | Target, state or fallback                                               |
| ---------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| `itemSpacing`                | `--md-comp-toolbar-overflow-item-spacing`                   | Root gap in both orientations; inherited private Toolbar gap, then 4px. |
| `verticalActionMinBlockSize` | `--md-comp-toolbar-overflow-vertical-action-min-block-size` | Vertical measured action minimum block size, 48px.                      |

## DateField

Export: `dateFieldClasses`. [Authoritative slot and class contract](slots/date-field.md).

| Key           | Stable class                 | Target, state or fallback                                                                   |
| ------------- | ---------------------------- | ------------------------------------------------------------------------------------------- |
| `root`        | `md3e-DateField-root`        | Existing outer DateEntry scope, including its text field and hidden canonical form value    |
| `textField`   | `md3e-DateField-textField`   | Actual field component with owned value, mask, validation and refs                          |
| `clearButton` | `md3e-DateField-clearButton` | Existing native clear button, when clearable and neither disabled nor readOnly              |
| `clearIcon`   | `md3e-DateField-clearIcon`   | Existing clear glyph; hidden from assistive technology                                      |
| `fullWidth`   | `md3e-DateField-fullWidth`   | Outer root when DateField's own `fullWidth` is true; does not track a nested field override |

## DateRangeField

Export: `dateRangeFieldClasses`. [Authoritative slot and class contract](slots/date-range-field.md).

| Key           | Stable class                      | Target, state or fallback                                                               |
| ------------- | --------------------------------- | --------------------------------------------------------------------------------------- |
| `root`        | `md3e-DateRangeField-root`        | Existing shared DateEntry scope around the text field(s) and canonical hidden values    |
| `textField`   | `md3e-DateRangeField-textField`   | One logical field in single-input mode, two in multi-input mode                         |
| `clearButton` | `md3e-DateRangeField-clearButton` | Existing button that clears the entire range, when clearable and editable               |
| `clearIcon`   | `md3e-DateRangeField-clearIcon`   | Existing decorative clear glyph                                                         |
| `fullWidth`   | `md3e-DateRangeField-fullWidth`   | Outer root when the own `fullWidth` prop is true, independent of nested field overrides |

Export: `dateRangeFieldTokens`.

| Key        | CSS custom property                    | Target, state or fallback                                                                            |
| ---------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `fieldGap` | `--md-comp-date-range-field-field-gap` | Outer native root's flex gap; `16px` fallback, visibly separating the two fields in multi-input mode |

## DatePicker

Export: `datePickerClasses`. [Authoritative slot and class contract](slots/date-picker.md).

| Key                | Stable class                       | Target, state or fallback                                                                              |
| ------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `root`             | `md3e-DatePicker-root`             | Same existing outer DateEntry scope; both aliases are present.                                         |
| `field`            | `md3e-DatePicker-field`            | Same existing outer DateEntry scope; both aliases are present.                                         |
| `textField`        | `md3e-DatePicker-textField`        | Every actual TextField root, including the modal input view.                                           |
| `clearButton`      | `md3e-DatePicker-clearButton`      | Existing field clear button / decorative SVG, when available.                                          |
| `clearIcon`        | `md3e-DatePicker-clearIcon`        | Existing field clear button / decorative SVG, when available.                                          |
| `openPickerButton` | `md3e-DatePicker-openPickerButton` | Existing opener native button / decorative SVG.                                                        |
| `openPickerIcon`   | `md3e-DatePicker-openPickerIcon`   | Existing opener native button / decorative SVG.                                                        |
| `popper`           | `md3e-DatePicker-popper`           | Active docked positioner / modal portal-root div.                                                      |
| `dialog`           | `md3e-DatePicker-dialog`           | Active docked positioner / modal portal-root div.                                                      |
| `layout`           | `md3e-DatePicker-layout`           | Actual active popup paper, not an extra wrapper.                                                       |
| `desktopPaper`     | `md3e-DatePicker-desktopPaper`     | Same active paper as layout, according to resolved presentation.                                       |
| `mobilePaper`      | `md3e-DatePicker-mobilePaper`      | Same active paper as layout, according to resolved presentation.                                       |
| `toolbar`          | `md3e-DatePicker-toolbar`          | Modal header.                                                                                          |
| `toolbarLabel`     | `md3e-DatePicker-toolbarLabel`     | Existing modal title, headline row and headline text; CSS-only parts, not replacement slots.           |
| `headlineRow`      | `md3e-DatePicker-headlineRow`      | Existing modal title, headline row and headline text; CSS-only parts, not replacement slots.           |
| `headline`         | `md3e-DatePicker-headline`         | Existing modal title, headline row and headline text; CSS-only parts, not replacement slots.           |
| `switchModeButton` | `md3e-DatePicker-switchModeButton` | Modal mode-switch native button / decorative SVG.                                                      |
| `switchModeIcon`   | `md3e-DatePicker-switchModeIcon`   | Modal mode-switch native button / decorative SVG.                                                      |
| `content`          | `md3e-DatePicker-content`          | Scroll/focus body / modal input-view wrapper, retaining native hidden/inert semantics.                 |
| `inputView`        | `md3e-DatePicker-inputView`        | Scroll/focus body / modal input-view wrapper, retaining native hidden/inert semantics.                 |
| `actionBar`        | `md3e-DatePicker-actionBar`        | Existing action row / its optional Clear Button root; clearAction is CSS-only.                         |
| `clearAction`      | `md3e-DatePicker-clearAction`      | Existing action row / its optional Clear Button root; clearAction is CSS-only.                         |
| `calendarRoot`     | `md3e-DatePicker-calendarRoot`     | Embedded Calendar native root, alongside Calendar's own classes.                                       |
| `fullWidth`        | `md3e-DatePicker-fullWidth`        | Outer entry only when DatePicker's own fullWidth is true; nested TextField overrides do not select it. |
| `modal`            | `md3e-DatePicker-modal`            | Active paper's resolved presentation, not merely the requested variant.                                |
| `docked`           | `md3e-DatePicker-docked`           | Active paper's resolved presentation, not merely the requested variant.                                |
| `calendarMode`     | `md3e-DatePicker-calendarMode`     | Active paper's resolved mode.                                                                          |
| `inputMode`        | `md3e-DatePicker-inputMode`        | Active paper's resolved mode.                                                                          |
| `fullScreen`       | `md3e-DatePicker-fullScreen`       | Paper when resolved fullscreen / calendar week numbers / explicit reduceAnimations applies.            |
| `weekNumbers`      | `md3e-DatePicker-weekNumbers`      | Paper when resolved fullscreen / calendar week numbers / explicit reduceAnimations applies.            |
| `reduceAnimations` | `md3e-DatePicker-reduceAnimations` | Paper when resolved fullscreen / calendar week numbers / explicit reduceAnimations applies.            |

Export: `datePickerTokens`.

| Key                 | CSS custom property                         | Target, state or fallback                                                                                                                            |
| ------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`    | `--md-comp-date-picker-container-color`     | Active paper; legacy --md-date-picker-container-color, then surfaceContainerHigh.                                                                    |
| `color`             | `--md-comp-date-picker-color`               | Paper foreground; onSurface.                                                                                                                         |
| `containerShape`    | `--md-comp-date-picker-container-shape`     | Paper corners; legacy --md-date-picker-container-shape, then system extra-large / 28px; fullscreen retains its zero-corner layout.                   |
| `containerWidth`    | `--md-comp-date-picker-container-width`     | Paper width; legacy --md-date-picker-container-width, then 360px, or 408px for calendar mode with week numbers. Fullscreen remains viewport-filling. |
| `toolbarMinHeight`  | `--md-comp-date-picker-toolbar-min-height`  | Modal header; legacy --md-date-picker-header-height, then 120px.                                                                                     |
| `toolbarPadding`    | `--md-comp-date-picker-toolbar-padding`     | Modal header; 16px 24px 12px.                                                                                                                        |
| `headlineColor`     | `--md-comp-date-picker-headline-color`      | Modal headline; general picker color, then legacy --md-date-picker-headline-color / onSurface.                                                       |
| `labelColor`        | `--md-comp-date-picker-label-color`         | Modal title; general picker color, then onSurfaceVariant.                                                                                            |
| `headlineGap`       | `--md-comp-date-picker-headline-gap`        | Existing headline row; 8px / 48px.                                                                                                                   |
| `headlineMinHeight` | `--md-comp-date-picker-headline-min-height` | Existing headline row; 8px / 48px.                                                                                                                   |
| `inputPadding`      | `--md-comp-date-picker-input-padding`       | Modal input-view wrapper; 24px.                                                                                                                      |
| `actionGap`         | `--md-comp-date-picker-action-gap`          | Existing action row; 8px / 8px 12px 12px.                                                                                                            |
| `actionPadding`     | `--md-comp-date-picker-action-padding`      | Existing action row; 8px / 8px 12px 12px.                                                                                                            |

## DateRangePicker

Export: `dateRangePickerClasses`. [Authoritative slot and class contract](slots/date-range-picker.md).

| Key                    | Stable class                                | Target, state or fallback                                                                               |
| ---------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `root`                 | `md3e-DateRangePicker-root`                 | Same outer DateEntry scope; both aliases are present.                                                   |
| `field`                | `md3e-DateRangePicker-field`                | Same outer DateEntry scope; both aliases are present.                                                   |
| `textField`            | `md3e-DateRangePicker-textField`            | Every actual TextField root, including both modal input-mode fields.                                    |
| `clearButton`          | `md3e-DateRangePicker-clearButton`          | Existing range-clearing native button / decorative SVG when editable and clearable.                     |
| `clearIcon`            | `md3e-DateRangePicker-clearIcon`            | Existing range-clearing native button / decorative SVG when editable and clearable.                     |
| `openPickerButton`     | `md3e-DateRangePicker-openPickerButton`     | Existing opener native button / decorative SVG.                                                         |
| `openPickerIcon`       | `md3e-DateRangePicker-openPickerIcon`       | Existing opener native button / decorative SVG.                                                         |
| `popper`               | `md3e-DateRangePicker-popper`               | Active docked positioner / modal portal-root div.                                                       |
| `dialog`               | `md3e-DateRangePicker-dialog`               | Active docked positioner / modal portal-root div.                                                       |
| `layout`               | `md3e-DateRangePicker-layout`               | Same active paper; layout plus the resolved desktop/mobile alias, never another wrapper.                |
| `desktopPaper`         | `md3e-DateRangePicker-desktopPaper`         | Same active paper; layout plus the resolved desktop/mobile alias, never another wrapper.                |
| `mobilePaper`          | `md3e-DateRangePicker-mobilePaper`          | Same active paper; layout plus the resolved desktop/mobile alias, never another wrapper.                |
| `toolbar`              | `md3e-DateRangePicker-toolbar`              | Existing modal header.                                                                                  |
| `toolbarLabel`         | `md3e-DateRangePicker-toolbarLabel`         | Existing modal title, endpoint-headline row and headline text; CSS-only parts, not replacement slots.   |
| `headlineRow`          | `md3e-DateRangePicker-headlineRow`          | Existing modal title, endpoint-headline row and headline text; CSS-only parts, not replacement slots.   |
| `headline`             | `md3e-DateRangePicker-headline`             | Existing modal title, endpoint-headline row and headline text; CSS-only parts, not replacement slots.   |
| `switchModeButton`     | `md3e-DateRangePicker-switchModeButton`     | Existing modal mode-switch native button / decorative SVG.                                              |
| `switchModeIcon`       | `md3e-DateRangePicker-switchModeIcon`       | Existing modal mode-switch native button / decorative SVG.                                              |
| `content`              | `md3e-DateRangePicker-content`              | Existing scroll/focus body / modal input wrapper; hidden/inert semantics remain.                        |
| `inputView`            | `md3e-DateRangePicker-inputView`            | Existing scroll/focus body / modal input wrapper; hidden/inert semantics remain.                        |
| `actionBar`            | `md3e-DateRangePicker-actionBar`            | Existing action row / optional Clear Button root; clearAction is CSS-only.                              |
| `clearAction`          | `md3e-DateRangePicker-clearAction`          | Existing action row / optional Clear Button root; clearAction is CSS-only.                              |
| `monthNavigation`      | `md3e-DateRangePicker-monthNavigation`      | Existing modal month-window navigation row, only while calendar mode is active.                         |
| `previousMonthsButton` | `md3e-DateRangePicker-previousMonthsButton` | Existing previous/next three-month-window native buttons.                                               |
| `nextMonthsButton`     | `md3e-DateRangePicker-nextMonthsButton`     | Existing previous/next three-month-window native buttons.                                               |
| `previousMonthsIcon`   | `md3e-DateRangePicker-previousMonthsIcon`   | Their existing decorative SVGs, mirrored in RTL.                                                        |
| `nextMonthsIcon`       | `md3e-DateRangePicker-nextMonthsIcon`       | Their existing decorative SVGs, mirrored in RTL.                                                        |
| `calendarRoot`         | `md3e-DateRangePicker-calendarRoot`         | Embedded RangeCalendar native root / every actual semantic day button, alongside their owner's classes. |
| `day`                  | `md3e-DateRangePicker-day`                  | Embedded RangeCalendar native root / every actual semantic day button, alongside their owner's classes. |
| `fullWidth`            | `md3e-DateRangePicker-fullWidth`            | Outer entry only when this picker's own fullWidth is true, not a nested TextField override.             |
| `modal`                | `md3e-DateRangePicker-modal`                | Active paper's resolved presentation, not only its requested variant.                                   |
| `docked`               | `md3e-DateRangePicker-docked`               | Active paper's resolved presentation, not only its requested variant.                                   |
| `calendarMode`         | `md3e-DateRangePicker-calendarMode`         | Active paper's resolved mode.                                                                           |
| `inputMode`            | `md3e-DateRangePicker-inputMode`            | Active paper's resolved mode.                                                                           |
| `fullScreen`           | `md3e-DateRangePicker-fullScreen`           | Paper when resolved fullscreen / week numbers / explicit reduceAnimations applies.                      |
| `weekNumbers`          | `md3e-DateRangePicker-weekNumbers`          | Paper when resolved fullscreen / week numbers / explicit reduceAnimations applies.                      |
| `reduceAnimations`     | `md3e-DateRangePicker-reduceAnimations`     | Paper when resolved fullscreen / week numbers / explicit reduceAnimations applies.                      |

Export: `dateRangePickerTokens`.

| Key                            | CSS custom property                                           | Target, state or fallback                                                                                                                                                                                      |
| ------------------------------ | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`               | `--md-comp-date-range-picker-container-color`                 | Paper: legacy --md-date-picker-container-color, then surfaceContainerHigh.                                                                                                                                     |
| `color`                        | `--md-comp-date-range-picker-color`                           | Paper foreground: onSurface; also a general title/headline color fallback.                                                                                                                                     |
| `containerShape`               | `--md-comp-date-range-picker-container-shape`                 | Paper: legacy --md-date-picker-container-shape, then extra-large / 28px; fullscreen retains zero corners.                                                                                                      |
| `containerWidth`               | `--md-comp-date-range-picker-container-width`                 | Modal/input paper: legacy --md-date-picker-container-width, then 360px; calendar mode with week numbers 408px. Docked range: fit-content inline size / max-content width. Fullscreen remains viewport-filling. |
| `toolbarMinHeight`             | `--md-comp-date-range-picker-toolbar-min-height`              | Modal header: legacy --md-date-picker-header-height, then 120px.                                                                                                                                               |
| `toolbarPadding`               | `--md-comp-date-range-picker-toolbar-padding`                 | Modal header: 16px 24px 12px.                                                                                                                                                                                  |
| `headlineColor`                | `--md-comp-date-range-picker-headline-color`                  | Headline: general picker color, then legacy --md-date-picker-headline-color / onSurface.                                                                                                                       |
| `labelColor`                   | `--md-comp-date-range-picker-label-color`                     | Title: general picker color, then onSurfaceVariant.                                                                                                                                                            |
| `headlineGap`                  | `--md-comp-date-range-picker-headline-gap`                    | Headline row: 8px / 48px.                                                                                                                                                                                      |
| `headlineMinHeight`            | `--md-comp-date-range-picker-headline-min-height`             | Headline row: 8px / 48px.                                                                                                                                                                                      |
| `inputPadding`                 | `--md-comp-date-range-picker-input-padding`                   | Modal input wrapper: 24px.                                                                                                                                                                                     |
| `actionGap`                    | `--md-comp-date-range-picker-action-gap`                      | Existing action row: 8px / 8px 12px 12px.                                                                                                                                                                      |
| `actionPadding`                | `--md-comp-date-range-picker-action-padding`                  | Existing action row: 8px / 8px 12px 12px.                                                                                                                                                                      |
| `monthNavigationPaddingInline` | `--md-comp-date-range-picker-month-navigation-padding-inline` | Modal month-window row: 12px.                                                                                                                                                                                  |
| `fieldGap`                     | `--md-comp-date-range-picker-field-gap`                       | Actual outer entry and private modal input entry: 16px; visible only with multiple fields.                                                                                                                     |

## Timeline

Export: `timelineClasses`. [Authoritative slot and class contract](slots/timeline.md).

| Key                        | Stable class                             | Target, state or fallback                                                 |
| -------------------------- | ---------------------------------------- | ------------------------------------------------------------------------- |
| `root`                     | `md3e-Timeline-root`                     | Actual ul root                                                            |
| `positionRight`            | `md3e-Timeline-positionRight`            | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionLeft`             | `md3e-Timeline-positionLeft`             | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionAlternate`        | `md3e-Timeline-positionAlternate`        | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionAlternateReverse` | `md3e-Timeline-positionAlternateReverse` | Root for explicit position prop; inherited item layout remains CSS-driven |

Export: `timelineTokens`.

| Key       | CSS custom property          | Target, state or fallback |
| --------- | ---------------------------- | ------------------------- |
| `padding` | `--md-comp-timeline-padding` | 6px 16px root padding     |

## TimelineItem

Export: `timelineItemClasses`. [Authoritative slot and class contract](slots/timeline-item.md).

| Key                        | Stable class                                 | Target, state or fallback                                                 |
| -------------------------- | -------------------------------------------- | ------------------------------------------------------------------------- |
| `root`                     | `md3e-TimelineItem-root`                     | Actual li root                                                            |
| `positionRight`            | `md3e-TimelineItem-positionRight`            | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionLeft`             | `md3e-TimelineItem-positionLeft`             | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionAlternate`        | `md3e-TimelineItem-positionAlternate`        | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionAlternateReverse` | `md3e-TimelineItem-positionAlternateReverse` | Root for explicit position prop; inherited item layout remains CSS-driven |

Export: `timelineItemTokens`.

| Key         | CSS custom property                  | Target, state or fallback |
| ----------- | ------------------------------------ | ------------------------- |
| `minHeight` | `--md-comp-timeline-item-min-height` | 70px minimum item height  |

## TimelineSeparator

Export: `timelineSeparatorClasses`. [Authoritative slot and class contract](slots/timeline-separator.md).

| Key    | Stable class                  | Target, state or fallback |
| ------ | ----------------------------- | ------------------------- |
| `root` | `md3e-TimelineSeparator-root` | Actual div root           |

Export: `timelineSeparatorTokens`.

| Key   | CSS custom property                | Target, state or fallback |
| ----- | ---------------------------------- | ------------------------- |
| `gap` | `--md-comp-timeline-separator-gap` | 0px between axis pieces   |

## TimelineConnector

Export: `timelineConnectorClasses`. [Authoritative slot and class contract](slots/timeline-connector.md).

| Key    | Stable class                  | Target, state or fallback |
| ------ | ----------------------------- | ------------------------- |
| `root` | `md3e-TimelineConnector-root` | Actual span root          |

Export: `timelineConnectorTokens`.

| Key         | CSS custom property                      | Target, state or fallback |
| ----------- | ---------------------------------------- | ------------------------- |
| `color`     | `--md-comp-timeline-connector-color`     | outlineVariant axis color |
| `thickness` | `--md-comp-timeline-connector-thickness` | 2px axis width            |

## TimelineDot

Export: `timelineDotClasses`. [Authoritative slot and class contract](slots/timeline-dot.md).

| Key                 | Stable class                         | Target, state or fallback                    |
| ------------------- | ------------------------------------ | -------------------------------------------- |
| `root`              | `md3e-TimelineDot-root`              | Actual span root                             |
| `filled`            | `md3e-TimelineDot-filled`            | Dot root for the corresponding variant/color |
| `outlined`          | `md3e-TimelineDot-outlined`          | Dot root for the corresponding variant/color |
| `filledGrey`        | `md3e-TimelineDot-filledGrey`        | Dot root for the corresponding variant/color |
| `filledPrimary`     | `md3e-TimelineDot-filledPrimary`     | Dot root for the corresponding variant/color |
| `filledSecondary`   | `md3e-TimelineDot-filledSecondary`   | Dot root for the corresponding variant/color |
| `outlinedGrey`      | `md3e-TimelineDot-outlinedGrey`      | Dot root for the corresponding variant/color |
| `outlinedPrimary`   | `md3e-TimelineDot-outlinedPrimary`   | Dot root for the corresponding variant/color |
| `outlinedSecondary` | `md3e-TimelineDot-outlinedSecondary` | Dot root for the corresponding variant/color |
| `colorGrey`         | `md3e-TimelineDot-colorGrey`         | Dot root for the corresponding color         |
| `colorInherit`      | `md3e-TimelineDot-colorInherit`      | Dot root for the corresponding color         |
| `colorPrimary`      | `md3e-TimelineDot-colorPrimary`      | Dot root for the corresponding color         |
| `colorSecondary`    | `md3e-TimelineDot-colorSecondary`    | Dot root for the corresponding color         |
| `colorError`        | `md3e-TimelineDot-colorError`        | Dot root for the corresponding color         |
| `colorInfo`         | `md3e-TimelineDot-colorInfo`         | Dot root for the corresponding color         |
| `colorSuccess`      | `md3e-TimelineDot-colorSuccess`      | Dot root for the corresponding color         |
| `colorWarning`      | `md3e-TimelineDot-colorWarning`      | Dot root for the corresponding color         |

Export: `timelineDotTokens`.

| Key               | CSS custom property                       | Target, state or fallback                                                 |
| ----------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| `size`            | `--md-comp-timeline-dot-size`             | 12px minimum diameter including the border                                |
| `padding`         | `--md-comp-timeline-dot-padding`          | 4px interior padding; the larger content axis increases circular diameter |
| `borderWidth`     | `--md-comp-timeline-dot-border-width`     | 2px dot border                                                            |
| `blockMargin`     | `--md-comp-timeline-dot-block-margin`     | 11px space above and below dot                                            |
| `backgroundColor` | `--md-comp-timeline-dot-background-color` | Filled background; color-specific theme role; transparent when outlined   |
| `color`           | `--md-comp-timeline-dot-color`            | Paired on-color when filled; color-specific role when outlined            |
| `borderColor`     | `--md-comp-timeline-dot-border-color`     | Transparent when filled; color-specific role when outlined                |
| `shadow`          | `--md-comp-timeline-dot-shadow`           | none; optional marker elevation                                           |

## TimelineContent

Export: `timelineContentClasses`. [Authoritative slot and class contract](slots/timeline-content.md).

| Key            | Stable class                        | Target, state or fallback   |
| -------------- | ----------------------------------- | --------------------------- |
| `root`         | `md3e-TimelineContent-root`         | Actual div root             |
| `gutterBottom` | `md3e-TimelineContent-gutterBottom` | Root when gutterBottom=true |
| `paragraph`    | `md3e-TimelineContent-paragraph`    | Root when paragraph=true    |

Export: `timelineContentTokens`.

| Key                | CSS custom property                            | Target, state or fallback                                          |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------------ |
| `padding`          | `--md-comp-timeline-content-padding`           | 6px 16px content padding, also reserved on an absent opposite side |
| `color`            | `--md-comp-timeline-content-color`             | onSurface text; explicit Typography color wins                     |
| `textAlign`        | `--md-comp-timeline-content-text-align`        | inherited positional alignment; explicit align wins                |
| `gutterBottom`     | `--md-comp-timeline-content-gutter-bottom`     | 0.35em when gutterBottom=true                                      |
| `paragraphSpacing` | `--md-comp-timeline-content-paragraph-spacing` | 16px when paragraph=true                                           |

## TimelineOppositeContent

Export: `timelineOppositeContentClasses`. [Authoritative slot and class contract](slots/timeline-opposite-content.md).

| Key            | Stable class                                | Target, state or fallback   |
| -------------- | ------------------------------------------- | --------------------------- |
| `root`         | `md3e-TimelineOppositeContent-root`         | Actual div root             |
| `gutterBottom` | `md3e-TimelineOppositeContent-gutterBottom` | Root when gutterBottom=true |
| `paragraph`    | `md3e-TimelineOppositeContent-paragraph`    | Root when paragraph=true    |

Export: `timelineOppositeContentTokens`.

| Key                | CSS custom property                                     | Target, state or fallback                                      |
| ------------------ | ------------------------------------------------------- | -------------------------------------------------------------- |
| `padding`          | `--md-comp-timeline-opposite-content-padding`           | TimelineContent padding, then 6px 16px; shared column geometry |
| `color`            | `--md-comp-timeline-opposite-content-color`             | onSurfaceVariant text; explicit Typography color wins          |
| `textAlign`        | `--md-comp-timeline-opposite-content-text-align`        | opposite positional alignment; explicit align wins             |
| `gutterBottom`     | `--md-comp-timeline-opposite-content-gutter-bottom`     | 0.35em when gutterBottom=true                                  |
| `paragraphSpacing` | `--md-comp-timeline-opposite-content-paragraph-spacing` | 16px when paragraph=true                                       |

## Accordion

Export: `accordionClasses`. [Authoritative slot and class contract](slots/accordion.md).

| Key          | Stable class                | Target, state or fallback           |
| ------------ | --------------------------- | ----------------------------------- |
| `root`       | `md3e-Accordion-root`       | Grouping root                       |
| `heading`    | `md3e-Accordion-heading`    | Heading containing Summary          |
| `transition` | `md3e-Accordion-transition` | Measured transitioning panel        |
| `region`     | `md3e-Accordion-region`     | Named content region                |
| `expanded`   | `md3e-Accordion-expanded`   | Expanded root                       |
| `disabled`   | `md3e-Accordion-disabled`   | Disabled root                       |
| `gutters`    | `md3e-Accordion-gutters`    | Root with expansion spacing enabled |
| `rounded`    | `md3e-Accordion-rounded`    | Root without square corners         |

Export: `accordionTokens`.

| Key                | CSS custom property                     | Target, state or fallback                                           |
| ------------------ | --------------------------------------- | ------------------------------------------------------------------- |
| `containerColor`   | `--md-comp-accordion-container-color`   | Root background; surface-container-low                              |
| `contentColor`     | `--md-comp-accordion-content-color`     | Root foreground; on-surface                                         |
| `shape`            | `--md-comp-accordion-shape`             | Outside group/expanded radius; medium system corner                 |
| `expandedSpacing`  | `--md-comp-accordion-expanded-spacing`  | Expanded block margin; 16px, disabled by disableGutters             |
| `dividerColor`     | `--md-comp-accordion-divider-color`     | Outlined perimeter and Actions divider; outline-variant             |
| `heightTransition` | `--md-comp-accordion-height-transition` | Measured panel/header/gutters timing; default spatial spring        |
| `boxShadow`        | `--md-comp-accordion-box-shadow`        | Elevation surface shadow; selected MD3 elevation, none for outlined |

## AccordionSummary

Export: `accordionSummaryClasses`. [Authoritative slot and class contract](slots/accordion-summary.md).

| Key                 | Stable class                              | Target, state or fallback            |
| ------------------- | ----------------------------------------- | ------------------------------------ |
| `root`              | `md3e-AccordionSummary-root`              | Disclosure button                    |
| `content`           | `md3e-AccordionSummary-content`           | Summary label                        |
| `expandIconWrapper` | `md3e-AccordionSummary-expandIconWrapper` | Decorative icon wrapper              |
| `expanded`          | `md3e-AccordionSummary-expanded`          | Expanded summary and icon wrapper    |
| `disabled`          | `md3e-AccordionSummary-disabled`          | Disabled button                      |
| `gutters`           | `md3e-AccordionSummary-gutters`           | Summary with expanded height enabled |

Export: `accordionSummaryTokens`.

| Key                 | CSS custom property                               | Target, state or fallback                             |
| ------------------- | ------------------------------------------------- | ----------------------------------------------------- |
| `minHeight`         | `--md-comp-accordion-summary-min-height`          | Collapsed/header minimum; 48px                        |
| `expandedMinHeight` | `--md-comp-accordion-summary-expanded-min-height` | Expanded minimum; 64px, minHeight when disableGutters |
| `paddingInline`     | `--md-comp-accordion-summary-padding-inline`      | Button inline padding; 24px                           |
| `gap`               | `--md-comp-accordion-summary-gap`                 | Label/icon gap; 8px                                   |
| `iconSize`          | `--md-comp-accordion-summary-icon-size`           | Indicator size; 24px                                  |

## AccordionDetails

Export: `accordionDetailsClasses`. [Authoritative slot and class contract](slots/accordion-details.md).

| Key    | Stable class                 | Target, state or fallback |
| ------ | ---------------------------- | ------------------------- |
| `root` | `md3e-AccordionDetails-root` | Body container            |

Export: `accordionDetailsTokens`.

| Key       | CSS custom property                   | Target, state or fallback |
| --------- | ------------------------------------- | ------------------------- |
| `padding` | `--md-comp-accordion-details-padding` | Body padding; 0 24px 16px |

## AccordionActions

Export: `accordionActionsClasses`. [Authoritative slot and class contract](slots/accordion-actions.md).

| Key       | Stable class                    | Target, state or fallback       |
| --------- | ------------------------------- | ------------------------------- |
| `root`    | `md3e-AccordionActions-root`    | Trailing flex action row        |
| `spacing` | `md3e-AccordionActions-spacing` | Action row with spacing enabled |

Export: `accordionActionsTokens`.

| Key       | CSS custom property                   | Target, state or fallback                 |
| --------- | ------------------------------------- | ----------------------------------------- |
| `padding` | `--md-comp-accordion-actions-padding` | Action padding; 16px 24px                 |
| `spacing` | `--md-comp-accordion-actions-spacing` | Action gap; 8px, zero when disableSpacing |
