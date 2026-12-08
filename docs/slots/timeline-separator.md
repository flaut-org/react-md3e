# TimelineSeparator slots

[MUI TimelineSeparator API](https://mui.com/material-ui/api/timeline-separator/) defines the compatible
composition. See [Timeline](../components/timeline.md) for defaults and intentional MUI System
and Material 3 typography differences. The native root is div; component/slots.root can
replace it. Native props, className, style, ref and events work at the top level or in
slotProps.root; slot props merge over native props. Callbacks receive TimelineSeparatorOwnerState.
No context, browser hooks or client boundary is added. Custom roots must forward props/ref/children.

The axis column reserves the full circular marker width so main/opposite content cannot overlap
it. Compose one TimelineDot with an optional TimelineConnector before, after, or on both sides.
The dot owns an intrinsic row; connector rows share the remaining item height. The gap token
applies between those rows, and the dot retains its own block margins. Grid sizing and native
part classes provide this coupling without measuring children or adding client state.
A connector-only separator fills the available item height. Dot sizing applies to its actual
direct native root; custom parts must preserve those semantic classes and the documented anatomy.

## CSS customization

Export timelineSeparatorClasses/TimelineSeparatorClassKey and timelineSeparatorTokens/TimelineSeparatorTokenKey
from /timeline or the root. All CSS belongs to the md3e layer. Ancestor tokens stay inherited;
public defaults are consumed through var() fallbacks, never redeclared on descendants.

| Key    | Stable class                  | Native target / state |
| ------ | ----------------------------- | --------------------- |
| `root` | `md3e-TimelineSeparator-root` | Actual div root       |

| Key   | CSS custom property                | Default / scope         |
| ----- | ---------------------------------- | ----------------------- |
| `gap` | `--md-comp-timeline-separator-gap` | 0px between axis pieces |
