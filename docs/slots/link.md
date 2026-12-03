# Link slots

Link has one semantic slot, `root`. It defaults to `a`; `component` changes the native/custom root
and its prop types, while `slots.root` takes precedence over the rendered root without changing
those types. A replacement forwards native attributes, children, compiled classes and ref.

Own props are `component`, `underline`, `variant`, `emphasized`, `color`, `align`, `noWrap`,
`children`, `slots` and `slotProps`. Native navigation attributes, generic DOM events, raw ARIA/data
attributes, `className`, `style` and `ref` belong in `slotProps.root`. Top-level native prop forwarding
is deliberately absent. Children and dangerouslySetInnerHTML are excluded from native slot props.

```tsx
<Link
  underline="hover"
  slotProps={{
    root: (state) => ({
      'href': '/destinations',
      'className': state.underline === 'hover' ? 'navigation-link' : undefined,
      'aria-describedby': 'destination-help',
    }),
  }}
>
  Explore destinations
</Link>
```

`LinkProps<C>` and `LinkSlotProps<C>` preserve native/custom attributes, events and ref types.
Required custom props must appear inside `slotProps.root`; the containing objects become required
when the custom component has required native props. `slots.root` alone retains the default anchor
types; select `component` to configure custom root types.

`LinkOwnerState` includes resolved `component`, `underline`, `variant`, `emphasized`, `color`, `align`
and `noWrap`. Their defaults are `a`, `always`, `inherit`, false, `primary`, `inherit` and false.
Callbacks resolve once per Link render and are not forwarded to the DOM. The state describes the
own `component` even when `slots.root` replaces it.

Classes merge with the Link and Typography compiled classes. Link owns `data-md3-link` and
`data-underline`; Typography owns its typography selectors. The private composition registration
lets other library primitives inject native classes, events, ARIA relationships and refs into
Link's root while preserving consumer handlers and React 19 ref cleanup.

```tsx
<Link component="button" slotProps={{ root: { disabled: unavailable, onClick: showDetails } }}>
  Show route details
</Link>
```

Static Link remains server-compatible; native anchor navigation requires no JavaScript. Function
props/ref callbacks and custom client adapters still follow React serialization boundaries.

## Official counterpart and differences

The [MUI Link API](https://mui.com/material-ui/api/link/) (v9.6.0, accessed 2026-12-04) supplies the
familiar naming/defaults. Its API does not currently expose a Link slots pair; this library applies
the repository's uniform native slot contract. Native props therefore move from MUI's top level
into the root slot. MD3 typography roles, named colors and separate emphasis follow Typography.
MUI's MD2 aliases, Emotion sx/classes and `.MuiLink-*` contract are absent. No upstream implementation
code was copied. See [Link](../components/link.md) for Material source provenance, native semantics
and verification limits.
