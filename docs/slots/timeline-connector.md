# TimelineConnector slots

[MUI TimelineConnector API](https://mui.com/material-ui/api/timeline-connector/) defines the compatible
composition. See [Timeline](../components/timeline.md) for defaults and intentional MUI System
and Material 3 typography differences. The native root is span; component/slots.root can
replace it. Native props, className, style, ref and events work at the top level or in
slotProps.root; slot props merge over native props. Callbacks receive TimelineConnectorOwnerState.
No context, browser hooks or client boundary is added. Custom roots must forward props/ref/children.

## CSS customization

Export timelineConnectorClasses/TimelineConnectorClassKey and timelineConnectorTokens/TimelineConnectorTokenKey
from /timeline or the root. All CSS belongs to the md3e layer. Ancestor tokens stay inherited;
public defaults are consumed through var() fallbacks, never redeclared on descendants.

| Key    | Stable class                  | Native target / state |
| ------ | ----------------------------- | --------------------- |
| `root` | `md3e-TimelineConnector-root` | Actual span root      |

| Key         | CSS custom property                      | Default / scope           |
| ----------- | ---------------------------------------- | ------------------------- |
| `color`     | `--md-comp-timeline-connector-color`     | outlineVariant axis color |
| `thickness` | `--md-comp-timeline-connector-thickness` | 2px axis width            |

The connector is aria-hidden, decorative and not focusable by default. It stretches along its
separator; consumers omit the final connector. Custom root attributes cannot unhide decoration.
