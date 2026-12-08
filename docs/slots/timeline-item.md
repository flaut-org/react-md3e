# TimelineItem slots

[MUI TimelineItem API](https://mui.com/material-ui/api/timeline-item/) defines the compatible
composition. See [Timeline](../components/timeline.md) for defaults and intentional MUI System
and Material 3 typography differences. The native root is li; component/slots.root can
replace it. Native props, className, style, ref and events work at the top level or in
slotProps.root; slot props merge over native props. Callbacks receive TimelineItemOwnerState.
No context, browser hooks or client boundary is added. Custom roots must forward props/ref/children.

## CSS customization

Export timelineItemClasses/TimelineItemClassKey and timelineItemTokens/TimelineItemTokenKey
from /timeline or the root. All CSS belongs to the md3e layer. Ancestor tokens stay inherited;
public defaults are consumed through var() fallbacks, never redeclared on descendants.

| Key                        | Stable class                                 | Native target / state                                                     |
| -------------------------- | -------------------------------------------- | ------------------------------------------------------------------------- |
| `root`                     | `md3e-TimelineItem-root`                     | Actual li root                                                            |
| `positionRight`            | `md3e-TimelineItem-positionRight`            | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionLeft`             | `md3e-TimelineItem-positionLeft`             | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionAlternate`        | `md3e-TimelineItem-positionAlternate`        | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionAlternateReverse` | `md3e-TimelineItem-positionAlternateReverse` | Root for explicit position prop; inherited item layout remains CSS-driven |

| Key         | CSS custom property                  | Default / scope          |
| ----------- | ------------------------------------ | ------------------------ |
| `minHeight` | `--md-comp-timeline-item-min-height` | 70px minimum item height |

Absent opposite content is detected on the rendered DOM with :has(), including server wrappers
and fragments. There is no prop-derived missingOppositeContent class; customize its ::before
through timelineItemClasses.root. Explicit item position overrides inherited root position.
