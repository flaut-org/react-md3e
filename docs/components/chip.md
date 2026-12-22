# Chip and ChipSet

Chip implements Material 3 assist, filter, input and suggestion chips. Import Chip and ChipSet from
the package root or `/chip`; CSS, including the shared ripple, loads automatically. ThemeProvider
loads theme defaults. `/chip/styles.css` remains available for explicit CSS consumers.

See [Chip slots](../slots/chip.md) and [ChipSet slots](../slots/chip-set.md) for native attributes and replacements.

```tsx
import { Chip, ChipSet } from '@flaut-travel/react-md3e';

<ChipSet
  slotProps={{
    root: {
      'aria-label': 'Flight filters',
    },
  }}
>
  <Chip kind="filter" label="Nonstop" defaultSelected shape="expressive" />
  <Chip kind="filter" label="Baggage" />
</ChipSet>;
```

Keep labels short. A chip represents an action, a suggested response, a filter or a discrete input
token. Use Badge for counts and Button for general actions. Chip labels and decorative icon/avatar
slots must not contain interactive descendants.

Input chip is the Material type for user-entered tokens. "Removable" describes an optional removal
action, not a fifth chip type; filter chips can also expose that action. Storybook's Input and
Input chips with removal examples use `kind="input"`; Read Only Input demonstrates passive tokens.

## Types and API

| Prop                                | Contract                                                                                                                                                                             |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `kind`                              | Required: `assist`, `filter`, `input` or `suggestion`. No MD2 aliases.                                                                                                               |
| `label`                             | Required text or a noninteractive ReactNode.                                                                                                                                         |
| `icon`, `trailingIcon`              | Optional decorative 18px icons. Filter selection replaces the leading icon with a check. Suggestions conventionally use only a leading icon.                                         |
| `avatar`                            | Input chips only; a 24px circular avatar. Use either avatar or leading icon.                                                                                                         |
| `variant`                           | `outlined` by default; assist, filter and suggestion also accept `elevated`. Input chips have no elevated variant.                                                                   |
| `shape`                             | `standard` by default (8px corners). Filter/input support `expressive`: 12px unselected, 16px selected and 8px pressed.                                                              |
| `selected`, `defaultSelected`       | Controlled or initial uncontrolled filter/input selection. Filter is always selectable; input becomes selectable when selection props are supplied.                                  |
| `onSelectedChange(event, selected)` | Observes attempted selection. Return false or newly call preventDefault() to veto the change. An onClick handler can also prevent selection.                                         |
| `selectedIcon`                      | Replaces the decorative filter checkmark. Preserve a non-color selection cue.                                                                                                        |
| `slotProps.action.onClick`          | Primary native button action. Removal never invokes it.                                                                                                                              |
| `onDelete`                          | Displays an independent remove button. The application removes the token from its state. Receives the originating click/keyboard event.                                              |
| `deleteIcon`, `deleteLabel`         | Override the close icon and its accessible label. Default label is `Remove <label>`; complex labels require an explicit deleteLabel. Localize it in translated applications.         |
| `removable`                         | Defaults to Boolean(onDelete). Allows composition with a removal primitive through slots.deleteButton. Assist/suggestion are not removable.                                          |
| `readOnly`                          | Input chips only; passive text with no primary/remove controls, even if callbacks are present.                                                                                       |
| `disabled`, `disableRipple`         | Disable interactions, or just the compiled ripple.                                                                                                                                   |
| `dragged`                           | Apply the MD3 dragged elevation/state layer. The application owns actual drag-and-drop behavior.                                                                                     |
| `type`, `name`, `value`, `form`     | Native assist/suggestion button attributes. Default type is button; submit/reset work with a surrounding or external form. Input/filter chips are not submit actions or form fields. |

Use `slotProps.root` for the chip container's native attributes and ref.
Pass primary button props through `slotProps.action` and removal props through
`slotProps.deleteButton`. The component sets selection, disabled state, and form behavior.
Root keyboard handlers receive bubbled events.

