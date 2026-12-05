# AppBar

See the [slot API and Material UI compatibility notes](../slots/app-bar.md) for native root
props, owner-state callbacks and the existing MD3 content wrapper slots.

A server-compatible MD3 Expressive top app bar. It renders a native header, uses precompiled CSS,
and requires no hydration in its default static mode when rendered from RSC. Opt-in automatic
scrolling adds a private client subscription; layout, labels and actions still render on the server.
Interactive actions can be independent client components such as IconButton.

```tsx
import { AppBar, IconButton } from '@flaut-travel/react-md3e';

<AppBar
  title="Your collection"
  subtitle="Recently added"
  variant="mediumFlexible"
  position="static"
  actions={
    <IconButton
      variant="standard"
      slotProps={{
        root: {
          'aria-label': 'Add to collection',
        },
      }}
    >
      +
    </IconButton>
  }
/>;
```

The direct entry is `@flaut-travel/react-md3e/app-bar`. A dedicated Base UI primitive is unnecessary for
this static layout; its interactive children use the relevant primitives.

## API

| Prop                                               | Values / behavior                                                      |
| -------------------------------------------------- | ---------------------------------------------------------------------- |
| `variant`                                          | small (default), search, mediumFlexible, largeFlexible                 |
| `title`, `subtitle`                                | React nodes; appearance follows the corresponding MD3 type roles       |
| `navigationIcon`                                   | Leading navigation control; typically a standard IconButton            |
| `actions`                                          | Trailing action controls; the guidelines recommend one or two          |
| `titleAlign`                                       | start (default), center                                                |
| `position`                                         | fixed (default), absolute, sticky, static, relative                    |
| `scrolled`                                         | Surface/elevation override; automatically derived with scroll behavior |
| `children`                                         | Custom title-area content; Search composition for the search variant   |
| `slotProps.root` native attributes/ref             | Native header props, including dir, aria attributes, and React 19 ref  |
| `slotProps.root.className`, `slotProps.root.style` | Standard React composition                                             |

MD3 Expressive replaces older medium/large bars with **mediumFlexible/largeFlexible**. Centered
layout is an alignment option rather than a separate obsolete variant. No MD2 variant aliases or
MUI palette-color mappings are added.

The root is a header. Title appearance does not imply a heading level: pass the appropriate h1/h2
with its default margin/font reset, or use a string when the page heading is elsewhere. Navigation
and action controls must provide their own accessible names. `dir="rtl"` changes logical placement.
Centered small bars balance side columns when space allows and preserve room for unequal action
counts on narrower screens. Long titles wrap and can increase the minimum bar height.

## Measurements and theme

| Variant        | Minimum height | With subtitle | Title role      | Subtitle role |
| -------------- | -------------- | ------------- | --------------- | ------------- |
| search         | 64px           | —             | bodyLarge input | —             |
| small          | 64px           | 64px          | titleLarge      | labelMedium   |
| mediumFlexible | 112px          | 136px         | headlineMedium  | labelLarge    |
| largeFlexible  | 120px          | 152px         | displaySmall    | titleMedium   |

The first navigation/action row is at least 64px. Expanded labels have 16px horizontal insets.
They grow instead of clipping long text or larger user typography. Custom children are responsible
for their own typography and layout; the ordinary variant minimum height still applies.

The resting container uses surface, title/navigation use onSurface, and subtitle/trailing standard
icons use onSurfaceVariant. `scrolled` changes the container to surfaceContainer and elevation level 2. Typography, colors, nested modes, and custom font families come from ThemeProvider. Background
and elevation transitions respect reduced motion; forced colors retain a visible boundary.

Theme changes update AppBar colors with the rest of the scope, without a separate
background-color fade. A registered numeric scroll blend retains the fast effects
transition between surface and surfaceContainer. The background color blends both
roles from the current theme on every frame; no previous-scheme color is retained.
Native root background styles still override that color normally. Forced colors,
scroll settling and the server boundary are unchanged.

