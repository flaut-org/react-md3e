# AccordionActions slots

The `root` slot renders a `div` for the action row. Its callback receives `disableSpacing`, which defaults to `false`. See [Accordion slots](accordion.md) for native props, refs, and panel behavior.

The [MUI AccordionActions API](https://mui.com/material-ui/api/accordion-actions/) informed the composition. See the
[Accordion design guide](../components/accordion.md) for adaptations to MUI v9.6.0, documented on 2026-12-08.

## CSS customization

Import `accordionActionsClasses`, `AccordionActionsClassKey`, `accordionActionsTokens`, and `AccordionActionsTokenKey`
from `@flaut-travel/react-md3e/accordion` or the package root.

| Key       | Stable class                    | Target and purpose              |
| --------- | ------------------------------- | ------------------------------- |
| `root`    | `md3e-AccordionActions-root`    | Trailing flex action row        |
| `spacing` | `md3e-AccordionActions-spacing` | Action row with spacing enabled |

| Token key | CSS custom property                   | Consumer and fallback                     |
| --------- | ------------------------------------- | ----------------------------------------- |
| `padding` | `--md-comp-accordion-actions-padding` | Action padding; 16px 24px                 |
| `spacing` | `--md-comp-accordion-actions-spacing` | Action gap; 8px, zero when disableSpacing |

Actions wrap between controls and align to the logical end. If a single control is wider than the row,
the row scrolls horizontally from the start instead of shrinking the control below its label width.
Focus or touch scrolling can reveal each action.
Place interactive controls here or in [AccordionDetails](accordion-details.md), not inside the summary button.
