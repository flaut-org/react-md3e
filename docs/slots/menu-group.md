# MenuGroup slots

MenuGroup exposes only `children`, `label`, `slots` and `slotProps` at the top level. Native
attributes, ARIA, DOM events, className, style and ref belong to the corresponding slot.

| Slot  | Default | Purpose                                                                      |
| ----- | ------- | ---------------------------------------------------------------------------- |
| root  | div     | Actual Base UI group enclosing the related menu items                        |
| label | div     | Existing optional group caption, including its private compensated text span |

Both slot props accept an object or a callback receiving `MenuGroupOwnerState`: the current supplied
`label` and `children`. The component has no independent selection or open state. Each callback
resolves once per render with the same state object. `MenuGroupSlots` and `MenuGroupSlotProps`
describe the replacement map and native prop targets.

```tsx
<MenuGroup
  label="Document actions"
  slots={{ root: 'section' }}
  slotProps={{
    root: { 'id': 'documents', 'aria-label': 'Document commands' },
    label: { className: 'document-caption' },
  }}
>
  <MenuItem>Open document</MenuItem>
</MenuGroup>
```

Base UI Group and GroupLabel remain the actual primitives. Native/custom roots replace their DOM
through render composition; forwarding components must retain props, children and ref on the actual
node. Registered own-prop-only library replacements use the shared native-slot bridge. Classes and
styles merge with defaults; the group role, structural marker, caption ownership and caption's
`aria-hidden` semantics remain protected. An explicit root `aria-labelledby` has precedence; otherwise
an explicit `aria-label` suppresses the inferred caption association. Base UI owns the implicit
client-side caption ID association. The caption remains mounted only when `label != null`.

The existing client boundary is retained because Base UI owns group/label registration. No provider,
CSS runtime, extra animation, observer or generated rule is introduced by slots. Static configuration
can cross RSC boundaries; callback slots, handlers and refs belong in consumer client code.
Custom slot props retain the default div's types; replacement-specific required props are not inferred.
Children and raw HTML are not native slot escape hatches.

## Official sources and adaptations

Read 2026-12-03:

- [MUI Menu API](https://mui.com/material-ui/api/menu/) and
  [MUI v9.6.0 Menu declarations](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/Menu/Menu.d.ts).
- [MUI ListSubheader API](https://mui.com/material-ui/api/list-subheader/), the closest caption
  composition counterpart. The current page reports v9.6.0 and has no formal slot map.
- [MUI structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
  for semantic root/interior replacement and owner-state callbacks.
- [Base UI Menu groups](https://base-ui.com/react/components/menu#group) and
  [group captions](https://base-ui.com/react/components/menu#group-label), plus installed 1.9.0
  `menu/group/MenuGroup.mjs` and `menu/group-label/MenuGroupLabel.mjs` for native registration.

Material UI has no separate MenuGroup export in the inspected catalog. `root` follows its structural
convention; `label` is an explicit adaptation of our existing accessible group caption. Parent Menu
slots such as paper/list/transition/backdrop are not fabricated on a passive group. MUI ListSubheader
palette, sticky/inset/gutter APIs, classes/sx and MD2 DOM/style compatibility are outside this API.
No MUI implementation source was copied. The exact ListSubheader implementation URL was attempted
but unavailable through the browsing tool; its source implementation inspection remains UNVERIFIED.
[Menu design notes](../components/menu.md) retain the MD3 sources and grouped-surface adaptation.

## Verification boundaries

Dated pre-test invariants and focused source type/SSR/composition evidence are under
`test-results/ui-review/all-slots-2026-12-02/menu-group/`. Server HTML checks anatomy, native
forwarding and explicit associations only; client implicit association, live input/ref lifecycle,
images, intermediate normal/reduced motion, extracted CSS, hydration and independent QA require
parent integration evidence and remain UNVERIFIED in this component task.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `menuGroupClasses` from the component's public entry or the package root.

| Key     | Stable class           | Target and purpose                                                           |
| ------- | ---------------------- | ---------------------------------------------------------------------------- |
| `root`  | `md3e-MenuGroup-root`  | Actual Base UI group enclosing the related menu items                        |
| `label` | `md3e-MenuGroup-label` | Existing optional group caption, including its private compensated text span |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
