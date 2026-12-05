# ThemeProvider slots

Reviewed 2026-12-03 against the official [MUI ThemeProvider API](https://mui.com/material-ui/customization/theming/#themeprovider),
[MUI structural slot guidance](https://mui.com/material-ui/customization/overriding-component-structure/)
and [MUI v9.6.0 ThemeProvider implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/styles/ThemeProvider.tsx).
No MUI implementation source was copied.

MUI ThemeProvider distributes a theme through React context and has no native root slot. This
library's ThemeProvider is a CSS scope that renders a native element, so `root` is an explicit
architecture adaptation of MUI's general slot pattern. It stays compatible with RSC and does not
add hooks, context, a client directive, CSS rule insertion or runtime token generation.

| Slot   | Default | Purpose                                                                                 |
| ------ | ------- | --------------------------------------------------------------------------------------- |
| `root` | `div`   | CSS scope, generated token variables, native attributes, styles, event handlers and ref |

The complete own-prop list is `children`, `theme`, `colorScheme`, `slots` and `slotProps`.
Move native attributes, `id`, `dir`, ARIA/data attributes, `className`, `style`, generic DOM events
and `ref` into `slotProps.root`. Native top-level props are not accepted or forwarded.

`ThemeProviderSlotProps.root` accepts a static object or a callback receiving
`ThemeProviderOwnerState`: `{ theme: Theme | undefined, colorScheme: 'light' | 'dark' | 'system' }`.
The callback receives the supplied theme object unchanged; an omitted theme is `undefined` because
the compiled default scope supplies its values through CSS. An omitted color scheme resolves to
`system`. The callback resolves once per render and its state never becomes a DOM attribute.

```tsx
<ThemeProvider
  theme={theme}
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ colorScheme }) => ({ 'id': 'app-theme', 'data-preference': colorScheme }),
  }}
>
  {children}
</ThemeProvider>
```

`slots.root` accepts broad React `ElementType` replacements like MUI's slot pattern. Slot props
retain the default div's types. Replacement-specific required props and polymorphic ref types are
not inferred or supplied: configure extra required props in a consumer adapter and forward native
props, children and ref to the actual scope element. Registered own-prop-only library components
receive native decorations through their registered native root slot.

The compiled scope class merges with the consumer class; generated theme variables merge with
consumer styles, whose values win. ThemeProvider owns `data-md3-theme`, `data-color-scheme` and
children. Root slot types exclude children and raw HTML. The default remains one div without an
additional wrapper. Registration also lets a parent primitive compose native relationships,
handlers and refs into ThemeProvider's root without expanding its public own-prop API.

Static props work in RSC. Owner-state callbacks execute during rendering without hooks; consumer
functions cannot cross an RSC-to-client serialization boundary. Native event handlers and callback
refs belong in consumer client code. Theme generation remains in the separate `/theme` entry.

MUI theme functions, context merging, `sx`, storage-based scheme controls and MUI internals are
outside this API. Existing scope CSS, nested CSS inheritance and descendant motion retain their
existing contract; this slot change does not claim Figma or DOM parity with MUI.

Focused verification is recorded in
`test-results/ui-review/all-slots-2026-12-02/theme-provider/`. Type and source runtime checks cover
callbacks, forwarding, SSR and composition. Browser visual, hydration, automatic CSS extraction,
independent QA and aggregate build checks require parent integration evidence and remain
UNVERIFIED in this component task.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `themeProviderClasses` from the component's public entry or the package root.

| Key    | Stable class              | Target and purpose                                                                      |
| ------ | ------------------------- | --------------------------------------------------------------------------------------- |
| `root` | `md3e-ThemeProvider-root` | CSS scope, generated token variables, native attributes, styles, event handlers and ref |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
