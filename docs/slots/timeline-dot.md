# TimelineDot slots

[MUI TimelineDot API](https://mui.com/material-ui/api/timeline-dot/) defines the compatible
composition. See [Timeline](../components/timeline.md) for defaults and intentional MUI System
and Material 3 typography differences. The native root is span; component/slots.root can
replace it. Native props, className, style, ref and events work at the top level or in
slotProps.root; slot props merge over native props. Callbacks receive TimelineDotOwnerState.
No context, browser hooks or client boundary is added. Custom roots must forward props/ref/children.

The default marker keeps a circular border box as content grows. Its diameter is at least size
and large enough for both intrinsic child axes plus padding/border. A 24px square icon therefore
uses a 36px circle with default insets; tall/wide icons retain their supplied proportions. Text
glyphs use their natural line box without compressing either axis. Multiple children retain
horizontal source order and are centered as a group. Explicit consumer width/height/aspect-ratio
overrides may intentionally request a different geometry.

## CSS customization

Export timelineDotClasses/TimelineDotClassKey and timelineDotTokens/TimelineDotTokenKey
from /timeline or the root. All CSS belongs to the md3e layer. Ancestor tokens stay inherited;
public defaults are consumed through var() fallbacks, never redeclared on descendants.

| Key                 | Stable class                         | Native target / state                        |
| ------------------- | ------------------------------------ | -------------------------------------------- |
| `root`              | `md3e-TimelineDot-root`              | Actual span root                             |
| `filled`            | `md3e-TimelineDot-filled`            | Dot root for the corresponding variant/color |
| `outlined`          | `md3e-TimelineDot-outlined`          | Dot root for the corresponding variant/color |
| `filledGrey`        | `md3e-TimelineDot-filledGrey`        | Dot root for the corresponding variant/color |
| `filledPrimary`     | `md3e-TimelineDot-filledPrimary`     | Dot root for the corresponding variant/color |
| `filledSecondary`   | `md3e-TimelineDot-filledSecondary`   | Dot root for the corresponding variant/color |
| `outlinedGrey`      | `md3e-TimelineDot-outlinedGrey`      | Dot root for the corresponding variant/color |
| `outlinedPrimary`   | `md3e-TimelineDot-outlinedPrimary`   | Dot root for the corresponding variant/color |
| `outlinedSecondary` | `md3e-TimelineDot-outlinedSecondary` | Dot root for the corresponding variant/color |
| `colorGrey`         | `md3e-TimelineDot-colorGrey`         | Dot root for the corresponding color         |
| `colorInherit`      | `md3e-TimelineDot-colorInherit`      | Dot root for the corresponding color         |
| `colorPrimary`      | `md3e-TimelineDot-colorPrimary`      | Dot root for the corresponding color         |
| `colorSecondary`    | `md3e-TimelineDot-colorSecondary`    | Dot root for the corresponding color         |
| `colorError`        | `md3e-TimelineDot-colorError`        | Dot root for the corresponding color         |
| `colorInfo`         | `md3e-TimelineDot-colorInfo`         | Dot root for the corresponding color         |
| `colorSuccess`      | `md3e-TimelineDot-colorSuccess`      | Dot root for the corresponding color         |
| `colorWarning`      | `md3e-TimelineDot-colorWarning`      | Dot root for the corresponding color         |

| Key               | CSS custom property                       | Default / scope                                                           |
| ----------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| `size`            | `--md-comp-timeline-dot-size`             | 12px minimum diameter including the border                                |
| `padding`         | `--md-comp-timeline-dot-padding`          | 4px interior padding; the larger content axis increases circular diameter |
| `borderWidth`     | `--md-comp-timeline-dot-border-width`     | 2px dot border                                                            |
| `blockMargin`     | `--md-comp-timeline-dot-block-margin`     | 11px space above and below dot                                            |
| `backgroundColor` | `--md-comp-timeline-dot-background-color` | Filled background; color-specific theme role; transparent when outlined   |
| `color`           | `--md-comp-timeline-dot-color`            | Paired on-color when filled; color-specific role when outlined            |
| `borderColor`     | `--md-comp-timeline-dot-border-color`     | Transparent when filled; color-specific role when outlined                |
| `shadow`          | `--md-comp-timeline-dot-shadow`           | none; optional marker elevation                                           |

Filled inherit keeps a transparent background and currentColor border to preserve icon readability.
Info/success/warning use documented static web status pairs, not extra MD3 system roles. General
backgroundColor/color/borderColor tokens apply to every variant/color. Status meaning must also
be expressed in event text; dot content is not automatically hidden from assistive technology.

Forced colors preserves variant distinction using the user's system palette: filled uses
CanvasText fill/Canvas foreground; outlined and inherit use Canvas fill/CanvasText foreground.
Every variant retains a CanvasText border. Filled non-inherit markers use forced-color-adjust:none
with that explicit system pair so native text backplates cannot cover nested glyphs. The system
colors still honor the user's palette. Outlined/inherit keep automatic adjustment; multicolor
consumer artwork retains its own color responsibility.
