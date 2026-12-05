# CardActionArea slots

CardActionArea exposes its own `children`, `disabled`, `disableRipple`, `href`, `slots` and `slotProps`.
Native attributes, generic DOM events (including `onClick`), ARIA/data attributes, `className`, `style`
and `ref` belong in `slotProps.root`. Native link features such as `target`, `rel` and `download`, or
button `type`, `name`, `value` and `form`, are nested there too.

| Slot   | Default                               | Purpose                                              |
| ------ | ------------------------------------- | ---------------------------------------------------- |
| root   | Base UI button, or native a with href | The actual primary action; no extra host wrapper     |
| ripple | span                                  | Existing decorative ripple surface inside the action |

`CardActionAreaSlots`, `CardActionAreaSlotProps` and `CardActionAreaOwnerState` describe the contract.
Root native props/ref follow the button or anchor branch selected by the own `href` prop;
`CardActionAreaSlotProps<'a'>` names anchor slot props explicitly. Each slot accepts a static object
or a callback receiving normalized `disabled`, normalized `disableRipple` and the supplied `href`
(or undefined). Each configured callback resolves once per component render, without sending state
to the DOM. Focus/hover are owned by CSS and are not falsely reported as callback state.

```tsx
<CardActionArea
  href="/trips/mountain"
  slotProps={{
    root: {
      'aria-label': 'Open mountain escape',
      'target': '_blank',
      'rel': 'noopener',
      'onClick': trackOpen,
    },
    ripple: ({ disableRipple }) => ({ 'data-feedback-disabled': disableRipple }),
  }}
>
  <CardContent>Mountain escape</CardContent>
</CardActionArea>
```

The default button remains the actual Base UI primitive and defaults to type=button. Native submit
behavior is an explicit `slotProps.root.type='submit'` choice. The href branch remains a native
anchor so browser link activation, modified clicks and Space scrolling stay native. Own href wins
over a nested conflicting href. Disabled buttons stay disabled; disabled links lose href, use
role=link/aria-disabled, leave the tab order and veto primary/auxiliary click callbacks.

Root classes/styles merge with compiled defaults. Existing structural selectors and ripple-enabled
flags remain owned. Ripple props retain the compiled ripple class and compose their ref with the
internal ripple ref, including React 19 cleanup. Ripple stays aria-hidden; a configured replacement
or explicit tabIndex is restricted to tabindex=-1. Owned content cannot be replaced through children
or dangerouslySetInnerHTML in either slot.

Replacements must forward native props, children and ref to semantically equivalent button/anchor
or decorative span nodes. Registered own-prop-only components use the shared native bridge. Slot
props retain the default element's types; additional required custom props and automatic custom ref
inference are not supplied. The component remains a client boundary for Base UI behavior and ripple;
server HTML stays available, and consumer functions must follow React serialization rules. Styling
stays extracted; no CSS runtime, theme provider or new animation is added.

## Official sources and compatibility

Reviewed 2026-12-03:

- [MUI CardActionArea API](https://mui.com/material-ui/api/card-action-area/), reporting v9.6.0,
  provides root and focusHighlight names, with ButtonBase as its root.
- [MUI structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
  documents replacements and callback slot props. This package intentionally keeps native props
  inside slots, following its own public API policy.
- Exact versioned [implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardActionArea/CardActionArea.js)
  and [raw JavaScript](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/CardActionArea/CardActionArea.js) / [type declarations](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/CardActionArea/CardActionArea.d.ts) were requested but inaccessible; source inspection remains UNVERIFIED.
  No implementation was copied.
- [Card design contract](../components/card.md) records the existing MD3 anatomy, focus/ripple,
  disabled links and source provenance.

MUI's focusHighlight has a DOM node. This component's existing focus/hover/press highlight is the
root's CSS ::before pseudo-element, so there is no compatible replaceable focusHighlight slot.
Customize its presentation through the root's class/styles and CSS selectors. `ripple` is the real
MD3 ripple-surface extension; it is not a misleading alias for focusHighlight. No extra content
wrapper, ButtonBase API inheritance, MUI class/theme/sx runtime or MD2 DOM/Figma parity is promised.

Focused source type/SSR/composition evidence and the pre-test inventory are recorded under
`test-results/ui-review/all-slots-2026-12-02/card-action-area/`. Actual browser focus/forms/refs,
intermediate normal/reduced motion, themed/RTL images, fresh CSS extraction, built RSC/hydration
and independent QA remain parent integration checks.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `cardActionAreaClasses` from the component's public entry or the package root.

| Key      | Stable class                 | Target and purpose                                   |
| -------- | ---------------------------- | ---------------------------------------------------- |
| `root`   | `md3e-CardActionArea-root`   | The actual primary action; no extra host wrapper     |
| `ripple` | `md3e-CardActionArea-ripple` | Existing decorative ripple surface inside the action |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
