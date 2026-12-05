# MenuSubmenu slots

MenuSubmenu exposes explicit own props and eleven real slots. Generic native attributes, DOM events,
`id`, `dir`, `className`, `style` and `ref` belong in a corresponding `slotProps` entry. Former popup
native props normally move to `slotProps.paper`; decorate the parent-menu item with `slotProps.trigger`.

| Slot         | Actual default target                                           |
| ------------ | --------------------------------------------------------------- |
| root         | Native portal div for the child menu                            |
| backdrop     | Optional Base UI backdrop div, configured only when requested   |
| positioner   | Child-menu anchor/collision positioner div                      |
| paper / list | One combined styled popup/menu div; explicit aliases            |
| trigger      | Base UI submenu-trigger div with menuitem semantics             |
| content      | Span containing the trigger's existing compensated content tree |
| leadingIcon  | Decorative span around supplied leading content, when present   |
| label        | Span containing the supplied label                              |
| trailing     | Existing decorative span containing the arrow                   |
| arrow        | Decorative SVG with the existing direction-chevron path         |

```tsx
<MenuSubmenu
  label="Export"
  slots={{ trigger: ForwardingMenuItem, paper: ForwardingSurface }}
  slotProps={{
    trigger: { id: 'export-trigger', className: 'export-command' },
    paper: { 'aria-label': 'Export formats' },
    label: { id: 'export-label' },
    arrow: (state) => ({ 'data-current-open': state.open }),
  }}
>
  <MenuItem>PDF document</MenuItem>
  <MenuItem>Text document</MenuItem>
</MenuSubmenu>
```

Every slot accepts a static object or an owner-state callback. `MenuSubmenuOwnerState` includes the
own content/state/position configuration, accepted `open`, effective inherited `disabled`, inherited
or overridden `variant`/`density`, and normalized `loopFocus`, `layout`, `offset`, `collisionPadding`,
`positionMethod` and `keepMounted`. Controlled `open` takes precedence over defaultOpen; cancelled
requests do not update the accepted uncontrolled state. Base UI highlight details remain private.
Callbacks resolve once per component render and their values never become DOM configuration objects.

The submenu inherits its parent's variant/density/disabled configuration. Its layout defaults to
standard independently of the parent's grouped layout. Opening remains inline-end/start with existing
collision handling. Explicit ltr/rtl direction from the native popup slots (list, paper, positioner,
root, then trigger precedence) also configures the submenu's keyboard direction and trigger DOM.
Without an explicit override, the parent direction remains inherited. HTML auto-direction is native
content behavior; no new automatic keyboard-direction detection is claimed.

Paper and list share one node. List wins ordinary native values and style keys; classes, handlers
(list before paper) and both refs compose. Supply one replacement or the same component for both;
distinct simultaneous replacements throw. Replacing either does not create a separate MenuList.
Backdrop mounts only when configured, using the existing pointer-transparent default layer. There
is no Grow-compatible transition slot: extracted MD3 CSS and Base UI presence own lifecycle.

The actual Base UI SubmenuRoot/SubmenuTrigger/Popup primitives retain selection registration,
roving focus, child entry/exit and dismissal. Trigger IDs are passed to the primitive before
registration and name its child popup. Label IDs and explicit native accessible names preserve
associations. Required roles, tab order, expanded/controls/disabled relationships and state selectors
remain primitive-owned. Generic trigger event handlers compose with ripple and primitive handlers;
consumer cancellation uses the normal native event. The arrow remains hidden from assistive
technology and nonfocusable; its viewBox/path remain owned content.

Custom replacements must forward native props, children and ref to the matching actual node and
preserve semantic HTML. Registered own-prop-only library components receive native decoration through
the shared bridge. Classes/styles merge with defaults and refs retain primitive registration. Extra
replacement-specific required props and polymorphic ref inference are not supplied automatically.
Use a consumer adapter for those requirements. Custom replacement styling/functionality is its own
responsibility, consistent with MUI's structural replacement guidance.

Own props are `children`, `label`, `leading`, `textValue`, `open`, `defaultOpen`, `onOpenChange`,
`onClose`, `disabled`, `loopFocus`, `layout`, `variant`, `density`, `offset`, `collisionPadding`,
`positionMethod`, `container`, `keepMounted`, `finalFocus`, `slots` and `slotProps`.
The public types are `MenuSubmenuSlots`, `MenuSubmenuSlotProps` and `MenuSubmenuOwnerState`.

The component remains a client boundary for existing interaction/context/ripple and open state.
RSC can compose a menu using serializable slot configuration; portalled descendants mount in the
browser. Functions, native events and callback refs must respect the server/client serialization
boundary. The change adds no styling runtime, theme provider or runtime token generation.

## Official sources and adaptations

Accessed 2026-12-03:

- [MUI Menu API, reporting Material UI v9.6.0](https://mui.com/material-ui/api/menu/#slots)
  and [versioned Menu.js](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/Menu/Menu.js):
  names root/paper/list/backdrop plus an incompatible Grow transition architecture. No source copied.
- [MUI MenuItem API](https://mui.com/material-ui/api/menu-item/) and
  [Menu composition guide](https://mui.com/material-ui/react-menu/): the current page has no separate
  public MenuSubmenu contract or nested-menu section. Trigger/content/arrow names are this library's
  explicit MD3 composition extensions rather than a claim of a matching MUI export.
- [MUI structure guide](https://mui.com/material-ui/customization/overriding-component-structure/):
  replacement/slot-prop conventions; this library deliberately keeps native props off the top level.
- [Base UI Menu nesting](https://base-ui.com/react/components/menu#nested-menu), installed 1.9.0
  SubmenuRoot/SubmenuTrigger/Popup source, and
  [WAI-ARIA menu/menubar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/): preserved nested
  keyboard/association behavior. Base UI distinguishes pointer popup focus from highlighted keyboard entry.
- [Menu design](../components/menu.md) retains MD3/AndroidX geometry, unfolding and adaptation sources.

No MUI dependency, `.Mui*` selectors, Modal DOM equivalence, MD2 aliases, new menu variants or Figma
parity is introduced. Source types and focused browser checks are colocated under this component.
Dated pre-test invariants, retained harness/oracle investigations and executed verification live in
`test-results/ui-review/all-slots-2026-12-02/menu-submenu/`. Fresh CSS extraction, built-package/RSC
hydration, intermediate motion, other engines and independent QA require parent integration evidence.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, physical DOM inheritance
and ordinary-class override guarantee. Import `menuSubmenuClasses`, `MenuSubmenuClassKey`,
`menuSubmenuTokens` and `MenuSubmenuTokenKey` from `/menu` or the package root.

| Key                 | Stable class                         | Target and purpose                                                                               |
| ------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `root`              | `md3e-MenuSubmenu-root`              | Child Base UI portal div; not a wrapper around the trigger.                                      |
| `backdrop`          | `md3e-MenuSubmenu-backdrop`          | Optional pointer-transparent backdrop.                                                           |
| `positioner`        | `md3e-MenuSubmenu-positioner`        | Child anchor/collision positioner.                                                               |
| `paper`             | `md3e-MenuSubmenu-paper`             | Combined child popup/menu surface.                                                               |
| `list`              | `md3e-MenuSubmenu-list`              | The same native element as paper.                                                                |
| `trigger`           | `md3e-MenuSubmenu-trigger`           | Actual Base UI submenu-trigger menuitem or native replacement.                                   |
| `content`           | `md3e-MenuSubmenu-content`           | Existing compensated row-body span/replacement.                                                  |
| `leadingIcon`       | `md3e-MenuSubmenu-leadingIcon`       | Existing decorative wrapper when leading content is supplied.                                    |
| `label`             | `md3e-MenuSubmenu-label`             | Primary label span/replacement, retaining its accessible-name ID.                                |
| `trailing`          | `md3e-MenuSubmenu-trailing`          | Existing decorative arrow wrapper/replacement.                                                   |
| `arrow`             | `md3e-MenuSubmenu-arrow`             | Existing hidden, nonfocusable direction-chevron SVG/replacement.                                 |
| `text`              | `md3e-MenuSubmenu-text`              | Existing text-layout wrapper; styling-only, not a replacement slot.                              |
| `labelContainer`    | `md3e-MenuSubmenu-labelContainer`    | Existing primary-text wrapper; owns coupled label typography. Styling-only.                      |
| `trailingContainer` | `md3e-MenuSubmenu-trailingContainer` | Existing end-content wrapper; styling-only.                                                      |
| `disabled`          | `md3e-MenuSubmenu-disabled`          | Trigger when Base UI's live effective disabled state is true, including inherited Menu disabled. |

Popup nodes also retain Menu's semantic presentation classes. `menuTokens` own popup size, surface,
shape, spacing, backdrop and elevation; `menuGroupTokens` / `menuRadioGroupTokens` own grouped parts.
MenuSubmenu tokens own the independent trigger/arrow skin, not a duplicate popup design system.

| Key                        | CSS custom property                                  | Target, state or fallback                                                                                                                    |
| -------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                | `--md-comp-menu-submenu-min-height`                  | Trigger minimum height; inherited Menu default 48px, fine-pointer densities -1/-2/-3 44/40/36px, coarse pointers 48px. Wrapping may grow it. |
| `gap`                      | `--md-comp-menu-submenu-gap`                         | Coupled trigger/body spacing, 12px.                                                                                                          |
| `paddingBlock`             | `--md-comp-menu-submenu-padding-block`               | Trigger block inset, 8px.                                                                                                                    |
| `paddingInline`            | `--md-comp-menu-submenu-padding-inline`              | Trigger inline inset, 16px.                                                                                                                  |
| `containerShape`           | `--md-comp-menu-submenu-container-shape`             | All trigger corners; default inner 4px, outer first/last corners follow Menu/group geometry.                                                 |
| `containerColor`           | `--md-comp-menu-submenu-container-color`             | Trigger background, transparent.                                                                                                             |
| `disabledContainerColor`   | `--md-comp-menu-submenu-disabled-container-color`    | Disabled background, then general background, then transparent.                                                                              |
| `labelColor`               | `--md-comp-menu-submenu-label-color`                 | Primary label color, inherited Menu label color.                                                                                             |
| `iconColor`                | `--md-comp-menu-submenu-icon-color`                  | Leading icon color, inherited Menu icon color.                                                                                               |
| `trailingColor`            | `--md-comp-menu-submenu-trailing-color`              | Arrow wrapper color, inherited Menu supporting color.                                                                                        |
| `disabledLabelColor`       | `--md-comp-menu-submenu-disabled-label-color`        | Disabled label, then general label color, then 38% Menu disabled color.                                                                      |
| `disabledIconColor`        | `--md-comp-menu-submenu-disabled-icon-color`         | Disabled icon, then general icon color, then 38% Menu disabled color.                                                                        |
| `disabledTrailingColor`    | `--md-comp-menu-submenu-disabled-trailing-color`     | Disabled arrow wrapper, then general trailing color, then 38% Menu disabled color.                                                           |
| `fontFamily`               | `--md-comp-menu-submenu-font-family`                 | Coupled trigger/label/trailing typography; labelLarge family.                                                                                |
| `fontSize`                 | `--md-comp-menu-submenu-font-size`                   | Coupled typography; labelLarge 14px.                                                                                                         |
| `lineHeight`               | `--md-comp-menu-submenu-line-height`                 | Coupled typography; labelLarge 20px.                                                                                                         |
| `fontWeight`               | `--md-comp-menu-submenu-font-weight`                 | Coupled typography; labelLarge weight 500.                                                                                                   |
| `letterSpacing`            | `--md-comp-menu-submenu-letter-spacing`              | Coupled typography; labelLarge tracking.                                                                                                     |
| `iconSize`                 | `--md-comp-menu-submenu-icon-size`                   | Leading wrapper size/font-size, 20px; also the general fallback for arrow size.                                                              |
| `arrowSize`                | `--md-comp-menu-submenu-arrow-size`                  | Arrow inline/block size, then general iconSize, then 20px.                                                                                   |
| `arrowColor`               | `--md-comp-menu-submenu-arrow-color`                 | SVG fill, then currentColor from the trailing wrapper, including disabled color.                                                             |
| `openStateLayerColor`      | `--md-comp-menu-submenu-open-state-layer-color`      | Open trigger gradient color, inherited Menu state-layer color.                                                                               |
| `openStateLayerOpacity`    | `--md-comp-menu-submenu-open-state-layer-opacity`    | Open gradient opacity, a percentage value; 8%.                                                                                               |
| `hoverStateLayerOpacity`   | `--md-comp-menu-submenu-hover-state-layer-opacity`   | Highlight/hover pseudo-layer opacity, number 0.08. Disabled suppresses it.                                                                   |
| `pressedStateLayerOpacity` | `--md-comp-menu-submenu-pressed-state-layer-opacity` | Pressed pseudo-layer opacity, number 0.1; existing ripple-ink suppression retained.                                                          |
| `focusRingColor`           | `--md-comp-menu-submenu-focus-ring-color`            | Focus outline color, secondary; Highlight in forced colors.                                                                                  |
| `focusRingWidth`           | `--md-comp-menu-submenu-focus-ring-width`            | Focus outline width, 3px.                                                                                                                    |
| `focusRingOffset`          | `--md-comp-menu-submenu-focus-ring-offset`           | Focus outline inset, -3px.                                                                                                                   |

Declare trigger tokens on `slotProps.trigger` or a physical ancestor. A trigger is not the physical
ancestor of its portaled child: trigger-local Menu or MenuSubmenu tokens are not copied into the
popup. Put shared tokens on a theme/container ancestor, or popup controls on root/paper/list slots.
Library CSS only reads public properties; it declares no public override defaults. General controls
remain effective in disabled/open states and specific disabled controls take priority. An explicit
`arrowColor` controls the SVG fill in every state; omit it to follow enabled/disabled trailing colors.

Browser focus/hover, Base UI open/highlight/disabled attributes and reduced motion remain CSS inputs;
no styling state is mirrored. The existing controller-owned ripple-ink presence predicate only avoids
a duplicate pressed layer, and projected consumer SVG/image sizing is not a public structural API.
<!-- customization-contract:end -->
