# AccordionSummary slots

Official [MUI API](https://mui.com/material-ui/api/accordion-summary/), v9.6.0 composition conventions;
[Accordion design notes](../components/accordion.md) document adaptations.

Recorded 2026-12-08 before implementation. See [Accordion](accordion.md) for composition, native props, slot forwarding and lifecycle.

## CSS customization

Export `accordionSummaryClasses` / `AccordionSummaryClassKey` and
`accordionSummaryTokens` / `AccordionSummaryTokenKey`.

| `Key`               | Stable class                              | Target and purpose                   |
| ------------------- | ----------------------------------------- | ------------------------------------ |
| `root`              | `md3e-AccordionSummary-root`              | Disclosure button                    |
| `content`           | `md3e-AccordionSummary-content`           | Summary label                        |
| `expandIconWrapper` | `md3e-AccordionSummary-expandIconWrapper` | Decorative icon wrapper              |
| `expanded`          | `md3e-AccordionSummary-expanded`          | Expanded summary and icon wrapper    |
| `disabled`          | `md3e-AccordionSummary-disabled`          | Disabled button                      |
| `gutters`           | `md3e-AccordionSummary-gutters`           | Summary with expanded height enabled |

| Token key           | CSS custom property                               | Consumer and fallback                                 |
| ------------------- | ------------------------------------------------- | ----------------------------------------------------- |
| `minHeight`         | `--md-comp-accordion-summary-min-height`          | Collapsed/header minimum; 48px                        |
| `expandedMinHeight` | `--md-comp-accordion-summary-expanded-min-height` | Expanded minimum; 64px, minHeight when disableGutters |
| `paddingInline`     | `--md-comp-accordion-summary-padding-inline`      | Button inline padding; 24px                           |
| `gap`               | `--md-comp-accordion-summary-gap`                 | Label/icon gap; 8px                                   |
| `iconSize`          | `--md-comp-accordion-summary-icon-size`           | Indicator size; 24px                                  |

Summary typography uses the shared title-medium system tokens. Body text uses body-medium.

Feedback correction recorded 2026-12-08 before CSS changes: hover tint is limited to collapsed,
enabled summaries. Expanded summaries keep the resting background on pointer entry/leave.
Keyboard focus and deliberate pressed ripple remain available; they are not hover feedback.
State-layer opacity inherits the nearest fast-effects spring; height and indicator inherit
default-spatial through Accordion's transition-tail token. No hardcoded local motion scheme is added.

Shared ripple inheritance also requires a full-header native surface (zero private outline inset).
While the shared ink exists, Summary does not add a second solid pressed layer. When ink is disabled
or suppressed by reduced motion/forced colors, static pressed feedback remains available. The carrier
keeps the library's reference-calibrated 450ms/350ms timing rather than a local spring replacement.
