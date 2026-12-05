# Popover

Native DOM props now belong in the relevant `slotProps` entry. See the
[slot API and Material UI compatibility notes](../slots/popover.md) for the current
own-prop contract, native routing, replacement parts and documented adaptations.

Popover is an anchored interactive panel built on Base UI Popover. It can contain fields, counters,
radio groups, or other application content. Its surface uses Material 3 theme roles and precompiled
CSS. PopoverClose is an optional Button composition part that requests closure of its parent.

This is a web composition with MD3 tokens, not a separately standardized MD3 Expressive component.
Use Dialog for a blocking task, Autocomplete for searchable choices, and Menu for commands.
The passenger/cabin example lives in the consumers; travel-specific state and limits are not part of
Popover.

## Usage

Import the stylesheet once at the application root. The package root and `/popover` export both
parts and their own public types; Base UI stays an implementation detail.

```tsx
import { Button, Popover, PopoverClose, TextField } from '@flaut-travel/react-md3e';

export default function Page() {
  return (
    <Popover
      trigger={<Button variant="tonal">Travel preferences</Button>}
      slotProps={{
        paper: {
          'aria-label': 'Travel preferences',
        },
      }}
    >
      <TextField label="Booking note" fullWidth />
      <PopoverClose variant="text">Done</PopoverClose>
    </Popover>
  );
}
```

This composition can live in a Server Component. Event callbacks, controlled state, and application
counters belong in consumer client components. A trigger must be a native button or a component
that renders a button and forwards native button props and ref, such as Button or IconButton. It
retains its own children, styling, events and ref; no extra button is wrapped around it. A disabled
trigger stays disabled even when the Popover disabled prop is false.

## Public API

| Prop                                                                     | Behavior                                                                                                     |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `trigger`                                                                | Required button React element, owning the interaction and default positioning anchor                         |
| `slotProps.paper` aria-label / aria-labelledby                           | At least one nonempty accessible name is required for the popup dialog                                       |
| `open`, `defaultOpen`                                                    | Controlled or initially open uncontrolled state; closed by default                                           |
| `onOpenChange(open, event)`                                              | Opening/closing request with its native Event; controlled consumers update open themselves                   |
| `onClose(event, reason)`                                                 | Called before onOpenChange for closing requests                                                              |
| `placement`                                                              | top/bottom/left/right, optionally suffixed -start/-end; default bottom-start                                 |
| `offset`                                                                 | Gap between anchor and surface, default 8px                                                                  |
| `collisionPadding`                                                       | Viewport collision inset, default 8px                                                                        |
| `collisionStrategy`                                                      | flip (default) chooses the opposite side; shift moves the panel within the viewport, allowing anchor overlap |
| `positionMethod`                                                         | fixed by default; absolute is available for an appropriate containing block                                  |
| `anchorEl`                                                               | Optional Element, ref, or callback for a separate positioning anchor; trigger is still required              |
| `container`                                                              | Optional portal HTMLElement or callback returning one; null uses the default scope                           |
| `matchAnchorWidth`                                                       | Match positioning anchor width, constrained to available space; default false                                |
| `disablePadding`                                                         | Remove the default 16px surface inset; default false                                                         |
| `initialFocus`, `finalFocus`                                             | Boolean or HTMLElement ref; otherwise Base UI chooses initial focus and returns it appropriately             |
| `disabled`                                                               | Disable trigger activation; default false                                                                    |
| `modal`                                                                  | Contain focus and lock page scrolling; default false                                                         |
| `keepMounted`                                                            | Preserve hidden browser DOM/state after closing; default false                                               |
| `disableEscapeKeyDown`                                                   | Suppress Escape closing requests; default false                                                              |
| `closeText`                                                              | Accessible modal fallback-close label, default Close popover; localize when modal is true                    |
| `children`, `slotProps.paper` native attributes, events, class/style/ref | Apply to the popup surface; role is always dialog                                                            |

Start/end alignment follows text direction. Base UI flips or shifts the actual placement when the
requested side has insufficient room. The popup scrolls internally when content exceeds available
height. The default surface width is 320px, capped at 560px and the available viewport width; style
can choose a different width while preserving the available-space constraint.

`collisionStrategy="shift"` lets a panel use the full viewport instead of only the free space on
one side of the anchor. Date pickers combine it with their own non-scrolling calendar surface and
modal/input fallback when the viewport cannot fit the full grid. The default flip strategy and
scrollable general-purpose Popover surface remain unchanged.

onClose reasons are escapeKeyDown, clickAway, triggerClick, focusOut, closeButtonClick and
programmatic. Updating a controlled open prop directly does not synthesize a callback. Calling
preventDefault on a cancelable callback event cancels a request; returning false from either
callback also cancels it, including noncancelable focus events or events already handled by Base UI.
Otherwise uncontrolled state updates automatically. A controlled consumer may also veto by retaining
its open value. Moving focus to an outside button can report focusOut before its click is dispatched;
use both focusOut and clickAway when vetoing all outside interaction.

