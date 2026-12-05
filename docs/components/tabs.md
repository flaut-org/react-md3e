# Tabs

See the [Tabs](../slots/tabs.md), [TabList](../slots/tab-list.md), [Tab](../slots/tab.md) and
[TabPanel](../slots/tab-panel.md) slot APIs for native props, callback state and Material UI adaptations.

Material 3 primary and secondary tabs organize related content at the same level. The same geometry
works with Material You and Expressive themes; the existing theme's motion scheme controls indicator
springs. Import the family from the root or `/tabs` with automatic CSS loading, including ThemeProvider defaults.

```tsx
import { Tabs, TabList, Tab, TabPanel } from '@flaut-travel/react-md3e/tabs';

<Tabs defaultValue="flights">
  <TabList
    slotProps={{
      root: {
        'aria-label': 'Travel search',
      },
    }}
  >
    <Tab value="flights">Flights</Tab>
    <Tab value="hotels">Hotels</Tab>
  </TabList>
  <TabPanel value="flights">Flight search</TabPanel>
  <TabPanel value="hotels">Hotel search</TabPanel>
</Tabs>;
```

## API

| Owner    | Prop                        | Default / contract                                                                                                                                |
| -------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tabs     | `variant`                   | `primary`; `secondary` gives a full-width, square 2px underline and onSurface active content.                                                     |
| Tabs     | `value`, `defaultValue`     | Controlled/initial string or number. `null` means no active tab. With neither supplied, Base UI selects the first enabled tab after registration. |
| Tabs     | `onChange(event, value)`    | Called for selection changes. Return false or newly prevent the native event to cancel user selection.                                            |
| TabList  | `scrollable`                | false; fixed rows divide available width equally, scrollable rows use intrinsic widths and a 52px leading inset.                                  |
| TabList  | `selectionFollowsFocus`     | false; arrows move focus and Enter/Space select. Set true for automatic activation when content is immediately available.                         |
| TabList  | `loopFocus`                 | true; arrows wrap at the ends. Set false to stop at the first/last tab.                                                                           |
| Tab      | `value`                     | Required stable, unique string or number, matching a panel.                                                                                       |
| Tab      | `label`, `children`         | Visible label. `label` takes precedence over children. Keep labels short and consistent across the row.                                           |
| Tab      | `icon`, `iconPosition`      | Decorative icon; default stacked for primary, inline for secondary. Explicit `top` or logical `start` overrides placement.                        |
| Tab      | `badge`                     | Optional consumer-owned status content. Stacked icons anchor badges with 6px overlap; inline/label badges sit 4px after the content.              |
| Tab      | `disabled`, `disableRipple` | false; disabled tabs cannot activate; arrows may focus them so assistive technology can announce their state.                                     |
| TabPanel | `value`                     | Required matching tab value.                                                                                                                      |
| TabPanel | `keepMounted`               | false; inactive content unmounts. With true, it stays in the DOM with hidden semantics and retains local state.                                   |

Native attributes, className, style and refs belong in each part's `slotProps.root` (or the
corresponding interior slot). Tab always renders a type=button, so it does not submit a surrounding form. TabList requires aria-label
or aria-labelledby. Icon-only tabs require one of those names as well. Selection, panel roles and
relationships belong to the components. Use explicit values for initial SSR selection; do not rely
on registration fallback when a selected panel must appear before hydration.

Base UI owns controlled/uncontrolled selection, roving focus, arrows, Home/End, disabled-item focus without activation,
automatic fallback when a selected tab disappears or becomes disabled, and tab/panel ID relationships.
Automatic fallback notifications cannot be canceled. Native onClick/onFocus handlers in `slotProps.root` can prevent Base
UI activation. Prefer manual activation for slow or fetched content. The consumer owns data loading,
routing and URL synchronization. Labels, panels and values must be composed within the same Tabs;
nested Tabs keep independent selection and presentation. Keep Tab children inside their TabList.

## Presentation and rendering

Primary uses titleSmall, primary active text/icons, a 3px indicator hugging the label minus 2px on
each side (minimum 24px), and rounded upper corners. Secondary uses onSurface active text/icons and
a full-tab 2px primary indicator. Both use surface containers, onSurfaceVariant inactive content,
an outlineVariant 1px divider inside the height, 24px icons, and at least 48px targets. Text-only
rows are 48px; stacked icon/label rows are 64px with a 2px gap; inline icons have an 8px gap.
Fixed rows truncate long labels; use scrollable rows to preserve longer labels and larger sets.

