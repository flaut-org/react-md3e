# AccordionActions slots

Official [MUI API](https://mui.com/material-ui/api/accordion-actions/), v9.6.0 composition conventions;
[Accordion design notes](../components/accordion.md) document adaptations.

Recorded 2026-12-08 before implementation. See [Accordion](accordion.md) for composition, native props, slot forwarding and lifecycle.

## CSS customization

Export `accordionActionsClasses` / `AccordionActionsClassKey` and
`accordionActionsTokens` / `AccordionActionsTokenKey`.

| `Key`     | Stable class                    | Target and purpose              |
| --------- | ------------------------------- | ------------------------------- |
| `root`    | `md3e-AccordionActions-root`    | Trailing flex action row        |
| `spacing` | `md3e-AccordionActions-spacing` | Action row with spacing enabled |

| Token key | CSS custom property                   | Consumer and fallback                     |
| --------- | ------------------------------------- | ----------------------------------------- |
| `padding` | `--md-comp-accordion-actions-padding` | Action padding; 16px 24px                 |
| `spacing` | `--md-comp-accordion-actions-spacing` | Action gap; 8px, zero when disableSpacing |

Actions wrap between controls and align to logical end. A single control wider than the available
row keeps its intrinsic hitbox and label geometry; the row becomes locally horizontally scrollable
with safe start alignment instead of shrinking controls beneath their labels. Keyboard focus and
touch scrolling can reveal each action. Interactive controls belong here or in Details, never
nested in Summary's button. This fallback was recorded before its CSS fix on 2026-12-08.
