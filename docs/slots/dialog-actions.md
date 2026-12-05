# DialogActions slots

Reviewed 2026-12-03 against the official
[MUI DialogActions API](https://mui.com/material-ui/api/dialog-actions/) (page reports v9.6.0) and
[structural slot guide](https://mui.com/material-ui/customization/overriding-component-structure/).
The API identifies the root and spacing state but has no formal slots table. This library applies
MUI's general root convention to its existing action container. No MUI implementation source was
copied. The API-linked
[v9.6.0 implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogActions/DialogActions.js)
was inaccessible through the browser tool; exact implementation inspection remains UNVERIFIED.

| Slot   | Default | Purpose                                                                               |
| ------ | ------- | ------------------------------------------------------------------------------------- |
| `root` | `div`   | Existing action layout, native attributes, ARIA/data, generic events, class/style/ref |

Own props are `children`, `stacked`, `slots` and `slotProps`. Native HTML props are no longer
inherited at the top level. Use `slotProps.root` for IDs, direction, native handlers, styling and ref.
`DialogActionsSlots`, `DialogActionsSlotProps` and `DialogActionsOwnerState` describe the API.

Root props accept a static object or a callback receiving `{ children, stacked }`. The boolean is
normalized to false when omitted; children retain their supplied identity. The callback resolves
once per component render invocation, without hooks. State and slot configuration never become DOM
attributes. DialogActions retains ownership of children, `data-md3-dialog-actions` and resolved
`data-stacked`; raw HTML and slot children are excluded.

```tsx
<DialogActions
  stacked
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ stacked }) => ({
      'id': 'journey-actions',
      'className': stacked ? 'stacked-commands' : 'inline-commands',
      'data-actions': true,
    }),
  }}
>
  <Button variant="text">Cancel</Button>
  <Button variant="text">Confirm</Button>
</DialogActions>
```

Compiled classes remain alongside consumer classes, and consumer styles take ordinary precedence.
Native handlers and refs reach the actual root; parent composition merges handlers consumer-first
and preserves both React 19 ref cleanups. Registered own-prop-only replacement roots receive native
props through their registered slot within the same module graph. Replacements must forward native
props, children and ref and preserve valid action-container semantics. Types retain default-div
native props; custom required props and polymorphic ref inference are not added.

The default remains one div. Existing trailing alignment, 8px gap, reversed wrapping and `stacked`
layout stay in compiled CSS; consumer action DOM order remains unchanged. MUI `disableSpacing` is
not introduced: it is absent from this library's existing MD3 contract. The root slot style/class
can customize spacing. There are no button, focus or transition slots because this passive
container neither creates controls nor owns modal focus or motion.

DialogActions remains server-compatible, without hooks, context, a client directive, provider or
runtime CSS insertion. Static configuration follows RSC serialization; event callbacks, callback
refs and function-valued props must respect React server/client boundaries. The owning Dialog
retains focus, dismissal, scrolling and normal/reduced-motion behavior.

MUI classes, sx, theme overrides and identical MD2 DOM/CSS are outside this API. See the
[Dialog design document](../components/dialog.md) for exact MD3/AndroidX provenance and adaptations.
Focused source types and SSR/composition checks live in `dialog-actions/tests`; the dated inventory
and results are under `test-results/ui-review/all-slots-2026-12-02/dialog-actions/`. Browser geometry,
keyboard/pointer/DOM-ref lifecycle, viewed images, fresh CSS extraction, built RSC/streaming/hydration
and independent QA remain parent integration checks and are UNVERIFIED in this source-only task.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `dialogActionsClasses`, `DialogActionsClassKey`,
`dialogActionsTokens` and `DialogActionsTokenKey` from the Dialog public entry or package root.

| Key       | Stable class                 | Target and purpose                                                                                    |
| --------- | ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| `root`    | `md3e-DialogActions-root`    | Actual action layout root; native attributes, ARIA/data, generic events, class/style/ref              |
| `stacked` | `md3e-DialogActions-stacked` | Same native root only when `stacked` is true; reversed-column layout without changing DOM child order |

Stable classes accompany the private extracted class on default, native, forwarding and registered
replacement roots without wrappers. Compatibility `data-md3-dialog-actions` and protected
`data-stacked` markers remain. Dialog fullscreen, Title adjacency and Content divider adjacency use
the stable action root rather than diagnostic attributes. Browser/primitive state inputs remain
internal CSS inputs, not new consumer structural selectors.

### Tokens and exact fallback scope

These readonly names are consumed by the action container's extracted skin. No public default is
declared on the root or its descendants.

| Key                 | Custom property                                | Fallback and scope                                                                                                                                                                     |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`               | `--md-comp-dialog-actions-gap`                 | `8px` between actions, including wrapped and stacked layouts                                                                                                                           |
| `justifyContent`    | `--md-comp-dialog-actions-justify-content`     | `flex-end` on the native action container                                                                                                                                              |
| `alignItems`        | `--md-comp-dialog-actions-align-items`         | `center` normally; `flex-end` when stacked                                                                                                                                             |
| `minHeight`         | `--md-comp-dialog-actions-min-height`          | `auto` normally; fullscreen private contextual default `56px`                                                                                                                          |
| `paddingInline`     | `--md-comp-dialog-actions-padding-inline`      | `24px` on both logical inline edges                                                                                                                                                    |
| `paddingBlock`      | `--md-comp-dialog-actions-padding-block`       | General value for both block edges; accepts **one CSS length/percentage**, not a two-edge shorthand; exact edge defaults below                                                         |
| `paddingBlockStart` | `--md-comp-dialog-actions-padding-block-start` | General paddingBlock token, then `0px` normally, `24px` as first child/after divided Content, `8px` directly after Title; fullscreen contextual default `4px` wins over these defaults |
| `paddingBlockEnd`   | `--md-comp-dialog-actions-padding-block-end`   | General paddingBlock token, then `24px` normally; fullscreen contextual default `4px`                                                                                                  |

Specific public start/end tokens outrank the general public `paddingBlock` token; all public tokens
outrank private contextual defaults and the exact original literals. Declare a general scalar such
as `12px` for both edges, or set specific edges for unequal padding. The build-only `componentValue()`
helper produces this fallback chain; private context/effective variables are not public APIs or
runtime resolvers. The actual edge properties and fullscreen's more-specific block shorthand read
the same effective start/end values, preserving specific controls in every composition.

Root style accepts computed token keys without assertions, for example
`style: { [dialogActionsTokens.paddingBlock]: '12px', [dialogActionsTokens.paddingBlockEnd]: '20px' }`.
An ordinary app class overrides the `md3e` layer without doubled selectors, hashes or important
declarations. Tokens inherit through physical DOM ancestry: put dialog-wide overrides on a shared
theme/portal-host ancestor or this root, not an unrelated trigger. No computed styles are copied
across portal boundaries. Existing action order, native semantics, passive server boundary and
parent-owned focus/dismissal/motion remain unchanged.

The dated pre-test inventory and scoped evidence are under
`test-results/ui-review/css-customization/dialog-actions/`. Source checks cannot establish fresh
compiled CSS, browser geometry, viewed images, portal/RSC integration or independent QA PASS; those
remain parent integration checks until executed.
<!-- customization-contract:end -->
