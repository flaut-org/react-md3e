# CardActions slots

CardActions exposes its own `children`, `disableSpacing`, `slots` and `slotProps`. Native attributes,
ARIA/data attributes, generic events, `className`, `style` and `ref` belong in `slotProps.root`.

| Slot   | Default | Purpose                                                           |
| ------ | ------- | ----------------------------------------------------------------- |
| `root` | `div`   | Passive wrapping action container; children remain owner-rendered |

`CardActionsSlots`, `CardActionsSlotProps` and `CardActionsOwnerState` describe the contract. Static
root props and callbacks are supported. Each render resolves a root callback once with current
`children` and normalized `disableSpacing` (false when omitted). No state object reaches the DOM.
The compiled class is retained alongside consumer classes; consumer style values take precedence.
The component owns `data-md3-card-actions`, `data-disable-spacing` and its children.

```tsx
<CardActions
  disableSpacing
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ disableSpacing }) => ({
      'aria-label': 'Trip actions',
      'data-compact': disableSpacing,
      'className': 'trip-actions',
    }),
  }}
>
  <Button>Save trip</Button>
</CardActions>
```

The default remains one div with the existing MD3 padding, trailing alignment and wrapping.
`disableSpacing` removes the existing gap. The container does not install a toolbar role, tab stop
or action behavior; interactive children retain their own behavior. No styling hook, runtime CSS or
client directive is introduced. Static props work in RSC; consumer callbacks/events/refs must obey
React's server/client serialization boundaries.

Replacement components must forward native attributes, children and ref to the actual root and
preserve valid HTML. Slot props retain the default div types; custom required props and polymorphic
ref inference are not supplied. A registered own-prop-only library replacement receives native
props through its registered root slot. Native primitive composition retains both refs and composes
handlers consumer-first, including React 19 cleanup.

## Official sources and compatibility

Read 2026-12-03:

- [MUI CardActions API](https://mui.com/material-ui/api/card-actions/), reporting v9.6.0: `disableSpacing`
  and root/spacing styling conventions. The current page has no separate `slots` table; `root` here
  follows its root anatomy and the general slot convention.
- [MUI structure guide](https://mui.com/material-ui/customization/overriding-component-structure/):
  replacement elements, root props and owner-state callbacks. This package intentionally places
  native props only inside `slotProps`, per its own API policy.
- The API links the exact [v9.6.0 implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardActions/CardActions.js).
  That page and the raw versioned implementation/type URLs were inaccessible in this session;
  implementation inspection remains UNVERIFIED. No MUI implementation was copied.
- [Card design contract](../components/card.md): existing MD3 appearance and provenance.

There is no MUI styling runtime, `sx`, classes/theme override API, MD2 spacing promise, extra action
item wrapper, inferred custom-component API or Figma parity claim. Browser dimensions, themed/RTL
images, built CSS/RSC/streaming and independent QA require parent integration verification. Focused
source types/SSR/composition evidence is recorded under
`test-results/ui-review/all-slots-2026-12-02/card-actions/`.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `cardActionsClasses` from the component's public entry or the package root.

| Key    | Stable class            | Target and purpose                                                |
| ------ | ----------------------- | ----------------------------------------------------------------- |
| `root` | `md3e-CardActions-root` | Passive wrapping action container; children remain owner-rendered |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
