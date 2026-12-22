# SplitButton slots

| Slot             | Default / actual target                                                   |
| ---------------- | ------------------------------------------------------------------------- |
| root             | Existing outer group div                                                  |
| button           | Actual primary Button native button, or its existing href-selected anchor |
| menuButton       | Actual trailing Button native button                                      |
| icon             | Existing decorative chevron SVG containing the owned path                 |
| startIcon        | Existing primary Button leading-icon span, when startIcon is supplied     |
| label            | Existing primary Button label span                                        |
| loadingIndicator | Existing primary Button loading-indicator span, while loading             |
| portal           | Menu's actual native portal div                                           |
| backdrop         | Optional actual Base UI backdrop, created only when configured            |
| positioner       | Menu's actual native anchor/collision positioner div                      |
| paper / list     | Aliases of the same actual popup/menu div                                 |

Root matches ButtonGroup's group anatomy; button/menuButton/icon name the existing composition parts.
StartIcon/label/loadingIndicator expose existing Button parts without introducing wrappers. Portal and
positioner adapt the Base UI implementation. Paper and list reuse MUI Menu's names on the library's
combined popup element; a separate Paper/MenuList DOM structure is not promised. There is no inert
transition slot: existing extracted CSS and Base UI presence retain the lifecycle.

When the [primary label wraps](../components/button.md#constrained-labels), the menu button matches
the primary button's height. Its width still follows the icon and padding tokens.

Own props are children, menu, menuButtonLabel, variant, size, startIcon, disabled, loading, fullWidth,
disableRipple, onClick, buttonProps, menuButtonProps, menuProps, open, defaultOpen, onOpenChange,
onClose, slots and slotProps. The explicit onClick activates only the primary action. Generic group
HTML attributes, id, dir, className, style, events and ref move to slotProps.root. Primary native form
attributes/ref/events use slotProps.button; trailing native attributes/ref/events use menuButton.
Popup attributes/ref belong to paper/list. The existing nested buttonProps, menuButtonProps and
menuProps remain compatibility inputs, including their native attributes and refs.

```tsx
<SplitButton
  menuButtonLabel="More publish options"
  menu={<MenuItem>Publish and notify</MenuItem>}
  onClick={publish}
  slots={{ root: 'section', label: 'strong' }}
  slotProps={{
    root: { id: 'publish-actions', dir: 'rtl' },
    button: { type: 'submit', name: 'intent', value: 'publish' },
    menuButton: { id: 'publish-options-toggle' },
    paper: ({ open }) => ({ 'data-options-open': open, 'aria-label': 'Publishing choices' }),
  }}
>
  Publish
</SplitButton>
```

SplitButtonSlots, SplitButtonSlotProps and SplitButtonOwnerState describe the group API.
Root/button/menuButton/icon/startIcon/label/loadingIndicator accept static native props or callbacks
with the same normalized configuration per render: variant=filled, size=small and
disabled/loading/fullWidth/disableRipple=false, plus the supplied own configuration. Optional
startIcon/loadingIndicator callbacks run only when those parts exist. This passive component does not
mirror Menu's live uncontrolled state, hover, focus or animation progress.

Portal/backdrop/positioner/paper/list callbacks receive SplitButtonPopupOwnerState, with open set to
Menu's actual state and menuState containing MenuOwnerState. Existing callbacks nested inside
buttonProps.slotProps and menuProps.slotProps continue receiving ButtonOwnerState and MenuOwnerState,
respectively. Static input remains static: default rendering creates no event/style callbacks solely
to implement slots and adds no client directive.
Its private native trigger adapter stays at the existing interactive boundary, preserving Menu's
native registration and actions even when SplitButton itself renders in an RSC module.

For the primary button, ordinary native precedence is legacy buttonProps, its nested root slot,
then slotProps.button. For the trailing button, slotProps.menuButton follows menuButtonProps. Classes
and styles merge; event handlers run consumer-first, preserving every handler. Refs compose and
preserve React 19 cleanup functions. Native primary click handlers run before the semantic onClick;
preventDefault cancels that semantic action. Group clicks and trailing/menu-item clicks do not invoke
the semantic primary action.

Popup ordinary precedence is legacy native menuProps, legacy Menu.paper, legacy Menu.list, paper,
then list. All classes, handlers and refs survive. Paper/list accept one replacement or the same
replacement for both; conflicting new replacements throw. New replacements override corresponding
legacy nested slots. Portal/backdrop/positioner similarly override the corresponding legacy parts.

The group owns role=group, size/full-width markers and its content. The trailing button always has
type=button, the required menuButtonLabel and Menu-managed expanded/controls/haspopup relationships.
Its aria-labelledby cannot erase the required accessible name. A new menuButton.id reaches Menu's
trigger registration before association creation; otherwise a legacy Menu trigger-slot id precedes
legacy menuButtonProps.id. Group dir is supplied to the Menu trigger so its portal can inherit the
requested direction. Disabled/loading disable both actions; existing per-action disabled settings
remain effective even if a newer native slot sets disabled=false. The icon's path/viewBox remain owned;
it stays aria-hidden, focusable=false, and any requested independent tab stop becomes tabIndex=-1.
Owned children and raw HTML cannot be replaced through slot props.

Replacements must forward native attributes, children and ref to semantically compatible actual
elements. Native slot types use the default targets; custom required-prop and polymorphic-ref inference
are not added. Consumer styles can intentionally alter presentation. Slots/callbacks/custom references
must obey React serialization boundaries: configuration callbacks can resolve in the passive wrapper,
whereas popup state callbacks and interactive handlers require an appropriate client consumer.
Button and Menu retain their existing client boundaries. Styling adds no provider, runtime rules or
insertion. See the [MD3 SplitButton design contract](../components/split-button.md) for retained
geometry, motion and source adaptations.

## Sources and adaptations

The 2026-12-03 review covered the official [MUI split-button composition example](https://mui.com/material-ui/react-button-group/#split-button),
[ButtonGroup API](https://mui.com/material-ui/api/button-group/),
[Menu API](https://mui.com/material-ui/api/menu/),
[component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/),
and API-linked [ButtonGroup source at v9.6.0](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ButtonGroup/ButtonGroup.js)
and [Menu source at v9.6.0](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Menu/Menu.js).
Those versioned source files were accessible and inspected. No MUI source was copied.

MUI documents SplitButton as a composition of ButtonGroup, Button and popup primitives rather than a
standalone component with a slot API. This component uses that anatomy, the familiar Button/Menu part
names, and the existing MD3 SplitButton behavior. It does not add MUI theme/classes/sx, MD2 variant
aliases or a transition adapter.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `splitButtonClasses`, `SplitButtonClassKey`,
`splitButtonTokens` and `SplitButtonTokenKey` from the component entry or package root.

| Key                | Stable class                                       | Target and purpose                                                          |
| ------------------ | -------------------------------------------------- | --------------------------------------------------------------------------- |
| `root`             | `md3e-SplitButton-root`                            | Actual group div or root replacement.                                       |
| `button`           | `md3e-SplitButton-button`                          | Primary native Button button/anchor or replacement.                         |
| `menuButton`       | `md3e-SplitButton-menuButton`                      | Trailing native Button/Menu trigger or replacement.                         |
| `icon`             | `md3e-SplitButton-icon`                            | Decorative chevron SVG or replacement.                                      |
| `startIcon`        | `md3e-SplitButton-startIcon`                       | Optional primary leading-icon span or replacement.                          |
| `label`            | `md3e-SplitButton-label`                           | Primary label span or replacement.                                          |
| `loadingIndicator` | `md3e-SplitButton-loadingIndicator`                | Primary loading-indicator span or replacement, while loading.               |
| `portal`           | `md3e-SplitButton-portal`                          | Menu's native portal div or replacement, when mounted.                      |
| `backdrop`         | `md3e-SplitButton-backdrop`                        | Optional configured native Menu backdrop or replacement.                    |
| `positioner`       | `md3e-SplitButton-positioner`                      | Native Menu collision positioner or replacement, when mounted.              |
| `paper` / `list`   | `md3e-SplitButton-paper` / `md3e-SplitButton-list` | Both classes on the same native Menu popup, including aliases/replacements. |

Each root state class uses `md3e-SplitButton-<key>`.

| Key                                                                        | Root condition                                                   |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `filled`, `tonal`, `outlined`, `elevated`                                  | Resolved `variant`. The default is `filled`.                     |
| `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` | Resolved `size`. The default is `small`.                         |
| `disabled`                                                                 | The pair is unavailable because `disabled` or `loading` is true. |
| `loading`                                                                  | The primary action shows a loading indicator.                    |
| `fullWidth`                                                                | The pair fills the available width.                              |

Disabling one action sets that Button's native state and classes, not the group's `disabled` class.

### Connected geometry tokens

All names begin `--md-comp-split-button-`. Public tokens are reads, never emitted default declarations.
Set coupled controls on the group or a physical ancestor so both actions and the chevron inherit them.
Size-dependent fallback values follow extraSmall/small/medium/large/extraLarge order below.

| Key                         | Custom-property suffix         | Exact fallback and effect                                                                                                                                                                      |
| --------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                       | `gap`                          | `2px` between native actions, including full-width and unavailable states.                                                                                                                     |
| `primaryPaddingInlineStart` | `primary-padding-inline-start` | `12px` / `16px` / `24px` / `48px` / `64px` leading inset, minus Button's outline width.                                                                                                        |
| `primaryPaddingInlineEnd`   | `primary-padding-inline-end`   | `10px` / `12px` / `24px` / `48px` / `64px` trailing inset, minus outline width.                                                                                                                |
| `menuButtonPaddingInline`   | `menu-button-padding-inline`   | `13px` / `13px` / `15px` / `29px` / `43px`; controls trailing inset minus outline and its coupled width.                                                                                       |
| `outerShape`                | `outer-shape`                  | `min(var(--md-sys-shape-corner-full, 9999px), calc(Button height / 2))`; both outer corners.                                                                                                   |
| `innerShape`                | `inner-shape`                  | Resting extra-small corner (`4px`), small (`8px`) for large, medium (`12px`) for extraLarge; general control for resting, interactive and expanded inner corners.                              |
| `interactiveInnerShape`     | `interactive-inner-shape`      | Falls back to `innerShape`, then small (`8px`) for extraSmall, medium (`12px`) for small/medium, large-increased (`20px`) for large/extraLarge. Hover/focus/press; held press wins open shape. |
| `expandedInnerShape`        | `expanded-inner-shape`         | Falls back to `innerShape`, then effective `outerShape`; trailing open inner corners.                                                                                                          |
| `iconSize`                  | `icon-size`                    | `22px` / `22px` / `26px` / `38px` / `50px`; chevron square and coupled trailing width in every state.                                                                                          |
| `closedIconOffset`          | `closed-icon-offset`           | `-1px` / `-1px` / `-2px` / `-3px` / `-6px`, mirrored for RTL. Applies only while closed; open remains centered at `0px`.                                                                       |
| `iconStrokeWidth`           | `icon-stroke-width`            | Unitless `2`, decorative chevron stroke.                                                                                                                                                       |

Button remains the visual owner for height/minimum width, colors, typography, leading/loading parts,
outline, elevation, focus, ripple, disabled presentation and hit area; use `buttonTokens` for those
controls. Explicit `buttonTokens.paddingInline`, `containerShape`, `pressedShape` (interactive inner
corners) and `iconSize` take precedence over the related SplitButton geometry defaults/tokens. The
SplitButton shape controls intentionally retain full outer corners during hover/focus/press unless
an explicit Button/container or SplitButton outer control is supplied. Standard chevron motion and
its RTL angle are semantic behavior, not another motion/state-token API.

Menu owns popup colors/shape/elevation/typography/positioning and selection; use its documented
styling contract and popup slots. No duplicate SplitButton popup-skin tokens are introduced. Portal
parts do not physically inherit group tokens: apply Menu controls on a shared theme/container or
the actual popup slots. Stable classes survive slot replacement and merge with consumer classes.

Use root tokens for shared values and `slotProps` classes for local overrides.
State attributes are not public styling selectors.
The inherited token contract does not copy computed styles or add providers, wrappers or client state.
<!-- customization-contract:end -->
