# CardContent slots

CardContent exposes only `children`, `slots` and `slotProps`. Native attributes, generic events,
ARIA/data attributes, `className`, `style` and `ref` belong in `slotProps.root`.

| Slot   | Default | Purpose                                                               |
| ------ | ------- | --------------------------------------------------------------------- |
| `root` | `div`   | Existing card body wrapper with extracted padding and wrapping styles |

```tsx
<CardContent
  slots={{ root: 'section' }}
  slotProps={{ root: { id: 'journey-details', className: 'journey-body', dir: 'rtl' } }}
>
  <h2>Journey details</h2>
  <p>Content and typography remain application-owned.</p>
</CardContent>
```

`CardContentSlots`, `CardContentSlotProps` and `CardContentOwnerState` describe this API. The root
accepts a static object or a callback receiving `{ children }` for the current render. Omitted
children are `undefined`; there is no selection, disabled or other independent state. A callback
resolves once without hooks, and its state is never forwarded to DOM.

The component retains its content and `data-md3-card-content`. Classes concatenate and native
styles/events/ref reach the same root. No extra wrapper, semantic role, tab stop, typography,
height constraint, clipping or client boundary is introduced. Slot props exclude children and raw
HTML. Replacements must forward native props, children and ref to equivalent valid DOM. Registered
own-only library replacements use the shared native-slot bridge; replacement-specific required props
and inferred polymorphic refs are not supplied. Slot props retain the default div's types.

Static serializable slot configuration is compatible with RSC. Events, callback refs and callbacks
must respect React's server/client serialization boundaries. CardContent itself stays hook-free
and styling remains build-time CSS.

## Official references and adaptations

Accessed 2026-12-03:

- [MUI CardContent API](https://mui.com/material-ui/api/card-content/), page reporting v9.6.0,
  identifies the root styling part and its native root/ref convention. The current API does not
  publish a separate slot table.
- [MUI component-structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
  informs semantic replacement and object/callback decoration.
- The API links to [MUI v9.6.0 CardContent implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardContent/CardContent.js),
  but that source URL was inaccessible through the browsing tool; source inspection is UNVERIFIED.
  No MUI code was copied.

The semantic `root` slot adapts the existing body wrapper. MUI's `component`, `classes`, `sx`, theme
runtime, last-child spacing and `.Mui*` classes are not introduced. Root replacement uses `slots.root`;
MD3 spacing and the current default DOM remain this library's contract. Exact existing MD3/AndroidX
sources and visual limitations remain in [the Card design document](../components/card.md).

## Verification

Focused source types and SSR/composition checks live under `card-content/tests`. The dated pre-test
inventory and actual outcomes are in `test-results/ui-review/all-slots-2026-12-02/card-content/`.
CSS extraction, browser layout/visual/input checks, built RSC/hydration and independent QA require
parent integration evidence and remain UNVERIFIED in this component task.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component tokens
and stable semantic classes. Contract expanded before CSS changes on 2026-12-05.
Import `cardContentClasses`, `CardContentClassKey`, `cardContentTokens` and `CardContentTokenKey`
from `/card` or the package root. These maps are readonly plain constants.

| Key    | Stable class            | Target and purpose                                                                                                 |
| ------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `root` | `md3e-CardContent-root` | Actual native body root, including forwarding/registered replacements; private and consumer classes remain merged. |

| Token key       | CSS custom property                     | Target and fallback                                                                                  |
| --------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `paddingBlock`  | `--md-comp-card-content-padding-block`  | Root logical block padding; `16px` on both block edges. Accepts CSS one/two-value logical padding.   |
| `paddingInline` | `--md-comp-card-content-padding-inline` | Root logical inline padding; `16px` on both inline edges. Accepts CSS one/two-value logical padding. |

Defaults stay 16px on all four sides, including a sole/last body, a body before CardActions/media,
and adjacent bodies. There is no last-child bottom-padding increase, sibling-spacing collapse or
implicit typography. Root `min-inline-size: 0` and `overflow-wrap: anywhere` preserve wrapping.
The component has no prop-derived state classes, additional styled slots or portal boundary.

Tokens consume these defaults at their real CSS properties through `var()` fallbacks; no public
default is declared on the root or descendants. Put them on the body or a physical DOM ancestor
such as Card/ThemeProvider; a nested scope changes only its descendants. Block/inline follow the
root's writing mode and direction. For example:

```tsx
<CardContent
  slotProps={{
    root: {
      className: 'journey-body',
      style: { [cardContentTokens.paddingBlock]: '12px', [cardContentTokens.paddingInline]: '20px' },
    },
  }}
>
  Journey details
</CardContent>
```

One ordinary application class can also override root padding in the `app` layer or unlayered CSS,
regardless of library stylesheet order. Generated hashes and compatibility data markers are not
consumer selectors. CardContent does not structurally select another public card part.

The dated independent inventory and scoped outcomes live under
`test-results/ui-review/css-customization/card-content/`. Source SSR/type/lint checks do not establish
fresh extracted CSS, browser layout/cascade, mounted refs/events or built RSC behavior; those remain
parent integration checks until executed against the current package build.
<!-- customization-contract:end -->
