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
tokens and stable semantic classes. Import the readonly `cardActionsClasses` / `CardActionsClassKey`
and `cardActionsTokens` / `CardActionsTokenKey` from `/card` or the package root.

| Key              | Stable class                      | Target and purpose                                                                                               |
| ---------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-CardActions-root`           | Actual native wrapping action container, including replacement roots; private and consumer classes merge.        |
| `disableSpacing` | `md3e-CardActions-disableSpacing` | Same root only when `disableSpacing` is true; defaults the inter-action gap to zero, preserving token overrides. |

| Token key        | CSS custom property                      | Target and fallback                                                                            |
| ---------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `padding`        | `--md-comp-card-actions-padding`         | Root padding shorthand; `16px`. Accepts ordinary CSS padding values.                           |
| `gap`            | `--md-comp-card-actions-gap`             | Root wrapping flex gap in both spacing states; `8px`, or `0px` while `disableSpacing` is true. |
| `alignItems`     | `--md-comp-card-actions-align-items`     | Root cross-axis alignment; `center`.                                                           |
| `justifyContent` | `--md-comp-card-actions-justify-content` | Root main-axis alignment; `flex-end`, which remains trailing in RTL.                           |

Tokens are consumed through `var()` fallbacks, never assigned as library defaults. Set them on the
root via `slotProps.root.style`/class or on a physical ancestor such as Card or ThemeProvider;
nested CardActions inherit them unless a nearer consumer scope overrides them. CardActions owns no
portal and does not copy styles to unrelated elements. Children retain their own component styling.
`disableSpacing` changes only the gap fallback to zero; a supplied gap token remains effective in
both spacing states. Ordinary application classes may override library declarations through the
documented layer ordering. Alignment, spacing and padding do not add wrappers, roles, tab stops or
action behavior.

The compatibility data markers are retained but are not consumer structural selectors. Use the
stable state class rather than `data-disable-spacing`. This intentionally exposes the existing
MD3 gap behavior rather than MUI's per-child margin implementation.
<!-- customization-contract:end -->
