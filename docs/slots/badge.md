# Badge slots

Badge renders on the server without hooks or runtime CSS.

## Public API and native-prop migration

Top-level own props are `badgeContent`, `variant`, `max`, `showZero`, `invisible`, `children`, `slots`
and `slotProps`. Generic native span attributes, events, `id`, `dir`, raw ARIA, `className`, `style`
and `ref` move to `slotProps.root`. Top-level native HTML inheritance has been removed. There is
no catch-all prop forwarding or `component` alias.

```tsx
<Badge
  badgeContent={12}
  slotProps={{
    root: { id: 'inbox-indicator', dir: 'rtl', className: 'inbox-badge' },
    badge: (state) => ({ title: `${state.label} unread messages` }),
  }}
>
  <InboxIcon />
</Badge>
```

The destination control still owns the accessible name, for example `Inbox, 12 unread messages`.
Badge does not announce updates or introduce a live region.

| Slot    | Default element | Content owner                                                   | Accepted configuration                                                                                                    |
| ------- | --------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `root`  | `span`          | Badge places anchor children before the indicator.              | `slots.root`; native span props or an owner-state callback in `slotProps.root`.                                           |
| `badge` | `span`          | Badge derives the visible label from count/content and variant. | `slots.badge`; native span props or an owner-state callback in `slotProps.badge`, excluding `aria-hidden` and `tabIndex`. |

Both slots accept data attributes, classes, styles, handlers and refs. The shared merger retains
default classes, merges styles and composes handlers consumer first. Class-token ordering is not
an API guarantee. Badge owns the `data-md3-badge`, `data-anchored`, `data-md3-badge-indicator`,
`data-variant` and `data-invisible` attributes. Slot overrides cannot replace those values.
Slot children and `dangerouslySetInnerHTML` are unsupported; Badge also discards raw HTML supplied
through untyped JavaScript so neither part can replace component-owned content.

The indicator always receives `aria-hidden=true`. The default span emits no tab index and discards
an untyped `tabIndex` override. An explicitly selected badge replacement receives `tabIndex=-1`
to suppress native sequential focus, including intrinsically focusable replacement tags. Use a
passive replacement that forwards these props and contains no independently focusable descendants;
arbitrary replacement internals cannot be made decorative by Badge alone.

## Owner state and replacements

Each configured callback is resolved once per render with the same `BadgeOwnerState` object:

| Field          | Meaning                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------- |
| `badgeContent` | Current input count/text/null/undefined.                                                          |
| `variant`      | Resolved Material `small` or `large`, including content-based inference.                          |
| `max`          | Supplied maximum or default `999`; label formatting retains the existing clamp between 0 and 999. |
| `showZero`     | Resolved own prop, default false.                                                                 |
| `invisible`    | Requested own prop, default false.                                                                |
| `label`        | Formatted large label or empty string for a small badge.                                          |
| `hidden`       | Effective visibility, including invalid/empty content and hidden numeric zero.                    |
| `anchored`     | Whether children provide an anchor: non-null and non-boolean, including numeric zero.             |

`BadgeProps`, `BadgeVariant`, `BadgeOwnerState`, `BadgeSlots` and `BadgeSlotProps` are exported by
the component's barrel. Callback state is never forwarded as a DOM prop.

`slots` accepts native tags and custom components. Custom components must forward the default
span's native props, children and ref to their actual element. Shared `createSlotElement` routing
also supports registered own-prop-only library components as replacements. Badge registers its
native target as `root`, allowing primitive composition to route generated events, refs and ARIA
into `slotProps.root` without reintroducing top-level native props. Composed refs preserve React 19
callback cleanup through the shared bridge. Callback refs and events belong in consumer client
components when crossing an RSC client boundary; configuring a passive slot adds no client entry.

Slot props remain typed for their default span elements. Replacement-specific required props,
native props and polymorphic refs are not inferred. A replacement can intentionally affect layout
through its tag or styles; it must preserve the direct indicator-child relationship for default
anchoring CSS to apply.

## MUI provenance and concrete differences

The 2026-12-03 review used these sources:

- [Official MUI Badge API](https://mui.com/material-ui/api/badge/), displaying Material UI v9.6.0:
  the two part names `root` and `badge`, default spans, replacements and per-slot callbacks.
- [Current MUI Badge source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Badge/Badge.js):
  owner state and the root/indicator slot composition pattern. This mutable master URL was inspected
  on the access date; no MUI implementation was copied.
- The [Material Badge specifications](https://m3.material.io/components/badges/specs) required JavaScript.
  The raw AndroidX sources were unavailable during this review. See [Badge](../components/badge.md) for the
  original Material and AndroidX references. Figma parity remains unverified.

Slot-name and callback parity covers both actual Badge parts. Material `small`/`large` names,
default maximum `999`, logical top-trailing placement, count normalization, four-grapheme label
truncation, error/onError colors and CSS visibility springs remain this library's contracts.
MUI `dot`/`standard`, arbitrary colors, `anchorOrigin`, `overlap`, `sx`, theme overrides, `classes`
and top-level native prop/ref compatibility are not implemented. Badge is not a drop-in MUI adapter.

<!-- customization-contract:start -->

## CSS customization

Import `badgeClasses`, `BadgeClassKey`, `badgeTokens`, and `BadgeTokenKey` from
`@flaut-travel/react-md3e/badge` or the package root. See [CSS customization](../customization.md) for layer order
and token inheritance.

| Key         | Stable class           | Target and purpose                                                                              |
| ----------- | ---------------------- | ----------------------------------------------------------------------------------------------- |
| `root`      | `md3e-Badge-root`      | Actual root, including replacements; places anchor children before the indicator.               |
| `badge`     | `md3e-Badge-badge`     | Actual decorative indicator, including replacements and hidden/empty branches.                  |
| `anchored`  | `md3e-Badge-anchored`  | Root when children provide an anchor, including numeric zero; absent for null/boolean children. |
| `small`     | `md3e-Badge-small`     | Indicator when the resolved variant is `small`, including inferred defaults.                    |
| `large`     | `md3e-Badge-large`     | Indicator when the resolved variant is `large`, including inferred content variants.            |
| `invisible` | `md3e-Badge-invisible` | Indicator when effectively hidden, including zero, invalid/empty large content and `invisible`. |

Exactly one variant class is present on the indicator. Classes merge with the private extracted
class and consumer `slotProps` classes; no wrapper is added. Compatibility data attributes remain
owned but library structural/state selectors use the stable classes, not those diagnostic markers.
Browser direction remains CSS-driven through `:dir(rtl)`; no React style state is added.

### Component tokens

All names start with `--md-comp-badge-`. Defaults are consumed only as CSS `var()` fallbacks on the
indicator's actual properties, never assigned to public variables on the root or descendants.
Set tokens on an ancestor, `slotProps.root.style`/class, or the indicator itself. Root/ancestor values
inherit physically into both variants and replacements; the closest declaration wins. Badge has no
portal or copied-style boundary. Anchoring tokens have no effect on standalone layout.

| Key                  | CSS custom property                    | Property and exact existing fallback                                               |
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

Color overrides deliberately do not replace forced-color Highlight/HighlightText/CanvasText behavior.
Use a size token for coupled dimensions and label typography tokens for consistent inherited text.
If typography is enlarged, increase `largeMinSize` when a larger minimum is desired; no JavaScript
measures the text. Dimensions require CSS units. Ordinary application classes in the `app` layer or
unlayered CSS override library declarations, including variant/visibility selectors, without selector
repetition or important declarations. Preserve the indicator's decorative and pointer-transparent
semantics when applying such overrides.

```tsx
<Badge
  badgeContent={12}
  slotProps={{
    root: {
      className: 'inbox-badge',
      style: {
        [badgeTokens.containerColor]: '#234567',
        [badgeTokens.largeMinSize]: '20px',
        [badgeTokens.labelFontSize]: '12px',
      },
    },
    badge: { className: 'inbox-count' },
  }}
>
  <InboxIcon />
</Badge>
```

<!-- customization-contract:end -->