## Scroll and positioning

```tsx
<AppBar
  title="Your collection"
  subtitle="Recently added"
  variant="largeFlexible"
  position="sticky"
  scrollBehavior="exitUntilCollapsed"
/>
```

| Prop             | Contract                                                                                |
| ---------------- | --------------------------------------------------------------------------------------- |
| `scrollBehavior` | `none` (default), `pinned`, `exitUntilCollapsed`, `enterAlways`                         |
| `scrollTarget`   | HTMLElement, Window, or a client resolver returning either (or null)                    |
| `scrolled`       | Optional explicit surface override; omit to derive it from the target's scroll position |

`none` preserves the original server layout with no scroll controller or subscriptions. An explicit
`scrolled` boolean continues to work without automatic scrolling. Enabling a behavior mounts only a
private client marker inside the native header. Its React 19 callback-ref cleanup owns the passive
listeners, resize/content/font observations, and pending timers. The AppBar entry, root barrel and
style modules remain server-compatible; no mandatory client theme provider is introduced.

- `pinned` preserves the expanded height and derives the surface state from scrolling.
- `exitUntilCollapsed` reduces mediumFlexible/largeFlexible bars to the small layout while scrolling
  down, retaining navigation/actions. It expands as the content returns to its start. Small/search
  bars retain their height in this mode and derive their surface state.
- `enterAlways` first collapses flexible bars, then hides the compact bar when scrolling down. Small
  and search bars hide directly. Upward scrolling reveals the bar and then expands flexible labels.

By default, the nearest ancestor with scrollable vertical overflow owns the behavior; without one,
the window is used. Nested scroll events do not change a window-owned bar. For a separate content
panel, use `scrollTarget={() => panelRef.current}` from a client composition. Resolvers run after
sibling refs attach. Pass `scrollTarget={() => window}` to explicitly select window scrolling.
The selected target must remain mounted; rerender with a new target/resolver when replacing it.
Browser scroll position, including restored positions, drives the initial state after hydration.
Offsets are bounded at the beginning/end to ignore overscroll bounce.

During scrolling, numeric CSS variables directly control height, logical title insets, typography
and the hidden offset. After native scrollend (with a 120ms idle fallback), partial positions settle
to the nearest endpoint using the shared default spatial CSS spring. Starting another scroll reads
the rendered pose before retargeting it. Reduced motion disables settling transitions. There is no
JavaScript animation loop, velocity-based fling simulation, generated stylesheet or CSS rule insertion.

The title, subtitle and custom children each render once. The same label moves into the compact
navigation row; heading IDs, input values and child state survive collapse. The expanded height is
measured from natural contents. Compact height grows for wrapping text, larger typography and tall
controls, rather than clipping them. Resizing, content changes and theme/font changes remeasure the
same label. Centered labels reserve balanced side widths, and logical insets support RTL.
A focused action or input keeps the bar visible; keyboard focus entering a hidden bar reveals it
immediately. Search continues to own its dialog and focus restoration.

Automatic behaviors reserve the expanded height in an outer positioning frame. The native header
shrinks within that space, preserving document scroll range and avoiding scroll-anchor feedback or
content jumps. The unused portion does not intercept pointer events. Native `ref`, DOM attributes,
className and style in `slotProps.root` target the actual header; the frame owns fixed/sticky positioning.
An inactive frame is layout-transparent, so enabling, disabling or changing a behavior at runtime
preserves the header and children. Before JavaScript, the expanded server layout remains usable.

Fixed and absolute bars are removed from normal flow. Reserve the appropriate content offset in the
application; no automatic spacer is inserted. Sticky bars stick to their nearest scrolling ancestor
at the block start. Fixed/sticky bars use z-index 1100; applications own their overlay stacking.

## Search app bar

