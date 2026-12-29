# Menu

`Menu` presents a vertical list of commands. Import the menu parts and their types from the
package root or `/menu`. Both imports load the compiled CSS. [Autocomplete](autocomplete.md)
shares the same visual styles but keeps Combobox listbox semantics.

```tsx
import { Menu, MenuItem, MenuDivider, MenuSubmenu } from '@flaut-travel/react-md3e';

<Menu trigger={<button type="button">Document actions</button>}>
  <MenuItem leading="☆" trailing="⌘N">
    New document
  </MenuItem>
  <MenuItem href="/documents">Open documents</MenuItem>
  <MenuDivider />
  <MenuSubmenu label="Export">
    <MenuItem>PDF document</MenuItem>
    <MenuItem>Text document</MenuItem>
  </MenuSubmenu>
</Menu>;
```

The server renders the trigger. The menu mounts in the browser after it resolves its portal host.
Use a Client Component for controlled state and event handlers. The trigger must be a native button
or a component that forwards button props and the ref. Menu rejects other native tags.

For a server-created trigger, use a native `button` or a [client trigger adapter](../slots/README.md).
Inside a Client Component, you can use Button or IconButton directly. Menu preserves the trigger's
content, handlers, and ref without adding a second button.

## Public API

Menu accepts `open`, `defaultOpen`, `onOpenChange(open,event)`, `onClose(event,reason)`, `disabled`,
`loopFocus` (default true), and `modal` (default true). Closing reasons are escapeKeyDown, clickAway,
triggerClick, focusOut, itemClick, tabKeyDown and programmatic. Returning false or newly preventing
the native callback event cancels a request. Direct controlled prop updates do not synthesize events.

The trigger names the popup by default. To provide a separate name, set `aria-label` or
`aria-labelledby` in `slotProps.paper`. Use the same slot for native popup attributes, styles,
and the ref. Menu sets the role. See [Menu slots](../slots/menu.md).

`placement` defaults to bottom-start and accepts top/bottom/left/right, optionally suffixed
-start/-end. Start/end follow direction. `offset` defaults to 4px, `collisionPadding` to 8px and
`positionMethod` to fixed (absolute is available). `anchorEl` accepts an Element, ref, or callback
for separate geometry; the trigger retains focus and ARIA ownership. `container` accepts an
HTMLElement or callback. By default portals use their nearest CSS theme/portal scope. A custom
container uses that container's inherited theme. `finalFocus` accepts a boolean or HTMLElement ref.

`keepMounted` defaults to true so uncontrolled checkbox/radio selections survive closing. Set it
to false for disposable content and keep persistent selections in application-controlled state.
Hidden retained content is excluded from keyboard navigation and the accessibility tree.

- MenuItem performs one action and closes by default. `href`, target, rel and download provide a
  native anchor. `selected` marks an application-owned current destination visually; checkbox and
  radio parts provide setting-selection semantics.
- MenuCheckboxItem accepts checked/defaultChecked and `onChange(event,checked)`. It stays open by
  default for multiple selections.
- MenuRadioGroup accepts value/defaultValue (strings), disabled and `onChange(event,value)`.
  MenuRadioItem requires a string value and closes by default. Radio groups maintain independent
  selection. Both change callbacks support cancellation by false or newly preventing their event.
- All item kinds accept disabled, disableRipple, closeOnClick, textValue, leading, trailing and
  supportingText. Children contain the primary label. onClick receives a React event; false or
  preventDefault cancels activation and dismissal. textValue supplies typeahead text for custom
  JSX labels. Icons are decorative; supporting text is an accessible description and shortcuts do
  not replace or extend the primary accessible name. Content may wrap and grow.
- MenuGroup and MenuRadioGroup accept a visible label or an accessible name in `slotProps.root`.
  Long words in a group caption wrap so the menu can scroll vertically without scrolling sideways.
  MenuDivider
  is a nonfocusable semantic separator. Use dividers within a continuous surface, or `layout="grouped"`
  with direct MenuGroup/MenuRadioGroup children for separate surfaces with a transparent gap.
- MenuSubmenu accepts label, optional leading/textValue, disabled, controlled/uncontrolled open
  state and the same open/close callbacks. If you cancel an open request, the same native event
  cannot reopen that submenu. Return `false` to veto a keyboard event that was already prevented
  before your callback ran. The submenu inherits variant/density and can override them.
  Its popup accepts native div props/ref through `slotProps.paper` and the shared container/position/focus options. Submenus
  open at inline-end with collision handling; their arrow follows direction.

Menu items must perform one action. Do not put additional buttons, fields or switches inside an
item. Use Autocomplete for text filtering, Popover for arbitrary interactive content and Dialog for
a blocking task. Context-menu gestures, menubars, horizontal menus, baseline legacy styling and
automatic conversion to a bottom sheet are outside this public API. Applications can adapt to a
BottomSheet at their own breakpoints.

## Vertical menu with gap

`layout` is standard by default. `layout="grouped"` gives each direct MenuGroup/MenuRadioGroup its
own surface and inserts a fixed 2px transparent gap. The first group's top corners and last group's
bottom corners follow the active container shape; the inner group corners are small/8px. Each group
retains 4px content padding. A contour shadow follows the separate surfaces without filling the gap.
The groups share one menu's focus navigation and typeahead; a group is not an independent popup.
Submenus use their own standard layout by default and can opt into grouped separately.

```tsx
<Menu trigger={<Button>Vertical menu with gap</Button>} layout="grouped">
  <MenuGroup
    slotProps={{
      root: {
        'aria-label': 'Main actions',
      },
    }}
  >
    <MenuItem leading="◎">Item 1</MenuItem>
    <MenuItem leading="▣" trailing="⌘C">
      Item 2
    </MenuItem>
    <MenuItem leading="✎" selected>
      Item 3
    </MenuItem>
  </MenuGroup>
  <MenuGroup
    slotProps={{
      root: {
        'aria-label': 'More actions',
      },
    }}
  >
    <MenuSubmenu label="Item 4" leading="☁">
      <MenuItem>Send to device</MenuItem>
    </MenuSubmenu>
  </MenuGroup>
</Menu>
```

The Next `/menus` route and Storybook **Vertical menu with gap**, **Vibrant menu with gap** and
**Right to left with gap** show this composition. Visually selected command items retain their
leading icon; checkbox/radio items use a checkmark for their checked state.

