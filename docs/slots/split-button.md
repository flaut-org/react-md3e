# SplitButton slots

Reviewed 2026-12-03 against the official [MUI split-button composition example](https://mui.com/material-ui/react-button-group/#split-button),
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
preserve React19 cleanup functions. Native primary click handlers run before the semantic onClick;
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

Focused source type and SSR/native-adapter checks are recorded in
`test-results/ui-review/all-slots-2026-12-02/split-button/`, with a dated inventory written before
verification. The SSR bundle uses existing compiled class constants and does not prove fresh CSS
extraction. Popup presence, real input/focus/ref lifecycles, forms/touch, intermediate normal/reduced
motion geometry, viewed browser images, production RSC/hydration, independent QA, Figma parity and
unexecuted engines remain UNVERIFIED in this component task; the parent coordinates final integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `splitButtonClasses` from the component's public entry or the package root.

| Key                | Stable class                        | Target and purpose                      |
| ------------------ | ----------------------------------- | --------------------------------------- |
| `root`             | `md3e-SplitButton-root`             | The corresponding semantic native slot. |
| `button`           | `md3e-SplitButton-button`           | The corresponding semantic native slot. |
| `menuButton`       | `md3e-SplitButton-menuButton`       | The corresponding semantic native slot. |
| `icon`             | `md3e-SplitButton-icon`             | The corresponding semantic native slot. |
| `startIcon`        | `md3e-SplitButton-startIcon`        | The corresponding semantic native slot. |
| `label`            | `md3e-SplitButton-label`            | The corresponding semantic native slot. |
| `loadingIndicator` | `md3e-SplitButton-loadingIndicator` | The corresponding semantic native slot. |
| `portal`           | `md3e-SplitButton-portal`           | The corresponding semantic native slot. |
| `backdrop`         | `md3e-SplitButton-backdrop`         | The corresponding semantic native slot. |
| `positioner`       | `md3e-SplitButton-positioner`       | The corresponding semantic native slot. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