```tsx
import { AppBar, IconButton, Search } from '@flaut-travel/react-md3e';

<AppBar
  variant="search"
  position="sticky"
  navigationIcon={
    <IconButton
      variant="standard"
      slotProps={{
        root: {
          'aria-label': 'Open navigation',
        },
      }}
    >
      ☰
    </IconButton>
  }
  actions={
    <IconButton
      variant="standard"
      slotProps={{
        root: {
          'aria-label': 'More options',
        },
      }}
    >
      ⋮
    </IconButton>
  }
>
  <Search label="Search collection" emptyText="Start typing to search" />
</AppBar>;
```

The search variant uses `children` in place of the heading; `title` and `subtitle` are ignored.
Supply the existing `Search` directly as its child. Search owns query/open state, forms, keyboard
navigation, clear/back actions, focus restoration and docked/full-screen results. Its props and
application-owned results follow the [Search contract](search.md). A bare SearchBar supplies only
an input and does not implement the recommended expanding search view.

The header remains server-compatible and does not import Search's client implementation.
Only an explicitly enabled scroll behavior adds the private scroll subscription. Pass the Search composition from a server page, or from
a consumer client component when controlled query/results behavior is needed. Search stays owned
by its existing feature directory.

Use `navigationIcon` and `actions` for controls outside the search surface; use Search's `leading`
and `trailing` for controls inside. Omit the internal search glyph with `leading={null}` when
appropriate. `titleAlign="center"` centers the persistent query and placeholder; it does not change
the expanded view's text alignment. Actions must have accessible names. The application decides
whether its external navigation controls should also appear inside the expanded search view.

The row is 64px high with a 56px round search surface, 4px outer insets and 8px gaps to outside
controls. The search fills the remaining inline space, overriding standalone Search's width and
24px anchor margins. With no outside control, the empty column and its gap leave a 12px inset.
Logical spacing works in RTL and narrow containers. Unlike flexible title variants, the search
variant never creates a second label row or reserves subtitle height.

The resting header uses surface and the persistent search uses surfaceContainer. `scrolled` sets
the header to surfaceContainer and the search to surfaceContainerHighest without a shadow.
Leading and trailing icons use onSurfaceVariant. The expanded Search view keeps its own typography,
colors, geometry and theme inheritance. Reduced-motion and forced-colors handling remain in the
shared Search implementation. AppBar automatically loads Search, SearchBar, IconButton and ripple styles. Additional result
components load their own CSS from their imports. The legacy `/app-bar/styles.css` export remains available.

All four current Material variants and automatic scroll behaviors are available; AppBar is marked
implemented in the README. Platform adaptations and visual verification limits are listed below.

## Sources

Read on 2026-11-15:

- [Official app-bar specifications](https://m3.material.io/components/app-bars/specs) and
  [guidelines](https://m3.material.io/components/app-bars/guidelines), rendered in a browser:
  flexible replacements, alignment, titles/subtitles, colors, and action guidance.
- [AndroidX tokens at revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e](https://github.com/androidx/androidx/tree/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens):
  AppBarTokens, AppBarSmallTokens, AppBarMediumFlexibleTokens, and AppBarLargeFlexibleTokens
  14_0_0.
- [AndroidX AppBar layout reference at the same revision](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt):
  top-row and expanded-label placement.

Measurements are adapted to CSS px/rem and web layout. No AndroidX implementation source was copied;
Figma node parity is not claimed.

Search app bar reviewed on 2026-11-25 against the same official
[specifications](https://m3.material.io/components/app-bars/specs) and
[guidelines](https://m3.material.io/components/app-bars/guidelines). The specs page was rendered
in Chromium, including its search measurements and flat/on-scroll color diagrams: 64px row,
56px search, 4px outside padding, 8px gaps and surfaceContainer/surfaceContainerHighest mapping.
This web adaptation reuses contained Search instead of copying Android source. The expanded
query retains leading alignment; centered alignment applies to the persistent field. Google's
Figma kit was not accessed for this addition; pixel parity is not claimed.

Colocated Chromium tests cover server HTML without JavaScript, streamed composition, field sizing
and spacing, theme colors, RTL, narrow widths, keyboard navigation, query persistence, clear/back,
focus restoration, responsive full-screen results, forced colors, reduced motion and accessibility.
Storybook includes search, centered-search and scrolled-search examples.

Automatic scrolling reviewed on 2026-11-25 against the official
[Material app-bar behavior guidance](https://m3.material.io/components/app-bars/guidelines),
[Compose scroll-behavior documentation](https://developer.android.com/develop/ui/compose/components/app-bars#scrolling),
and `PinnedScrollBehavior`, `EnterAlwaysScrollBehavior`, `ExitUntilCollapsedScrollBehavior` and
`settleAppBar` in the pinned AndroidX AppBar.kt linked above. These inform the behavior names,
directional collapse/return, compact minimum and endpoint settling. Original web implementation;
no AndroidX implementation code was copied. Native browser scrolling supplies momentum; Android's
nested-scroll consumption, drag-to-fling and velocity-preserving physics are not replicated.

Scroll tests cover all three modes, progress/settling, window/nested/explicit targets, surface
overrides, cleanup and runtime switching, single title DOM, focus reveal and Search restoration,
wrapped RTL labels, resize, reduced motion, forced colors, accessibility, server fallback and Storybook.

Search app-bar transitions share Search's measured, opaque header handoff. They do not replace the
bar with a fading popup: only the results fade. Pointer dismissal releases editing focus; keyboard
return reactivates search on input or Enter. See [Search motion and keyboard behavior](search.md).

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### AppBar

Export: `appBarClasses`. [Authoritative slot and class contract](../slots/app-bar.md).

| Key                        | Stable class                           | Target, state or fallback                                                                     |
| -------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------- |
| `root`                     | `md3e-AppBar-root`                     | Native header surface inside the positioning frame; `slotProps.root` target.                  |
| `navigationIcon`           | `md3e-AppBar-navigationIcon`           | Wrapper around the supplied navigation control.                                               |
| `actions`                  | `md3e-AppBar-actions`                  | Wrapper around supplied action controls.                                                      |
| `title`                    | `md3e-AppBar-title`                    | Rendered title slot, including native/replacement heading elements.                           |
| `subtitle`                 | `md3e-AppBar-subtitle`                 | Rendered subtitle slot; absent for search/custom children.                                    |
| `scrollFrame`              | `md3e-AppBar-scrollFrame`              | Existing outer positioning/scroll-reservation frame.                                          |
| `content`                  | `md3e-AppBar-content`                  | Existing header content wrapper.                                                              |
| `row`                      | `md3e-AppBar-row`                      | Existing leading/title-or-search/actions grid.                                                |
| `label`                    | `md3e-AppBar-label`                    | Single title/subtitle/custom-content wrapper; absent for search.                              |
| `search`                   | `md3e-AppBar-search`                   | Search-variant persistent-field wrapper; absent for title variants.                           |
| `small`                    | `md3e-AppBar-small`                    | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `searchVariant`            | `md3e-AppBar-searchVariant`            | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `mediumFlexible`           | `md3e-AppBar-mediumFlexible`           | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `largeFlexible`            | `md3e-AppBar-largeFlexible`            | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `positionFixed`            | `md3e-AppBar-positionFixed`            | Exactly one corresponding `position`.                                                         |
| `positionAbsolute`         | `md3e-AppBar-positionAbsolute`         | Exactly one corresponding `position`.                                                         |
| `positionSticky`           | `md3e-AppBar-positionSticky`           | Exactly one corresponding `position`.                                                         |
| `positionStatic`           | `md3e-AppBar-positionStatic`           | Exactly one corresponding `position`.                                                         |
| `positionRelative`         | `md3e-AppBar-positionRelative`         | Exactly one corresponding `position`.                                                         |
| `titleAlignStart`          | `md3e-AppBar-titleAlignStart`          | Exactly one corresponding `titleAlign`.                                                       |
| `titleAlignCenter`         | `md3e-AppBar-titleAlignCenter`         | Exactly one corresponding `titleAlign`.                                                       |
| `hasSubtitle`              | `md3e-AppBar-hasSubtitle`              | The ordinary title/subtitle composition actually renders a subtitle.                          |
| `scrollNone`               | `md3e-AppBar-scrollNone`               | Exactly one resolved `scrollBehavior`.                                                        |
| `scrollPinned`             | `md3e-AppBar-scrollPinned`             | Exactly one resolved `scrollBehavior`.                                                        |
| `scrollEnterAlways`        | `md3e-AppBar-scrollEnterAlways`        | Exactly one resolved `scrollBehavior`.                                                        |
| `scrollExitUntilCollapsed` | `md3e-AppBar-scrollExitUntilCollapsed` | Exactly one resolved `scrollBehavior`.                                                        |

Export: `appBarTokens`.

| Key                                      | CSS custom property                                              | Target, state or fallback                                                                                                                                                                                                                |
| ---------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerHeight`                        | `--md-comp-app-bar-container-height`                             | `container-height` — 64px compact/search minimum and top-row minimum; general fallback for flexible variants.                                                                                                                            |
| `mediumContainerHeight`                  | `--md-comp-app-bar-medium-container-height`                      | `medium-container-height`, `large-container-height` — 112px / 120px flexible minimum.                                                                                                                                                    |
| `largeContainerHeight`                   | `--md-comp-app-bar-large-container-height`                       | `medium-container-height`, `large-container-height` — 112px / 120px flexible minimum.                                                                                                                                                    |
| `mediumWithSubtitleContainerHeight`      | `--md-comp-app-bar-medium-with-subtitle-container-height`        | `medium-with-subtitle-container-height`, `large-with-subtitle-container-height` — 136px / 152px flexible-with-subtitle minimum.                                                                                                          |
| `largeWithSubtitleContainerHeight`       | `--md-comp-app-bar-large-with-subtitle-container-height`         | `medium-with-subtitle-container-height`, `large-with-subtitle-container-height` — 136px / 152px flexible-with-subtitle minimum.                                                                                                          |
| `expandedLabelPaddingInline`             | `--md-comp-app-bar-expanded-label-padding-inline`                | `expanded-label-padding-inline` — 16px expanded label inset, coupled to its interpolated scroll placement.                                                                                                                               |
| `expandedLabelPaddingBlockEnd`           | `--md-comp-app-bar-expanded-label-padding-block-end`             | `expanded-label-padding-block-end` — 12px expanded label bottom inset.                                                                                                                                                                   |
| `mediumWithSubtitleLabelPaddingBlockEnd` | `--md-comp-app-bar-medium-with-subtitle-label-padding-block-end` | `medium-with-subtitle-label-padding-block-end`, `large-with-subtitle-label-padding-block-end` — 16px / 20px, then general expanded bottom inset when explicitly supplied.                                                                |
| `largeWithSubtitleLabelPaddingBlockEnd`  | `--md-comp-app-bar-large-with-subtitle-label-padding-block-end`  | `medium-with-subtitle-label-padding-block-end`, `large-with-subtitle-label-padding-block-end` — 16px / 20px, then general expanded bottom inset when explicitly supplied.                                                                |
| `containerShape`                         | `--md-comp-app-bar-container-shape`                              | `container-shape`, `z-index` — 0 radius / 1100 positioned stacking.                                                                                                                                                                      |
| `zIndex`                                 | `--md-comp-app-bar-z-index`                                      | `container-shape`, `z-index` — 0 radius / 1100 positioned stacking.                                                                                                                                                                      |
| `containerColor`                         | `--md-comp-app-bar-container-color`                              | `container-color`, `scrolled-container-color` — surface / surfaceContainer; scrolled falls back to an explicit general color. Same current-theme numeric scroll blend; no background-color scheme fade.                                  |
| `scrolledContainerColor`                 | `--md-comp-app-bar-scrolled-container-color`                     | `container-color`, `scrolled-container-color` — surface / surfaceContainer; scrolled falls back to an explicit general color. Same current-theme numeric scroll blend; no background-color scheme fade.                                  |
| `contentColor`                           | `--md-comp-app-bar-content-color`                                | `content-color`, `title-color` — onSurface / inherited color.                                                                                                                                                                            |
| `titleColor`                             | `--md-comp-app-bar-title-color`                                  | `content-color`, `title-color` — onSurface / inherited color.                                                                                                                                                                            |
| `navigationIconColor`                    | `--md-comp-app-bar-navigation-icon-color`                        | `navigation-icon-color`, `search-navigation-icon-color` — onSurface / onSurfaceVariant. Search-specific falls back to an explicit general navigation color; icon-button adaptation uses the same effective color.                        |
| `searchNavigationIconColor`              | `--md-comp-app-bar-search-navigation-icon-color`                 | `navigation-icon-color`, `search-navigation-icon-color` — onSurface / onSurfaceVariant. Search-specific falls back to an explicit general navigation color; icon-button adaptation uses the same effective color.                        |
| `actionsColor`                           | `--md-comp-app-bar-actions-color`                                | `actions-color`, `subtitle-color` — onSurfaceVariant.                                                                                                                                                                                    |
| `subtitleColor`                          | `--md-comp-app-bar-subtitle-color`                               | `actions-color`, `subtitle-color` — onSurfaceVariant.                                                                                                                                                                                    |
| `scrolledElevation`                      | `--md-comp-app-bar-scrolled-elevation`                           | `scrolled-elevation` — Existing level-2 two-part shadow; search remains flat.                                                                                                                                                            |
| `searchContainerColor`                   | `--md-comp-app-bar-search-container-color`                       | `search-container-color`, `scrolled-search-container-color`, `search-leading-icon-color` — surfaceContainer / surfaceContainerHighest / onSurfaceVariant; specific scrolled search color falls back to an explicit general search color. |
| `scrolledSearchContainerColor`           | `--md-comp-app-bar-scrolled-search-container-color`              | `search-container-color`, `scrolled-search-container-color`, `search-leading-icon-color` — surfaceContainer / surfaceContainerHighest / onSurfaceVariant; specific scrolled search color falls back to an explicit general search color. |
| `searchLeadingIconColor`                 | `--md-comp-app-bar-search-leading-icon-color`                    | `search-container-color`, `scrolled-search-container-color`, `search-leading-icon-color` — surfaceContainer / surfaceContainerHighest / onSurfaceVariant; specific scrolled search color falls back to an explicit general search color. |
| `titleFontFamily`                        | `--md-comp-app-bar-title-font-family`                            | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `titleFontSize`                          | `--md-comp-app-bar-title-font-size`                              | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `titleLineHeight`                        | `--md-comp-app-bar-title-line-height`                            | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `titleFontWeight`                        | `--md-comp-app-bar-title-font-weight`                            | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `titleLetterSpacing`                     | `--md-comp-app-bar-title-letter-spacing`                         | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing` — titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                              |
| `subtitleFontFamily`                     | `--md-comp-app-bar-subtitle-font-family`                         | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |
| `subtitleFontSize`                       | `--md-comp-app-bar-subtitle-font-size`                           | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |
| `subtitleLineHeight`                     | `--md-comp-app-bar-subtitle-line-height`                         | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |
| `subtitleFontWeight`                     | `--md-comp-app-bar-subtitle-font-weight`                         | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |
| `subtitleLetterSpacing`                  | `--md-comp-app-bar-subtitle-letter-spacing`                      | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` — labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                   |

<!-- customization-contract:end -->
