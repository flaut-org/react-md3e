# Breadcrumbs

`Breadcrumbs` renders a navigation landmark with an ordered list of page ancestors.
Use [Button](button.md) with `href` for destinations and without `href` for actions.
The current page can be static text.

```tsx
import { Breadcrumbs, Button } from '@flaut-travel/react-md3e';

<Breadcrumbs slotProps={{ root: { 'aria-label': 'Page hierarchy' } }}>
  <Button variant="text" href="/">
    Home
  </Button>
  <Button variant="text" href="/destinations">
    Destinations
  </Button>
  <span aria-current="page">Kyiv</span>
</Breadcrumbs>;
```

For an action, add `onClick` to the Button's `slotProps.root` in a Client Component.
Buttons default to `type="button"` and do not submit a surrounding form.
With `href`, a Button renders an anchor and supports Enter, modified clicks, middle clicks,
context menus, `target`, and `rel`. Disabling the link removes its destination.
Disabling an action button uses native button behavior.

## API and composition

Pass native attributes, events, and the ref through `slotProps.root`. The landmark defaults to
the name `Breadcrumb`. Use `aria-label` to localize it or `aria-labelledby` to refer to visible text.
Callbacks for `item` and `separator` also receive `index` and `last`.
Use the Button's own `slotProps.root` for attributes on a control.

Fragments and arrays flatten in source order. Null, boolean, and whitespace-only children add no
levels. An empty trail renders no landmark. Each separator is inert and hidden from assistive
technology. It stays with the following `li` when the trail wraps. Set `separator={null}` to omit
separators. Give icon-only buttons an accessible name. Use `startIcon` or `endIcon` for decorative
icons. Set `aria-current="page"` yourself. Breadcrumbs does not infer the current route.

## Appearance and layout

Use `variant="text"` on each Button for text without an underline. The default small, round Button
is 40px high with a 48px vertical target, 16px inline padding, and `labelLarge` typography.
Each item reserves at least 48px of height. Button controls its own colors, typography, focus,
ripple, hover, press, disabled states, and motion. Static labels use `labelLarge`. The chevron
uses `onSurfaceVariant`. The last static label uses `onSurface`.

Labels wrap by default, including long unbroken words. Set `wrap={false}` to keep all levels on a
single horizontally scrollable line. The list reserves 6px of padding for the focus outline and
50% inline scroll padding to center keyboard focus. Increase the padding for a wider focus outline
or offset. The default chevron mirrors in RTL. Custom separators keep their orientation.

Breadcrumbs renders on the server and accepts deferred or streamed children. Only Button needs
hydration for interaction. The root and subpath imports load the compiled styles for Breadcrumbs,
Button, and ripple. Use `/breadcrumbs/styles.css` for explicit loading or `/styles.css` for all styles.

## Customization and provenance

Root tokens style layout, static/inheriting labels and separators. Button's documented tokens
control its visual surface, typography and focus, including overrides on a shared ancestor.
Use ordinary classes on Button slotProps.root for local overrides. Breadcrumbs never shadows
public Button token defaults. Stable classes attach to root/list/li/separator parts; see the
[slot contract](../slots/breadcrumbs.md) for exact keys and fallback scope.

Material 3 has no native Breadcrumbs component. Conceptual hierarchy/separators/icons are informed by
[M3E Breadcrumb](https://matraic.github.io/m3e/components/breadcrumb.html); native nav/list/current
semantics follow [WAI APG](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/). Familiar children
and separator composition follows [MUI Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/).
See [Button sources](button.md#source-provenance) for Material 3 and Base UI references. No external
implementation was copied for Breadcrumbs; no Figma or pixel parity is claimed.

The 2026-12-06 implementation and independent reviews did not create or approve visual baselines.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Breadcrumbs

Export: `breadcrumbsClasses`. [Authoritative slot and class contract](../slots/breadcrumbs.md).

| Key                | Stable class                        | Target, state or fallback                                             |
| ------------------ | ----------------------------------- | --------------------------------------------------------------------- |
| `root`             | `md3e-Breadcrumbs-root`             | Native navigation root                                                |
| `list`             | `md3e-Breadcrumbs-list`             | Ordered list. Scrolls horizontally when `wrap` is false.              |
| `item`             | `md3e-Breadcrumbs-item`             | Destination `li` and its preceding separator. Minimum height is 48px. |
| `lastItem`         | `md3e-Breadcrumbs-lastItem`         | Final `li` for inherited text color. Does not set `aria-current`.     |
| `separator`        | `md3e-Breadcrumbs-separator`        | Decorative span preceding every level after the first                 |
| `defaultSeparator` | `md3e-Breadcrumbs-defaultSeparator` | Span with built-in bidi-mirrored chevron                              |
| `noWrap`           | `md3e-Breadcrumbs-noWrap`           | Root when `wrap` is false                                             |

Export: `breadcrumbsTokens`.

| Key              | CSS custom property                     | Target, state or fallback                                     |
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

<!-- customization-contract:end -->
