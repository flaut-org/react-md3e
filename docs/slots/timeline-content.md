# TimelineContent slots

[MUI TimelineContent API](https://mui.com/material-ui/api/timeline-content/) defines the compatible
composition. See [Timeline](../components/timeline.md) for defaults and intentional MUI System
and Material 3 typography differences. The native root is div; component/slots.root can
replace it. Native props, className, style, ref and events work at the top level or in
slotProps.root; slot props merge over native props. Callbacks receive TimelineContentOwnerState.
No context, browser hooks or client boundary is added. Custom roots must forward props/ref/children.

## CSS customization

Export timelineContentClasses/TimelineContentClassKey and timelineContentTokens/TimelineContentTokenKey
from /timeline or the root. All CSS belongs to the md3e layer. Ancestor tokens stay inherited;
public defaults are consumed through var() fallbacks, never redeclared on descendants.

| Key            | Stable class                        | Native target / state       |
| -------------- | ----------------------------------- | --------------------------- |
| `root`         | `md3e-TimelineContent-root`         | Actual div root             |
| `gutterBottom` | `md3e-TimelineContent-gutterBottom` | Root when gutterBottom=true |
| `paragraph`    | `md3e-TimelineContent-paragraph`    | Root when paragraph=true    |

| Key                | CSS custom property                            | Default / scope                                                    |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------------ |
| `padding`          | `--md-comp-timeline-content-padding`           | 6px 16px content padding, also reserved on an absent opposite side |
| `color`            | `--md-comp-timeline-content-color`             | onSurface text; explicit Typography color wins                     |
| `textAlign`        | `--md-comp-timeline-content-text-align`        | inherited positional alignment; explicit align wins                |
| `gutterBottom`     | `--md-comp-timeline-content-gutter-bottom`     | 0.35em when gutterBottom=true                                      |
| `paragraphSpacing` | `--md-comp-timeline-content-paragraph-spacing` | 16px when paragraph=true                                           |

Typography owns fontFamily/fontSize/lineHeight/fontWeight/letterSpacing and noWrap presentation;
use typographyTokens on an ancestor/root. Explicit color/align use Typography's semantic classes
and take precedence over positional defaults. Content components default to div, preserving
arbitrary rich event children; paragraph selects p unless component is supplied.
