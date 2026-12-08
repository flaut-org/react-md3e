# Timeline slots

[MUI Timeline API](https://mui.com/material-ui/api/timeline/) defines the compatible
composition. See [Timeline](../components/timeline.md) for defaults and intentional MUI System
and Material 3 typography differences. The native root is ul; component/slots.root can
replace it. Native props, className, style, ref and events work at the top level or in
slotProps.root; slot props merge over native props. Callbacks receive TimelineOwnerState.
No context, browser hooks or client boundary is added. Custom roots must forward props/ref/children.

## CSS customization

Export timelineClasses/TimelineClassKey and timelineTokens/TimelineTokenKey
from /timeline or the root. All CSS belongs to the md3e layer. Ancestor tokens stay inherited;
public defaults are consumed through var() fallbacks, never redeclared on descendants.

| Key                        | Stable class                             | Native target / state                                                     |
| -------------------------- | ---------------------------------------- | ------------------------------------------------------------------------- |
| `root`                     | `md3e-Timeline-root`                     | Actual ul root                                                            |
| `positionRight`            | `md3e-Timeline-positionRight`            | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionLeft`             | `md3e-Timeline-positionLeft`             | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionAlternate`        | `md3e-Timeline-positionAlternate`        | Root for explicit position prop; inherited item layout remains CSS-driven |
| `positionAlternateReverse` | `md3e-Timeline-positionAlternateReverse` | Root for explicit position prop; inherited item layout remains CSS-driven |

| Key       | CSS custom property          | Default / scope       |
| --------- | ---------------------------- | --------------------- |
| `padding` | `--md-comp-timeline-padding` | 6px 16px root padding |

The root supplies role=list to retain ul semantics with listStyle=none. It resets private
layout variables so nested timelines keep independent positions. Right/left mirror in RTL.
