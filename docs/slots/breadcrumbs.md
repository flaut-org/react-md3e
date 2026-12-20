# Breadcrumbs slots

Breadcrumbs accepts `children`, `separator`, `wrap`, `slots`, and `slotProps`. An empty trail renders no navigation landmark.
Use the following slots for native attributes, events, styles, and refs:

| Slot        | Default | Callback state                                                           |
| ----------- | ------- | ------------------------------------------------------------------------ |
| `root`      | `nav`   | `BreadcrumbsOwnerState` with `wrap`, which defaults to `true`.           |
| `list`      | `ol`    | The same state as `root`.                                                |
| `item`      | `li`    | `BreadcrumbsItemOwnerState` with `wrap`, zero-based `index`, and `last`. |
| `separator` | `span`  | The state of the item that follows the separator.                        |

Replacements must forward the native props, classes, children, and ref. The root retains its navigation role and
the list retains its list role. The default accessible name is "Breadcrumb". A supplied `aria-labelledby` suppresses
the default. Set `separator={null}` to omit separators. Rendered separators are inert and hidden from assistive technology.

For a navigation link, use a [Button](button.md) with `variant="text"` and `href`. Omit `href` for an action.
Breadcrumbs does not clone or change its child controls. You can also supply static text for the current page.
Set `aria-current` on the relevant child if needed.

[MUI Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/) informed child and separator composition.
See the [Breadcrumbs design guide](../components/breadcrumbs.md) for MD3 adaptations.

## CSS customization

Import `breadcrumbsClasses`, `BreadcrumbsClassKey`, `breadcrumbsTokens`, and `BreadcrumbsTokenKey`
from `@flaut-travel/react-md3e/breadcrumbs` or the package root.
See [CSS customization](../customization.md) for layer order and token inheritance.

| Key                | Stable class                        | Target and purpose                                                    |
| ------------------ | ----------------------------------- | --------------------------------------------------------------------- |
| `root`             | `md3e-Breadcrumbs-root`             | Native navigation root                                                |
| `list`             | `md3e-Breadcrumbs-list`             | Ordered list. Scrolls horizontally when `wrap` is false.              |
| `item`             | `md3e-Breadcrumbs-item`             | Destination `li` and its preceding separator. Minimum height is 48px. |
| `lastItem`         | `md3e-Breadcrumbs-lastItem`         | Final `li` for inherited text color. Does not set `aria-current`.     |
| `separator`        | `md3e-Breadcrumbs-separator`        | Decorative span preceding every level after the first                 |
| `defaultSeparator` | `md3e-Breadcrumbs-defaultSeparator` | Span with built-in bidi-mirrored chevron                              |
| `noWrap`           | `md3e-Breadcrumbs-noWrap`           | Root when `wrap` is false                                             |

| Key              | CSS custom property                     | Default and fallback                                          |
| ---------------- | --------------------------------------- | ------------------------------------------------------------- |
| `color`          | `--md-comp-breadcrumbs-color`           | Inherited root text: onSurfaceVariant; Button owns its color  |
| `currentColor`   | `--md-comp-breadcrumbs-current-color`   | Last label: general color, then onSurface                     |
| `fontFamily`     | `--md-comp-breadcrumbs-font-family`     | Root inherited text: labelLarge font; Button owns its font    |
| `fontSize`       | `--md-comp-breadcrumbs-font-size`       | Root inherited text: labelLarge size                          |
| `lineHeight`     | `--md-comp-breadcrumbs-line-height`     | Root inherited text: labelLarge line height                   |
| `fontWeight`     | `--md-comp-breadcrumbs-font-weight`     | Root inherited text: labelLarge weight                        |
| `letterSpacing`  | `--md-comp-breadcrumbs-letter-spacing`  | Root inherited text: labelLarge tracking                      |
| `gap`            | `--md-comp-breadcrumbs-gap`             | 8px between item groups and separator/following control       |
| `rowGap`         | `--md-comp-breadcrumbs-row-gap`         | 4px between wrapped rows                                      |
| `separatorColor` | `--md-comp-breadcrumbs-separator-color` | General color, then onSurfaceVariant                          |
| `separatorSize`  | `--md-comp-breadcrumbs-separator-size`  | 18px default chevron box/glyph; custom content intrinsic size |

Typography and color tokens apply to text that inherits from the root. Button keeps its own tokens, focus behavior,
ripple, and press motion. Breadcrumbs allows direct child buttons to wrap their labels and grow taller than their minimum.

The list reserves 6px of padding. In single-row mode, `scroll-padding-inline: 50%` helps center focused controls.
Increase the padding through `slotProps.list` for a larger Button outline.
Forced colors use system colors for labels and separators. RTL mirrors the default chevron but not custom content.
