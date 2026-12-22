# Tooltip

Use `Tooltip` for a short description or a longer explanation with actions. Import it from the
package root or `/tooltip`. The default `variant="plain"` is noninteractive. Set `variant="rich"`
for an optional headline and up to two text actions. JSX does not select the variant.
Use [Popover](popover.md) for forms or other interactive panels.
The rich example uses the application's `reviewAllowance` click handler in a Client Component.

```tsx
<>
  <Tooltip
    title={
      <>
        Delete <strong>selected items</strong>
      </>
    }
  >
    <IconButton
      slotProps={{
        root: {
          'aria-label': 'Delete',
        },
      }}
    >
      …
    </IconButton>
  </Tooltip>

  <Tooltip
    variant="rich"
    headline="Baggage allowance"
    title={<Typography variant="bodyMedium">Carry-on baggage: 8 kg.</Typography>}
    actions={
      <Button
        variant="text"
        slotProps={{
          root: {
            onClick: reviewAllowance,
          },
        }}
      >
        Review allowance
      </Button>
    }
  >
    <IconButton
      slotProps={{
        root: {
          'aria-label': 'Baggage information',
        },
      }}
    >
      …
    </IconButton>
  </Tooltip>
</>
```

## Content and API

`title` is a ReactNode: strings, numbers (including zero), elements, fragments, arrays and consumer
components render directly through React. Portals preserve React context. Open content can update
synchronously or asynchronously; Base UI observes size changes and recalculates positioning.
`null`, `undefined`, booleans, empty strings and recursively empty arrays/fragments disable the popup,
including when `open` is true. Consumer components are not executed to inspect their output; if a
component renders nothing, pass a null `title` to disable the tooltip explicitly.

| Prop                                 | Contract                                                                                 |
| ------------------------------------ | ---------------------------------------------------------------------------------------- |
| `variant`                            | `'plain'` (default) or `'rich'`; independent of content type                             |
| `title`                              | Required supporting content, rendered as a `ReactNode`                                   |
| `children`                           | One element forwarding received props and ref                                            |
| `headline`                           | Rich-only ReactNode, rendered with titleSmall and used as the dialog name                |
| `actions`                            | Rich-only ReactNode; at most two short text buttons or a relevant link                   |
| `persistent`                         | Rich-only; click/tap activation, no hover/focus activation or mouseout dismissal         |
| `open`, `defaultOpen`                | Controlled state or initial uncontrolled state                                           |
| `onOpenChange(open, event)`          | Returning false or newly preventing the native event cancels a transition                |
| `placement`                          | top/bottom/left/right, optionally `-start`/`-end`; plain defaults top, rich bottom-start |
| `offset`                             | Anchor gap in CSS pixels; default 4 for bounded controls, use 8 for unbounded text       |
| `arrow`                              | Optional Material 16 × 8 caret; default false, as in AndroidX                            |
| `enterDelay`, `leaveDelay`           | Hover delays in milliseconds. Defaults to 500 on entry and 100 on exit.                  |
| `enterTouchDelay`, `leaveTouchDelay` | Long press threshold 700ms; plain release delay 1500ms                                   |
| `disableTouchListener`               | Disables long press activation                                                           |
| `disableInteractive`                 | Plain-only opt-out from hoverable content; default false                                 |
| `disableHoverablePopup`              | Plain alias. An explicit `disableInteractive` takes precedence.                          |
| `disabled`                           | Disables the hint without disabling its child action                                     |
| `container`                          | HTMLElement or resolver; nearest CSS theme/portal scope by default                       |

Use [`slotProps.tooltip`](../slots/tooltip.md) for native popup attributes and the ref.
Rich tooltips need a nonempty `headline` or an `aria-label` or `aria-labelledby` in that slot.
TypeScript requires a naming option. Runtime validation rejects structurally empty names.
A JSX headline supplies the name by ID. If `title` includes a custom heading instead of a
`headline`, provide an explicit ARIA name.

`TooltipProps`, `TooltipPlacement`, and `TooltipVariant` are public types.

### Hover timing and application defaults

