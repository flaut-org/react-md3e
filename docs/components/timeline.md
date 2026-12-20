# Timeline

`Timeline` displays events in chronological order. It follows the composition and positions of
[MUI Timeline](https://mui.com/material-ui/react-timeline/) without importing or copying MUI code.
Material 3 supplies the colors and typography but has no Timeline specification. Figma parity is
unverified.

## API and compatibility

The family exports Timeline, TimelineItem, TimelineSeparator, TimelineDot, TimelineConnector,
TimelineContent and TimelineOppositeContent from the root and `/timeline`.

```tsx
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
} from '@flaut-travel/react-md3e/timeline';

<Timeline position="alternate" aria-label="Journey">
  <TimelineItem>
    <TimelineOppositeContent>09:30</TimelineOppositeContent>
    <TimelineSeparator>
      <TimelineDot color="primary" />
      <TimelineConnector />
    </TimelineSeparator>
    <TimelineContent>Departure</TimelineContent>
  </TimelineItem>
  <TimelineItem>
    <TimelineOppositeContent>12:00</TimelineOppositeContent>
    <TimelineSeparator>
      <TimelineDot variant="outlined" />
    </TimelineSeparator>
    <TimelineContent>Arrival</TimelineContent>
  </TimelineItem>
</Timeline>;
```

Timeline defaults to `position="right"`; `left`, `alternate` and `alternate-reverse` retain MUI's
meaning. TimelineItem accepts the same optional position override. Alternation counts actual item
siblings, including items rendered through fragments and server components. Omit the final connector
to terminate the axis. A connector before the dot extends the axis above it.
TimelineSeparator reserves the complete marker diameter, including tall/asymmetric icon growth.
It contains one dot and optional connectors before/after; those connectors share the remaining
row height without crossing the dot or adjacent text columns.

TimelineDot defaults to `color="grey"`, `variant="filled"`. Colors are grey, inherit, primary,
secondary, error, info, success and warning; variants are filled and outlined. Icons/content grow
the circular dot naturally without compressing their intrinsic dimensions. With default padding
and border, a 24px icon occupies a 36px circle. Text glyphs and asymmetric icons expand the diameter
to fit their larger axis; multiple children remain in horizontal source order. Never communicate
event status through color alone.

Unlike most components here, Timeline parts accept native attributes, events, `className`,
`style`, and `ref` at the top level. [`slotProps.root`](../slots/timeline.md) takes precedence,
merges classes and styles, and composes handlers. `slots.root` overrides `component`. Custom roots
must preserve list and list item semantics and forward props, children, and the ref.
Use `classes` to extend the public root and state classes.

Content parts accept the [Typography](typography.md) props `variant`, `emphasized`, `color`, `align`,
and `noWrap`, plus `gutterBottom` and `paragraph`. The default `bodyLarge` serves the same purpose
as MUI's `body1`. The library does not accept `body1`, `body2`, or `text.secondary` as aliases.
An explicit `align` overrides positional alignment. With `paragraph`, the element defaults to `p`.

Use compiled application CSS, `style`, `classes`, and public tokens. The family does not support
MUI System `sx`, `theme.components` overrides, arbitrary palette extensions, or MUI class names.
Styling does not require a client boundary or theme provider.

## Layout and accessibility

Native ul/li preserve source chronology; a list role retains semantics when bullets are removed.
Both sides share available width; a CSS-generated empty side reserves the absent opposite column.
`:has()` inspects actual rendered opposite content, including deferred/server-created JSX, without
React context or child inspection. Left/right match MUI's direction-aware flex layout: RTL mirrors
the physical sides. Nested timelines reset their own position and do not inherit outer alternation.
Long text wraps, including unbroken words; noWrap is explicitly opt-in truncation.

Intrinsic child controls retain their own layout contract. A long, nonwrapping Button or other
wide embedded control can exceed a narrow half-column. Give such controls a responsive class
through their own root slot; Timeline does not rewrite arbitrary children. For example:

```css
.event-action {
  white-space: normal;
  max-inline-size: 100%;
  min-inline-size: 0;
  height: auto;
}
```

Centered columns may become impractically narrow in deeply nested timelines. Use an edge-aligned
single column for constrained layouts: give the Timeline a consumer class and remove its empty side.
This corresponds to MUI's documented alignment customization:

```css
.edge-timeline .md3e-TimelineItem-root::before {
  flex: 0;
  padding: 0;
}
```

Keep the selector scoped to rows without opposite content when mixing the two compositions.

The default root padding is 6px 16px, items have a 70px minimum height, content padding is 6px 16px,
the empty dot is 12px including its 2px border, dot block margins are 11px, and connectors are 2px.
These are web geometry choices informed by MUI's familiar anatomy, not MD3 normative measurements.
Content uses bodyLarge/onSurface; opposite content uses bodyLarge/onSurfaceVariant. Grey markers
use outline/onSurface; primary/secondary/error use paired system roles. Info, success and warning
use explicit light/dark web status pairs, independently overridable with dot color tokens.

Dots and connectors do not receive focus or interactive roles. The connector is aria-hidden;
dot children can retain accessible status text. Interactive event content uses native links or
existing Button; keyboard behavior belongs to those controls. Forced colors retains a visible
marker border/connector: filled dots use CanvasText with Canvas foreground, while outlined and
inherit dots use Canvas with CanvasText foreground/border. The family has no animation;
normal/reduced motion share stable geometry.
Filled non-inherit dots use forced-color-adjust:none only inside forced colors: their explicit
CanvasText/Canvas pair still follows the user's palette, while suppressing browser text backplates
that otherwise hide nested glyphs. Outlined/inherit keep automatic adjustment. This scoped exception
follows the package's existing Button glyph strategy; application-supplied multicolor artwork
remains application-owned.

## Sources and verification scope

API references accessed 2026-12-07: [Timeline](https://mui.com/material-ui/api/timeline/),
[TimelineItem](https://mui.com/material-ui/api/timeline-item/),
[TimelineDot](https://mui.com/material-ui/api/timeline-dot/),
[TimelineContent](https://mui.com/material-ui/api/timeline-content/),
[TimelineOppositeContent](https://mui.com/material-ui/api/timeline-opposite-content/),
[TimelineSeparator](https://mui.com/material-ui/api/timeline-separator/),
[TimelineConnector](https://mui.com/material-ui/api/timeline-connector/).
The live pages report Material UI v9.5.0 and v9.6.0. Linked versioned implementation pages were
inaccessible; no source revision or pixel parity is claimed. Material roles follow
[color roles](https://m3.material.io/styles/color/roles) and
[the type scale](https://m3.material.io/styles/typography/type-scale-tokens).
Those Material pages returned JavaScript-only shells during text retrieval; implementation values
reuse this package's established system-color and Typography infrastructure.

Neither the implementation review nor the independent QA review created or approved visual baselines.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Timeline

Export: `timelineClasses`. [Authoritative slot and class contract](../slots/timeline.md).

| Key                        | Stable class                             | Target, state or fallback                          |
| -------------------------- | ---------------------------------------- | -------------------------------------------------- |
| `root`                     | `md3e-Timeline-root`                     | Root element, `ul` by default                      |
| `positionRight`            | `md3e-Timeline-positionRight`            | Root for `position="right"`, including the default |
| `positionLeft`             | `md3e-Timeline-positionLeft`             | Root for `position="left"`                         |
| `positionAlternate`        | `md3e-Timeline-positionAlternate`        | Root for `position="alternate"`                    |
| `positionAlternateReverse` | `md3e-Timeline-positionAlternateReverse` | Root for `position="alternate-reverse"`            |

Export: `timelineTokens`.

| Key       | CSS custom property          | Target, state or fallback |
| --------- | ---------------------------- | ------------------------- |
| `padding` | `--md-comp-timeline-padding` | 6px 16px root padding     |

### TimelineItem

Export: `timelineItemClasses`. [Authoritative slot and class contract](../slots/timeline-item.md).

| Key                        | Stable class                                 | Target, state or fallback                        |
| -------------------------- | -------------------------------------------- | ------------------------------------------------ |
| `root`                     | `md3e-TimelineItem-root`                     | Root element, `li` by default                    |
| `positionRight`            | `md3e-TimelineItem-positionRight`            | Root for explicit `position="right"`             |
| `positionLeft`             | `md3e-TimelineItem-positionLeft`             | Root for explicit `position="left"`              |
| `positionAlternate`        | `md3e-TimelineItem-positionAlternate`        | Root for explicit `position="alternate"`         |
| `positionAlternateReverse` | `md3e-TimelineItem-positionAlternateReverse` | Root for explicit `position="alternate-reverse"` |

Export: `timelineItemTokens`.

| Key         | CSS custom property                  | Target, state or fallback |
| ----------- | ------------------------------------ | ------------------------- |
| `minHeight` | `--md-comp-timeline-item-min-height` | 70px minimum item height  |

### TimelineSeparator

Export: `timelineSeparatorClasses`. [Authoritative slot and class contract](../slots/timeline-separator.md).

| Key    | Stable class                  | Target, state or fallback      |
| ------ | ----------------------------- | ------------------------------ |
| `root` | `md3e-TimelineSeparator-root` | Root element, `div` by default |

Export: `timelineSeparatorTokens`.

| Key   | CSS custom property                | Target, state or fallback |
| ----- | ---------------------------------- | ------------------------- |
| `gap` | `--md-comp-timeline-separator-gap` | 0px between axis pieces   |

### TimelineConnector

Export: `timelineConnectorClasses`. [Authoritative slot and class contract](../slots/timeline-connector.md).

| Key    | Stable class                  | Target, state or fallback       |
| ------ | ----------------------------- | ------------------------------- |
| `root` | `md3e-TimelineConnector-root` | Root element, `span` by default |

Export: `timelineConnectorTokens`.

| Key         | CSS custom property                      | Target, state or fallback |
| ----------- | ---------------------------------------- | ------------------------- |
| `color`     | `--md-comp-timeline-connector-color`     | outlineVariant axis color |
| `thickness` | `--md-comp-timeline-connector-thickness` | 2px axis width            |

### TimelineDot

Export: `timelineDotClasses`. [Authoritative slot and class contract](../slots/timeline-dot.md).

| Key                 | Stable class                         | Target, state or fallback                             |
| ------------------- | ------------------------------------ | ----------------------------------------------------- |
| `root`              | `md3e-TimelineDot-root`              | Root element, `span` by default                       |
| `filled`            | `md3e-TimelineDot-filled`            | Root for `variant="filled"`                           |
| `outlined`          | `md3e-TimelineDot-outlined`          | Root for `variant="outlined"`                         |
| `filledGrey`        | `md3e-TimelineDot-filledGrey`        | Root for `variant="filled"` and `color="grey"`        |
| `filledPrimary`     | `md3e-TimelineDot-filledPrimary`     | Root for `variant="filled"` and `color="primary"`     |
| `filledSecondary`   | `md3e-TimelineDot-filledSecondary`   | Root for `variant="filled"` and `color="secondary"`   |
| `outlinedGrey`      | `md3e-TimelineDot-outlinedGrey`      | Root for `variant="outlined"` and `color="grey"`      |
| `outlinedPrimary`   | `md3e-TimelineDot-outlinedPrimary`   | Root for `variant="outlined"` and `color="primary"`   |
| `outlinedSecondary` | `md3e-TimelineDot-outlinedSecondary` | Root for `variant="outlined"` and `color="secondary"` |
| `colorGrey`         | `md3e-TimelineDot-colorGrey`         | Root for `color="grey"`                               |
| `colorInherit`      | `md3e-TimelineDot-colorInherit`      | Root for `color="inherit"`                            |
| `colorPrimary`      | `md3e-TimelineDot-colorPrimary`      | Root for `color="primary"`                            |
| `colorSecondary`    | `md3e-TimelineDot-colorSecondary`    | Root for `color="secondary"`                          |
| `colorError`        | `md3e-TimelineDot-colorError`        | Root for `color="error"`                              |
| `colorInfo`         | `md3e-TimelineDot-colorInfo`         | Root for `color="info"`                               |
| `colorSuccess`      | `md3e-TimelineDot-colorSuccess`      | Root for `color="success"`                            |
| `colorWarning`      | `md3e-TimelineDot-colorWarning`      | Root for `color="warning"`                            |

Export: `timelineDotTokens`.

| Key               | CSS custom property                       | Target, state or fallback                                                 |
| ----------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| `size`            | `--md-comp-timeline-dot-size`             | 12px minimum diameter including the border                                |
| `padding`         | `--md-comp-timeline-dot-padding`          | 4px interior padding; the larger content axis increases circular diameter |
| `borderWidth`     | `--md-comp-timeline-dot-border-width`     | 2px dot border                                                            |
| `blockMargin`     | `--md-comp-timeline-dot-block-margin`     | 11px space above and below dot                                            |
| `backgroundColor` | `--md-comp-timeline-dot-background-color` | Filled background; color-specific theme role; transparent when outlined   |
| `color`           | `--md-comp-timeline-dot-color`            | Paired on-color when filled; color-specific role when outlined            |
| `borderColor`     | `--md-comp-timeline-dot-border-color`     | Transparent when filled; color-specific role when outlined                |
| `shadow`          | `--md-comp-timeline-dot-shadow`           | none; optional marker elevation                                           |

### TimelineContent

Export: `timelineContentClasses`. [Authoritative slot and class contract](../slots/timeline-content.md).

| Key            | Stable class                        | Target, state or fallback        |
| -------------- | ----------------------------------- | -------------------------------- |
| `root`         | `md3e-TimelineContent-root`         | Root element, `div` by default   |
| `gutterBottom` | `md3e-TimelineContent-gutterBottom` | Root when `gutterBottom` is true |
| `paragraph`    | `md3e-TimelineContent-paragraph`    | Root when `paragraph` is true    |

Export: `timelineContentTokens`.

| Key                | CSS custom property                            | Target, state or fallback                                          |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------------ |
| `padding`          | `--md-comp-timeline-content-padding`           | 6px 16px content padding, also reserved on an absent opposite side |
| `color`            | `--md-comp-timeline-content-color`             | onSurface text; explicit Typography color wins                     |
| `textAlign`        | `--md-comp-timeline-content-text-align`        | inherited positional alignment; explicit align wins                |
| `gutterBottom`     | `--md-comp-timeline-content-gutter-bottom`     | 0.35em when `gutterBottom` is true                                 |
| `paragraphSpacing` | `--md-comp-timeline-content-paragraph-spacing` | 16px when `paragraph` is true                                      |

### TimelineOppositeContent

Export: `timelineOppositeContentClasses`. [Authoritative slot and class contract](../slots/timeline-opposite-content.md).

| Key            | Stable class                                | Target, state or fallback        |
| -------------- | ------------------------------------------- | -------------------------------- |
| `root`         | `md3e-TimelineOppositeContent-root`         | Root element, `div` by default   |
| `gutterBottom` | `md3e-TimelineOppositeContent-gutterBottom` | Root when `gutterBottom` is true |
| `paragraph`    | `md3e-TimelineOppositeContent-paragraph`    | Root when `paragraph` is true    |

Export: `timelineOppositeContentTokens`.

| Key                | CSS custom property                                     | Target, state or fallback                                      |
| ------------------ | ------------------------------------------------------- | -------------------------------------------------------------- |
| `padding`          | `--md-comp-timeline-opposite-content-padding`           | TimelineContent padding, then 6px 16px; shared column geometry |
| `color`            | `--md-comp-timeline-opposite-content-color`             | onSurfaceVariant text; explicit Typography color wins          |
| `textAlign`        | `--md-comp-timeline-opposite-content-text-align`        | opposite positional alignment; explicit align wins             |
| `gutterBottom`     | `--md-comp-timeline-opposite-content-gutter-bottom`     | 0.35em when `gutterBottom` is true                             |
| `paragraphSpacing` | `--md-comp-timeline-opposite-content-paragraph-spacing` | 16px when `paragraph` is true                                  |

<!-- customization-contract:end -->