The official guidelines describe gaps as an Android treatment and recommend dividers on web.
The grouped layout follows the reference screenshot and video.
Prefer one or two gaps and short menus. Use standard layout and dividers for long scrolling menus;
grouped menus still scroll if the viewport becomes too small, preserving access to all commands.

## Expressive appearance and motion

The standard color style uses surfaceContainerLow, onSurface labels and onSurfaceVariant icons/
supporting text; selection uses tertiaryContainer/onTertiaryContainer. Vibrant uses
tertiaryContainer/onTertiaryContainer, with tertiary/onTertiary selection. Disabled labels/icons use
38% of the corresponding content color. Checked items add a checkmark in place of their leading
icon and change color and shape; selection never depends on color alone.

The container has 4px padding, 2px item spacing and level-3 elevation. Active corners are large/16px;
an inactive parent revealing a submenu morphs to small/8px when focus/pointer enters the child.
Items use extraSmall/4px inner corners, medium/12px selected corners and rounded outer edges.
Labels/trailing text use labelLarge (14/20), supporting text bodySmall (12/16), icons 20px,
horizontal insets 16px and element spacing 12px. This follows the rendered Expressive common token
table rather than the older baseline AndroidX menu geometry.

Default item targets are at least 48px, a web accessibility adaptation of the 44px visual height.
`density` is 0, -1, -2 or -3 (48/44/40/36px minimum height) for fine pointers. Coarse pointers retain
48px targets. Text wrapping can increase these heights. Width is 112–280px, constrained to the
available viewport; scrollable popups are capped at 480px and available height, with a thin scrollbar
and keyboard scrolling. CSS style can override sizing within the collision constraints.

In command, checkbox, and radio items, a long shortcut can wrap below the label and description.
The shortcut stays at the inline end. Text keeps its configured size.

Menus unfold vertically from the positioning anchor. Surface height and row spacing change while
text and icons retain their dimensions: each item body applies the inverse of the surface's vertical
scale. Group captions use the same compensation. A registered inherited CSS number keeps these
transforms synchronized without measuring text or generating rules in JavaScript. Scale is bounded
at 0.001–1.05, allowing the selected theme's subtle overshoot while preventing a flipped surface or
division by zero. Expansion and corner morphs use shared fast spatial springs; opacity/colors use
fast effects. This matches the token assignment in the pinned AndroidX Menu implementation and the
m3e reference. Base UI retains closing content until transitions finish. Reduced
motion disables finite transitions; forced colors preserve selection, focus rings and separators.
No runtime rule insertion, observer for styling or browser spring solver is added.

With the library's generated Expressive curve, expansion reaches 90% at approximately 83ms and first
crosses full height at 98ms. Its 421ms CSS duration includes the subsequent bounce and settling tail;
it is not the time spent expanding to full height. The slower default spatial spring would take
approximately 153ms to reach 90%. These numbers describe this library's zero-velocity CSS adaptation,
not fixed Menu durations mandated by Google. The selected theme can override both duration and easing.

## Unfolding reference analysis

The reference analysis used every frame of two Google recordings decoded in Chromium at 60fps:

| Reference                                                                                                                                                                  | Frames | Native dimensions | Duration | SHA-256                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------- | -------- | ------------------------------------------------------------------ |
| [Guidelines 20](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlna20p-GM3_Menus_Guidelines%2020_IA_v02.mp4?alt=media) | 240    | 1004×924          | 4s       | `a4f313fc29998b71b9c6fbcbf9bd1b3617ce6c4f20a9cecf032105978eb9603e` |
| [Guidelines 22](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnelhq-GM3_Menus_Guidelines%2022_IA_v02.mp4?alt=media) | 315    | 1004×864          | 5.25s    | `73211a9dcf5b0f13e18a5665e8135c003c3650781eac835fc5ef5eabc372c39f` |

Guidelines 20 shows two aligned surfaces expanding together with a small gap. The outer menu
corners are larger than the corners adjoining the gap. Guidelines 22 shows the same vertical
unfolding on a continuous surface. Width stays fixed while row centers spread apart. Text fades
in at almost its settled size, rather than being vertically stretched with the whole popup.

For example, dark label-pixel runs in Guidelines 22 (native source pixels):

| Frame / time | Running text y / height | Walking text y / height | Difference in text centers |
| ------------ | ----------------------- | ----------------------- | -------------------------- |
| 64 / 1.067s  | 433 / 21                | 514 / 22                | 81.5px                     |
| 68 / 1.133s  | 440 / 20                | 533 / 22                | 94px                       |
| 90 / 1.500s  | 440 / 21                | 535 / 22                | 95.5px                     |

Measurements have pixel/antialiasing tolerance. Opening is visible around frames 57–58 and settles
around frame 80; closing around frames 133–138 fades and compresses back toward the anchor.
The recordings establish the unfolding geometry and enter/exit lifecycle, but do not identify a
spring token or mandate a fixed duration. The implementation uses fast spatial and fast effects,
as assigned by the pinned AndroidX source. The recordings' subtle settling does not establish that
the slower default spring should be substituted. Exact recording timing, Figma parity,
velocity-preserving physical springs and pixel-perfect video reproduction are not claimed.

## Interaction and accessibility

Keyboard navigation shows a focus ring even after pointer selection. The ring uses the row text
color on checked, selected, and vibrant items so it contrasts with the fill. Other rows use secondary.
Each row's `focusRingColor` token overrides the default.

Base UI Menu handles focus, typeahead, dismissal, pointer and touch input, and submenu safe areas.
Enter/Space and Up/Down open the menu. Up/Down move focus, Home/End visit endpoints and text keys
perform typeahead. Disabled commands can receive focus but cannot activate, following official
Material accessibility guidance. Enter/Space select a command. Escape closes the active level and
returns focus to its trigger. Tab and Shift+Tab dismiss the entire menu tree. Tab moves to the next
control. Shift+Tab returns to the root trigger by default. Each level receives the same keyboard
event with the `tabKeyDown` close reason, starting at the active submenu. A veto stops dismissal at
that level. Moving focus directly to an outside control reports `focusOut`. Commands within a submenu close the whole tree.
Horizontal arrows open/close submenus and reverse in RTL. Hover can open submenus; the root
opens through its button. Outside press/focus dismiss subject to the controlled/cancellation contract.
If `onClose` or `onOpenChange` returns `false` for an outside press, the press keeps focus in
the menu. You can continue with the arrow keys without reopening the menu.