The browser defaults are 500ms to open on hover and 100ms to close after pointer departure.
Keyboard focus opens the tooltip without the hover delay. The
[Material behavior guidance](https://m3.material.io/components/tooltips/guidelines#behavior)
recommends **1.5 seconds after departure**, not before opening. The pinned AndroidX
`internal/BasicTooltip.kt` handles pointer entry and exit immediately. Android's timeout for
nonpersistent tooltips is a separate behavior.

Set `enterDelay` and `leaveDelay` on either plain or transient rich tooltips; both values are in
milliseconds. `enterTouchDelay` and `leaveTouchDelay` separately control plain long-press behavior
(rich content remains available after release). These delays are not transition durations and do
not control Dialog. For example:

```tsx
<Tooltip title="Save changes" enterDelay={0} leaveDelay={300}>
  <Button>Save</Button>
</Tooltip>
```

There is no global Tooltip timing provider, ThemeProvider default-props registry or CSS timing
token. For application-wide defaults, use one application wrapper; individual instances can still
override its defaults:

```tsx
import { Tooltip, type TooltipProps } from '@flaut-travel/react-md3e/tooltip';

export function AppTooltip(props: TooltipProps) {
  return <Tooltip enterDelay={150} leaveDelay={1500} {...props} />;
}
```

The `CustomTiming` Storybook example demonstrates per-instance hover timing without changing the
library defaults.

## Interaction and accessibility

Plain uses Base UI Tooltip, `role="tooltip"` and `aria-describedby`, preserving the trigger's
accessible name and existing description. Focus stays on the trigger. Do not place links, buttons or
other focusable elements in plain content. `disableInteractive` also removes pointer events; this
opt-out does not meet the hoverability part of WCAG 1.4.13 for information available only in the hint.

Rich uses Base UI Popover internally with `role="dialog"`, `aria-haspopup="dialog"`, `aria-expanded`
and `aria-controls`. This follows APG nonmodal semantics for a hover containing focusable elements.
There is no focus trap or focus transfer on hover/focus activation. Tab/Shift+Tab reach actions and
the surrounding document. Escape dismisses it and restores focus when it was inside; leaving by Tab
or clicking elsewhere retains outside focus. Rich cannot disable interactivity. Text is selectable;
actions do not implicitly dismiss the tooltip. Close a controlled tooltip in an action if desired.

Rich Tooltip controls the open state on hover and cancels the underlying hover transition.
This keeps nonmodal focus navigation active with `initialFocus={false}`. After opening the
tooltip with the pointer, users can press Tab to reach an action without an extra stop on
a focus guard.

Transient rich opens on hover, visible keyboard focus or long press. The pointer can cross the gap
using Base UI's safe hover region. Focus inside the trigger or popup keeps it open. For touch, rich
content stays available after release until outside interaction, focus departure or Escape so an
action is reachable without a reading deadline. Quick taps retain the anchor's action; a long press
suppresses its following click/context menu. Movement over 10 CSS pixels or pointer cancellation
cancels a pending long press; the threshold is a web gesture tolerance.

Persistent rich opens only by click/tap (or controlled/default state). It stays open after mouseout,
and dismisses on Escape, focus departure or outside interaction. Avoid persistent rich tooltips on
icon buttons, as Material recommends. Wrap disabled native controls in a focusable, named element
with `aria-disabled` when descriptions must be reachable by keyboard.

## Appearance and positioning

| Attribute          | Plain                                | Rich                                                     |
| ------------------ | ------------------------------------ | -------------------------------------------------------- |
| Container / text   | inverseSurface / inverseOnSurface    | surfaceContainer / onSurfaceVariant                      |
| Corners            | extraSmall (4px)                     | medium (12px)                                            |
| Typography         | bodySmall                            | titleSmall headline, bodyMedium body, labelLarge actions |
| Elevation          | 0                                    | 2                                                        |
| Padding            | 4px vertical / 8px horizontal        | 12px top / 16px sides / 8px bottom                       |
| Min width / height | 40px / 24px, constrained by viewport | 40px / 24px, constrained by viewport                     |
| Max width          | 200px                                | 320px                                                    |

Dimensions map Material/AndroidX dp to CSS pixels. Theme variables supply colors, type, corners and
elevation, including custom/light/dark/dynamic palettes. Rich uses a 4px headline/body gap, 16px
body/action separation and a 36px minimum action row. CSS gaps adapt AndroidX baseline distances to
browser line boxes; custom child typography changes those baselines. Actions wrap when needed for
narrow viewports or zoom. Use slots for the prescribed layout; arbitrary JSX retains its own styles.
When a rich tooltip cannot fit beside its trigger, the headline, body, and actions scroll together.
The caret stays in place. Tab moves focus to each action and brings it into view.

### Baseline Google kit versus the dynamic theme

Plain text uses **inverseOnSurface** on **inverseSurface**. Correct role names and sufficient contrast
do **not** establish visual parity: the same role can resolve to different colors in different schemes.
The [Google kit's actual plain Tooltip node](https://www.figma.com/design/ynHnytFp5SVgnzDU69WuoR/Material-3-Design-Kit--Community-?node-id=54061-33882)
binds `M3/sys/light/inverse-on-surface` to **#f5eff7**, not the gray generated by our default theme.
The node's design context, variable definitions and screenshot were accessed and the image viewed on
2026-12-12. The pinned AndroidX light color tokens agree: Neutral95 text on Neutral20 background.

| Palette                                   | Light text / background | Dark text / background |
| ----------------------------------------- | ----------------------- | ---------------------- |
| Google/AndroidX baseline inverse pair     | `#f5eff7` / `#322f35`   | `#322f35` / `#e6e0e9`  |
| This library's default dynamic 2025 theme | `#a09ba1` / `#0f0d12`   | `#575459` / `#fdf7fe`  |

The default theme follows the explicit [2025 generator decision](../decisions/0003-theme-and-button.md).
Its inverse foreground targets a 7:1 contrast curve, whereas the baseline uses a fixed near-white
light foreground. Both the background and the foreground differ. This explains the screenshot
mismatch; it does not make the gray version a match for the Google kit. The component's role binding
is correct, but default-theme color parity with that kit is **not** implemented.

To use the baseline colors, override both roles on the server or at build time:

```ts
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({
  schemes: {
    light: { inverseSurface: '#322f35', inverseOnSurface: '#f5eff7' },
    dark: { inverseSurface: '#e6e0e9', inverseOnSurface: '#322f35' },
  },
});
```

Apply that theme to the intended scope. Tooltip and Snackbar share these inverse roles, so a global
override affects both; a nested ThemeProvider can limit the scope. Storybook's **Material baseline**
example demonstrates the same two system-role overrides in an inheriting CSS scope, preserving theme
mode and all other colors. It does not change the library default. For an individual popup, the
documented `color`/`containerColor` component tokens remain available. Explicit colors inside consumer
JSX retain their own styles. Increasing the global contrast level is not an equivalent local fix.

Both variants use fixed Base UI positioning, flip/shift collisions, an 8px viewport margin, logical
start/end alignment and tracked anchor/content geometry. Scroll containers do not clip the default
portal. Caller-supplied containers or theme scopes can still introduce clipping or transformed
containing blocks; place custom hosts outside those ancestors. Direction is inherited when the host
resolves; pass `dir` explicitly for an independently changing direction. The trigger renders on the
server; portal content mounts after hydration.

The 0.8 → 1 scale uses shared fast spatial motion; opacity uses fast effects, following AndroidX.
CSS extraction owns every rule. Reduced motion removes finite transitions; forced colors supplies
a system border/surface. No styling runtime, dependency, client theme provider or additional server
boundary is introduced.

## Sources, adaptations and audit (2026-11-26)

The [Material overview](https://m3.material.io/components/tooltips/overview),
[guidelines](https://m3.material.io/components/tooltips/guidelines),
[specs](https://m3.material.io/components/tooltips/specs) and
[accessibility](https://m3.material.io/components/tooltips/accessibility) return a JavaScript-only shell
to the text reader. The supplied [specification mirror](https://www.getbook.com/en/book/material-design-3/components/tooltips/specs)
and [guidelines mirror](https://www.getbook.com/en/book/material-design-3/components/tooltips/guidelines)
were readable; mirror accessibility was unavailable. The mirror confirms rich colors, padding,
headline/body/actions, placement and persistent activation.

Primary implementation evidence is AndroidX revision `009564af4f3f92df06e213711cb5327ceabc4e47`:

- [PlainTooltipTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/PlainTooltipTokens.kt): colors, shape, bodySmall.
- [RichTooltipTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/RichTooltipTokens.kt), v0_210: colors, medium shape, elevation 2 and typography.
- [Tooltip.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Tooltip.kt): dimensions, optional caret, anchor gap, layout metrics and fast spatial/effects motion.
- [Compose guide](https://developer.android.com/develop/ui/compose/components/tooltip): optional rich title/actions and hover/long press input.
- [WAI-ARIA tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) and
  [WCAG 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html): description semantics,
  nonmodal dialog for focusable content, dismissal, hoverability and persistence.
- [MUI guide](https://mui.com/material-ui/react-tooltip/) and [API](https://mui.com/material-ui/api/tooltip/):
  ReactNode title, disableInteractive and touch delay conventions only. No MUI visual style or source is copied.
- Base UI 1.9.0 [Tooltip](https://base-ui.com/react/components/tooltip) and
  [Popover](https://base-ui.com/react/components/popover) source/types: safe hover regions, portals,
  ResizeObserver positioning, dismissal and nonmodal focus. No primitive implementation is copied.

Rich tooltips use dialog semantics because they can contain actions. The library uses its own
hover delays rather than Material's 1.5-second departure delay. Rich tooltips have no touch timeout.
Base UI adjusts placement continuously for collisions rather than in 8dp steps.
The `title` describes the child without replacing its name, as in MUI's `describeChild` mode.
The [Tooltip slots](../slots/tooltip.md) do not implement MUI's Popper API or MD2 styles.

The 2026-11-26 review covered both variants' tokens, DOM semantics, motion settings, and Chromium
interaction. It did not establish Figma access, pixel parity, manual screen-reader behavior, or
other-browser behavior. See the colocated tests, `/tooltips` fixture, and Storybook examples.

### Follow-up source verification (2026-12-12)

The official Material [specs](https://m3.material.io/components/tooltips/specs),
[guidelines](https://m3.material.io/components/tooltips/guidelines) and
[accessibility](https://m3.material.io/components/tooltips/accessibility) were read in real Chromium
(the earlier text-reader limitation above does not apply to this browser run). They confirm the
plain inverse color pair, rich surfaceContainer/onSurfaceVariant pair, 24dp plain minimum height,
hover/focus activation and the 1.5-second departure guidance.

The same pinned AndroidX revision's
[BasicTooltip.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/internal/BasicTooltip.kt)
was read directly for mouse/touch timing. Material Color Utilities 0.4.0's
[`ColorSpecDelegateImpl2025`](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/color_spec_2025.ts)
`inverseSurface`/`inverseOnSurface` definitions explain the generated gray foreground; the installed
version, rather than mutable upstream HEAD, is the implementation provenance for the values above.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Tooltip

Export: `tooltipClasses`. [Authoritative slot and class contract](../slots/tooltip.md).

| Key              | Stable class                  | Target, state or fallback                                                                                        |
| ---------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-Tooltip-root`           | Actual portal wrapper; mounts with Base UI presence.                                                             |
| `popper`         | `md3e-Tooltip-popper`         | Actual fixed Base UI positioner; retains collision/anchor tracking.                                              |
| `tooltip`        | `md3e-Tooltip-tooltip`        | Actual Base UI popup, compiled surface/motion and plain/rich semantics.                                          |
| `scrollport`     | `md3e-Tooltip-scrollport`     | Rich tooltip content. The headline, body, and actions scroll together when space is limited.                     |
| `arrow`          | `md3e-Tooltip-arrow`          | Base UI positioned Material caret, rendered only when arrow is true.                                             |
| `headline`       | `md3e-Tooltip-headline`       | Rich-only nonempty headline, used as the default dialog name.                                                    |
| `body`           | `md3e-Tooltip-body`           | title content in both variants.                                                                                  |
| `actions`        | `md3e-Tooltip-actions`        | Rich-only nonempty actions.                                                                                      |
| `trigger`        | `md3e-Tooltip-trigger`        | Existing native trigger child, including Button/IconButton's native root.                                        |
| `plain`          | `md3e-Tooltip-plain`          | Resolved variant on portal root, trigger, popper, popup and optional caret.                                      |
| `rich`           | `md3e-Tooltip-rich`           | Resolved variant on portal root, trigger, popper, popup and optional caret.                                      |
| `open`           | `md3e-Tooltip-open`           | Accepted open state on portal root, trigger and popup; removed when state closes, even if exit presence remains. |
| `disabled`       | `md3e-Tooltip-disabled`       | Effective disabled/empty-title state on portal root, trigger and popup; never disables the child action.         |
| `persistent`     | `md3e-Tooltip-persistent`     | Persistent rich mode on portal root, trigger and popup.                                                          |
| `noninteractive` | `md3e-Tooltip-noninteractive` | Resolved plain-only disableInteractive/alias on portal root, trigger and popup.                                  |
| `withArrow`      | `md3e-Tooltip-withArrow`      | Arrow prop enabled on portal root, trigger and popup. The optional caret still mounts only with popup presence.  |

Export: `tooltipTokens`.

| Key                     | CSS custom property                         | Target, state or fallback                                                                                                                                             |
| ----------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `zIndex`                | `--md-comp-tooltip-z-index`                 | Portal root and popper stacking: `1700`.                                                                                                                              |
| `maxWidth`              | `--md-comp-tooltip-max-width`               | Popper inline limit: plain `200px`; rich `richMaxWidth` → `maxWidth` → `320px`. Both retain available-width/viewport constraints.                                     |
| `richMaxWidth`          | `--md-comp-tooltip-rich-max-width`          | Popper inline limit: plain `200px`; rich `richMaxWidth` → `maxWidth` → `320px`. Both retain available-width/viewport constraints.                                     |
| `minWidth`              | `--md-comp-tooltip-min-width`               | Popup minimum inline/block sizes: `40px` (still limited by available width) / `24px`.                                                                                 |
| `minHeight`             | `--md-comp-tooltip-min-height`              | Popup minimum inline/block sizes: `40px` (still limited by available width) / `24px`.                                                                                 |
| `padding`               | `--md-comp-tooltip-padding`                 | Popup padding: plain `4px 8px`; rich `richPadding` → `padding` → `12px 16px 8px`.                                                                                     |
| `richPadding`           | `--md-comp-tooltip-rich-padding`            | Popup padding: plain `4px 8px`; rich `richPadding` → `padding` → `12px 16px 8px`.                                                                                     |
| `borderRadius`          | `--md-comp-tooltip-border-radius`           | Popup corners: plain extraSmall (`4px`); rich-specific → general → medium (`12px`).                                                                                   |
| `richBorderRadius`      | `--md-comp-tooltip-rich-border-radius`      | Popup corners: plain extraSmall (`4px`); rich-specific → general → medium (`12px`).                                                                                   |
| `containerColor`        | `--md-comp-tooltip-container-color`         | Shared popup/caret background: plain inverseSurface; rich-specific → general → surfaceContainer.                                                                      |
| `richContainerColor`    | `--md-comp-tooltip-rich-container-color`    | Shared popup/caret background: plain inverseSurface; rich-specific → general → surfaceContainer.                                                                      |
| `color`                 | `--md-comp-tooltip-color`                   | Popup foreground: plain inverseOnSurface; rich-specific → general → onSurfaceVariant.                                                                                 |
| `richColor`             | `--md-comp-tooltip-rich-color`              | Popup foreground: plain inverseOnSurface; rich-specific → general → onSurfaceVariant.                                                                                 |
| `boxShadow`             | `--md-comp-tooltip-box-shadow`              | Popup elevation: plain `none`; rich-specific → general → existing elevation 2.                                                                                        |
| `richBoxShadow`         | `--md-comp-tooltip-rich-box-shadow`         | Popup elevation: plain `none`; rich-specific → general → existing elevation 2.                                                                                        |
| `fontFamily`            | `--md-comp-tooltip-font-family`             | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `fontSize`              | `--md-comp-tooltip-font-size`               | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `lineHeight`            | `--md-comp-tooltip-line-height`             | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `fontWeight`            | `--md-comp-tooltip-font-weight`             | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `letterSpacing`         | `--md-comp-tooltip-letter-spacing`          | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `headlineFontFamily`    | `--md-comp-tooltip-headline-font-family`    | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineFontSize`      | `--md-comp-tooltip-headline-font-size`      | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineLineHeight`    | `--md-comp-tooltip-headline-line-height`    | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineFontWeight`    | `--md-comp-tooltip-headline-font-weight`    | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineLetterSpacing` | `--md-comp-tooltip-headline-letter-spacing` | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineGap`           | `--md-comp-tooltip-headline-gap`            | Headline bottom margin: `4px`.                                                                                                                                        |
| `linkColor`             | `--md-comp-tooltip-link-color`              | Links within body content: primary. This styles user-authored native links, not a library structural slot.                                                            |
| `actionsFontFamily`     | `--md-comp-tooltip-actions-font-family`     | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsFontSize`       | `--md-comp-tooltip-actions-font-size`       | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsLineHeight`     | `--md-comp-tooltip-actions-line-height`     | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsFontWeight`     | `--md-comp-tooltip-actions-font-weight`     | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsLetterSpacing`  | `--md-comp-tooltip-actions-letter-spacing`  | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsGap`            | `--md-comp-tooltip-actions-gap`             | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |
| `actionsMinHeight`      | `--md-comp-tooltip-actions-min-height`      | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |
| `actionsSpacing`        | `--md-comp-tooltip-actions-spacing`         | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |
| `actionsColor`          | `--md-comp-tooltip-actions-color`           | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |

<!-- customization-contract:end -->