Tabs/TabList/Tab/TabPanel are interactive client entries with server-rendered markup and can be
composed from RSC, including server/streamed panel children. Initial server markup has a static
selected underline (24px primary fallback); Base UI's measured shared indicator replaces it after
hydration. Panel ARIA associations settle when Base UI registers the parts. Tab accepts a static root ID
before registration; live root callbacks cannot change it. Base UI 1.9 always registers its own panel
ID, so TabPanel rejects custom root IDs. Use data-testid/ref or a child-owned anchor for application
targets; explicit panel aria-labelledby/aria-label remain supported. See the slot documents for this
version-specific limit. ThemeProvider stays
server-compatible. Geometry measurements set only a label-width variable; Base UI measures tab
geometry. ResizeObserver tracks font/label width changes. Selection and focus reveal overflow only
inside the owning list, avoiding ancestor page scrolling.

All rules are extracted from typed style objects. UI JavaScript contains no style compiler, theme
generator, rule insertion or animation solver. Indicator translation/width use fast spatial theme
springs; colors and state layers use fast effects. Reduced motion disables transitions and ripple.
Keyboard focus uses a separate inward frame with the large (16px) corner token and 3px secondary
border. Its outer edges align with the tab; a selected tab reserves its indicator height plus 1px
below the frame (4px primary, 3px secondary). A single 500ms ease pulse thickens the border to 6px
and settles back to 3px without moving content. This recording-calibrated focus pulse is independent
of theme indicator springs and is disabled for reduced motion. Forced colors use Highlight for the
frame and preserve selection and disabled text. RTL uses
logical spacing and inherited/explicit HTML direction for Base UI's arrows and local scrolling.

## Focus frame verification

The supplied `Screen Recording 2026-11-23 at 22.57.21.mov` was decoded at 30 sampling points per
second (4.632s, 672×302; the recording itself has variable frame timing). The next recording,
`Screen Recording 2026-11-23 at 22.58.14.mov` (5.658s, 1500×408), documented the incorrect square,
static outline. The first recording and the official primary-tabs state diagram establish rounded
inside geometry, selected-only bottom clearance, and a single inward thickness emphasis.
`tests/tabs-focus.reference.json` records the normalized CSS geometry and motion checkpoints;
intermediate thickness permits pixel quantization. Browser checks sample actual CSSAnimation
playheads and verify fixed bounds/content, blur/re-entry, pointer focus, reduced motion and forced colors.

The numeric focus references are M3E
[FocusRingElement.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/core/shared/primitives/FocusRingElement.ts),
[FocusRingToken.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/core/shared/primitives/FocusRingToken.ts)
and [MotionToken.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/core/shared/tokens/MotionToken.ts):
3px resting thickness, growth factor 2, 500ms long2 duration and inward placement. The independent
implementation animates border thickness inside a fixed box, avoiding negative outline geometry.
The older Google Material Web focus primitive was also inspected at revision
`b3a10c9f07aad462617ddbf2f57c9114fce82838`; its different 8px peak and two-stage timing were not
used in place of the user-supplied reference. No upstream focus implementation was copied.

## Design sources and adaptations

Inspected on 2026-11-23:

- Official [overview](https://m3.material.io/components/tabs/overview),
  [specs](https://m3.material.io/components/tabs/specs),
  [guidelines](https://m3.material.io/components/tabs/guidelines) and
  [accessibility](https://m3.material.io/components/tabs/accessibility), rendered in Chromium.
  These living pages expose no immutable revision. Measurements, states, hierarchy and scroll inset
  inform the implementation. The official table and AndroidX use the primary role for both indicators;
  secondary's content uses onSurface. Tabs have no separate Expressive pill variant in these sources.
- AndroidX [PrimaryNavigationTabTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/PrimaryNavigationTabTokens.kt)
  and [SecondaryNavigationTabTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SecondaryNavigationTabTokens.kt),
  revision `009564af4f3f92df06e213711cb5327ceabc4e47`, token version v0_162: geometry,
  typography and color references. The current official outlineVariant divider takes precedence over
  the older SecondaryNavigationTabTokens surfaceVariant divider role.
- Requested [M3E documentation](https://matraic.github.io/m3e/#/components/tabs.html), its
  [static page](https://matraic.github.io/m3e/components/tabs.html),
  [TabElement.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/tabs/TabElement.ts)
  and [TabsElement.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/tabs/TabsElement.ts),
  revision `e8bf648be92ae30ca11f51645d4d9d0167730a5c`. Label-sized primary indicators,
  primary/secondary hierarchy, disabled semantics and reduced motion were inspected. This library
  uses its own Base UI adapter, typed object styles and theme springs. No source or icon assets were copied.
- [Base UI Tabs](https://base-ui.com/react/components/tabs), installed version 1.9.0, for interaction,
  SSR, registration, indicator geometry and panel persistence contracts.
- Google's [Material 3 Figma kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit)
  is identified, but its nodes were not accessed or visually verified. Figma parity is not claimed.

Web adaptations include explicit composition, a static SSR indicator fallback, native horizontal
scrolling with keyboard reveal, manual activation by default, and precomputed theme springs. Swipe
between panels, animated panel carousels, pagination arrow controls, density presets and vertical tabs
are outside this implementation. The minimum scrollable tab width is 90px; inline padding is 16px.
Badges are arbitrary content; the separate Badge API loads its CSS automatically.
Consumer routing should not turn this content-switching button into a navigation link.

Verification lives in `tabs/tests`, the Next fixture `/tabs` and Storybook Components/Tabs. Browser
coverage is Chromium; other browser engines and platform-native gestures are not claimed.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Tabs

Export: `tabsClasses`. [Authoritative slot and class contract](../slots/tabs.md).

| Key         | Stable class          | Target, state or fallback                                                              |
| ----------- | --------------------- | -------------------------------------------------------------------------------------- |
| `root`      | `md3e-Tabs-root`      | The Base UI root grouping the supplied list and panels; root native attributes and ref |
| `primary`   | `md3e-Tabs-primary`   | The same root when normalized `variant` is `primary` (including the default)           |
| `secondary` | `md3e-Tabs-secondary` | The same root when `variant` is `secondary`                                            |

Export: `tabsTokens`.

| Key               | CSS custom property               | Target, state or fallback                                                                                                                                        |
| ----------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeColor`     | `--md-comp-tabs-active-color`     | Selected label/icon color; primary `primary`, secondary `onSurface`. Disabled color retains its own precedence.                                                  |
| `containerColor`  | `--md-comp-tabs-container-color`  | Row surface; `surface`. It is consumed on the actual TabList, not a new parent surface.                                                                          |
| `dividerColor`    | `--md-comp-tabs-divider-color`    | The row's inside 1px divider color; `outlineVariant`. The token does not alter divider geometry.                                                                 |
| `indicatorColor`  | `--md-comp-tabs-indicator-color`  | Both the selected tab's static SSR underline and the measured shared indicator; `primary` in either variant.                                                     |
| `indicatorHeight` | `--md-comp-tabs-indicator-height` | Both underline implementations and selected keyboard-frame bottom clearance; primary `3px`, secondary `2px`. The frame retains its existing extra 1px clearance. |
| `indicatorShape`  | `--md-comp-tabs-indicator-shape`  | Both underline border radii; primary `3px 3px 0 0`, secondary `0px`.                                                                                             |

### TabList

Export: `tabListClasses`. [Authoritative slot and class contract](../slots/tab-list.md).

| Key          | Stable class              | Target, state or fallback                                                                   |
| ------------ | ------------------------- | ------------------------------------------------------------------------------------------- |
| `root`       | `md3e-TabList-root`       | The Base UI List element and usual destination for former native props                      |
| `scroller`   | `md3e-TabList-scroller`   | Alias of root; the same node owns native horizontal overflow when scrollable                |
| `list`       | `md3e-TabList-list`       | Alias of root; the same node groups direct tab children and owns tablist semantics          |
| `indicator`  | `md3e-TabList-indicator`  | The actual Base UI Indicator, with its registration and measured coordinates retained       |
| `scrollable` | `md3e-TabList-scrollable` | The same List element only when `scrollable` is true; native overflow and its leading inset |

Export: `tabListTokens`.

| Key              | CSS custom property                  | Target, state or fallback                                                                                                                             |
| ---------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor` | `--md-comp-tab-list-container-color` | List background: own public token, then `tabsTokens.containerColor`, then `var(--md-sys-color-surface, light-dark(#fdf7fe, #0f0d12))`.                |
| `dividerColor`   | `--md-comp-tab-list-divider-color`   | Inside 1px divider color: own public token, then `tabsTokens.dividerColor`, then `var(--md-sys-color-outline-variant, light-dark(#b5b0bb, #4a4650))`. |

### Tab

Export: `tabClasses`. [Authoritative slot and class contract](../slots/tab.md).

| Key                 | Stable class                 | Target, state or fallback                                                  |
| ------------------- | ---------------------------- | -------------------------------------------------------------------------- |
| `root`              | `md3e-Tab-root`              | The actual Base UI Tab and destination for former native props             |
| `content`           | `md3e-Tab-content`           | The existing content wrapper used for label measurement                    |
| `icon`              | `md3e-Tab-icon`              | The optional, decorative wrapper around icon                               |
| `label`             | `md3e-Tab-label`             | The optional, measured wrapper around label ?? children                    |
| `badge`             | `md3e-Tab-badge`             | The optional wrapper around badge                                          |
| `ripple`            | `md3e-Tab-ripple`            | The existing ripple surface, preserving the internal interaction ref       |
| `focusRing`         | `md3e-Tab-focusRing`         | The existing keyboard focus ring                                           |
| `selected`          | `md3e-Tab-selected`          | Root when Base UI reports the tab active, including uncontrolled selection |
| `disabled`          | `md3e-Tab-disabled`          | Root when Base UI reports the tab disabled                                 |
| `withIcon`          | `md3e-Tab-withIcon`          | Root when an icon is supplied                                              |
| `withLabel`         | `md3e-Tab-withLabel`         | Root when `label ?? children` is supplied                                  |
| `iconPositionTop`   | `md3e-Tab-iconPositionTop`   | Root only for an explicit `iconPosition="top"`                             |
| `iconPositionStart` | `md3e-Tab-iconPositionStart` | Root only for an explicit `iconPosition="start"`                           |

Export: `tabTokens`.

| Key                  | CSS custom property                  | Target, state or fallback                                                                                      |
| -------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `color`              | `--md-comp-tab-color`                | General content color; resting onSurfaceVariant, unselected hover/focus/press onSurface                        |
| `selectedColor`      | `--md-comp-tab-selected-color`       | Selected content; general `color`, then Tabs `activeColor`, then existing primary/secondary active-color alias |
| `disabledColor`      | `--md-comp-tab-disabled-color`       | Unavailable content, even when selected; general `color`, then onSurface at 38%                                |
| `labelFontFamily`    | `--md-comp-tab-label-font-family`    | titleSmall font family                                                                                         |
| `labelFontSize`      | `--md-comp-tab-label-font-size`      | titleSmall font size                                                                                           |
| `labelLineHeight`    | `--md-comp-tab-label-line-height`    | titleSmall line height                                                                                         |
| `labelFontWeight`    | `--md-comp-tab-label-font-weight`    | titleSmall font weight                                                                                         |
| `labelLetterSpacing` | `--md-comp-tab-label-letter-spacing` | titleSmall tracking                                                                                            |
| `paddingBlock`       | `--md-comp-tab-padding-block`        | Root block padding, 9px                                                                                        |
| `paddingInline`      | `--md-comp-tab-padding-inline`       | Root inline padding, 16px                                                                                      |
| `iconSize`           | `--md-comp-tab-icon-size`            | Existing icon wrapper inline/block/font size, 24px                                                             |
| `stackedGap`         | `--md-comp-tab-stacked-gap`          | Content row gap for stacked icon/label, 2px                                                                    |
| `inlineGap`          | `--md-comp-tab-inline-gap`           | Content column gap for inline icon/label, 8px                                                                  |
| `focusRingColor`     | `--md-comp-tab-focus-ring-color`     | Existing focus frame border, secondary                                                                         |
| `focusRingShape`     | `--md-comp-tab-focus-ring-shape`     | Existing focus frame corner, large (16px)                                                                      |

### TabPanel

Export: `tabPanelClasses`. [Authoritative slot and class contract](../slots/tab-panel.md).

| Key    | Stable class         | Target, state or fallback                                                                               |
| ------ | -------------------- | ------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-TabPanel-root` | The actual Base UI Panel root, including native, forwarding-component and registered-root replacements. |

Export: `tabPanelTokens`.

| Key                  | CSS custom property                        | Target, state or fallback                                                                                               |
| -------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `focusOutlineColor`  | `--md-comp-tab-panel-focus-outline-color`  | Root `:focus-visible` outline color; theme `secondary`, then its existing light/dark fallback.                          |
| `focusOutlineWidth`  | `--md-comp-tab-panel-focus-outline-width`  | Root `:focus-visible` solid outline width; `3px`. Supply an explicit CSS length.                                        |
| `focusOutlineOffset` | `--md-comp-tab-panel-focus-outline-offset` | Root `:focus-visible` outline offset; `-3px` keeps the default outline inside the panel. Supply an explicit CSS length. |

<!-- customization-contract:end -->
