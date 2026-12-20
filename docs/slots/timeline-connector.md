# TimelineConnector slots

The default root is `span`. Use `component` to change its type. If both are set, `slots.root` takes precedence.
Pass native attributes, events, `className`, `style`, and `ref` at the top level or in `slotProps.root`.
A root callback receives `TimelineConnectorOwnerState`. See [slot precedence](README.md) for merging and ref behavior.
A replacement must forward props, children, and the ref to the native node.

The connector stretches inside its [separator](timeline-separator.md). Omit the connector after the final event.
It is decorative and nonfocusable by default. The component enforces `aria-hidden` even on a replacement.

The [MUI TimelineConnector API](https://mui.com/material-ui/api/timeline-connector/) informed the composition.
See [Timeline](../components/timeline.md) for MUI System and MD3 typography differences.
The component requires no React context, browser hooks, or client boundary.

## CSS customization

Import `timelineConnectorClasses`, `TimelineConnectorClassKey`, `timelineConnectorTokens`, and `TimelineConnectorTokenKey`
from `@flaut-travel/react-md3e/timeline` or the package root.
See [CSS customization](../customization.md) for layer order and token inheritance.

| Key    | Stable class                  | Target and state                |
| ------ | ----------------------------- | ------------------------------- |
| `root` | `md3e-TimelineConnector-root` | Root element, `span` by default |

| Key         | CSS custom property                      | Default and scope         |
| ----------- | ---------------------------------------- | ------------------------- |
| `color`     | `--md-comp-timeline-connector-color`     | outlineVariant axis color |
| `thickness` | `--md-comp-timeline-connector-thickness` | 2px axis width            |
