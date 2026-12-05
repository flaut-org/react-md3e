# Badge slots

Implemented 2026-12-03. Badge remains passive and server compatible: no hooks, client directive,
runtime CSS generation or new dependency. Its existing stylesheet is unchanged.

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

| Field          | Meaning                                                                               |
| -------------- | ------------------------------------------------------------------------------------- |
| `badgeContent` | Current input count/text/null/undefined.                                              |
| `variant`      | Resolved Material `small` or `large`, including content-based inference.              |
| `max`          | Supplied maximum or default `999`; label formatting retains the existing 0–999 clamp. |
| `showZero`     | Resolved own prop, default false.                                                     |
| `invisible`    | Requested own prop, default false.                                                    |
| `label`        | Formatted large label or empty string for a small badge.                              |
| `hidden`       | Effective visibility, including invalid/empty content and hidden numeric zero.        |
| `anchored`     | Whether children provide an anchor: non-null and non-boolean, including numeric zero. |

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

Consulted on 2026-12-03:

- [Official MUI Badge API](https://mui.com/material-ui/api/badge/), displaying Material UI v9.6.0:
  the two part names `root` and `badge`, default spans, replacements and per-slot callbacks.
- [Current MUI Badge source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Badge/Badge.js):
  owner state and the root/indicator slot composition pattern. This mutable master URL was inspected
  on the access date; no MUI implementation was copied.
- [Official Material Badge specifications](https://m3.material.io/components/badges/specs) returned
  a JavaScript-only shell in this session. The [existing Badge design document](../components/badge.md)
  retains the previously verified Material and pinned AndroidX sources. Its raw AndroidX URLs were
  inaccessible through this session's web tool; this migration makes no new source-conformance or
  Figma-parity claim.

Slot-name and callback parity covers both actual Badge parts. Material `small`/`large` names,
default maximum `999`, logical top-trailing placement, count normalization, four-grapheme label
truncation, error/onError colors and CSS visibility springs remain this library's contracts.
MUI `dot`/`standard`, arbitrary colors, `anchorOrigin`, `overlap`, `sx`, theme overrides, `classes`
and top-level native prop/ref compatibility are not implemented. Badge is not a drop-in MUI adapter.

## Verification

The pre-test inventory and focused evidence are under
`test-results/ui-review/all-slots-2026-12-02/badge/`. Local-source types cover accepted static/callback
slots and rejected top-level native props, unknown parts, raw HTML, slot children and indicator
semantic overrides. Ten focused source tests cover default SSR anatomy, count/Unicode edge cases,
both replacement paths, callback state, native props, defensive semantics, events and ref cleanup.
The source run stubs extracted class-name exports; it is not evidence for CSS extraction.

Scoped ESLint and Prettier checks pass. Built package exports, actual RSC/streaming consumers, browser
geometry, images, input, accessibility-tree behavior, normal/reduced motion, forced colors and
independent visual QA remain **UNVERIFIED** in this component task and are parent-coordinated.
No visual baselines were generated or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `badgeClasses` from the component's public entry or the package root.

| Key     | Stable class       | Target and purpose                                              |
| ------- | ------------------ | --------------------------------------------------------------- |
| `root`  | `md3e-Badge-root`  | Badge places anchor children before the indicator.              |
| `badge` | `md3e-Badge-badge` | Badge derives the visible label from count/content and variant. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
