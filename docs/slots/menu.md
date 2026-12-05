# Menu slots

Menu exposes only its declared component props at the top level. Put native attributes, generic
events, `id`, `dir`, `className`, `style` and `ref` in the corresponding `slotProps` entry. Existing
popup native props move to `slotProps.paper`; `slotProps.list` targets that same element.

```tsx
<Menu
  trigger={<Button>Commands</Button>}
  slots={{ paper: ForwardingSurface }}
  slotProps={{
    trigger: { ref: triggerRef },
    paper: (state) => ({
      'aria-label': 'Document commands',
      'className': state.open ? 'open-commands' : undefined,
      'ref': popupRef,
    }),
    positioner: { 'data-testid': 'commands-positioner' },
  }}
>
  <MenuItem>New document</MenuItem>
</Menu>
```

| Part         | Actual target                                       | Replacement                         |
| ------------ | --------------------------------------------------- | ----------------------------------- |
| `root`       | Base UI portal's native div                         | `slots.root`                        |
| `positioner` | Anchor/collision positioner div                     | `slots.positioner`                  |
| `paper`      | Styled popup and command-list div                   | `slots.paper`                       |
| `list`       | The same styled popup/list div                      | `slots.list`                        |
| `backdrop`   | Optional Base UI backdrop div before the positioner | `slots.backdrop`                    |
| `trigger`    | The supplied trigger's actual native button         | Existing required `trigger` element |

`paper` and `list` are explicit aliases for this library's combined surface and menu node. Native
props merge from paper to list: list wins ordinary attributes/style keys, classes combine, list's
handler runs before paper's, and both refs receive the same element and cleanup. Supply one
replacement, or the identical component for both aliases. Different simultaneous replacements throw
an actionable error; separate Paper/MenuList nodes are not implied. The default topology is unchanged,
including direct grouped surfaces and unfolding compensation.

The required `trigger` element already supplies its replacement API, so `slots.trigger` is absent.
`slotProps.trigger` adds native button props through the actual Base UI trigger. Registered library
buttons receive primitive props through their own native root slot; ordinary custom triggers must
forward native button props/ref. Original trigger content, native handlers and refs survive. The
supplied trigger's handlers run before the primitive-composed slot handlers.

The backdrop renders only when `slots.backdrop` or `slotProps.backdrop` is configured. It is
transparent and pointer-transparent by default. Base UI Root continues to own modal interaction,
outside dismissal, focus and scroll behavior. Native styles can customize the optional visual layer;
configuring one does not introduce a backdrop into menus that omit it.

Every slot-prop object also accepts an owner-state callback. It receives current accepted `open`,
effective `disabled`, and resolved defaults for `loopFocus`, `modal`, `variant`, `density`, `layout`,
`placement`, `offset`, `collisionPadding`, `positionMethod` and `keepMounted`, alongside declared own
props. Callbacks resolve once per Menu render. Base UI transition details are private. Cancellation
by false or by newly preventing the native callback event keeps accepted state unchanged; an event
already prevented by keyboard handling does not acquire a second cancellation signal.

Required menu roles, trigger relationships, focus tab index and MD3 state/data selectors remain
component-owned. Replacements retain compiled classes and must forward native props, children and ref
to their actual element. Owner state and slot configuration never become native attributes.

Own props remain `children`, `trigger`, `open`, `defaultOpen`, `onOpenChange`, `onClose`, `disabled`,
`loopFocus`, `modal`, `variant`, `density`, `layout`, `placement`, `anchorEl`, `offset`,
`collisionPadding`, `positionMethod`, `container`, `keepMounted`, `finalFocus`, `slots` and `slotProps`.

## Sources and compatibility

Inspected 2026-12-02 UTC:

- Official [MUI Menu API, Material UI 9.6.0](https://mui.com/material-ui/api/menu/#slots) and
  [Menu source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Menu/Menu.js).
  MUI names root, paper, list, backdrop and transition. Its Modal/PopoverPaper/MenuList anatomy is
  adapted explicitly above. No MUI or Emotion dependency, `.Mui*` selectors or MD2 variant aliases
  are added.
- [Base UI Menu](https://base-ui.com/react/components/menu) and installed 1.9.0 source/types:
  actual Portal/Positioner/Backdrop/Popup/Trigger primitives retain their `render` composition,
  presence, focus, keyboard and portal lifecycles.
- [WAI-ARIA menu-button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) supports the
  trigger/menu relationships and keyboard regression criteria.

There is no `transition` slot: compiled MD3 unfolding CSS and Base UI presence own lifecycle; a
Grow-compatible adapter and its transition callbacks are not implemented. The existing MD3 names,
disabled-item navigation and cancelable callbacks remain this library's documented contract.
New Figma parity or changed animation design is not claimed.

Colocated source type tests reject top-level native props and unsupported slots. The isolated browser
fixture bundles current component source in memory with existing extracted styles; it does not start
a server, write distribution files, or verify a fresh extraction. Aggregate package/build/RSC checks
and independent QA remain separate verification steps.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `menuClasses` from the component's public entry or the package root.

| Key          | Stable class           | Target and purpose                |
| ------------ | ---------------------- | --------------------------------- |
| `root`       | `md3e-Menu-root`       | slots.root                        |
| `positioner` | `md3e-Menu-positioner` | slots.positioner                  |
| `paper`      | `md3e-Menu-paper`      | slots.paper                       |
| `list`       | `md3e-Menu-list`       | slots.list                        |
| `backdrop`   | `md3e-Menu-backdrop`   | slots.backdrop                    |
| `trigger`    | `md3e-Menu-trigger`    | Existing required trigger element |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