An input chip with only `onDelete` has a passive label and a separate removal button.
Selection props, `slots.action`, or `slotProps.action` enable a primary button unless `readOnly`
is set. For example:

```tsx
<Chip
  kind="assist"
  label="Set reminder"
  slotProps={{
    action: {
      onClick: openReminder,
    },
  }}
/>;
<Chip
  kind="suggestion"
  label="Show nearby airports"
  slotProps={{
    action: {
      onClick: showNearby,
    },
  }}
/>;
<Chip kind="input" label="Alex Morgan" avatar="AM" onDelete={() => removeRecipient('alex')} />;
<Chip kind="input" label="Archived recipient" readOnly />;
```

Use individual controlled selected values to implement exclusive filtering. ChipSet does not own
selection or silently convert filters into radio buttons. Native hidden inputs can serialize an
application's selected filters when needed.

## Grouping, removal and accessibility

ChipSet is a wrapping Base UI Toolbar with one roving tab stop and a required nonempty aria-label
or aria-labelledby in `slotProps.root`. Its [slot contract](../slots/chip-set.md) describes root
replacement and native props. Arrow keys navigate without selecting; Home/End reach the first/last control.
Disabled chips are skipped. Horizontal arrows follow changes to the inherited HTML `dir` unless
you set `slotProps.root.dir` on ChipSet. Vertical sets use Up and Down in either direction.
`loopFocus` defaults to true. `disabled` disables the entire set.

Each primary/remove action is its own native button; buttons are never nested. Enter/Space invoke
the focused action once. Filter/selectable input buttons expose aria-pressed. Remove buttons have
independent accessible names. Delete/Backspace removes a focused removable chip; after the
application removes it synchronously, focus moves to the next enabled chip, the preceding enabled
chip or the empty ChipSet. A callback that prevents the event and retains the token leaves focus
and content intact. Keep asynchronous removal focus management in the application.

The chip is 32px high. Each button has a separate hit area of at least 48×48px by default.
Allow at least 96px of width for a chip with both a primary and a remove button. A passive label
does not reserve a primary target. Long labels truncate with an ellipsis and keep their accessible text.
ChipSet reserves 8px above and below the set, 16px between rows, and 8px between chips in a row.
Use equivalent spacing when you lay out individual chips.

Filter chips reserve the leading check's space even without an icon. With fixed content, spacing and
available width, selecting or clearing a filter never changes the chip's width or rewraps its neighbors.
The idle label is centered on a plain filter; selection moves the label inside the chip and fades in
the check. A supplied leading icon cross-fades in place. This web adaptation uses the selected footprint
for both states, so fewer unselected filters may fit on a row than without the reservation.

The trailing remove control is a compact icon button: its state layer, ripple clip and focus-ring
surface are **24×24px circles**, centered around the **18×18px** icon. The invisible button/touch
target centers the circle between the primary action and the outer edge, with 12px on each side.
Hover and press affect only this circle. Focus
adds the circular secondary ring and the whole chip's focus state layer. The primary action's
hover/ripple and focus indicator span the complete chip, including its trailing-icon region.

Focus indicators use secondary with 3px outlines and a 2px offset on the primary container; the compact circular remove ring has no extra
outline offset so it fits within the chip. Hover/pressed/focus layers, disabled text and
outlines, forced colors, RTL and prefers-reduced-motion are implemented in static CSS. Expressive
shape/selection transitions use existing fast spatial/effects spring tokens; labels are never scaled.

## Server and CSS architecture

Passive input chips render on the server, including selected `readOnly` chips. Labels and avatars
can contain Client Components. Only actions, selection, removal, and ChipSet keyboard navigation
require library client code. ThemeProvider stays server-compatible.

[Autocomplete](autocomplete.md) reuses the public input chip and supplies `Combobox.ChipRemove`
through `slots.deleteButton`. Base UI Combobox handles navigation, removal, hidden form inputs,
and focus restoration. Autocomplete has no separate chip stylesheet.

