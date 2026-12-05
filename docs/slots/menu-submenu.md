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

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `menuSubmenuClasses` from the component's public entry or the package root.

| Key           | Stable class                   | Target and purpose                      |
| ------------- | ------------------------------ | --------------------------------------- |
| `root`        | `md3e-MenuSubmenu-root`        | The corresponding semantic native slot. |
| `backdrop`    | `md3e-MenuSubmenu-backdrop`    | The corresponding semantic native slot. |
| `positioner`  | `md3e-MenuSubmenu-positioner`  | The corresponding semantic native slot. |
| `trigger`     | `md3e-MenuSubmenu-trigger`     | The corresponding semantic native slot. |
| `content`     | `md3e-MenuSubmenu-content`     | The corresponding semantic native slot. |
| `leadingIcon` | `md3e-MenuSubmenu-leadingIcon` | The corresponding semantic native slot. |
| `label`       | `md3e-MenuSubmenu-label`       | The corresponding semantic native slot. |
| `trailing`    | `md3e-MenuSubmenu-trailing`    | The corresponding semantic native slot. |
| `arrow`       | `md3e-MenuSubmenu-arrow`       | The corresponding semantic native slot. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