```tsx
'use client';

import { useState } from 'react';
import { Button, Popover, PopoverClose } from '@flaut-travel/react-md3e';

export function Preferences() {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      trigger={<Button>Preferences</Button>}
      open={open}
      onOpenChange={(next) => setOpen(next)}
      slotProps={{
        paper: {
          'aria-label': 'Preferences',
        },
      }}
    >
      <p>Application-owned interactive content.</p>
      <PopoverClose variant="text">Done</PopoverClose>
    </Popover>
  );
}
```

PopoverClose accepts ButtonProps, including MD3 variants, icons, disabled state and ref. Its default
appearance is the same as Button (filled); specify text for a trailing text action. It closes through
the parent state contract and works without a consumer state hook in uncontrolled popovers. Use it
inside Popover; its click handler can preventDefault to cancel that close action.

The API deliberately has no MUI anchorOrigin/transformOrigin mapping, runtime sx, hover
activation, arbitrary virtual anchors, or public positioning-engine types. anchorEl changes geometry;
it does not replace the trigger or its focus/ARIA relationship.

## Focus, dismissal and accessibility

Clicking the trigger toggles the panel; Enter/Space use native button activation. Base UI connects
aria-haspopup, aria-expanded and aria-controls. Focus enters the first enabled interactive element
for keyboard/mouse activation; touch activation may focus the popup itself. Use initialFocus for a
particular field or title with tabIndex=-1; false keeps automatic focus disabled.

The default is nonmodal: background interaction and page scrolling remain available, and Tab may
leave the popup. Escape, an outside press, focus leaving the interaction, another trigger press, or
PopoverClose can request closure. Inside fields, counters, and radios do not close it automatically.
Focus returns to the trigger on keyboard/close-action dismissal unless finalFocus specifies another
target; an outside press can retain focus on the clicked outside control. False disables automatic
focus restoration. Give the panel a concise accessible name, and use aria-describedby only for a
short introductory description rather than announcing its entire interactive contents.

With modal=true, Base UI contains focus, makes background content unavailable and locks scrolling.
An accessible fallback close button is included; it becomes visible on keyboard focus. Provide a
clear visible application close action too. Use Dialog when a larger blocking workflow is intended.
Nested Popovers, Autocomplete suggestions and Dialog share Base UI layer/focus handling; Escape
closes the active layer first.

## Theme, appearance and server boundary

The portal mounts inside the nearest ThemeProvider scope or parent Base UI portal, falling back
to document.body. CSS inheritance preserves theme colors, font/shape overrides, color-scheme and
nested light/dark modes without a client theme context or computed style copying. Explicit dir
wins over an ancestor dir attribute. A custom container inherits its own DOM scope: place it under
the intended theme. A transformed, clipped or contained scope can constrain positioned descendants;
use an unconstrained themed portal host when necessary. The default portal layer is 1400, above
AppBar and Dialog.

The surface uses surfaceContainerHigh/onSurface, bodyLarge typography, large themed corners
(default 16px), a level-2-style shadow and a 16px inset. These choices are this library's MD3-token
adaptation for a general anchored form panel; they do not claim an official Google Popover spec.
Opacity uses the themed fast effects spring (150ms); scale/translation use fast spatial (350ms),
compiled to CSS transitions in both directions. The expressive scheme retains the spatial spring's
small overshoot; the effects spring stays monotonic and is identical in both schemes. Alpha settles
before spatial movement, so the two channels intentionally have different visible durations. Keyboard
activation, Escape and focus-out dismissal retain these transitions. Base UI's instant interaction
hints do not disable them; only its trigger-change positioning hint suppresses transitions. Reduced
motion removes transitions; forced colors adds a system-color surface boundary.

Popover and PopoverClose are client components for Base UI interaction and context. The trigger
renders as server HTML; the portal contents mount in the browser after hydration, including when
open/defaultOpen is initially true. keepMounted retains browser DOM and does not render a portal on
the server. Server pages and streamed content can compose both parts without a client ThemeProvider.
Styling never adds a client boundary: Linaria/WyW extracts typed style objects at build time. Base
UI performs runtime positioning/focus work, while the styling compiler and theme generator stay out
of the UI graph. No new runtime dependency is added for Popover; Base UI already contains its
positioning implementation.

## Examples and verification

Storybook's Components/Popover includes passenger counters and cabin radios, controlled state,
placement, retained content, modal mode, trigger-width matching, disabled state, and RTL. Its theme
toolbar applies to portal content too. The Next fixture's `/popovers` route exercises server
composition, refs, custom anchors/containers, dismissal policies and nested layers. `/streaming`
composes another Popover after request-time Suspense.

