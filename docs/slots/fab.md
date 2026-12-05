# Fab slots

Read 2026-12-03 against [MUI Fab API](https://mui.com/material-ui/api/fab/) (v9.6.0) and
[the MUI structural slot guide](https://mui.com/material-ui/customization/overriding-component-structure/).
The exact API-linked [v9.6.0 implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Fab/Fab.js)
was inaccessible, so source inspection is UNVERIFIED. No MUI implementation was copied.

| Slot | Default                                | Contract                                                                                       |
| ---- | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| root | button, or a when own href is supplied | Actual Button/Base UI interactive root; native attrs, handlers, style/class and ref            |
| icon | span                                   | Existing decorative wrapper around children; required icon marker and aria-hidden remain owned |

MUI documents its root customization but currently has no formal Fab interior-slot table. `root`
follows its general structural convention; `icon` is an explicit MD3 extension for existing anatomy.
The delegated Button label and ripple remain private. No absent loading/focus-highlight/label slot is
introduced, and there is no `.Mui*`, MD2 DOM, theme-context or styling-runtime compatibility promise.

The complete own-prop list is `children`, `size`, `color`, `lowered`, `disabled`, `disableRipple`,
`href`, `slots` and `slotProps`. Every generic native prop moves into `slotProps.root`: id, dir,
ARIA/data attributes, native click/keyboard/pointer handlers, type/name/value/form, target/rel/download,
className/style and ref. The button branch has no href; the explicit own href selects the link branch
and remains the navigation destination. There is no separate component prop; use slots.root.

```tsx
<Fab
  size="medium"
  color="tertiaryContainer"
  slots={{ icon: 'span' }}
  slotProps={{
    root: ({ size }) => ({
      'aria-label': `Create ${size}`,
      'type': 'submit',
      'name': 'intent',
      'value': 'create',
    }),
    icon: { className: 'create-icon' },
  }}
>
  <AddIcon />
</Fab>
```

Icon-only actions require a nonempty `aria-label` or `aria-labelledby` on the root. `slotProps` and
its root entry are required in the public type; both static and callback roots retain that naming
requirement. `FabRootSlotProps`, `FabSlotProps`, `FabSlots` and `FabOwnerState` describe the API.
For a link, `FabLinkProps` or `FabSlotProps<'a'>` accepts anchor attributes/ref; the default button
branch uses button attributes/ref. Custom replacement-specific required props and ref inference are
not automatic: use a native-forwarding consumer adapter and preserve the correct native semantics.

Both callbacks receive the same configuration state once per Fab render: current `children`,
normalized `size` (regular), `color` (primaryContainer), `lowered`, `disabled`, `disableRipple` (false)
and supplied `href` (undefined when absent). This is not a mirror of focus, hover, ripple progress or
DOM state. Callback functions and slot configuration are never forwarded as native attributes.

Root classes/styles merge with Button and FAB presentation classes; handlers compose consumer-first
and both ref cleanups survive primitive composition. Own size/color/lowered/icon-only identities,
disabled state and action semantics remain protected. Native aria-pressed cannot turn Fab into a
toggle. The icon remains aria-hidden and an explicitly focusable/custom icon is removed from the
sequential tab order. Owner-rendered icon children and raw HTML cannot be overridden by slot props.
Disabled links remove href, announce aria-disabled and prevent primary/auxiliary activation; native
buttons retain Base UI interaction, safe default type=button and explicit form attributes.

The passive Fab/shared FabButton wrappers retain their server compatibility and delegate interaction
to Button's existing client boundary. Static native slot objects are serializable. Event handlers,
refs and function-valued configuration must respect React's RSC/client serialization rules; provide
consumer client adapters when customization crosses a client boundary. Slots add no runtime CSS,
provider or styling-driven client directive. Existing family CSS and geometry remain unchanged.

Material 3 size/color names stay as documented in [Floating action buttons](../components/fab.md):
small/regular/medium/large and explicit tone/container roles. MUI's variant, default palette aliases,
sx/classes and focus-ripple configuration are not added by this migration. Applications retain
placement and scroll behavior. ExtendedFab and FabMenu are separate public components with their
own slot contracts.

Focused source types and five SSR/composition checks are recorded under
`test-results/ui-review/all-slots-2026-12-02/fab/`, including the pre-test invariant inventory.
The source runtime smoke uses CSS class stubs and therefore does not establish extraction or visual
quality. Browser/form/focus/ref lifecycle, normal/reduced-motion frames, production RSC/hydration,
automatic CSS loading, independent QA and unexecuted engines remain UNVERIFIED in this component task;
the parent coordinates aggregate verification.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `fabClasses` from the component's public entry or the package root.

| Key    | Stable class    | Target and purpose                                                                             |
| ------ | --------------- | ---------------------------------------------------------------------------------------------- |
| `root` | `md3e-Fab-root` | Actual Button/Base UI interactive root; native attrs, handlers, style/class and ref            |
| `icon` | `md3e-Fab-icon` | Existing decorative wrapper around children; required icon marker and aria-hidden remain owned |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
