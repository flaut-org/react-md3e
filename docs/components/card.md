# Card

See the [Card slot API](../slots/card.md) and its composition-part documents for the current
own-prop contract and Material UI adaptations. Native attributes, events, class/style/ref belong
in each part's `slotProps.root`.

Card displays content and actions about one subject. It composes [Surface](surface.md) with the MD3
filled, elevated or outlined surface. The container is noninteractive and server-compatible.
CardContent, CardActions and CardMedia also remain server components; only CardActionArea adds a
client boundary for primary actions and ripple.

```tsx
import { Button, Card, CardContent, CardActions, CardMedia } from '@flaut-travel/react-md3e';

export function TripCard() {
  return (
    <Card component="article" variant="elevated">
      <CardMedia src="/lake.jpg" alt="An alpine lake" />
      <CardContent>
        <h2>Mountain escape</h2>
        <p>A quiet weekend above the clouds.</p>
      </CardContent>
      <CardActions>
        <Button variant="text">Explore</Button>
      </CardActions>
    </Card>
  );
}
```

Precompiled component and Surface styles load automatically. The root and `/card` entry export all five parts
and their own public types. A container is the only required part; layouts/headings are owned by the
consumer. Media and action parts are optional.

## Container and parts

| Card prop                                                  | Behavior                                                                                        |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `variant`                                                  | filled, elevated or outlined; default filled                                                    |
| `shape`                                                    | Surface corner role; default medium, normally 12px or the theme override                        |
| `component`                                                | Same structural native tags as Surface; default div; article/section are available              |
| `dragged`                                                  | Controlled elevated drag appearance; default false. The application owns actual drag/reordering |
| `children`, `slotProps.root` native props, class/style/ref | Forwarded to the surface; ref follows component                                                 |

| Variant  | Container color         | Resting elevation | Outline            |
| -------- | ----------------------- | ----------------- | ------------------ |
| filled   | surfaceContainerHighest | level 0           | none               |
| elevated | surfaceContainerLow     | level 1           | none               |
| outlined | surface                 | level 0           | 1px outlineVariant |

All use onSurface content. Card lets the variant own color and elevation; use Surface for a generic
surface with independent values. Media is clipped to the themed corners. No fixed height, internal
scroll area or automatic heading is installed. Place mobile content in the page's scroll flow.

| Part           | API and presentation                                                                                                            |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| CardContent    | Native div props/ref in slotProps.root, 16px padding, wrapping content                                                          |
| CardActions    | Native div props/ref in slotProps.root, 16px padding, trailing alignment, 8px gap, wrapping; disableSpacing removes the gap     |
| CardMedia      | Native img props/ref in slotProps.root; alt is required, including empty alt for decorative media. Full width, object-fit cover |
| CardActionArea | Native button/anchor props/ref in slotProps.root; own href selects a link; disabled and disableRipple are available             |

CardMedia uses src/srcSet and native image attributes. It does not implement a CSS background-image
alias, video player, polymorphic component or Next Image integration. Consumers can compose their own
media element instead. CardContent does not apply typography to arbitrary descendant headings;
choose MD3 type roles in consumer classes. CardActions does not add toolbar semantics to unrelated
buttons.

## Primary actions and independent controls

```tsx
'use client';

import { Button, Card, CardActionArea, CardContent, CardActions } from '@flaut-travel/react-md3e';

export function InteractiveTrip({ onOpen, onSave }: { onOpen: () => void; onSave: () => void }) {
  return (
    <Card variant="filled">
      <CardActionArea
        slotProps={{
          root: {
            'onClick': onOpen,
            'aria-label': 'Open mountain escape',
          },
        }}
      >
        <CardContent>Mountain escape</CardContent>
      </CardActionArea>
      <CardActions>
        <Button
          variant="text"
          slotProps={{
            root: {
              onClick: onSave,
            },
          }}
        >
          Save
        </Button>
      </CardActions>
    </Card>
  );
}
```

A default CardActionArea uses Base UI Button and defaults to type=button, preventing accidental form
submission. Enter/Space activate it; type=submit and native name/value can be supplied deliberately.
With href it renders a native link: Enter navigates, Space retains browser scrolling, and link
features such as target/download/modified-click remain native. Using Base UI Button for that branch
would introduce button role/Space activation, so it is intentionally a native anchor with the shared
ripple controller. Public types retain the correct button/anchor ref and attributes.

Keep other buttons, links, checkboxes and controls outside CardActionArea. Use a static Card for a
card containing independent controls, or make CardActions a sibling of the primary area as above.
Do not wrap an entire card containing buttons in another button/link. The container itself has no
role, tab stop or click handler installed. Primary action names come from their content or supplied
ARIA names; media that only decorates that action should have empty alt.

Disabled primary buttons use native disabled. Disabled link areas remove href, set aria-disabled
and leave the tab order; they prevent click/auxiliary activation. Disabled applies to that area,
not every independent sibling control. disableRipple only removes the effect, preserving action
behavior. Press ripple reuses the existing pointer/keyboard/touch controller and compiled CSS.

