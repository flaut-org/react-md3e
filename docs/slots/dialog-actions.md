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
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `dialogActionsClasses` from the component's public entry or the package root.

| Key    | Stable class              | Target and purpose                                                                    |
| ------ | ------------------------- | ------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogActions-root` | Existing action layout, native attributes, ARIA/data, generic events, class/style/ref |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
