# AccordionSummary slots

The `root` button toggles the panel. Supply noninteractive phrasing content for the `content` span.
The decorative `expandIconWrapper` span renders only when you supply `expandIcon`.
The slot callbacks receive `expanded`, `disabled`, and `disableGutters`. See [Accordion slots](accordion.md) for native props, refs, and panel behavior.

The [MUI AccordionSummary API](https://mui.com/material-ui/api/accordion-summary/) informed the composition. See the
[Accordion design guide](../components/accordion.md) for adaptations to MUI v9.6.0, documented on 2026-12-08.

## CSS customization

Import `accordionSummaryClasses`, `AccordionSummaryClassKey`, `accordionSummaryTokens`, and `AccordionSummaryTokenKey`
from `@flaut-travel/react-md3e/accordion` or the package root.

| Key                 | Stable class                              | Target and purpose                   |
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

Only enabled, collapsed summaries show a hover tint.
Expanded summaries retain keyboard focus and press feedback without changing the background on hover.
State-layer opacity uses the fast effects spring. Height and icon rotation use Accordion's `heightTransition` token.

The ripple covers the full header. While the ripple is visible, the summary suppresses the solid pressed layer.
When the ripple is disabled or suppressed, static press feedback remains available.
The shared ripple uses its own 450ms and 350ms timings rather than a spring.
