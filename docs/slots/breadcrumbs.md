# Breadcrumbs slots

Own props are children, separator, wrap, slots and slotProps. Native attributes/events/ref/style
belong to root(nav), list(ol), item(li) and separator(span). Item/separator callbacks receive
BreadcrumbsItemOwnerState with wrap/index/last; root/list receive BreadcrumbsOwnerState with wrap.
Root navigation/list roles and inert/aria-hidden separators remain protected. Optional undefined
aria-label keeps Breadcrumb; a nonempty aria-labelledby suppresses that default. Empty trails
render no landmark. Replacements forward native props, className, children and ref with valid semantics.

Supply actual library Button children: variant=text gives button appearance without underlines;
href selects native navigation, no href selects action behavior. Button's own slots, callbacks,
ARIA, disabled semantics, events/ref and visual tokens remain owned by Button. Static current
labels and consumer-owned aria-current are supported. No child control is cloned or coerced.
[MUI Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/) informs generic children/separator
composition, not an MD2 skin or identical DOM. See [design/behavior](../components/breadcrumbs.md).

## CSS customization

Import breadcrumbsClasses/BreadcrumbsClassKey and breadcrumbsTokens/BreadcrumbsTokenKey from
/breadcrumbs or the root. All rules compile into md3e. The following constants identify native parts.

| Key                | Stable class                        | Target and purpose                                                    |
| ------------------ | ----------------------------------- | --------------------------------------------------------------------- |
| `root`             | `md3e-Breadcrumbs-root`             | Native navigation root                                                |
| `list`             | `md3e-Breadcrumbs-list`             | Ordered list and local horizontal scroll container                    |
| `item`             | `md3e-Breadcrumbs-item`             | Destination li and its preceding separator; reserves48px touch height |
| `lastItem`         | `md3e-Breadcrumbs-lastItem`         | Final li's static/inheriting text color; no generated ARIA state      |
| `separator`        | `md3e-Breadcrumbs-separator`        | Decorative span preceding every level after the first                 |
| `defaultSeparator` | `md3e-Breadcrumbs-defaultSeparator` | Span with built-in bidi-mirrored chevron                              |
| `noWrap`           | `md3e-Breadcrumbs-noWrap`           | Root when wrap=false                                                  |

| Key              | CSS custom property                     | Default/fallback behavior                                            |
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

Defaults are consumed through var() fallbacks without public defaults on descendants. Typography
and color tokens apply to static/inheriting content; actual Button controls retain their own
Button token contract. The scoped Button selectors only adapt wrapping/auto height, using Button's
own resolved size/height token as the minimum. Focus, state layers, ripple and pressed-corner motion
stay with Button; no root anchor underline rule or duplicate focus/routing engine is introduced.

The list reserves6px physical padding and uses50% single-row scrollPaddingInline for native
focus centring. Enlarge physical padding through slotProps.list for a larger Button outline.
Forced colors keeps system label/
separator colors while Button owns high-contrast controls. RTL affects logical layout and default
chevron, not custom separator orientation. All overrides follow physical DOM inheritance.
