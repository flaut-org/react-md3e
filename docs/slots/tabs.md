# Tabs slots

Tabs declares its own `children`, `variant`, `value`, `defaultValue`, `onChange`, `slots` and
`slotProps`. Native attributes, ARIA/data attributes, events, `id`, `dir`, className, style and ref
belong to `slotProps.root`. The root remains a div around the separately composed list and panels.

| Slot | Default | Purpose                                                                                |
| ---- | ------- | -------------------------------------------------------------------------------------- |
| root | div     | The Base UI root grouping the supplied list and panels; root native attributes and ref |

`TabsSlots`, `TabsSlotProps` and `TabsOwnerState` describe this API. Root props accept an object or a
callback resolved once for each Tabs render. Owner state contains supplied `children`, `value`,
`defaultValue`, `onChange`, normalized `variant` (`primary` by default), and fixed horizontal
`orientation`. Its value is the supplied controlled prop, not a mirror of accepted uncontrolled
selection. No extra selection state or effect is introduced for slot styling.

```tsx
<Tabs
  defaultValue="flights"
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ variant }) => ({ id: 'travel-tabs', className: `travel-${variant}`, dir: 'rtl' }),
  }}
>
  {children}
</Tabs>
```

Root direction resolves before the existing direction provider, preserving inherited/explicit RTL
behavior. Base UI remains responsible for selection, fallback, registration, keyboard interaction
and tab/panel associations. Component-owned orientation, variant and structural markers cannot be
contradicted through root native data attributes. The root does not acquire a tablist role: the
separate TabList owns that role and its accessible name.

The default root class merges with consumer classes, style values retain native override precedence,
and handlers remain native handlers. Ref/children forwarding goes through the actual primitive's
render API, including registered own-prop-only library roots. Replacements must render a compatible
container and forward native props, children and ref. Default slot props remain typed for a div;
replacement-specific required props and automatic polymorphic ref inference are not provided.
Owned children and raw HTML cannot be replaced through slot props.

The existing client boundary remains necessary for Base UI interaction and inherited direction.
CSS stays extracted and no provider or runtime styling engine is added. Respect React serialization:
callbacks, events and refs belong in consumer client code; native tag strings are suitable across
RSC boundaries. Production RSC/hydration validation is part of parent integration.

## Material UI comparison and sources

Reviewed 2026-12-03 against:

- [MUI Tabs API](https://mui.com/material-ui/api/tabs/), current page v9.6.0.
- [MUI v9.6.0 Tabs implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tabs/Tabs.js),
  inspected root/scroller/list/indicator useSlot calls and ownership. No implementation copied.
- [MUI component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/).
- [Base UI Tabs](https://base-ui.com/react/components/tabs), installed 1.9.0 Root state/types/render helper.

`root` matches MUI's semantic name. This library composes a public TabList separately, so list,
indicator and scrolling anatomy belong to that component rather than inert slots on Tabs. MUI's
scrollbar-size and pagination-button/icon slots have no implemented counterpart here. MD3 visual
variants remain primary/secondary; MUI layout variants, vertical tabs, `false` selection sentinel,
classes/sx and theme overrides are not added. Native top-level prop forwarding is intentionally
removed throughout this package. The existing onChange callback keeps the native Event/boolean-veto
contract; MUI uses a React synthetic event. Existing design dimensions, motion sources, adaptations
and Figma limits remain in [the Tabs design document](../components/tabs.md).

## Verification boundaries

Dated discovery and source verification are under
`test-results/ui-review/all-slots-2026-12-02/tabs/`. Colocated tests check public type exclusions,
configuration, SSR composition, controlled null/initial selection, registered roots and native
handler/ref forwarding to the primitive. The source SSR harness uses existing class strings, not
new CSS extraction. Base UI omits merged DOM refs during server rendering, so actual attachment,
cleanup, keyboard/focus, geometry, normal/reduced intermediate motion, viewed images, compiled CSS,
production RSC/hydration and independent QA remain UNVERIFIED pending parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import the readonly `tabsClasses` / `TabsClassKey` and
`tabsTokens` / `TabsTokenKey` from `/tabs` or the package root. The classes reach the actual Base UI
root, including compatible native/custom replacements, alongside the consumer's class. No wrapper
or mirrored selection state is introduced.

| Key         | Stable class          | Target and purpose                                                                     |
| ----------- | --------------------- | -------------------------------------------------------------------------------------- |
| `root`      | `md3e-Tabs-root`      | The Base UI root grouping the supplied list and panels; root native attributes and ref |
| `primary`   | `md3e-Tabs-primary`   | The same root when normalized `variant` is `primary` (including the default)           |
| `secondary` | `md3e-Tabs-secondary` | The same root when `variant` is `secondary`                                            |

The parent owns coupled row presentation. Tokens are read where the design value is consumed;
the library never assigns public token defaults on the root or descendants. A value on an ancestor
or `slotProps.root.style` therefore inherits naturally through the list and tabs, including nested
Tabs unless the application overrides the token there. Private variant defaults reset for each
Tabs root, so an uncustomized nested secondary row retains secondary geometry.

| Token key         | CSS custom property               | Control and exact fallback                                                                                                                                       |
| ----------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeColor`     | `--md-comp-tabs-active-color`     | Selected label/icon color; primary `primary`, secondary `onSurface`. Disabled color retains its own precedence.                                                  |
| `containerColor`  | `--md-comp-tabs-container-color`  | Row surface; `surface`. It is consumed on the actual TabList, not a new parent surface.                                                                          |
| `dividerColor`    | `--md-comp-tabs-divider-color`    | The row's inside 1px divider color; `outlineVariant`. The token does not alter divider geometry.                                                                 |
| `indicatorColor`  | `--md-comp-tabs-indicator-color`  | Both the selected tab's static SSR underline and the measured shared indicator; `primary` in either variant.                                                     |
| `indicatorHeight` | `--md-comp-tabs-indicator-height` | Both underline implementations and selected keyboard-frame bottom clearance; primary `3px`, secondary `2px`. The frame retains its existing extra 1px clearance. |
| `indicatorShape`  | `--md-comp-tabs-indicator-shape`  | Both underline border radii; primary `3px 3px 0 0`, secondary `0px`.                                                                                             |

Color fallbacks use the corresponding `--md-sys-color-*` roles. General indicator geometry controls
remain coupled without reading computed styles: the existing private inherited aliases carry the
same effective value to both underline implementations and the focus-frame inset. Primary measured
label width, secondary full width, focus-pulse timing, label measurement and scroll behavior remain
component/primitive-owned and are not exposed as independent animation or measurement tokens.
TabList, Tab and TabPanel retain their separately documented native slots and visual controls.

```tsx
<Tabs
  slotProps={{
    root: {
      className: 'travel-tabs',
      style: { [tabsTokens.indicatorHeight]: '4px', [tabsTokens.indicatorColor]: 'rebeccapurple' },
    },
  }}
>
  {children}
</Tabs>
```

Browser/primitive-owned state remains a native/ARIA/CSS input, not a new parent state class. Normal
application classes override layered library rules without hash knowledge or selector repetition.
Forced colors intentionally retains system selection/divider colors; reduced-motion behavior and
the existing client/RSC boundaries are unchanged. Fresh emitted CSS/browser/independent QA evidence
is owned by parent integration; scoped source checks do not establish those claims.
<!-- customization-contract:end -->