Both root named and subpath imports use the existing WyW/Linaria extraction and Vite metadata
imports. Chip and Autocomplete share canonical CSS assets; unrelated Chip CSS is tree-shaken from
Button/Checkbox consumers. The root barrel has no global CSS imports. See [CSS loading](../css-loading.md)
for Next Webpack's package-import optimization and the explicit CSS-free native Node condition.
Raw Node with react-server cannot interpret interactive React client references; as with Avatar,
use the Next RSC checks for the dispatcher and keep native checks for pure presentation modules.

## Design sources and adaptations

- Official [MD3 overview](https://m3.material.io/components/chips/overview),
  [specifications](https://m3.material.io/components/chips/specs),
  [guidelines](https://m3.material.io/components/chips/guidelines), and
  [accessibility guidance](https://m3.material.io/components/chips/accessibility).
- AndroidX Material 3 [Chip.kt](https://github.com/androidx/androidx/blob/4d63fdedaa182525b5db9d25976cfd638d2ec35b/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Chip.kt),
  revision `4d63fdedaa182525b5db9d25976cfd638d2ec35b`, including the Expressive ChipShapes overloads.
  Stable defaults remain small corners; Expressive medium/full/small state shapes are explicit opt-in here.
- AndroidX token version **41.1.19** at that revision:
  [AssistChipTokens](https://github.com/androidx/androidx/blob/4d63fdedaa182525b5db9d25976cfd638d2ec35b/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/AssistChipTokens.kt),
  [FilterChipTokens](https://github.com/androidx/androidx/blob/4d63fdedaa182525b5db9d25976cfd638d2ec35b/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/FilterChipTokens.kt),
  [InputChipTokens](https://github.com/androidx/androidx/blob/4d63fdedaa182525b5db9d25976cfd638d2ec35b/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/InputChipTokens.kt),
  [SuggestionChipTokens](https://github.com/androidx/androidx/blob/4d63fdedaa182525b5db9d25976cfd638d2ec35b/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SuggestionChipTokens.kt)
  and [ChipsTokens](https://github.com/androidx/androidx/blob/4d63fdedaa182525b5db9d25976cfd638d2ec35b/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ChipsTokens.kt).
- Google Material Web [chip documentation](https://github.com/material-components/material-web/blob/875a8b6b8827de2efdd51fc0c387c90b9954404a/docs/components/chip.md)
  [input-chip implementation](https://github.com/material-components/material-web/blob/875a8b6b8827de2efdd51fc0c387c90b9954404a/chips/internal/input-chip.ts),
  [trailing icon styles](https://github.com/material-components/material-web/blob/875a8b6b8827de2efdd51fc0c387c90b9954404a/chips/internal/_trailing-icon.scss)
  and [remove-button composition](https://github.com/material-components/material-web/blob/875a8b6b8827de2efdd51fc0c387c90b9954404a/chips/internal/trailing-icons.ts),
  revision `875a8b6b8827de2efdd51fc0c387c90b9954404a`, for separate web primary/remove actions and toolbar grouping.

Measurements are CSS pixels corresponding to MD3 dp: height 32, icons 18, avatar 24, labelLarge
14/20/500, 16px outer text padding for assist/filter/suggestion, 12px for input, 8px icon-side padding
and icon gaps, 4px avatar-side padding. Current MD3 measurement tables supply the 16px values;
the Input Chip measurement diagram supplies 12px. For an independent remove action, the 48px
target takes precedence over the compact icon spacing. The chip-specific 24px circular trailing-action
surface follows Material Web; its standalone IconButton has a different size scale.
Selected filter/input containers use secondaryContainer/onSecondaryContainer. Assist labels use
onSurface; other labels use onSurfaceVariant. Elevated chips use surfaceContainerLow with elevation
1, hover 2 and dragged 4. Disabled text/icons/avatar use 38%; disabled outlines/containers use 12%.
The component reuses existing theme tokens, SVG check/close geometry and ripple rather than copying
Android/Material Web runtime code. Separate DOM buttons, callback cancellation and the CSS-only
shape/check transitions adapt native behavior to React and Base UI.

The 2026-11-26 review could not access Google's Figma kit, file `069YnUCbHFX6TEmu4G6aLS`,
node `55141:14174`. Figma parity is **unverified**. The review used the official MD3 specifications
in Chromium, including the Input Chip measurements and the 33-state light and dark diagram.
The diagram distinguishes the circular remove action from whole-chip hover, focus, and press states.

## Verification

Owner type/browser tests cover all four types, selection and cancellation, independent deletion,
focus restoration, native forms and refs, roving navigation, disabled/readOnly states, RTL,
elevation, dark themes, geometry, Expressive spring frames, reduced motion, forced colors and axe.
Next fixtures exercise root/subpath imports and passive RSC output before JavaScript, under both
production bundlers. Package checks validate boundaries, source maps and CSS closures. Vite cases
compare root/subpath payloads, shared Autocomplete CSS, exclusion of unrelated styles and existing
bundle budgets. Storybook includes all types, elevation, Expressive shapes, removal and controlled
exclusive filtering. These checks cover Chromium. The focused FCW-001 Storybook regression also
checks centered labels, icon spacing and stable wrapping through selection and deselection in
Firefox and WebKit, including RTL, custom spacing and reduced motion.

An isolated Vite 7.3.8 production comparison against `efc26351687a` used the same ThemeProvider and
multiple Autocomplete (Paris/Rome, Paris initially selected), with automatic root imports:

| Payload    | Before                       | With shared Chip             | Gzip change  |
| ---------- | ---------------------------- | ---------------------------- | ------------ |
| CSS        | 66,612 bytes / 8,375 gzip    | 83,753 bytes / 10,240 gzip   | +1,865 bytes |
| JavaScript | 379,321 bytes / 124,663 gzip | 388,197 bytes / 127,516 gzip | +2,853 bytes |

In that comparison, the shared Chip styles and interaction code increased the Autocomplete payload.
The Button and Checkbox consumer excluded Chip and remained unchanged at 37,642 CSS bytes and
244,169 JavaScript bytes. Autocomplete and standalone Chip shared one copy of the Chip and ripple
styles. Run `npm run build:vite-fixture` after the package build to check the current CSS budget
of fewer than 85,000 uncompressed bytes.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Chip

Export: `chipClasses`. [Authoritative slot and class contract](../slots/chip.md).

| Key               | Stable class                | Target, state or fallback                                                                                                        |
| ----------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `root`            | `md3e-Chip-root`            | Chip container; root native attributes, events, classes, styles and ref.                                                         |
| `action`          | `md3e-Chip-action`          | Primary content host: native button when interactive, existing span when passive/readOnly. Base UI owns interactive semantics.   |
| `label`           | `md3e-Chip-label`           | Owned label content, including passive/readOnly chips.                                                                           |
| `avatar`          | `md3e-Chip-avatar`          | Input avatar wrapper when avatar is present.                                                                                     |
| `icon`            | `md3e-Chip-icon`            | Leading decorative glyph wrapper when avatar is absent. Filter keeps its original glyph wrapper while selection shows the check. |
| `selectedIcon`    | `md3e-Chip-selectedIcon`    | Filter check wrapper; selectedIcon owns the content.                                                                             |
| `trailingIcon`    | `md3e-Chip-trailingIcon`    | Decorative trailing glyph when supplied.                                                                                         |
| `deleteButton`    | `md3e-Chip-deleteButton`    | Independent removal action; retains the existing custom primitive composition API.                                               |
| `deleteIcon`      | `md3e-Chip-deleteIcon`      | Decorative remove glyph inside the existing circular remove surface.                                                             |
| `kindAssist`      | `md3e-Chip-kindAssist`      | Root for the selected `kind`.                                                                                                    |
| `kindFilter`      | `md3e-Chip-kindFilter`      | Root for the selected `kind`.                                                                                                    |
| `kindInput`       | `md3e-Chip-kindInput`       | Root for the selected `kind`.                                                                                                    |
| `kindSuggestion`  | `md3e-Chip-kindSuggestion`  | Root for the selected `kind`.                                                                                                    |
| `outlined`        | `md3e-Chip-outlined`        | Root for the resolved `variant`. Input chips support only `outlined`.                                                            |
| `elevated`        | `md3e-Chip-elevated`        | Root for the resolved `variant`. Input chips support only `outlined`.                                                            |
| `shapeStandard`   | `md3e-Chip-shapeStandard`   | Root for the resolved `shape`.                                                                                                   |
| `shapeExpressive` | `md3e-Chip-shapeExpressive` | Root for the resolved `shape`.                                                                                                   |
| `selected`        | `md3e-Chip-selected`        | Root for the current controlled or uncontrolled selection.                                                                       |
| `disabled`        | `md3e-Chip-disabled`        | Root when the chip's own `disabled` prop is true. An enclosing ChipSet can disable interaction without this class.               |
| `dragged`         | `md3e-Chip-dragged`         | Root when `dragged` is true.                                                                                                     |
| `readOnly`        | `md3e-Chip-readOnly`        | Root when `readOnly` is true.                                                                                                    |
| `removable`       | `md3e-Chip-removable`       | Root when removal is enabled and the chip is not read-only.                                                                      |
| `hasAvatar`       | `md3e-Chip-hasAvatar`       | Root with an avatar.                                                                                                             |
| `hasLeadingIcon`  | `md3e-Chip-hasLeadingIcon`  | Root with a leading icon or avatar.                                                                                              |
| `hasTrailingIcon` | `md3e-Chip-hasTrailingIcon` | Root with a trailing icon.                                                                                                       |
| `passive`         | `md3e-Chip-passive`         | Noninteractive action span, not the root.                                                                                        |

Export: `chipTokens`.

| Key                      | CSS custom property                       | Target, state or fallback                                                                                                                                                                                                                                                 |
| ------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `height`                 | `--md-comp-chip-height`                   | `height` 32px, `min-width` 48px, `touch-target-size` 48px. Each button has its own target. A removable chip reserves room for both actions or for a passive label and the remove target.                                                                                  |
| `minWidth`               | `--md-comp-chip-min-width`                | `height` 32px, `min-width` 48px, `touch-target-size` 48px. Each button has its own target. A removable chip reserves room for both actions or for a passive label and the remove target.                                                                                  |
| `touchTargetSize`        | `--md-comp-chip-touch-target-size`        | `height` 32px, `min-width` 48px, `touch-target-size` 48px. Each button has its own target. A removable chip reserves room for both actions or for a passive label and the remove target.                                                                                  |
| `containerShape`         | `--md-comp-chip-container-shape`          | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `expressiveShape`        | `--md-comp-chip-expressive-shape`         | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `selectedShape`          | `--md-comp-chip-selected-shape`           | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `pressedShape`           | `--md-comp-chip-pressed-shape`            | `container-shape` small/8px; `expressive-shape` medium/12px; `selected-shape` small normally, min(full, half height) when expressive; `pressed-shape` small/8px. Specific shapes fall back to containerShape.                                                             |
| `paddingInline`          | `--md-comp-chip-padding-inline`           | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `paddingInlineStart`     | `--md-comp-chip-padding-inline-start`     | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `paddingInlineEnd`       | `--md-comp-chip-padding-inline-end`       | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `contentGap`             | `--md-comp-chip-content-gap`              | `padding-inline`, `padding-inline-start`, `padding-inline-end`, `content-gap` (8px). General padding is one length; logical edge tokens precede it. Defaults preserve kind/adornment-aware 16/12/8/4px edge padding. End padding also controls the trailing removal edge. |
| `iconSize`               | `--md-comp-chip-icon-size`                | `icon-size` 18px; `avatar-size` 24px; `delete-surface-size` 24px. The remove target spans at least `touchTargetSize` or the icon plus its gap and end padding, whichever is larger. The highlight covers the whole chip.                                                  |
| `avatarSize`             | `--md-comp-chip-avatar-size`              | `icon-size` 18px; `avatar-size` 24px; `delete-surface-size` 24px. The remove target spans at least `touchTargetSize` or the icon plus its gap and end padding, whichever is larger. The highlight covers the whole chip.                                                  |
| `deleteSurfaceSize`      | `--md-comp-chip-delete-surface-size`      | `icon-size` 18px; `avatar-size` 24px; `delete-surface-size` 24px. The remove target spans at least `touchTargetSize` or the icon plus its gap and end padding, whichever is larger. The highlight covers the whole chip.                                                  |
| `labelFontFamily`        | `--md-comp-chip-label-font-family`        | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `labelFontSize`          | `--md-comp-chip-label-font-size`          | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `labelLineHeight`        | `--md-comp-chip-label-line-height`        | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `labelFontWeight`        | `--md-comp-chip-label-font-weight`        | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `labelLetterSpacing`     | `--md-comp-chip-label-letter-spacing`     | `label-font-family`, `label-font-size`, `label-line-height`, `label-font-weight`, `label-letter-spacing`; existing labelLarge system values (14/20/500 defaults).                                                                                                         |
| `containerColor`         | `--md-comp-chip-container-color`          | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `elevatedContainerColor` | `--md-comp-chip-elevated-container-color` | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `selectedContainerColor` | `--md-comp-chip-selected-container-color` | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `disabledContainerColor` | `--md-comp-chip-disabled-container-color` | `container-color` transparent; `elevated-container-color` surfaceContainerLow; `selected-container-color` secondaryContainer; `disabled-container-color` 12% onSurface for filled states. Each specific color falls back to containerColor.                               |
| `labelColor`             | `--md-comp-chip-label-color`              | `label-color` onSurface for assist, onSurfaceVariant otherwise; `selected-label-color` onSecondaryContainer; `disabled-label-color` 38% onSurface. Disabled-specific/general colors win over selected colors.                                                             |
| `selectedLabelColor`     | `--md-comp-chip-selected-label-color`     | `label-color` onSurface for assist, onSurfaceVariant otherwise; `selected-label-color` onSecondaryContainer; `disabled-label-color` 38% onSurface. Disabled-specific/general colors win over selected colors.                                                             |
| `disabledLabelColor`     | `--md-comp-chip-disabled-label-color`     | `label-color` onSurface for assist, onSurfaceVariant otherwise; `selected-label-color` onSecondaryContainer; `disabled-label-color` 38% onSurface. Disabled-specific/general colors win over selected colors.                                                             |
| `iconColor`              | `--md-comp-chip-icon-color`               | `icon-color` preserves each existing kind/selected/focus/drag icon role; `disabled-icon-color` falls back to iconColor, then the disabled label color. Leading, selected and trailing/remove glyphs share this design control.                                            |
| `disabledIconColor`      | `--md-comp-chip-disabled-icon-color`      | `icon-color` preserves each existing kind/selected/focus/drag icon role; `disabled-icon-color` falls back to iconColor, then the disabled label color. Leading, selected and trailing/remove glyphs share this design control.                                            |
| `outlineColor`           | `--md-comp-chip-outline-color`            | `outline-color` outlineVariant normally, transparent for filled states, focused label role when outlined; `disabled-outline-color` 12% onSurface for outlined/unselected; `outline-width` 1px. Filled disabled outlines remain transparent.                               |
| `disabledOutlineColor`   | `--md-comp-chip-disabled-outline-color`   | `outline-color` outlineVariant normally, transparent for filled states, focused label role when outlined; `disabled-outline-color` 12% onSurface for outlined/unselected; `outline-width` 1px. Filled disabled outlines remain transparent.                               |
| `outlineWidth`           | `--md-comp-chip-outline-width`            | `outline-color` outlineVariant normally, transparent for filled states, focused label role when outlined; `disabled-outline-color` 12% onSurface for outlined/unselected; `outline-width` 1px. Filled disabled outlines remain transparent.                               |
| `elevation`              | `--md-comp-chip-elevation`                | `elevation` none/level1 by variant; `hover-elevation` level2 elevated or level1 selected outlined filter; `dragged-elevation` level4. Hover/drag fall back to elevation. Disabled elevation stays none.                                                                   |
| `hoverElevation`         | `--md-comp-chip-hover-elevation`          | `elevation` none/level1 by variant; `hover-elevation` level2 elevated or level1 selected outlined filter; `dragged-elevation` level4. Hover/drag fall back to elevation. Disabled elevation stays none.                                                                   |
| `draggedElevation`       | `--md-comp-chip-dragged-elevation`        | `elevation` none/level1 by variant; `hover-elevation` level2 elevated or level1 selected outlined filter; `dragged-elevation` level4. Hover/drag fall back to elevation. Disabled elevation stays none.                                                                   |
| `avatarContainerColor`   | `--md-comp-chip-avatar-container-color`   | `avatar-container-color` primaryContainer; `avatar-color` onPrimaryContainer on the avatar wrapper. Consumer avatar content must forward/inherit styling.                                                                                                                 |
| `avatarColor`            | `--md-comp-chip-avatar-color`             | `avatar-container-color` primaryContainer; `avatar-color` onPrimaryContainer on the avatar wrapper. Consumer avatar content must forward/inherit styling.                                                                                                                 |
| `focusIndicatorColor`    | `--md-comp-chip-focus-indicator-color`    | `focus-indicator-color` secondary, `focus-indicator-width` 3px, `focus-indicator-offset` 2px on primary root. Circular removal ring shares color/width and retains zero offset.                                                                                           |
| `focusIndicatorWidth`    | `--md-comp-chip-focus-indicator-width`    | `focus-indicator-color` secondary, `focus-indicator-width` 3px, `focus-indicator-offset` 2px on primary root. Circular removal ring shares color/width and retains zero offset.                                                                                           |
| `focusIndicatorOffset`   | `--md-comp-chip-focus-indicator-offset`   | `focus-indicator-color` secondary, `focus-indicator-width` 3px, `focus-indicator-offset` 2px on primary root. Circular removal ring shares color/width and retains zero offset.                                                                                           |

### ChipSet

Export: `chipSetClasses`. [Authoritative slot and class contract](../slots/chip-set.md).

| Key    | Stable class        | Target, state or fallback                                               |
| ------ | ------------------- | ----------------------------------------------------------------------- |
| `root` | `md3e-ChipSet-root` | The existing actual Base UI Toolbar root containing the authored chips. |

Export: `chipSetTokens`.

| Key                    | CSS custom property                         | Target, state or fallback                                           |
| ---------------------- | ------------------------------------------- | ------------------------------------------------------------------- |
| `columnGap`            | `--md-comp-chip-set-column-gap`             | Flex column gap, 8px.                                               |
| `rowGap`               | `--md-comp-chip-set-row-gap`                | Flex row gap, 16px; also the main-axis gap in vertical orientation. |
| `paddingBlock`         | `--md-comp-chip-set-padding-block`          | Block-axis padding, 8px.                                            |
| `focusIndicatorColor`  | `--md-comp-chip-set-focus-indicator-color`  | Toolbar root keyboard-focus outline, system secondary color.        |
| `focusIndicatorWidth`  | `--md-comp-chip-set-focus-indicator-width`  | Toolbar root focus outline width, 3px.                              |
| `focusIndicatorOffset` | `--md-comp-chip-set-focus-indicator-offset` | Toolbar root focus outline offset, 3px.                             |

<!-- customization-contract:end -->
