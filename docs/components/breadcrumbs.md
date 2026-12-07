# Breadcrumbs

Breadcrumbs is a server-compatible native navigation landmark and ordered hierarchy. Use the
library's actual Button components for ancestor navigation and actions. They have Material3
button shapes, state layers and ripple without text underlines. A Button with href navigates;
without href it is a native type=button for application actions. The current page may be static text.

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

For an application-owned action, place onClick in Button's slotProps.root from a client consumer.
Button defaults type to button, so an ancestor action does not accidentally submit a surrounding form.
Button's href prop selects native anchor navigation, retaining Enter, modified/middle clicks,
context menus and target/rel. Disabled href controls lose their destination and cannot navigate;
disabled action buttons retain native disabled behavior. See [Button](button.md) for its complete
interaction contract and source provenance. Breadcrumbs does not implement a second press/routing engine.

## API and composition

| Prop              | Default             | Meaning                                                                       |
| ----------------- | ------------------- | ----------------------------------------------------------------------------- |
| children          | —                   | Button ancestors/actions followed by static or explicitly linked current page |
| separator         | directional chevron | Decorative content; null omits separators                                     |
| wrap              | true                | Wrap item groups and long button labels; false keeps a locally scrollable row |
| slots / slotProps | —                   | root (nav), list (ol), item (li), separator (span)                            |

Native root attributes, localized aria-label/aria-labelledby, className, style and ref belong in
slotProps.root. The default name is Breadcrumb unless labelledby supplies the name; undefined
optional name props retain that default. item/separator callbacks additionally receive index and
last. Native props and event callbacks for a control belong to its Button slotProps.root.

Fragments/arrays flatten in source order; null/boolean/whitespace-only children create no levels.
An empty trail renders no landmark. Each separator is inert and aria-hidden inside its following li,
so it cannot become a keyboard stop or an orphan at a line end. Icon-only Button children need an
accessible name; use Button startIcon/endIcon for decorative icons. Current-page aria-current is
consumer-owned; Breadcrumbs never coerces or disables arbitrary children or invents route state.

## Appearance and layout

Use Button variant=text, size=small, shape=round (the last two are Button defaults). Small controls
are40px high with48px vertical touch targets,16px inline padding and labelLarge typography. Root
reserves48px per item to contain the expanded hit area. Button owns color, typography, focus,
hover/press layers, ripple, disabled states and motion. No state adds an underline. Other Button
variants remain ordinary consumer composition choices. Breadcrumbs keeps its default static labels
at labelLarge and separates them with onSurfaceVariant chevrons; the final static label uses onSurface.

Wrapped button labels may grow the control beyond its minimum height. Their accessible text and
content remain complete, including long unbroken words. With wrap=false, labels stay on one line
inside a native horizontal scroller; no ancestor is removed. Physical list padding reserves6px
for the focus outline;50% inline scroll padding gives native keyboard reveal a centred viewing
region. Increase physical padding if custom Button focus width/offset needs more room.
Logical layout and the bidi-mirrored chevron support RTL, independently of the document language.
Custom separators retain their supplied orientation.

Button owns the client boundary required by Base UI/ripple; styling adds no client wrapper to
Breadcrumbs. Server-created Button JSX can pass through the Root unchanged, including deferred
and streamed children. The root/subpath entries automatically load precompiled CSS, including the
explicit Button/ripple CSS composition dependency. /breadcrumbs/styles.css remains available;
styles.css is the optional aggregate. No runtime style insertion or mandatory client theme context.

## Customization and provenance

Root tokens style layout, static/inheriting labels and separators. Button's documented tokens
control its visual surface, typography and focus, including overrides on a shared ancestor.
Use ordinary classes on Button slotProps.root for local overrides. Breadcrumbs never shadows
public Button token defaults. Stable classes attach to root/list/li/separator parts; see the
[slot contract](../slots/breadcrumbs.md) for exact keys and fallback scope.

This web adaptation follows the explicit user request for button presentation with href navigation.
Google has no native Breadcrumbs component. Conceptual hierarchy/separators/icons are informed by
[M3E Breadcrumb](https://matraic.github.io/m3e/components/breadcrumb.html); native nav/list/current
semantics follow [WAI APG](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/). Familiar children
and separator composition follows [MUI Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/).
Button's existing guide records official Material3/Base UI/versioned source provenance. No external
implementation was copied for Breadcrumbs; no Figma or pixel parity is claimed.

Original and superseded inventories remain in test-results/ui-review. The current pre-test
inventory is breadcrumbs-buttons-implementation-2026-12-06; independent review uses a separate
breadcrumbs-buttons-2026-12-06 directory. No visual baselines are created or approved.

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

<!-- customization-contract:end -->
