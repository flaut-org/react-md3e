# Typography slots

Typography has one semantic slot: `root`. It defaults to `component`, or `span` when omitted.
`slots.root` takes precedence over `component`. The replacement receives the compiled typography
class, resolved MD3 styling attributes, native props/ref and the unchanged children. A custom root
must forward those decorations to its DOM element.

```tsx
<Typography
  component="h2"
  variant="titleLarge"
  emphasized
  slotProps={{
    root: (state) => ({
      'id': 'trip-heading',
      'dir': 'rtl',
      'className': state.emphasized ? 'featured-heading' : 'heading',
      'aria-describedby': 'trip-description',
    }),
  }}
>
  Plan your trip
</Typography>
```

## Own props and native target

Own props are `component`, `variant`, `emphasized`, `color`, `align`, `noWrap`, `children`, `slots`
and `slotProps`. Every native/custom attribute, `id`, `dir`, raw ARIA/data attribute, `className`,
`style`, generic DOM event and `ref` belongs to `slotProps.root`. Typography no longer inherits
native props or forwards them from the top level. TypeScript JSX accepts unknown dashed attribute
names; that language behavior does not provide a top-level ARIA/data forwarding API.

```tsx
<Typography
  component="a"
  variant="labelLarge"
  slotProps={{ root: { href: '/trips', target: '_blank', rel: 'noreferrer', className: 'trip-link' } }}
>
  Explore trips
</Typography>
```

`TypographyProps<C>` and `TypographySlotProps<C>` preserve native/custom attribute, event and ref
types selected by `component`. Required custom props must be supplied through `slotProps.root`;
when the custom root has required props, the `slotProps` object and its `root` entry are required.
`TypographySlots`, `TypographySlotProps` and `TypographyOwnerState` are exported from the Typography
entry. `slots.root` alone does not infer replacement-specific prop types; use `component` to select
their type. Children and `dangerouslySetInnerHTML` are excluded from native slot props because the
component owns its content through `children`.

`slotProps.root` accepts a static object or an owner-state callback, resolved once per render.
`TypographyOwnerState` contains resolved `component`, `variant`, `emphasized`, `color`, `align` and
`noWrap`; defaults are `span`, `bodyLarge`, `false`, `inherit`, `inherit` and `false`. The component
state describes the own `component` prop even when `slots.root` replaces it. Slot configuration
and owner state are not forwarded as native DOM attributes.

Classes merge with the compiled class. Native styles/events/refs reach the selected root. The
`data-md3-typography`, variant, emphasized, color, align and no-wrap attributes remain owned by
Typography so the selected MD3 appearance stays coherent. The component registers its root with
the internal composition bridge: parents can inject native classes, ARIA relationships, events
and refs when using Typography as another slot or primitive render element. Composition retains
consumer-first handler order, both refs and React 19 cleanup.

## Official counterpart and adaptations

Accessed 2026-12-02 UTC / 2026-12-03 Europe/Kyiv:

- [MUI Typography API](https://mui.com/material-ui/api/typography/), Material UI v9.6.0, and
  [versioned Typography source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Typography/Typography.js):
  root-only anatomy, component selection independent of appearance, and truncation requiring a
  constrained block or inline-block box. Its current API does not expose explicit slots/slotProps;
  this component applies MUI's general slot composition pattern to that root.
- [MUI component structure guidance](https://mui.com/material-ui/customization/overriding-component-structure/):
  semantic root replacement, owner-state callbacks, merged class/style decorations and default
  prop types independent from replacement slots. The requested nested-only native prop API is an
  intentional difference from MUI's top-level native forwarding.
- [Android Material3 Typography](https://developer.android.com/reference/kotlin/androidx/compose/material3/Typography)
  documents the MD3 role families and independent emphasized styles. The existing
  [Typography design document](../components/typography.md) retains exact token revisions and
  numerical adaptations. [MD3 applying type](https://m3.material.io/styles/typography/applying-type)
  required JavaScript in the available web reader; no Figma access is claimed.

No upstream implementation code was copied. Typography retains its 15 MD3 roles plus `inherit`,
separate `emphasized`, named MD3 colors and logical alignment. HTML heading semantics remain an
independent `component` choice. MUI's MD2 h1/body1/caption variants, variantMapping, gutterBottom,
sx, classes, provider requirements and `.MuiTypography-*` class contract are not added.

Typography remains a passive server-compatible component with no hooks, client directive, theme
calculation or runtime CSS insertion. Existing font/token behavior, default DOM and stylesheet
are preserved. Handlers, refs and non-serializable callbacks used across a server/client boundary
still require appropriate consumer client ownership; slots do not automatically create that boundary.

## Focused evidence and limits

Pre-test invariants are recorded in
`test-results/ui-review/all-slots-2026-12-02/typography/invariants.md`. Colocated source type tests
cover own-only props, static/callback slots, polymorphic native/custom props, required custom props,
events, refs and component-owned children. `typography-slots.test.mjs` covers SSR anatomy/rich text,
MD3 data selectors, root replacements, callback state, native decorations and registered event/ref
composition.

The focused source typecheck and six source-transpiled runtime checks passed. The runtime check
used the existing unchanged compiled class module; it did not rebuild CSS or establish visual
parity. Built package exports, browser visuals, real input/ref attachment, hydration, RSC streaming,
RTL geometry, forced colors, reduced motion, independent QA and Figma parity remain UNVERIFIED
until aggregate verification. No visual baselines were generated or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `typographyClasses` from the component's public entry or the package root.

| Key    | Stable class           | Target and purpose                                                           |
| ------ | ---------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Typography-root` | The component-owned native root; exact forwarding follows the slot contract. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
