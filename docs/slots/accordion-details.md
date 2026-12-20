# AccordionDetails slots

The `root` slot renders a `div` for the panel body. The callback receives an empty owner state.
Place interactive body content here rather than in the summary button. See [Accordion slots](accordion.md) for native props, refs, and panel behavior.

The [MUI AccordionDetails API](https://mui.com/material-ui/api/accordion-details/) informed the composition. See the
[Accordion design guide](../components/accordion.md) for adaptations to MUI v9.6.0, documented on 2026-12-08.

## CSS customization

Import `accordionDetailsClasses`, `AccordionDetailsClassKey`, `accordionDetailsTokens`, and `AccordionDetailsTokenKey`
from `@flaut-travel/react-md3e/accordion` or the package root.

| Key    | Stable class                 | Target and purpose |
| ------ | ---------------------------- | ------------------ |
| `root` | `md3e-AccordionDetails-root` | Body container     |

| Token key | CSS custom property                   | Consumer and fallback     |
| --------- | ------------------------------------- | ------------------------- |
| `padding` | `--md-comp-accordion-details-padding` | Body padding; 0 24px 16px |