Colocated browser tests cover keyboard/pointer operation, accessible naming/relationships, controlled
and uncontrolled state, dismissal reasons/veto, explicit focus, retained inputs, disabled triggers,
geometry/collisions, theme inheritance, nested interaction, modal behavior, mobile/RTL, reduced
motion, forced colors, axe checks, SSR triggers without JS, streaming and Storybook. Public types
are checked through root/subpath imports and both NodeNext and Bundler consumers. Chromium is
verified; other engines and Figma parity are outside current evidence.

## Sources

Read on 2026-11-15:

- [Base UI Popover](https://base-ui.com/react/components/popover) and installed @base-ui/react 1.9.0
  sources: click activation, portals, collision handling, focus, dismissal, modal/retained modes.
- [WAI-ARIA tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/): focusable popup
  content belongs to a nonmodal dialog pattern rather than tooltip semantics.
- [Material 3 design tokens](https://m3.material.io/foundations/design-tokens/overview) and the
  library's existing [theme contract](../theming.md): color roles, type scale and shape references.

No upstream implementation source was copied. The custom panel layout/motion is independently
implemented; the passenger example is application composition.

Motion audit on 2026-12-04:

- Official [AndroidX MotionScheme API](https://developer.android.com/reference/kotlin/androidx/compose/material3/MotionScheme)
  describes spatial specs for shape/bounds and effects specs for color/alpha, with standard and
  expressive schemes.
- [AndroidX Menu.kt at 009564af4f3f92df06e213711cb5327ceabc4e47](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt#L1827)
  applies FastSpatial to scale and FastEffects to alpha for both open and close. This adjacent
  anchored-surface reference supports consistent spring roles, not an official standalone Popover
  choreography or a requirement for equal perceived durations. No AndroidX implementation was copied.
- Material's [motion physics overview](https://m3.material.io/styles/motion/overview/how-it-works)
  and [specifications](https://m3.material.io/styles/motion/overview/specs) returned JavaScript-only
  content to the audit's text reader. Their body text and Figma playback were not verified.

The colocated motion regression builds a consumer of the distributed package and records actual
Chromium animation/opacity/bounding-rectangle samples in both themes and schemes. It covers keyboard
entry, Escape/close-action/outside/focus-out exit, native intermediate poses, anchored geometry,
interruption/repetition, retained values and reduced-motion compact RTL. These checks do not claim
physical velocity preservation or untested-browser/Figma parity.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Popover

Export: `popoverClasses`. [Authoritative slot and class contract](../slots/popover.md).

| Key                | Stable class                    | Target, state or fallback                                                                                                                                                       |
| ------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Popover-root`             | Actual theme-inheriting Base UI portal.                                                                                                                                         |
| `paper`            | `md3e-Popover-paper`            | Actual Base UI popup and the target for previous top-level native props.                                                                                                        |
| `backdrop`         | `md3e-Popover-backdrop`         | Real Base UI backdrop, mounted only when a replacement or slot props are supplied. Defaults to a transparent fixed viewport overlay; native events and styles are configurable. |
| `positioner`       | `md3e-Popover-positioner`       | Existing Base UI positioned wrapper; an extension for this anatomy.                                                                                                             |
| `dismiss`          | `md3e-Popover-dismiss`          | Existing visually hidden modal fallback close control; present only with modal.                                                                                                 |
| `matchAnchorWidth` | `md3e-Popover-matchAnchorWidth` | Paper when `matchAnchorWidth` is true; changes its width fallback to the anchor width.                                                                                          |
| `noPadding`        | `md3e-Popover-noPadding`        | Paper when `disablePadding` is true; changes its padding fallback to zero.                                                                                                      |

Export: `popoverTokens`.

| Key                     | CSS custom property                          | Target, state or fallback                                                                                                                   |
| ----------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `zIndex`                | `--md-comp-popover-z-index`                  | `z-index` — Portal and positioner, `1400`.                                                                                                  |
| `width`                 | `--md-comp-popover-width`                    | `width` — Paper inline size, `320px`, or Base UI `--anchor-width` when matched.                                                             |
| `maxWidth`              | `--md-comp-popover-max-width`                | `max-width` — Paper inline cap, `560px`, still bounded by Base UI `--available-width`.                                                      |
| `maxHeight`             | `--md-comp-popover-max-height`               | `max-height` — Paper block cap, `80dvh`, still bounded by Base UI `--available-height`.                                                     |
| `padding`               | `--md-comp-popover-padding`                  | `padding` — Paper inset, `16px`; `0px` with `disablePadding`. The token remains effective in both states.                                   |
| `borderRadius`          | `--md-comp-popover-border-radius`            | `border-radius` — Paper shape, `--md-sys-shape-corner-large`, then `16px`.                                                                  |
| `containerColor`        | `--md-comp-popover-container-color`          | `container-color` — Paper background, `surfaceContainerHigh` system color and existing light/dark fallback.                                 |
| `color`                 | `--md-comp-popover-color`                    | `color` — Paper foreground, `onSurface` system color and existing light/dark fallback.                                                      |
| `boxShadow`             | `--md-comp-popover-box-shadow`               | `box-shadow` — Paper elevation, existing two-layer shadow using the `shadow` system role at 30% / 15%.                                      |
| `fontFamily`            | `--md-comp-popover-font-family`              | `font-family` — Paper `bodyLarge` font system token, then existing generated theme family.                                                  |
| `fontSize`              | `--md-comp-popover-font-size`                | `font-size` — Paper `bodyLarge` size system token, then `1rem`.                                                                             |
| `lineHeight`            | `--md-comp-popover-line-height`              | `line-height` — Paper `bodyLarge` line-height system token, then `1.5rem`.                                                                  |
| `fontWeight`            | `--md-comp-popover-font-weight`              | `font-weight` — Paper `bodyLarge` weight system token, then `400`.                                                                          |
| `letterSpacing`         | `--md-comp-popover-letter-spacing`           | `letter-spacing` — Paper `bodyLarge` tracking system token, then `0.03125rem`.                                                              |
| `backdropColor`         | `--md-comp-popover-backdrop-color`           | `backdrop-color` — Opt-in fixed backdrop background, `transparent`.                                                                         |
| `dismissContainerColor` | `--md-comp-popover-dismiss-container-color`  | `dismiss-container-color` — Modal fallback dismiss background, `primary` system role.                                                       |
| `dismissColor`          | `--md-comp-popover-dismiss-color`            | `dismiss-color` — Modal fallback dismiss foreground, `onPrimary` system role.                                                               |
| `dismissBorderRadius`   | `--md-comp-popover-dismiss-border-radius`    | `dismiss-border-radius` — Modal fallback dismiss shape, `--md-sys-shape-corner-full`, then `9999px`.                                        |
| `dismissFontFamily`     | `--md-comp-popover-dismiss-font-family`      | `dismiss-font-family` — Dismiss `labelLarge` font system token, then existing generated theme family.                                       |
| `dismissFontSize`       | `--md-comp-popover-dismiss-font-size`        | `dismiss-font-size` — Dismiss `labelLarge` size system token, then `0.875rem`.                                                              |
| `dismissLineHeight`     | `--md-comp-popover-dismiss-line-height`      | `dismiss-line-height` — Dismiss `labelLarge` line-height system token, then `1.25rem`.                                                      |
| `dismissFontWeight`     | `--md-comp-popover-dismiss-font-weight`      | `dismiss-font-weight` — Dismiss `labelLarge` weight system token, then `500`.                                                               |
| `dismissLetterSpacing`  | `--md-comp-popover-dismiss-letter-spacing`   | `dismiss-letter-spacing` — Dismiss `labelLarge` tracking system token, then `0.00625rem`.                                                   |
| `dismissMinHeight`      | `--md-comp-popover-dismiss-min-height`       | `dismiss-min-height` — Keyboard-focused visible dismiss minimum block size, `48px`; hidden geometry remains unchanged.                      |
| `dismissPadding`        | `--md-comp-popover-dismiss-padding`          | `dismiss-padding` — Keyboard-focused visible dismiss inset, `12px 20px`; hidden geometry remains unchanged.                                 |
| `dismissFocusRingColor` | `--md-comp-popover-dismiss-focus-ring-color` | `dismiss-focus-ring-color` — Keyboard-focused dismiss outline color, `secondary` system role; existing `3px` width and `2px` offset remain. |

### PopoverClose

Export: `popoverCloseClasses`. [Authoritative slot and class contract](../slots/popover-close.md).

| Key                | Stable class                         | Target, state or fallback                                                 |
| ------------------ | ------------------------------------ | ------------------------------------------------------------------------- |
| `root`             | `md3e-PopoverClose-root`             | Actual native close control, composed with Base UI Close and Button       |
| `startIcon`        | `md3e-PopoverClose-startIcon`        | Existing decorative leading wrapper, when startIcon is supplied           |
| `endIcon`          | `md3e-PopoverClose-endIcon`          | Existing decorative trailing wrapper, when endIcon is supplied            |
| `label`            | `md3e-PopoverClose-label`            | Existing MD3 content wrapper; an extension beyond MUI's formal Button API |
| `loadingIndicator` | `md3e-PopoverClose-loadingIndicator` | Existing centered loading wrapper and fallback, while loading             |

<!-- customization-contract:end -->