The default modal menu blocks outside pointer actions and locks desktop page scrolling while open.
`modal={false}` permits normal outside interaction. Nested menus and menus inside dialogs retain
the Base UI popup tree, so Escape dismisses the active menu before its parent dialog. Portals inherit
CSS variables without a client theme provider. ThemeProvider remains RSC-compatible.

## Sources and verification

Read on 2026-11-20:

- Official rendered [overview](https://m3.material.io/components/menus/overview),
  [specs](https://m3.material.io/components/menus/specs),
  [guidelines](https://m3.material.io/components/menus/guidelines) and
  [accessibility](https://m3.material.io/components/menus/accessibility), including the expanded
  **Menus, Common** token table. The living reference identifies the November 2025 Expressive update.
- AndroidX [MenuTokens.kt](https://github.com/androidx/androidx/blob/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt),
  v0_210, inspected to distinguish the baseline corner/elevation/color mappings from Expressive.
- AndroidX [Menu.kt](https://github.com/androidx/androidx/blob/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt#L1827-L1839),
  at the same revision, explicitly assigns FastSpatial/FastEffects to both menu popup paths.
  Its uniform 0.8–1 scale is not copied: this component keeps the recording's vertical
  unfolding and unchanged glyph dimensions while following the official spring-token assignment.
- [m3e Autocomplete reference](https://matraic.github.io/m3e/#/components/autocomplete.html)
  and its related [Menu examples](https://matraic.github.io/m3e/components/menu.html).
  [MenuElement.ts](https://github.com/matraic/m3e/blob/54bb59c2a8270dd6fde905b68761d3e968cad81a/packages/web/src/menu/MenuElement.ts)
  and [MenuItemElementBase.ts](https://github.com/matraic/m3e/blob/54bb59c2a8270dd6fde905b68761d3e968cad81a/packages/web/src/menu/MenuItemElementBase.ts)
  informed the independent CSS adaptation. Official updated colors, spacing and 48px web targets
  take precedence over differences in that reference. No source implementation or icon was copied.
- [Base UI Menu](https://base-ui.com/react/components/menu) and its 1.9.0 source and types informed interaction behavior.
  The public API follows [Popover](popover.md) and MUI naming conventions without a MUI dependency.
- Google's [Figma kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit)
  returned HTTP 403 during inspection. No Figma node inspection or pixel-perfect parity is claimed.

`/menus`, `/streaming` and Storybook Components/Menu consume the built package. Colocated browser
and type tests cover keyboard/typeahead, disabled items, cancelable state, native links, selection
persistence, nested/RTL menus, pointer paths, viewport scrolling, theme inheritance, dialogs and
accessibility preferences. Package checks verify extracted CSS dependency closure, client/server
boundaries and packed declaration consumers. Browser verification is Chromium.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Menu

Export: `menuClasses`. [Authoritative slot and class contract](../slots/menu.md).

| Key               | Stable class                | Target, state or fallback                                                                                      |
| ----------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `root`            | `md3e-Menu-root`            | Base UI Portal div, not a new wrapper around the trigger.                                                      |
| `positioner`      | `md3e-Menu-positioner`      | Anchor/collision positioner div.                                                                               |
| `paper`           | `md3e-Menu-paper`           | Combined surface and menu div.                                                                                 |
| `list`            | `md3e-Menu-list`            | The same combined surface and menu div.                                                                        |
| `backdrop`        | `md3e-Menu-backdrop`        | Optional pointer-transparent backdrop div.                                                                     |
| `trigger`         | `md3e-Menu-trigger`         | Supplied trigger's actual native button.                                                                       |
| `variantStandard` | `md3e-Menu-variantStandard` | Combined paper/list and positioner for resolved `variant`.                                                     |
| `variantVibrant`  | `md3e-Menu-variantVibrant`  | Combined paper/list and positioner for resolved `variant`.                                                     |
| `layoutStandard`  | `md3e-Menu-layoutStandard`  | Combined paper/list and positioner for resolved `layout`.                                                      |
| `layoutGrouped`   | `md3e-Menu-layoutGrouped`   | Combined paper/list and positioner for resolved `layout`.                                                      |
| `density0`        | `md3e-Menu-density0`        | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `densityMinus1`   | `md3e-Menu-densityMinus1`   | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `densityMinus2`   | `md3e-Menu-densityMinus2`   | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `densityMinus3`   | `md3e-Menu-densityMinus3`   | Combined paper/list and positioner for resolved `density`; coarse-pointer target adaptation remains CSS-owned. |
| `disabled`        | `md3e-Menu-disabled`        | Trigger when Menu or supplied trigger is disabled.                                                             |

Export: `menuTokens`.

| Key                      | CSS custom property                       | Target, state or fallback                                                                                                                                                   |
| ------------------------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `zIndex`                 | `--md-comp-menu-z-index`                  | Portal and positioner stacking, `1400`.                                                                                                                                     |
| `minWidth`               | `--md-comp-menu-min-width`                | Popup minimum inline size, `min(112px, var(--available-width))`.                                                                                                            |
| `maxWidth`               | `--md-comp-menu-max-width`                | Popup maximum inline size, `min(280px, var(--available-width))`.                                                                                                            |
| `maxHeight`              | `--md-comp-menu-max-height`               | Popup maximum block size, `min(480px, var(--available-height))`.                                                                                                            |
| `gap`                    | `--md-comp-menu-gap`                      | Popup row/group gap, `2px`.                                                                                                                                                 |
| `padding`                | `--md-comp-menu-padding`                  | Popup inset, `4px`.                                                                                                                                                         |
| `containerShape`         | `--md-comp-menu-container-shape`          | Active popup corner radius, inherited private menu radius then large/`16px`; coupled outer item corners use the same effective shape.                                       |
| `inactiveContainerShape` | `--md-comp-menu-inactive-container-shape` | Parent revealing an open submenu while neither hovered nor focused; falls back to `containerShape`, then small/`8px`.                                                       |
| `containerColor`         | `--md-comp-menu-container-color`          | Combined popup background, existing standard surfaceContainerLow / vibrant tertiaryContainer private default. This controls the popup, not MenuGroup's independent surface. |
| `boxShadow`              | `--md-comp-menu-box-shadow`               | Combined popup shadow, existing level-3 elevation.                                                                                                                          |
| `groupedGap`             | `--md-comp-menu-grouped-gap`              | Grouped popup gap, falls back to `gap`, then `2px`.                                                                                                                         |
| `groupedPadding`         | `--md-comp-menu-grouped-padding`          | Grouped popup inset, falls back to `padding`, then `0px`.                                                                                                                   |
| `groupedContainerShape`  | `--md-comp-menu-grouped-container-shape`  | Grouped transparent popup radius, falls back to `containerShape`, then `0px`; direct groups retain their independent outer shape.                                           |
| `groupedContainerColor`  | `--md-comp-menu-grouped-container-color`  | Grouped popup background, falls back to `containerColor`, then transparent.                                                                                                 |
| `groupedBoxShadow`       | `--md-comp-menu-grouped-box-shadow`       | Grouped popup shadow, falls back to `boxShadow`, then none.                                                                                                                 |
| `groupedFilter`          | `--md-comp-menu-grouped-filter`           | Positioner's contour shadow in grouped layout; existing key/ambient drop shadows, none in forced colors.                                                                    |
| `backdropColor`          | `--md-comp-menu-backdrop-color`           | Optional backdrop background, transparent; does not enable the backdrop or change dismissal.                                                                                |
| `triggerOpenShape`       | `--md-comp-menu-trigger-open-shape`       | Native open trigger radius, existing private pressed shape.                                                                                                                 |
| `triggerOpenStateLayer`  | `--md-comp-menu-trigger-open-state-layer` | Native open trigger background image, existing 10% currentColor gradient; accepts a CSS image or `none`.                                                                    |

### MenuItem

Export: `menuItemClasses`. [Authoritative slot and class contract](../slots/menu-item.md).

| Key                       | Stable class                            | Target, state or fallback                                                                                                 |
| ------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-MenuItem-root`                    | Base UI's actual action div, navigation anchor or native replacement root.                                                |
| `content`                 | `md3e-MenuItem-content`                 | Existing row-body span/replacement, preserving inverse unfolding scale.                                                   |
| `leadingIcon`             | `md3e-MenuItem-leadingIcon`             | Decorative leading wrapper/replacement, when leading content exists.                                                      |
| `label`                   | `md3e-MenuItem-label`                   | Primary-label span/replacement, including its accessible-name ID.                                                         |
| `supportingText`          | `md3e-MenuItem-supportingText`          | Optional description span/replacement, including its description ID.                                                      |
| `trailing`                | `md3e-MenuItem-trailing`                | Optional shortcut/content span/replacement.                                                                               |
| `text`                    | `md3e-MenuItem-text`                    | Existing private text-layout span wrapping label and optional description. Styling-only; not a replacement slot.          |
| `labelContainer`          | `md3e-MenuItem-labelContainer`          | Existing native primary-text wrapper outside the label slot. Owns coupled label typography. Styling-only.                 |
| `supportingTextContainer` | `md3e-MenuItem-supportingTextContainer` | Existing optional secondary-text wrapper outside the description slot. Owns coupled description typography. Styling-only. |
| `trailingContainer`       | `md3e-MenuItem-trailingContainer`       | Existing optional native end-content wrapper. Styling-only.                                                               |
| `selected`                | `md3e-MenuItem-selected`                | Root when the own `selected` prop is true; visual current-action state, not checkable semantics.                          |
| `disabled`                | `md3e-MenuItem-disabled`                | Root when own disabled or the owning Menu's disabled context is true.                                                     |

Export: `menuItemTokens`.

| Key                           | CSS custom property                                  | Target, state or fallback                                                                                                                                         |
| ----------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                   | `--md-comp-menu-item-min-height`                     | Inherited Menu minimum row height: 48px normally, 44/40/36px at negative fine-pointer densities; coarse-pointer Menu defaults remain 48px. Text can grow the row. |
| `gap`                         | `--md-comp-menu-item-gap`                            | Root/body element spacing, 12px.                                                                                                                                  |
| `paddingBlock`                | `--md-comp-menu-item-padding-block`                  | Native action padding, 8px / 16px.                                                                                                                                |
| `paddingInline`               | `--md-comp-menu-item-padding-inline`                 | Native action padding, 8px / 16px.                                                                                                                                |
| `containerShape`              | `--md-comp-menu-item-container-shape`                | 4px inner corners; first/last visible outer corners follow Menu's existing radius channel. An explicit token controls all corners.                                |
| `selectedContainerShape`      | `--md-comp-menu-item-selected-container-shape`       | Selected shape, falling back to `containerShape`, then the medium/12px system corner.                                                                             |
| `containerColor`              | `--md-comp-menu-item-container-color`                | Transparent resting background.                                                                                                                                   |
| `selectedContainerColor`      | `--md-comp-menu-item-selected-container-color`       | Selected background, then `containerColor`, then Menu's selected color (tertiaryContainer normally, tertiary in vibrant Menu).                                    |
| `disabledContainerColor`      | `--md-comp-menu-item-disabled-container-color`       | Disabled background, then `containerColor`, then transparent, including selected disabled actions.                                                                |
| `labelColor`                  | `--md-comp-menu-item-label-color`                    | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `iconColor`                   | `--md-comp-menu-item-icon-color`                     | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `supportingTextColor`         | `--md-comp-menu-item-supporting-text-color`          | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `trailingColor`               | `--md-comp-menu-item-trailing-color`                 | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `selectedLabelColor`          | `--md-comp-menu-item-selected-label-color`           | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `selectedIconColor`           | `--md-comp-menu-item-selected-icon-color`            | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `selectedSupportingTextColor` | `--md-comp-menu-item-selected-supporting-text-color` | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `selectedTrailingColor`       | `--md-comp-menu-item-selected-trailing-color`        | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `disabledLabelColor`          | `--md-comp-menu-item-disabled-label-color`           | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `disabledIconColor`           | `--md-comp-menu-item-disabled-icon-color`            | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `disabledSupportingTextColor` | `--md-comp-menu-item-disabled-supporting-text-color` | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `disabledTrailingColor`       | `--md-comp-menu-item-disabled-trailing-color`        | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `fontFamily`                  | `--md-comp-menu-item-font-family`                    | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `fontSize`                    | `--md-comp-menu-item-font-size`                      | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `lineHeight`                  | `--md-comp-menu-item-line-height`                    | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `fontWeight`                  | `--md-comp-menu-item-font-weight`                    | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `letterSpacing`               | `--md-comp-menu-item-letter-spacing`                 | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `supportingTextFontFamily`    | `--md-comp-menu-item-supporting-text-font-family`    | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `supportingTextFontSize`      | `--md-comp-menu-item-supporting-text-font-size`      | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `supportingTextLineHeight`    | `--md-comp-menu-item-supporting-text-line-height`    | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `supportingTextFontWeight`    | `--md-comp-menu-item-supporting-text-font-weight`    | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `supportingTextLetterSpacing` | `--md-comp-menu-item-supporting-text-letter-spacing` | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `iconSize`                    | `--md-comp-menu-item-icon-size`                      | Leading wrapper width/height/font-size, 20px. Consumer SVG/image content keeps existing fill/fit behavior.                                                        |
| `hoverStateLayerOpacity`      | `--md-comp-menu-item-hover-state-layer-opacity`      | Highlight/hover and pressed layers, 0.08 / 0.1. Native disabled actions suppress these layers.                                                                    |
| `pressedStateLayerOpacity`    | `--md-comp-menu-item-pressed-state-layer-opacity`    | Highlight/hover and pressed layers, 0.08 / 0.1. Native disabled actions suppress these layers.                                                                    |
| `focusRingColor`              | `--md-comp-menu-item-focus-ring-color`               | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                        |
| `focusRingWidth`              | `--md-comp-menu-item-focus-ring-width`               | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                        |
| `focusRingOffset`             | `--md-comp-menu-item-focus-ring-offset`              | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                        |

### MenuCheckboxItem

Export: `menuCheckboxItemClasses`. [Authoritative slot and class contract](../slots/menu-checkbox-item.md).

| Key                       | Stable class                                    | Target, state or fallback                                                                     |
| ------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-MenuCheckboxItem-root`                    | Actual Base UI menuitemcheckbox div or native replacement.                                    |
| `content`                 | `md3e-MenuCheckboxItem-content`                 | Existing row-body span/replacement, preserving inverse unfolding scale.                       |
| `leadingIcon`             | `md3e-MenuCheckboxItem-leadingIcon`             | Decorative leading wrapper/replacement; the checkmark replaces leading content while checked. |
| `label`                   | `md3e-MenuCheckboxItem-label`                   | Primary-label span/replacement, with its accessible-name ID.                                  |
| `supportingText`          | `md3e-MenuCheckboxItem-supportingText`          | Optional description span/replacement, with its description ID.                               |
| `trailing`                | `md3e-MenuCheckboxItem-trailing`                | Optional shortcut/content span/replacement.                                                   |
| `text`                    | `md3e-MenuCheckboxItem-text`                    | Existing text-layout wrapper; styling-only, not a replacement slot.                           |
| `labelContainer`          | `md3e-MenuCheckboxItem-labelContainer`          | Existing primary-text wrapper, owning coupled label typography; styling-only.                 |
| `supportingTextContainer` | `md3e-MenuCheckboxItem-supportingTextContainer` | Existing optional secondary-text wrapper, owning description typography; styling-only.        |
| `trailingContainer`       | `md3e-MenuCheckboxItem-trailingContainer`       | Existing optional end-content wrapper; styling-only.                                          |
| `checked`                 | `md3e-MenuCheckboxItem-checked`                 | Root when Base UI's live checked state is true, controlled or uncontrolled.                   |
| `disabled`                | `md3e-MenuCheckboxItem-disabled`                | Root when Base UI's live effective disabled state is true, including owning Menu disabled.    |

Export: `menuCheckboxItemTokens`.

| Key                           | CSS custom property                                           | Target, state or fallback                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `minHeight`                   | `--md-comp-menu-checkbox-item-min-height`                     | Menu minimum row height: normally 48px; fine-pointer densities -1/-2/-3 use 44/40/36px, coarse pointers retain Menu's 48px default. Wrapping can grow the row.           |
| `gap`                         | `--md-comp-menu-checkbox-item-gap`                            | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `paddingBlock`                | `--md-comp-menu-checkbox-item-padding-block`                  | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `paddingInline`               | `--md-comp-menu-checkbox-item-padding-inline`                 | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `containerShape`              | `--md-comp-menu-checkbox-item-container-shape`                | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `checkedContainerShape`       | `--md-comp-menu-checkbox-item-checked-container-shape`        | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `containerColor`              | `--md-comp-menu-checkbox-item-container-color`                | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `checkedContainerColor`       | `--md-comp-menu-checkbox-item-checked-container-color`        | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `disabledContainerColor`      | `--md-comp-menu-checkbox-item-disabled-container-color`       | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `labelColor`                  | `--md-comp-menu-checkbox-item-label-color`                    | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `iconColor`                   | `--md-comp-menu-checkbox-item-icon-color`                     | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `supportingTextColor`         | `--md-comp-menu-checkbox-item-supporting-text-color`          | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `trailingColor`               | `--md-comp-menu-checkbox-item-trailing-color`                 | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `checkedLabelColor`           | `--md-comp-menu-checkbox-item-checked-label-color`            | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedIconColor`            | `--md-comp-menu-checkbox-item-checked-icon-color`             | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedSupportingTextColor`  | `--md-comp-menu-checkbox-item-checked-supporting-text-color`  | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedTrailingColor`        | `--md-comp-menu-checkbox-item-checked-trailing-color`         | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `disabledLabelColor`          | `--md-comp-menu-checkbox-item-disabled-label-color`           | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledIconColor`           | `--md-comp-menu-checkbox-item-disabled-icon-color`            | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledSupportingTextColor` | `--md-comp-menu-checkbox-item-disabled-supporting-text-color` | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledTrailingColor`       | `--md-comp-menu-checkbox-item-disabled-trailing-color`        | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `fontFamily`                  | `--md-comp-menu-checkbox-item-font-family`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `fontSize`                    | `--md-comp-menu-checkbox-item-font-size`                      | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `lineHeight`                  | `--md-comp-menu-checkbox-item-line-height`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `fontWeight`                  | `--md-comp-menu-checkbox-item-font-weight`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `letterSpacing`               | `--md-comp-menu-checkbox-item-letter-spacing`                 | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `supportingTextFontFamily`    | `--md-comp-menu-checkbox-item-supporting-text-font-family`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextFontSize`      | `--md-comp-menu-checkbox-item-supporting-text-font-size`      | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextLineHeight`    | `--md-comp-menu-checkbox-item-supporting-text-line-height`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextFontWeight`    | `--md-comp-menu-checkbox-item-supporting-text-font-weight`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextLetterSpacing` | `--md-comp-menu-checkbox-item-supporting-text-letter-spacing` | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `iconSize`                    | `--md-comp-menu-checkbox-item-icon-size`                      | Leading wrapper width/height/font-size, 20px; consumer SVG/image fit behavior is retained. The private checked mark retains its intrinsic 20px geometry.                 |
| `hoverStateLayerOpacity`      | `--md-comp-menu-checkbox-item-hover-state-layer-opacity`      | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `pressedStateLayerOpacity`    | `--md-comp-menu-checkbox-item-pressed-state-layer-opacity`    | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `focusRingColor`              | `--md-comp-menu-checkbox-item-focus-ring-color`               | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                               |
| `focusRingWidth`              | `--md-comp-menu-checkbox-item-focus-ring-width`               | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                               |
| `focusRingOffset`             | `--md-comp-menu-checkbox-item-focus-ring-offset`              | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                               |

### MenuRadioItem

Export: `menuRadioItemClasses`. [Authoritative slot and class contract](../slots/menu-radio-item.md).

| Key                       | Stable class                                 | Target, state or fallback                                                                        |
| ------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `root`                    | `md3e-MenuRadioItem-root`                    | Actual Base UI menuitemradio div or native replacement.                                          |
| `content`                 | `md3e-MenuRadioItem-content`                 | Existing row-body span/replacement, preserving inverse unfolding scale.                          |
| `leadingIcon`             | `md3e-MenuRadioItem-leadingIcon`             | Decorative leading wrapper/replacement; the checkmark replaces leading content while checked.    |
| `label`                   | `md3e-MenuRadioItem-label`                   | Primary-label span/replacement, with its accessible-name ID.                                     |
| `supportingText`          | `md3e-MenuRadioItem-supportingText`          | Optional description span/replacement, with its description ID.                                  |
| `trailing`                | `md3e-MenuRadioItem-trailing`                | Optional shortcut/content span/replacement.                                                      |
| `text`                    | `md3e-MenuRadioItem-text`                    | Existing text-layout wrapper; styling-only, not a replacement slot.                              |
| `labelContainer`          | `md3e-MenuRadioItem-labelContainer`          | Existing primary-text wrapper, owning coupled label typography; styling-only.                    |
| `supportingTextContainer` | `md3e-MenuRadioItem-supportingTextContainer` | Existing optional secondary-text wrapper, owning description typography; styling-only.           |
| `trailingContainer`       | `md3e-MenuRadioItem-trailingContainer`       | Existing optional end-content wrapper; styling-only.                                             |
| `checked`                 | `md3e-MenuRadioItem-checked`                 | Root when Base UI's live group selection checks this value, controlled or uncontrolled.          |
| `disabled`                | `md3e-MenuRadioItem-disabled`                | Root when Base UI's live effective disabled state is true, including owning group/Menu disabled. |

Export: `menuRadioItemTokens`.

| Key                           | CSS custom property                                        | Target, state or fallback                                                                                                                                                |
| ----------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `minHeight`                   | `--md-comp-menu-radio-item-min-height`                     | Menu minimum row height: normally 48px; fine-pointer densities -1/-2/-3 use 44/40/36px, coarse pointers retain Menu's 48px default. Wrapping can grow the row.           |
| `gap`                         | `--md-comp-menu-radio-item-gap`                            | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `paddingBlock`                | `--md-comp-menu-radio-item-padding-block`                  | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `paddingInline`               | `--md-comp-menu-radio-item-padding-inline`                 | Coupled root/body spacing 12px; row padding 8px / 16px.                                                                                                                  |
| `containerShape`              | `--md-comp-menu-radio-item-container-shape`                | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `checkedContainerShape`       | `--md-comp-menu-radio-item-checked-container-shape`        | Resting inner corners 4px, outer first/last corners use Menu radius; explicit general token controls all corners. Checked shape falls back to general, then medium/12px. |
| `containerColor`              | `--md-comp-menu-radio-item-container-color`                | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `checkedContainerColor`       | `--md-comp-menu-radio-item-checked-container-color`        | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `disabledContainerColor`      | `--md-comp-menu-radio-item-disabled-container-color`       | Resting transparent; checked then general then Menu selected color; disabled then general then transparent, even while checked.                                          |
| `labelColor`                  | `--md-comp-menu-radio-item-label-color`                    | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `iconColor`                   | `--md-comp-menu-radio-item-icon-color`                     | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `supportingTextColor`         | `--md-comp-menu-radio-item-supporting-text-color`          | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `trailingColor`               | `--md-comp-menu-radio-item-trailing-color`                 | Existing Menu label/icon/supporting colors, trailing uses supporting color.                                                                                              |
| `checkedLabelColor`           | `--md-comp-menu-radio-item-checked-label-color`            | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedIconColor`            | `--md-comp-menu-radio-item-checked-icon-color`             | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedSupportingTextColor`  | `--md-comp-menu-radio-item-checked-supporting-text-color`  | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `checkedTrailingColor`        | `--md-comp-menu-radio-item-checked-trailing-color`         | Each falls back to its public general color, then Menu's selected foreground.                                                                                            |
| `disabledLabelColor`          | `--md-comp-menu-radio-item-disabled-label-color`           | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledIconColor`           | `--md-comp-menu-radio-item-disabled-icon-color`            | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledSupportingTextColor` | `--md-comp-menu-radio-item-disabled-supporting-text-color` | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `disabledTrailingColor`       | `--md-comp-menu-radio-item-disabled-trailing-color`        | Each falls back to its public general color, then 38% of Menu's disabled content color.                                                                                  |
| `fontFamily`                  | `--md-comp-menu-radio-item-font-family`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `fontSize`                    | `--md-comp-menu-radio-item-font-size`                      | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `lineHeight`                  | `--md-comp-menu-radio-item-line-height`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `fontWeight`                  | `--md-comp-menu-radio-item-font-weight`                    | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `letterSpacing`               | `--md-comp-menu-radio-item-letter-spacing`                 | Coupled root/label/trailing typography, labelLarge (14px/20px, weight 500). General typography also applies to supporting text.                                          |
| `supportingTextFontFamily`    | `--md-comp-menu-radio-item-supporting-text-font-family`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextFontSize`      | `--md-comp-menu-radio-item-supporting-text-font-size`      | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextLineHeight`    | `--md-comp-menu-radio-item-supporting-text-line-height`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextFontWeight`    | `--md-comp-menu-radio-item-supporting-text-font-weight`    | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `supportingTextLetterSpacing` | `--md-comp-menu-radio-item-supporting-text-letter-spacing` | Specific description typography, then general typography, then bodySmall (12px/16px, weight 400).                                                                        |
| `iconSize`                    | `--md-comp-menu-radio-item-icon-size`                      | Leading wrapper width/height/font-size, 20px; consumer SVG/image fit behavior is retained. The private checked mark retains its intrinsic 20px geometry.                 |
| `hoverStateLayerOpacity`      | `--md-comp-menu-radio-item-hover-state-layer-opacity`      | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `pressedStateLayerOpacity`    | `--md-comp-menu-radio-item-pressed-state-layer-opacity`    | Highlight/hover and pressed layers, 0.08 / 0.1; disabled suppresses both.                                                                                                |
| `focusRingColor`              | `--md-comp-menu-radio-item-focus-ring-color`               | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                               |
| `focusRingWidth`              | `--md-comp-menu-radio-item-focus-ring-width`               | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                               |
| `focusRingOffset`             | `--md-comp-menu-radio-item-focus-ring-offset`              | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                               |

### MenuRadioGroup

Export: `menuRadioGroupClasses`. [Authoritative slot and class contract](../slots/menu-radio-group.md).

| Key     | Stable class                | Target, state or fallback                                                                    |
| ------- | --------------------------- | -------------------------------------------------------------------------------------------- |
| `root`  | `md3e-MenuRadioGroup-root`  | The actual Base UI radio-menu group, retaining role="group" and inherited disabled semantics |
| `label` | `md3e-MenuRadioGroup-label` | The optional Base UI GroupLabel; its existing private text-compensation span remains inside  |

### MenuGroup

Export: `menuGroupClasses`. [Authoritative slot and class contract](../slots/menu-group.md).

| Key     | Stable class           | Target, state or fallback                                                                    |
| ------- | ---------------------- | -------------------------------------------------------------------------------------------- |
| `root`  | `md3e-MenuGroup-root`  | Actual Base UI group enclosing the related menu items                                        |
| `label` | `md3e-MenuGroup-label` | Existing optional native group caption; its private text span retains unfolding compensation |

Export: `menuGroupTokens`.

| Key                     | CSS custom property                            | Target, state or fallback                                                                                                               |
| ----------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`                   | `--md-comp-menu-group-gap`                     | Spacing between group children, `2px` in both layouts.                                                                                  |
| `groupedPadding`        | `--md-comp-menu-group-grouped-padding`         | Uniform inset of a direct group in a grouped Menu, `4px`; use one length so coupled item corners share the inset.                       |
| `groupedContainerColor` | `--md-comp-menu-group-grouped-container-color` | Grouped surface color, the parent Menu's existing standard/vibrant private container color (Canvas in forced colors).                   |
| `groupedInnerShape`     | `--md-comp-menu-group-grouped-inner-shape`     | Grouped inner corners, system small/`8px`.                                                                                              |
| `groupedOuterShape`     | `--md-comp-menu-group-grouped-outer-shape`     | First/last outer group corners and coupled outer item corners; Menu's effective active/inactive radius, then its private legacy radius. |
| `labelFontFamily`       | `--md-comp-menu-group-label-font-family`       | Caption family, system labelMedium font.                                                                                                |
| `labelFontSize`         | `--md-comp-menu-group-label-font-size`         | Caption size, system labelMedium size.                                                                                                  |
| `labelLineHeight`       | `--md-comp-menu-group-label-line-height`       | Caption line height, system labelMedium line height.                                                                                    |
| `labelFontWeight`       | `--md-comp-menu-group-label-font-weight`       | Caption weight, system labelMedium weight.                                                                                              |
| `labelLetterSpacing`    | `--md-comp-menu-group-label-letter-spacing`    | Caption tracking, system labelMedium tracking.                                                                                          |
| `labelPaddingBlock`     | `--md-comp-menu-group-label-padding-block`     | Caption block inset, `8px`.                                                                                                             |
| `labelPaddingInline`    | `--md-comp-menu-group-label-padding-inline`    | Caption inline inset, `16px`.                                                                                                           |
| `labelColor`            | `--md-comp-menu-group-label-color`             | Caption color, the parent Menu's existing supporting-text color.                                                                        |

### MenuDivider

Export: `menuDividerClasses`. [Authoritative slot and class contract](../slots/menu-divider.md).

| Key    | Stable class            | Target, state or fallback                      |
| ------ | ----------------------- | ---------------------------------------------- |
| `root` | `md3e-MenuDivider-root` | Actual horizontal separator between menu items |

Export: `menuDividerTokens`.

| Key            | CSS custom property                    | Target, state or fallback                                                       |
| -------------- | -------------------------------------- | ------------------------------------------------------------------------------- |
| `color`        | `--md-comp-menu-divider-color`         | Painted line color; system `outlineVariant`. Forced colors retain `CanvasText`. |
| `thickness`    | `--md-comp-menu-divider-thickness`     | Horizontal line block size; `1px`.                                              |
| `marginBlock`  | `--md-comp-menu-divider-margin-block`  | Logical block spacing; `8px`.                                                   |
| `marginInline` | `--md-comp-menu-divider-margin-inline` | Logical inline inset; `12px`.                                                   |

### MenuSubmenu

Export: `menuSubmenuClasses`. [Authoritative slot and class contract](../slots/menu-submenu.md).

| Key                 | Stable class                         | Target, state or fallback                                                                        |
| ------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `root`              | `md3e-MenuSubmenu-root`              | Child Base UI portal div; not a wrapper around the trigger.                                      |
| `backdrop`          | `md3e-MenuSubmenu-backdrop`          | Optional pointer-transparent backdrop.                                                           |
| `positioner`        | `md3e-MenuSubmenu-positioner`        | Child anchor/collision positioner.                                                               |
| `paper`             | `md3e-MenuSubmenu-paper`             | Combined child popup/menu surface.                                                               |
| `list`              | `md3e-MenuSubmenu-list`              | The same native element as paper.                                                                |
| `trigger`           | `md3e-MenuSubmenu-trigger`           | Actual Base UI submenu-trigger menuitem or native replacement.                                   |
| `content`           | `md3e-MenuSubmenu-content`           | Existing compensated row-body span/replacement.                                                  |
| `leadingIcon`       | `md3e-MenuSubmenu-leadingIcon`       | Existing decorative wrapper when leading content is supplied.                                    |
| `label`             | `md3e-MenuSubmenu-label`             | Primary label span/replacement, retaining its accessible-name ID.                                |
| `trailing`          | `md3e-MenuSubmenu-trailing`          | Existing decorative arrow wrapper/replacement.                                                   |
| `arrow`             | `md3e-MenuSubmenu-arrow`             | Existing hidden, nonfocusable direction-chevron SVG/replacement.                                 |
| `text`              | `md3e-MenuSubmenu-text`              | Existing text-layout wrapper; styling-only, not a replacement slot.                              |
| `labelContainer`    | `md3e-MenuSubmenu-labelContainer`    | Existing primary-text wrapper; owns coupled label typography. Styling-only.                      |
| `trailingContainer` | `md3e-MenuSubmenu-trailingContainer` | Existing end-content wrapper; styling-only.                                                      |
| `disabled`          | `md3e-MenuSubmenu-disabled`          | Trigger when Base UI's live effective disabled state is true, including inherited Menu disabled. |

Export: `menuSubmenuTokens`.

| Key                        | CSS custom property                                  | Target, state or fallback                                                                                                                    |
| -------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                | `--md-comp-menu-submenu-min-height`                  | Trigger minimum height; inherited Menu default 48px, fine-pointer densities -1/-2/-3 44/40/36px, coarse pointers 48px. Wrapping may grow it. |
| `gap`                      | `--md-comp-menu-submenu-gap`                         | Coupled trigger/body spacing, 12px.                                                                                                          |
| `paddingBlock`             | `--md-comp-menu-submenu-padding-block`               | Trigger block inset, 8px.                                                                                                                    |
| `paddingInline`            | `--md-comp-menu-submenu-padding-inline`              | Trigger inline inset, 16px.                                                                                                                  |
| `containerShape`           | `--md-comp-menu-submenu-container-shape`             | All trigger corners; default inner 4px, outer first/last corners follow Menu/group geometry.                                                 |
| `containerColor`           | `--md-comp-menu-submenu-container-color`             | Trigger background, transparent.                                                                                                             |
| `disabledContainerColor`   | `--md-comp-menu-submenu-disabled-container-color`    | Disabled background, then general background, then transparent.                                                                              |
| `labelColor`               | `--md-comp-menu-submenu-label-color`                 | Primary label color, inherited Menu label color.                                                                                             |
| `iconColor`                | `--md-comp-menu-submenu-icon-color`                  | Leading icon color, inherited Menu icon color.                                                                                               |
| `trailingColor`            | `--md-comp-menu-submenu-trailing-color`              | Arrow wrapper color, inherited Menu supporting color.                                                                                        |
| `disabledLabelColor`       | `--md-comp-menu-submenu-disabled-label-color`        | Disabled label, then general label color, then 38% Menu disabled color.                                                                      |
| `disabledIconColor`        | `--md-comp-menu-submenu-disabled-icon-color`         | Disabled icon, then general icon color, then 38% Menu disabled color.                                                                        |
| `disabledTrailingColor`    | `--md-comp-menu-submenu-disabled-trailing-color`     | Disabled arrow wrapper, then general trailing color, then 38% Menu disabled color.                                                           |
| `fontFamily`               | `--md-comp-menu-submenu-font-family`                 | Coupled trigger/label/trailing typography; labelLarge family.                                                                                |
| `fontSize`                 | `--md-comp-menu-submenu-font-size`                   | Coupled typography; labelLarge 14px.                                                                                                         |
| `lineHeight`               | `--md-comp-menu-submenu-line-height`                 | Coupled typography; labelLarge 20px.                                                                                                         |
| `fontWeight`               | `--md-comp-menu-submenu-font-weight`                 | Coupled typography; labelLarge weight 500.                                                                                                   |
| `letterSpacing`            | `--md-comp-menu-submenu-letter-spacing`              | Coupled typography; labelLarge tracking.                                                                                                     |
| `iconSize`                 | `--md-comp-menu-submenu-icon-size`                   | Leading wrapper size/font-size, 20px; also the general fallback for arrow size.                                                              |
| `arrowSize`                | `--md-comp-menu-submenu-arrow-size`                  | Arrow inline/block size, then general iconSize, then 20px.                                                                                   |
| `arrowColor`               | `--md-comp-menu-submenu-arrow-color`                 | SVG fill, then currentColor from the trailing wrapper, including disabled color.                                                             |
| `openStateLayerColor`      | `--md-comp-menu-submenu-open-state-layer-color`      | Open trigger gradient color, inherited Menu state-layer color.                                                                               |
| `openStateLayerOpacity`    | `--md-comp-menu-submenu-open-state-layer-opacity`    | Open gradient opacity, a percentage value; 8%.                                                                                               |
| `hoverStateLayerOpacity`   | `--md-comp-menu-submenu-hover-state-layer-opacity`   | Highlight/hover pseudo-layer opacity, number 0.08. Disabled suppresses it.                                                                   |
| `pressedStateLayerOpacity` | `--md-comp-menu-submenu-pressed-state-layer-opacity` | Pressed pseudo-layer opacity, number 0.1; existing ripple-ink suppression retained.                                                          |
| `focusRingColor`           | `--md-comp-menu-submenu-focus-ring-color`            | Focus outline color. Defaults to secondary, or the row text color in vibrant and forced-color menus.                                         |
| `focusRingWidth`           | `--md-comp-menu-submenu-focus-ring-width`            | Focus outline width, 3px.                                                                                                                    |
| `focusRingOffset`          | `--md-comp-menu-submenu-focus-ring-offset`           | Focus outline inset, -3px.                                                                                                                   |

<!-- customization-contract:end -->
