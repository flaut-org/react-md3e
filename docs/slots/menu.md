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

Import `menuClasses` / `MenuClassKey` and `menuTokens` / `MenuTokenKey` from `/menu` or the
package root. The [customization contract](../customization.md) defines physical DOM inheritance,
public-first token precedence and the `md3e` cascade layer. A local ordinary class can override
library styles without selector repetition, generated hashes or important declarations.

| Key                                                           | Stable class                                                                                          | Actual native target / condition                                                                               |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `root`                                                        | `md3e-Menu-root`                                                                                      | Base UI Portal div, not a new wrapper around the trigger.                                                      |
| `positioner`                                                  | `md3e-Menu-positioner`                                                                                | Anchor/collision positioner div.                                                                               |
| `paper`                                                       | `md3e-Menu-paper`                                                                                     | Combined surface and menu div.                                                                                 |
| `list`                                                        | `md3e-Menu-list`                                                                                      | The same combined surface and menu div.                                                                        |
| `backdrop`                                                    | `md3e-Menu-backdrop`                                                                                  | Optional pointer-transparent backdrop div.                                                                     |
| `trigger`                                                     | `md3e-Menu-trigger`                                                                                   | Supplied trigger's actual native button.                                                                       |
| `variantStandard`, `variantVibrant`                           | `md3e-Menu-variantStandard`, `md3e-Menu-variantVibrant`                                               | Combined paper/list and positioner for resolved `variant`.                                                     |
| `layoutStandard`, `layoutGrouped`                             | `md3e-Menu-layoutStandard`, `md3e-Menu-layoutGrouped`                                                 | Combined paper/list and positioner for resolved `layout`.                                                      |
| `density0`, `densityMinus1`, `densityMinus2`, `densityMinus3` | `md3e-Menu-density0`, `md3e-Menu-densityMinus1`, `md3e-Menu-densityMinus2`, `md3e-Menu-densityMinus3` | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `disabled`                                                    | `md3e-Menu-disabled`                                                                                  | Trigger when Menu or supplied trigger is disabled.                                                             |

The private popup adapter shared with MenuSubmenu retains these Menu presentation classes; the
submenu guide declares its additional semantic aliases. Replacement components receive the same
classes on their native roots. `paper` and `list` remain aliases, not separate DOM nodes. Base UI
continues to own open/closed, transition, focus and highlighted attributes; no mirrored open class
or styling state is introduced. Existing diagnostic markers remain compatible.

### Component tokens

All names below are exported literal values in `menuTokens`. General tokens remain effective in
standard, vibrant, grouped and inactive-parent states; a specific token wins before its general
token. The fallback chain is public specific, public general, private contextual defaults, then the
unchanged system/literal fallback. Public defaults are never written onto native descendants.

| Key                      | CSS custom property                       | Consumption / default fallback                                                                                                                                              |
| ------------------------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `zIndex`                 | `--md-comp-menu-z-index`                  | Portal and positioner stacking, `1400`.                                                                                                                                     |
| `minWidth`               | `--md-comp-menu-min-width`                | Popup minimum inline size, `min(112px, var(--available-width))`.                                                                                                            |
| `maxWidth`               | `--md-comp-menu-max-width`                | Popup maximum inline size, `min(280px, var(--available-width))`.                                                                                                            |
| `maxHeight`              | `--md-comp-menu-max-height`               | Popup maximum block size, `min(480px, var(--available-height))`.                                                                                                            |
| `gap`                    | `--md-comp-menu-gap`                      | Popup row/group gap, `2px`.                                                                                                                                                 |
| `padding`                | `--md-comp-menu-padding`                  | Popup inset, `4px`.                                                                                                                                                         |
| `containerShape`         | `--md-comp-menu-container-shape`          | Active popup corner radius, inherited private menu radius then large/`16px`; coupled outer item corners use the same effective shape.                                       |
| `inactiveContainerShape` | `--md-comp-menu-inactive-container-shape` | Parent revealing an open submenu while neither hovered nor focused; falls back to `containerShape`, then small/`8px`.                                                       |
| `containerColor`         | `--md-comp-menu-container-color`          | Combined popup background, existing standard surfaceContainerLow / vibrant tertiaryContainer private default. This controls the popup, not MenuGroup's independent surface. |
| `boxShadow`              | `--md-comp-menu-box-shadow`               | Combined popup shadow, existing level-3 elevation.                                                                                                                          |
| `groupedGap`             | `--md-comp-menu-grouped-gap`              | Grouped popup gap, falls back to `gap`, then `2px`.                                                                                                                         |
| `groupedPadding`         | `--md-comp-menu-grouped-padding`          | Grouped popup inset, falls back to `padding`, then `0px`.                                                                                                                   |
| `groupedContainerShape`  | `--md-comp-menu-grouped-container-shape`  | Grouped transparent popup radius, falls back to `containerShape`, then `0px`; direct groups retain their independent outer shape.                                           |
| `groupedContainerColor`  | `--md-comp-menu-grouped-container-color`  | Grouped popup background, falls back to `containerColor`, then transparent.                                                                                                 |
| `groupedBoxShadow`       | `--md-comp-menu-grouped-box-shadow`       | Grouped popup shadow, falls back to `boxShadow`, then none.                                                                                                                 |
| `groupedFilter`          | `--md-comp-menu-grouped-filter`           | Positioner's contour shadow in grouped layout; existing key/ambient drop shadows, none in forced colors.                                                                    |
| `backdropColor`          | `--md-comp-menu-backdrop-color`           | Optional backdrop background, transparent; does not enable the backdrop or change dismissal.                                                                                |
| `triggerOpenShape`       | `--md-comp-menu-trigger-open-shape`       | Native open trigger radius, existing private pressed shape.                                                                                                                 |
| `triggerOpenStateLayer`  | `--md-comp-menu-trigger-open-state-layer` | Native open trigger background image, existing 10% currentColor gradient; accepts a CSS image or `none`.                                                                    |

Tokens for popup skin belong on `slotProps.paper` / `list`, portal `root`, an actual shared theme
ancestor or the portal container. Tokens on the trigger alone do not cross into a detached popup.
`zIndex` and `groupedFilter` belong on the portal/positioner or a physical ancestor: a popup cannot
style its ancestor positioner. Backdrop tokens similarly belong on the backdrop or its ancestor.
No computed styles or token values are copied through JavaScript. Width/height overrides should
retain the available-space constraints when they must fit a small viewport.

MenuSurface's passive Autocomplete/private users retain their original shared defaults; Menu token
reads are guarded by Menu's actual paper class. FabMenu retains its private menu color/shape defaults
and deliberate action-surface geometry. Child item, group, divider and arrow controls are owned by
those public components, not invented on the Menu root. Forced-color and reduced-motion defaults,
portal lifecycles, native semantics and cancelable interactions remain unchanged.
<!-- customization-contract:end -->