Only enabled direct-child primary areas affect container hover/focus elevation. Hover raises filled
and outlined cards to level 1 and elevated cards to level 2. Focus/press retain resting elevation;
outlined focus uses onSurface at the border. The area has a visible inset secondary focus outline,
which stays inside the clipped card. Controlled dragged raises filled/outlined to level 3 and
elevated to level 4; it does not install gesture listeners or accessible reorder commands. The
application must provide alternatives if it implements dragging/swiping.

Reduced motion removes shadow/state transitions and suppresses ripple through the existing hook.
Forced colors keeps system-color boundaries/focus feedback and removes shadows. Logical alignment
supports RTL. Arbitrary child content must still maintain its own contrast and accessible semantics.

## Server, CSS and verification

Surface, Card, CardContent, CardActions and CardMedia have no client directive or hooks. They render
styled server HTML and can arrive in a streamed Suspense response without hydration. An action area
is server-rendered and hydrates independently for behavior. Event callbacks belong in consumer
client components. Colors, corners, elevation and state selectors are compiled CSS, inherited from
ThemeProvider; there is no client theme provider or runtime style generation.

Colocated tests cover variants, theme overrides, media, keyboard/pointer actions, focus/ripple,
disabled states, native links, separate controls, default form behavior, DOM refs, responsive/RTL,
forced colors, reduced motion, dragging appearance, axe, SSR/streaming and Storybook. Package checks
verify the actual Surface composition and server/client boundaries. Chromium is covered; Figma parity,
other engines, container-transform navigation and gestures are outside current evidence.

Read on 2026-11-15:

