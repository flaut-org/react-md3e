# AccordionDetails slots

Official [MUI API](https://mui.com/material-ui/api/accordion-details/), v9.6.0 composition conventions;
[Accordion design notes](../components/accordion.md) document adaptations.

Recorded 2026-12-08 before implementation. See [Accordion](accordion.md) for composition, native props, slot forwarding and lifecycle.

## CSS customization

Export `accordionDetailsClasses` / `AccordionDetailsClassKey` and
`accordionDetailsTokens` / `AccordionDetailsTokenKey`.

| `Key`  | Stable class                 | Target and purpose |
| ------ | ---------------------------- | ------------------ |
| `root` | `md3e-AccordionDetails-root` | Body container     |

| Token key | CSS custom property                   | Consumer and fallback     |
| --------- | ------------------------------------- | ------------------------- |
| `padding` | `--md-comp-accordion-details-padding` | Body padding; 0 24px 16px |
