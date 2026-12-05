# DialogTitle slots

Own props are `children`, `icon`, `slots` and `slotProps`. Native heading attributes, ARIA, DOM events,
`id`, `dir`, `className`, `style` and React 19 `ref` belong in `slotProps.root`.

| Slot | Default | Purpose                                                                            |
| ---- | ------- | ---------------------------------------------------------------------------------- |
| root | h2      | Actual Base UI Title heading; names its surrounding Dialog                         |
| icon | span    | Existing optional decorative icon wrapper above the heading content; MD3 extension |

Both slots accept native props or callbacks receiving `DialogTitleOwnerState`: the supplied
`children`, supplied `icon` and normalized `hasIcon` (a non-nullish icon was supplied). Root props
resolve before Base UI registers the heading. Therefore a callback-provided root ID is the same ID
used for the title relationship, rather than a late DOM-only override. The icon callback resolves
only when its part mounts. Owner state and slot configuration never become DOM attributes.

```tsx
<DialogTitle
  icon={<JourneyIcon />}
  slots={{ root: 'h3' }}
  slotProps={{
    root: ({ hasIcon }) => ({ 'id': 'journey-title', 'data-illustrated': hasIcon }),
    icon: { className: 'journey-title-icon' },
  }}
>
  Choose a journey
</DialogTitle>
```

The primitive remains mounted, retaining its dialog context and generated identity when no explicit
ID is supplied. Slot replacement uses its render composition. Forward native props, children and ref
to the actual heading; a custom root must preserve heading semantics. The icon remains `aria-hidden`
and must stay decorative. Compiled classes merge with consumer classes; consumer style values win.
The title owns its structural marker, icon-presence marker and children. Slot props exclude children
and raw HTML. Native handlers and callback-ref cleanup are preserved; neither part adds a default
tab stop or independent interaction state.

The existing client boundary remains necessary for Base UI context/registration. Styling stays
extracted CSS. RSC callers may compose this client part, but callback slot props, native handlers
and refs belong in consumer client code under React's serialization rules. Default markup, title
spacing, icon sizing and parent-controlled modal motion are unchanged. Custom replacements own
their styles/functionality and must preserve the expected structure.

## Material UI compatibility and sources

Read 2026-12-03:

- [MUI DialogTitle API](https://mui.com/material-ui/api/dialog-title/) reports Material UI v9.6.0,
  identifies the root and inherits Typography props. It has no dedicated slots table.
- [MUI v9.6.0 DialogTitle implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogTitle/DialogTitle.js)
  confirms the heading root and dialog title ID relationship. The source linked by the API was
  accessible and inspected. No source was copied.
- [MUI structural customization guide](https://mui.com/material-ui/customization/overriding-component-structure/)
  supplies the semantic root/replacement and object/callback conventions.
- [Base UI Dialog Title](https://base-ui.com/react/components/dialog) and installed 1.9.0 Title
  implementation supply the preserved heading registration/render behavior.
- [Library Dialog design](../components/dialog.md) retains MD3/AndroidX provenance and web adaptations.

Root follows MUI's anatomy name; icon describes the existing MD3-specific part. The library retains
its explicit content/icon API instead of inheriting MUI Typography/native props. No MUI variant,
component, classes, sx or theme-override API is added. To change the heading element use `slots.root`;
its native prop/ref typing remains the default heading type. Replacement-specific required props
need a consumer adapter. No MUI DOM/CSS-class or Figma parity is implied.

Focused types and five source SSR/composition checks are recorded with the dated pre-test inventory
under `test-results/ui-review/all-slots-2026-12-02/dialog-title/`. Source smoke substitutes class names,
so it proves neither emitted CSS nor visual layout. Live dialog naming/focus, native DOM ref lifecycle,
hydration, normal/reduced intermediate motion, actual images, built package checks and independent QA
remain UNVERIFIED until parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `dialogTitleClasses` from the component's public entry or the package root.

| Key    | Stable class            | Target and purpose                                                                 |
| ------ | ----------------------- | ---------------------------------------------------------------------------------- |
| `root` | `md3e-DialogTitle-root` | Actual Base UI Title heading; names its surrounding Dialog                         |
| `icon` | `md3e-DialogTitle-icon` | Existing optional decorative icon wrapper above the heading content; MD3 extension |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