- [Official Card specs](https://m3.material.io/components/cards/specs),
  [guidelines](https://m3.material.io/components/cards/guidelines) and
  [accessibility](https://m3.material.io/components/cards/accessibility), rendered in a browser:
  three variants, medium corners, content blocks and separation of actionable surfaces/controls.
- AndroidX [FilledCardTokens.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/FilledCardTokens.kt),
  [ElevatedCardTokens.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ElevatedCardTokens.kt)
  (v0_210), [OutlinedCardTokens.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/OutlinedCardTokens.kt)
  (v0_192), at revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e: colors, corners and elevation states.
- [Base UI Button](https://base-ui.com/react/components/button), installed 1.9.0: primary button
  interaction; native HTML semantics are used for navigation links.

No MUI/AndroidX Card implementation source was copied. Shadow rendering and composition APIs are
web adaptations; Shape's separate derived geometry has its own Apache-2.0 provenance.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Card

Export: `cardClasses`. [Authoritative slot and class contract](../slots/card.md).

| Key        | Stable class         | Target, state or fallback                                                |
| ---------- | -------------------- | ------------------------------------------------------------------------ |
| `root`     | `md3e-Card-root`     | Actual native Surface container; no extra Card wrapper.                  |
| `filled`   | `md3e-Card-filled`   | Root when variant=filled, including the default.                         |
| `elevated` | `md3e-Card-elevated` | Root when variant=elevated; Surface's underlying variant remains filled. |
| `outlined` | `md3e-Card-outlined` | Root when variant=outlined.                                              |
| `dragged`  | `md3e-Card-dragged`  | Root only while the controlled dragged prop is true.                     |

Export: `cardTokens`.

| Key                        | CSS custom property                          | Target, state or fallback                                                                                                                                                       |
| -------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `disabledContainerColor`   | `--md-comp-card-disabled-container-color`    | Background inherited privately by a disabled primary action: surfaceContainerHighest for filled; surface for elevated/outlined. Does not disable Card or sibling controls.      |
| `focusOutlineColor`        | `--md-comp-card-focus-outline-color`         | Outlined Card border while a direct enabled primary action is focus-visible; then Surface outlineColor, then onSurface. The action's inset focus ring remains separately owned. |
| `hoverBoxShadow`           | `--md-comp-card-hover-box-shadow`            | Shadow while a direct enabled primary action is hovered and not focus-visible. Filled/outlined fall back to delegated Surface level1 shadow; elevated falls back to level2.     |
| `elevatedHoverBoxShadow`   | `--md-comp-card-elevated-hover-box-shadow`   | Elevated-only hover shadow, then hoverBoxShadow, then delegated Surface level2 shadow.                                                                                          |
| `draggedBoxShadow`         | `--md-comp-card-dragged-box-shadow`          | Controlled dragged shadow for filled/outlined; then delegated Surface level3 shadow. Also acts as the general elevated dragged override.                                        |
| `elevatedDraggedBoxShadow` | `--md-comp-card-elevated-dragged-box-shadow` | Elevated-only dragged shadow, then draggedBoxShadow, then delegated Surface level4 shadow.                                                                                      |

### CardContent

Export: `cardContentClasses`. [Authoritative slot and class contract](../slots/card-content.md).

| Key    | Stable class            | Target, state or fallback                                                                                          |
| ------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `root` | `md3e-CardContent-root` | Actual native body root, including forwarding/registered replacements; private and consumer classes remain merged. |

Export: `cardContentTokens`.

| Key             | CSS custom property                     | Target, state or fallback                                                                            |
| --------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `paddingBlock`  | `--md-comp-card-content-padding-block`  | Root logical block padding; `16px` on both block edges. Accepts CSS one/two-value logical padding.   |
| `paddingInline` | `--md-comp-card-content-padding-inline` | Root logical inline padding; `16px` on both inline edges. Accepts CSS one/two-value logical padding. |

### CardActions

Export: `cardActionsClasses`. [Authoritative slot and class contract](../slots/card-actions.md).

| Key              | Stable class                      | Target, state or fallback                                                                                        |
| ---------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-CardActions-root`           | Actual native wrapping action container, including replacement roots; private and consumer classes merge.        |
| `disableSpacing` | `md3e-CardActions-disableSpacing` | Same root only when `disableSpacing` is true; defaults the inter-action gap to zero, preserving token overrides. |

Export: `cardActionsTokens`.

| Key              | CSS custom property                      | Target, state or fallback                                                                      |
| ---------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `padding`        | `--md-comp-card-actions-padding`         | Root padding shorthand; `16px`. Accepts ordinary CSS padding values.                           |
| `gap`            | `--md-comp-card-actions-gap`             | Root wrapping flex gap in both spacing states; `8px`, or `0px` while `disableSpacing` is true. |
| `alignItems`     | `--md-comp-card-actions-align-items`     | Root cross-axis alignment; `center`.                                                           |
| `justifyContent` | `--md-comp-card-actions-justify-content` | Root main-axis alignment; `flex-end`, which remains trailing in RTL.                           |

### CardMedia

Export: `cardMediaClasses`. [Authoritative slot and class contract](../slots/card-media.md).

| Key    | Stable class          | Target, state or fallback                                                                                               |
| ------ | --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-CardMedia-root` | Actual native image, including forwarding and registered replacement roots; private and consumer classes remain merged. |

Export: `cardMediaTokens`.

| Key         | CSS custom property               | Target, state or fallback            |
| ----------- | --------------------------------- | ------------------------------------ |
| `width`     | `--md-comp-card-media-width`      | Logical inline size; `100%`.         |
| `maxWidth`  | `--md-comp-card-media-max-width`  | Logical maximum inline size; `100%`. |
| `objectFit` | `--md-comp-card-media-object-fit` | Native image object fit; `cover`.    |

### CardActionArea

Export: `cardActionAreaClasses`. [Authoritative slot and class contract](../slots/card-action-area.md).

| Key      | Stable class                 | Target, state or fallback                                                                                               |
| -------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `root`   | `md3e-CardActionArea-root`   | Actual native button or anchor, including forwarding/registered replacements; also owns the state-layer pseudo-element. |
| `ripple` | `md3e-CardActionArea-ripple` | Decorative native ripple surface inside either branch, including replacements; no additional wrapper.                   |

Export: `cardActionAreaTokens`.

| Key                        | CSS custom property                                      | Target, state or fallback                                                                                                     |
| -------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                | `--md-comp-card-action-area-min-height`                  | Root logical minimum block size; `48px`. Content may grow taller.                                                             |
| `stateLayerColor`          | `--md-comp-card-action-area-state-layer-color`           | Root `::before` background for hover/focus/press; system `onSurface`.                                                         |
| `hoverStateLayerOpacity`   | `--md-comp-card-action-area-hover-state-layer-opacity`   | Enabled, hovered, non-focus-visible state layer on hover-capable devices; `0.08`.                                             |
| `focusStateLayerOpacity`   | `--md-comp-card-action-area-focus-state-layer-opacity`   | Focus-visible state layer; `0.1`. A simultaneous active state without ripple ink uses the pressed opacity.                    |
| `pressedStateLayerOpacity` | `--md-comp-card-action-area-pressed-state-layer-opacity` | Active state layer while no ripple ink exists; `0.1`. Disabled always suppresses the layer.                                   |
| `focusOutlineColor`        | `--md-comp-card-action-area-focus-outline-color`         | Inset focus-visible outline; system `secondary`. Forced colors uses `Highlight`.                                              |
| `focusOutlineWidth`        | `--md-comp-card-action-area-focus-outline-width`         | Focus-visible outline width; `3px`. Its negative offset consumes the same width, keeping the ring inside the area.            |
| `disabledContainerColor`   | `--md-comp-card-action-area-disabled-container-color`    | Disabled root background; inherited private `--_card-disabled-background` from Card. No standalone public default is written. |
| `disabledColor`            | `--md-comp-card-action-area-disabled-color`              | Disabled root foreground; system `onSurface` at 38% mixed with transparent. Forced colors uses `GrayText`.                    |
| `disabledMediaOpacity`     | `--md-comp-card-action-area-disabled-media-opacity`      | Descendant CardMedia opacity while the action is disabled; `0.38`. Does not dim independent sibling actions.                  |

<!-- customization-contract:end -->
