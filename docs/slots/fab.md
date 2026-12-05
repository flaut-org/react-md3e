# Fab slots

Read 2026-12-03 against [MUI Fab API](https://mui.com/material-ui/api/fab/) (v9.6.0) and
[the MUI structural slot guide](https://mui.com/material-ui/customization/overriding-component-structure/).
The exact API-linked [v9.6.0 implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Fab/Fab.js)
was inaccessible, so source inspection is UNVERIFIED. No MUI implementation was copied.

| Slot | Default                                | Contract                                                                                       |
| ---- | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| root | button, or a when own href is supplied | Actual Button/Base UI interactive root; native attrs, handlers, style/class and ref            |
| icon | span                                   | Existing decorative wrapper around children; required icon marker and aria-hidden remain owned |

MUI documents its root customization but currently has no formal Fab interior-slot table. `root`
follows its general structural convention; `icon` is an explicit MD3 extension for existing anatomy.
The delegated Button label and ripple remain private. No absent loading/focus-highlight/label slot is
introduced, and there is no `.Mui*`, MD2 DOM, theme-context or styling-runtime compatibility promise.

The complete own-prop list is `children`, `size`, `color`, `lowered`, `disabled`, `disableRipple`,
`href`, `slots` and `slotProps`. Every generic native prop moves into `slotProps.root`: id, dir,
ARIA/data attributes, native click/keyboard/pointer handlers, type/name/value/form, target/rel/download,
className/style and ref. The button branch has no href; the explicit own href selects the link branch
and remains the navigation destination. There is no separate component prop; use slots.root.

```tsx
<Fab
  size="medium"
  color="tertiaryContainer"
  slots={{ icon: 'span' }}
  slotProps={{
    root: ({ size }) => ({
      'aria-label': `Create ${size}`,
      'type': 'submit',
      'name': 'intent',
      'value': 'create',
    }),
    icon: { className: 'create-icon' },
  }}
>
  <AddIcon />
</Fab>
```

Icon-only actions require a nonempty `aria-label` or `aria-labelledby` on the root. `slotProps` and
its root entry are required in the public type; both static and callback roots retain that naming
requirement. `FabRootSlotProps`, `FabSlotProps`, `FabSlots` and `FabOwnerState` describe the API.
For a link, `FabLinkProps` or `FabSlotProps<'a'>` accepts anchor attributes/ref; the default button
branch uses button attributes/ref. Custom replacement-specific required props and ref inference are
not automatic: use a native-forwarding consumer adapter and preserve the correct native semantics.

Both callbacks receive the same configuration state once per Fab render: current `children`,
normalized `size` (regular), `color` (primaryContainer), `lowered`, `disabled`, `disableRipple` (false)
and supplied `href` (undefined when absent). This is not a mirror of focus, hover, ripple progress or
DOM state. Callback functions and slot configuration are never forwarded as native attributes.

Root classes/styles merge with Button and FAB presentation classes; handlers compose consumer-first
and both ref cleanups survive primitive composition. Own size/color/lowered/icon-only identities,
disabled state and action semantics remain protected. Native aria-pressed cannot turn Fab into a
toggle. The icon remains aria-hidden and an explicitly focusable/custom icon is removed from the
sequential tab order. Owner-rendered icon children and raw HTML cannot be overridden by slot props.
Disabled links remove href, announce aria-disabled and prevent primary/auxiliary activation; native
buttons retain Base UI interaction, safe default type=button and explicit form attributes.

The passive Fab/shared FabButton wrappers retain their server compatibility and delegate interaction
to Button's existing client boundary. Static native slot objects are serializable. Event handlers,
refs and function-valued configuration must respect React's RSC/client serialization rules; provide
consumer client adapters when customization crosses a client boundary. Slots add no runtime CSS,
provider or styling-driven client directive. Existing family CSS and geometry remain unchanged.

Material 3 size/color names stay as documented in [Floating action buttons](../components/fab.md):
small/regular/medium/large and explicit tone/container roles. MUI's variant, default palette aliases,
sx/classes and focus-ripple configuration are not added by this migration. Applications retain
placement and scroll behavior. ExtendedFab and FabMenu are separate public components with their
own slot contracts.

Focused source types and five SSR/composition checks are recorded under
`test-results/ui-review/all-slots-2026-12-02/fab/`, including the pre-test invariant inventory.
The source runtime smoke uses CSS class stubs and therefore does not establish extraction or visual
quality. Browser/form/focus/ref lifecycle, normal/reduced-motion frames, production RSC/hydration,
automatic CSS loading, independent QA and unexecuted engines remain UNVERIFIED in this component task;
the parent coordinates aggregate verification.

<!-- customization-contract:start -->

## CSS customization

Contract recorded before CSS changes, 2026-12-05. The [customization contract](../customization.md)
defines the `md3e` layer, physical inheritance and ordinary application-class overrides. Import
`fabClasses` / `FabClassKey` and `fabTokens` / `FabTokenKey` from the public Fab entry or package root.

| Key                                                                                                                                             | Stable class        | Target and condition                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `root`                                                                                                                                          | `md3e-Fab-root`     | Actual Button/Base UI button or link, including native, forwarding and registered root replacements; consumer classes merge. |
| `icon`                                                                                                                                          | `md3e-Fab-icon`     | Existing decorative icon wrapper, including replacements; no new wrapper.                                                    |
| `sizeSmall`, `sizeRegular`, `sizeMedium`, `sizeLarge`                                                                                           | `md3e-Fab-<key>`    | Root; exactly one class for normalized own `size`.                                                                           |
| `colorPrimaryContainer`, `colorSecondaryContainer`, `colorTertiaryContainer`, `colorPrimary`, `colorSecondary`, `colorTertiary`, `colorSurface` | `md3e-Fab-<key>`    | Root; exactly one class for normalized own `color`.                                                                          |
| `lowered`                                                                                                                                       | `md3e-Fab-lowered`  | Root when own `lowered` is true.                                                                                             |
| `disabled`                                                                                                                                      | `md3e-Fab-disabled` | Root when own `disabled` is true; native/ARIA semantics remain authoritative.                                                |

Browser/primitive state inputs remain CSS-driven. Hover, active and focus do not add React state or
classes. The delegated Button label, ripple and state layer remain private Fab anatomy. Shared
structural selectors use semantic class constants; the direct consumer-supplied SVG selector is an
intentional exception because arbitrary icon children do not acquire a library class.

| Token key                | CSS custom property                      | Consumption and original fallback                                                                                                            |
| ------------------------ | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerSize`          | `--md-comp-fab-container-size`           | Both square dimensions in every size: small 40px, regular 56px, medium 80px, large 96px.                                                     |
| `containerShape`         | `--md-comp-fab-container-shape`          | Resting/pressed corner radius in every size: system medium/large/large-increased/extra-large, with 12/16/20/28px fallbacks. No press morph.  |
| `iconSize`               | `--md-comp-fab-icon-size`                | Icon wrapper dimensions/font size and default direct SVG sizing: 24/24/28/36px. Consumer inline SVG sizing retains normal inline precedence. |
| `containerColor`         | `--md-comp-fab-container-color`          | All seven color roles and disabled fallback. Original role is the explicit container/tone; surface uses surfaceContainerHigh.                |
| `color`                  | `--md-comp-fab-color`                    | All seven foreground roles and disabled fallback. Original role is the matching on-role; surface uses primary.                               |
| `elevation`              | `--md-comp-fab-elevation`                | General shadow in resting, lowered, hover and disabled states; original resting level 3.                                                     |
| `hoverElevation`         | `--md-comp-fab-hover-elevation`          | Hover shadow before general elevation; original level 4.                                                                                     |
| `loweredElevation`       | `--md-comp-fab-lowered-elevation`        | Lowered resting shadow before general elevation; original level 1.                                                                           |
| `loweredHoverElevation`  | `--md-comp-fab-lowered-hover-elevation`  | Lowered hover shadow before hoverElevation, loweredElevation and elevation; original level 2.                                                |
| `disabledContainerColor` | `--md-comp-fab-disabled-container-color` | Disabled background before containerColor; original onSurface 10% / transparent.                                                             |
| `disabledColor`          | `--md-comp-fab-disabled-color`           | Disabled foreground before color; original onSurface 38% / transparent.                                                                      |
| `disabledElevation`      | `--md-comp-fab-disabled-elevation`       | Disabled shadow before elevation; original none. Disabled ignores hover/lowered-specific controls.                                           |

All public fallback candidates precede all matching private `--_md3e-context-fab-*` composition
defaults, then the exact system/literal default. For example, a public general elevation beats a
Toolbar's contextual hover elevation. Toolbar may supply private size, shape, color and elevation
defaults without shadowing ancestor public overrides. Public properties are read only: no inline
or descendant defaults and no computed-style copying. Set tokens on a common ancestor or the actual
root; a separate/portaled menu is not this root's physical descendant.

Defaults and interaction remain delegated to the existing shared FabButton/Button; no public
ExtendedFab or FabMenu API is changed by this contract. Forced colors intentionally uses system
ButtonFace/ButtonText/GrayText/Highlight rather than decorative color tokens. Reduced-motion,
RTL, hit-area expansion, native forms/links, refs and event order remain unchanged.

The MUI API was re-read on 2026-12-05 (v9.6.0); its root/state class convention informs these
names, not its MD2 sizes, palette, DOM or styling runtime. The pinned AndroidX URL in the component
design guide was unavailable on this date; measurements retain the previously documented official
source/adaptation, with no new conformance claim. Focused rendered/type checks are recorded under
`test-results/ui-review/css-customization/fab/`; fresh compiled CSS, browser/motion and independent
QA are coordinated by the parent and remain UNVERIFIED until actually run.
<!-- customization-contract:end -->
