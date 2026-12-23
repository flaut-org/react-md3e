# Search and SearchBar

`Search` displays a persistent round bar and a separate rounded results panel. This is the
Material 3 Expressive contained layout. Use `SearchBar` by itself for an input without a results
panel. The server renders both bars. They hydrate for interaction and use compiled CSS for styling
and motion.

See [Search slots](../slots/search.md) and [SearchBar slots](../slots/search-bar.md) for native input and container attributes.

Handle filtering, fetching, result selection, and routing in your application. For example:

```tsx
'use client';

import { useState } from 'react';
import { Button, List, ListItem, Search } from '@flaut-travel/react-md3e';

export function DestinationSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const results = ['Paris', 'Rome'].filter((city) => city.toLowerCase().includes(query.toLowerCase()));

  return (
    <Search
      label="Search destinations"
      value={query}
      open={open}
      onChange={(_event, next) => setQuery(next)}
      onOpenChange={(next) => setOpen(next)}
      statusText={`${results.length} destinations`}
    >
      <List
        slotProps={{
          root: {
            'aria-label': 'Destinations',
          },
        }}
      >
        {results.map((city) => (
          <ListItem
            key={city}
            primary={
              <Button
                variant="text"
                slotProps={{
                  root: {
                    onClick: () => {
                      setQuery(city);
                      setOpen(false);
                    },
                  },
                }}
              >
                {city}
              </Button>
            }
          />
        ))}
      </List>
    </Search>
  );
}
```

Import both components and their types from the package root or `/search`. Component imports load
CSS automatically. For a search app bar, pass Search as the direct child of `<AppBar variant="search">`.
The explicit `/app-bar/styles.css` entry includes the Search family. See [AppBar](app-bar.md) for
spacing, alignment, and scrolled colors.

## Shared input API

| Prop                             | Contract                                                                           |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| `label`                          | Required nonempty accessible name; also the default placeholder                    |
| `placeholder`                    | Optional different visible hint; keep its meaning aligned with the accessible name |
| `value`, `defaultValue`          | Controlled/uncontrolled freeform query, always a string                            |
| `onChange(event, value, reason)` | Native event with `input` or `clear` reason                                        |
| `onSearch(event, value)`         | Enter outside IME composition; return false or prevent default to cancel           |
| `name`, `form`                   | Native form name and optional external form owner                                  |
| `disabled`, `readOnly`           | Native input states; Search does not open in either state                          |
| `fullWidth`                      | Fill available width; Search's bar caps at 720px plus outer margins                |
| `leading`, `trailing`            | React content; default decorative search glyph, or `leading={null}` to omit it     |
| `disableClearable`, `clearText`  | Hide query clear action or localize its accessible label                           |
| `inputProps`                     | Native input attributes/events except owned type, role, value, naming and state    |
| `inputRef`                       | Native persistent input ref; `slotProps.root.ref` targets the enclosing div        |

The bar is 56px tall, full-round, with bodyLarge input and surfaceContainerHigh/onSurface roles.
Its default width is 360px; it can shrink in narrow containers. Give actions accessible names and
keep trailing content to the MD3 recommendation of at most two icons, or one icon plus an avatar.
The clear action counts toward that space; use `disableClearable` when composing more actions.
Read-only query text has no clear action. The internal input is text with role searchbox,
inputMode/enterKeyHint search; this avoids native search-input Escape/clear behavior conflicting
with modal dismissal. Applications own autocomplete attributes and localization.
The persistent searchbox uses `aria-haspopup="dialog"` and, while open, `aria-controls` to identify
the search view. It omits `aria-expanded`, which the searchbox role does not support in
[WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/#searchbox).

## Search view API

| Prop                        | Default              | Contract                                                                       |
| --------------------------- | -------------------- | ------------------------------------------------------------------------------ |
| `children`                  | —                    | Arbitrary results/suggestions/filter composition, independently of query state |
| `open`, `defaultOpen`       | uncontrolled, false  | Controlled/uncontrolled expanded view                                          |
| `onOpenChange(open, event)` | —                    | Request callback; false or preventDefault vetoes                               |
| `onClose(event, reason)`    | —                    | Close request before onOpenChange; same veto contract                          |
| `layout`                    | `auto`               | `docked`, `fullScreen`, or auto at the 600px CSS breakpoint                    |
| `keepMounted`               | false                | Retain hidden view and child state after closing                               |
| `disableEscapeKeyDown`      | false                | Ignore Escape dismissal                                                        |
| `backText`, `resultsLabel`  | Back, Search results | Localized action and results-region names                                      |
| `loading`, `loadingText`    | false, Searching…    | Busy state, indeterminate progress and live status                             |
| `statusText`                | empty                | Application-owned polite result-count/status announcement                      |
| `emptyText`                 | —                    | Fallback when no children are supplied, outside loading                        |
| `viewTrailing`              | —                    | Actions in expanded bar; persistent bar uses trailing                          |
| `viewProps`                 | —                    | Native popup div attributes/ref; dialog role/name/modal semantics are owned    |
| `viewInputRef`              | —                    | Native expanded input ref; inputProps apply to both inputs                     |
| `container`                 | nearest theme/portal | Portal element or resolver                                                     |

Close reasons are `escapeKeyDown`, `clickAway`, `backButtonClick`, `programmatic`.
Changing controlled open directly does not emit a request callback. Choosing a result does not
implicitly close or overwrite the query: update both in the consumer when desired. Values survive
closing in either state mode. Keyboard dismissal restores focus to the persistent field without immediately reopening it.
Typing, pasting, committed IME input, Enter or ArrowDown activates search again; query text is
preserved. Pointer Back/click-away releases editing focus instead of restoring a text caret. Leading content on the persistent bar is replaced by Back when expanded.

Base UI Dialog provides modal focus containment, scroll locking, nested overlays, Escape and
outside-press dismissal. Both layouts block the background. The bar stays in the server DOM;
results portal mounts after hydration (also with defaultOpen). keepMounted retains it hidden after
closing. Portal scope resolution matches Dialog/Popover, inheriting the enclosing theme without
client theme context. Custom hosts must preserve the desired theme and avoid clipping or changing
the fixed-position containing block through transforms/containment.

## Keyboard and forms

- Focus the persistent query or click the bar surface to open; initial focus moves to the expanded query.
- Back and scrim close suggestions/results and end pointer editing. Keyboard dismissal (including
  Escape or keyboard activation of Back) restores logical focus to the persistent input. A new
  edit reopens the expanded view; Enter/ArrowDown reopens it without executing a search.
- The exiting query remains available for immediate reactivation: clicking its header, typing,
  Enter/ArrowDown or committing IME input reverses the exit without waiting for the closing motion.
  After Escape, the closing query accepts keystrokes until the persistent field takes over.
- Tab/Shift+Tab visit native controls within the modal.
- ArrowDown/ArrowUp from the query enter the first/last enabled result action. Native buttons/links
  in results support Up/Down/Home/End; Up at the first returns to the query. Nested widgets handling
  their own keys with preventDefault keep that behavior; editable fields are not intercepted.
- Enter calls onSearch, submits the associated native form once, and focuses the results region
  so the query remains visible without retaining editing focus. Return false/preventDefault cancels
  submission and focus transfer. An IME confirmation Enter does not execute search.
- Search serializes exactly one named hidden input. Its two visible query inputs are unnamed;
  the form uses one shared value even though the popup is portaled. SearchBar uses its ordinary
  named native input and does not move focus after submission.
- Both components restore an uncontrolled query to `defaultValue` after the form resets.
  Calling `preventDefault()` in a native reset listener or React `onReset` preserves the edited query.
  Reset does not call `onChange`. The application owns controlled values.

Use standard Lists with native actions for suggestions or selectable Lists for selection workflows.
Autocomplete has a different selected-item/combobox contract; it remains a separate component.
Search does not implement asynchronous fetching, debouncing, filtering, result highlighting, browser
history, a combobox listbox, or Android predictive-back gestures.

## Motion and adaptation

Docked mode morphs the opaque bar from its actual measured rectangle to the expanded rectangle
(24px outer margins become 12px). Results reveal through opacity and scaleY/translation from
their top edge. The input/header does not fade or scale its text. Text position and icon-slot widths
share one bounded CSS progress value, including a centered persistent label. Its monotonic default
effects spring takes 200ms in both schemes so native text cannot overshoot its clipping boundary.
The registered progress belongs to the popup, keeping Base UI's lifecycle active even when the
source and expanded rectangles are identical. Static box edges supply the input base without
per-frame rounding noise or transition retargeting. Back and the source leading icon
crossfade with rotation; persistent trailing adornments fade and scale into their original positions.
On close, the header returns to
the original rectangle and surface color before the persistent bar becomes visible again. If scrolling
moves the bar during dismissal, Search ends the transition immediately and shows the bar at its new
position. This also applies to controlled closes and `keepMounted`. Search caps width at 720px and results height
so the combined view uses at most two-thirds of the viewport, or available space near an edge.
Results scroll internally. Compact/fullScreen mode morphs the measured bar rectangle to the viewport,
with a 72px header and contained round bar/results. The fast spatial spring expands the docked bar
horizontally and scales the results. Docked vertical movement and the return to the bar use the
default spatial spring. Full-screen geometry uses the slow spatial duration with the slow effects
curve. This keeps the panel between the bar and viewport bounds in both directions. The portal
stays out of the layout so it cannot move the bar in a flex or grid container. Opacity uses effects tokens.
CSS handles breakpoint changes without replacing the input or losing its query/focus.

A private hook captures anchor coordinates, dimensions and the originating surface color into
CSS custom properties, and updates them on resize/scroll. Opening waits for a layout measurement before Base UI mounts the
view, so the initial CSS state receives the actual bar rectangle. No JS animation loop, WAAPI, runtime CSS rule generation,
style-tag insertion or positioning dependency is added. All motion rules, state selectors and theme
roles are extracted at build time. Native input text metrics are measured with canvas to resolve
center/end alignment; a private inert, aria-hidden DOM picture carries the source adornments during
the transition without mounting their React trees twice. The picture has no duplicate IDs, named
form controls or focus targets. Keyboard dismissal retains the focus frame through exit and native
focus restoration; subsequent blur clears it. Reduced motion disables transitions/progress animation; forced
colors use system colors; Back mirrors in RTL. Geometry changes use ordinary CSS interpolation,
without velocity-preserving retargeting.

## Sources and limits

Reviewed on 2026-11-15:

- [Official Search specs](https://m3.material.io/components/search/specs),
  [guidelines](https://m3.material.io/components/search/guidelines),
  [accessibility](https://m3.material.io/components/search/accessibility): recommended Expressive
  contained style, 56px bar, typography/color roles, compact fullscreen and larger docked layouts,
  results separation, keyboard and focus behavior. The older divided style is intentionally absent.
- [M3E reference](https://matraic.github.io/m3e/#/components/search.html),
  [SearchViewElement.ts at ea07174df53e40e723431fa7df2fa5d0e3a37ab1](https://github.com/matraic/m3e/blob/ea07174df53e40e723431fa7df2fa5d0e3a37ab1/packages/web/src/search/SearchViewElement.ts),
  and its SearchBar/View styles: visual/motion reference for docked scaling, persistent query,
  round contained surfaces and fullscreen rectangle expansion. Original React/CSS implementation;
  no upstream source copied and no M3E dependency. The reference's JS/WAAPI animation is replaced
  with precompiled CSS and the library's existing spring.
- [Base UI Dialog](https://base-ui.com/react/components/dialog) and
  [Input](https://base-ui.com/react/components/input), version 1.9.0: interaction
  primitives, rather than coupling freeform search to Autocomplete's selected-value API.

Tests cover production Next RSC/streaming, Storybook, public types, native forms/IME/reset,
controlled/uncontrolled values, keyboard/focus/dismissal, retained state, nested combobox,
responsive geometry/CSS interpolation, themes/containers, RTL, reduced motion and accessibility.
Chromium is verified; other engines and pixel parity with Figma or Android are not claimed.

Search handoff and dismissal reviewed again on 2026-11-25 against the official
[guidelines](https://m3.material.io/components/search/guidelines),
[specifications](https://m3.material.io/components/search/specs) and
[accessibility guidance](https://m3.material.io/components/search/accessibility), rendered in Chromium.
Contained search retains a rounded, persistent bar; activating an entry point opens focused search;
Back releases input focus and dismisses suggestions/results. The web adaptation retains keyboard
focus for accessible modal return, while pointer dismissal ends editing. Keyboard reactivation
never leaves an editable query disconnected from its expanded view. Standalone SearchBar retains
its independent native-input contract. No exact Figma/Android motion parity is claimed.

Regression tests sample opaque headers and measured source/target geometry during docked and
full-screen opening/closing, including wide bars, nested dark themes, and focus return. They also
cover pointer deactivation, keyboard activation without submission, first-character preservation,
paste, committed IME composition, and retained content.

Header content motion was reviewed on 2026-11-25 against the same official guidance and
[AndroidX SearchBar.kt at 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SearchBar.kt).
AndroidX provides a reference for interpolated search geometry and input offsets. The icon
rotation/crossfade and inert adornment picture are web adaptations, not a prescribed Google
choreography; no upstream source was copied. Regression tests inspect intermediate icon/text
positions, final alignment before handoff, and every rendered focus frame across Escape dismissal.
Additional tests observe natural animation frames in both motion schemes, equal-width surfaces and
RTL without advancing or finishing animations. They check native text bounds, return timing and
continuity at unmount, plus pointer, keyboard and IME reactivation during exit. Native text metrics
use the input's border box with each padding/border removed once; its editing-area clientWidth is
not treated as a second border box.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Search

Export: `searchClasses`. [Authoritative slot and class contract](../slots/search.md).

| Key                | Stable class                   | Target, state or fallback                                                  |
| ------------------ | ------------------------------ | -------------------------------------------------------------------------- |
| `root`             | `md3e-Search-root`             | Persistent enclosing Search layout and generated root id                   |
| `anchor`           | `md3e-Search-anchor`           | Outer-margin wrapper that hides during expanded-view handoff               |
| `bar`              | `md3e-Search-bar`              | Persistent SearchBar's native surface                                      |
| `input`            | `md3e-Search-input`            | Persistent Base UI Input's actual searchbox                                |
| `leading`          | `md3e-Search-leading`          | Persistent leading adornment wrapper, when present                         |
| `trailing`         | `md3e-Search-trailing`         | Persistent trailing adornment wrapper, when present                        |
| `clearButton`      | `md3e-Search-clearButton`      | Persistent clear IconButton's native root, when clearable                  |
| `portal`           | `md3e-Search-portal`           | Actual Base UI Dialog portal root                                          |
| `backdrop`         | `md3e-Search-backdrop`         | Actual Base UI Dialog backdrop                                             |
| `paper`            | `md3e-Search-paper`            | Actual Base UI Dialog popup, including header/results/status               |
| `header`           | `md3e-Search-header`           | Expanded header containing its live bar and private inert source picture   |
| `viewBar`          | `md3e-Search-viewBar`          | Expanded SearchBar's native surface                                        |
| `viewInput`        | `md3e-Search-viewInput`        | Expanded Base UI Input's actual searchbox                                  |
| `viewLeading`      | `md3e-Search-viewLeading`      | Expanded leading wrapper containing Back                                   |
| `viewTrailing`     | `md3e-Search-viewTrailing`     | Expanded trailing wrapper around viewActions                               |
| `viewClearButton`  | `md3e-Search-viewClearButton`  | Expanded clear IconButton's native root, when clearable                    |
| `backButton`       | `md3e-Search-backButton`       | IconButton root composed with the actual Base UI Dialog Close              |
| `backIcon`         | `md3e-Search-backIcon`         | Existing decorative Back SVG; styling-only, not a replacement slot         |
| `viewActions`      | `md3e-Search-viewActions`      | Inner measured/fading wrapper for viewTrailing content                     |
| `results`          | `md3e-Search-results`          | Rounded results surface and its owned busy state                           |
| `resultsContent`   | `md3e-Search-resultsContent`   | Named, focusable, scrolling results region and arrow-key delegation        |
| `loadingIndicator` | `md3e-Search-loadingIndicator` | Progressbar rendered while loading                                         |
| `empty`            | `md3e-Search-empty`            | Fallback when children are absent and loading/empty text is present        |
| `status`           | `md3e-Search-status`           | Polite, atomic live status                                                 |
| `fullWidth`        | `md3e-Search-fullWidth`        | Persistent root when fullWidth is true                                     |
| `expanded`         | `md3e-Search-expanded`         | Anchor while the measured expanded view or its exit handoff is present     |
| `layoutAuto`       | `md3e-Search-layoutAuto`       | Popup when layout is auto, including the CSS compact breakpoint            |
| `layoutDocked`     | `md3e-Search-layoutDocked`     | Popup when layout is docked                                                |
| `layoutFullScreen` | `md3e-Search-layoutFullScreen` | Popup when layout is fullScreen                                            |
| `keyboardReturn`   | `md3e-Search-keyboardReturn`   | Popup when the existing interaction state retains the keyboard focus frame |

Export: `searchTokens`.

| Key                         | CSS custom property                              | Target, state or fallback                                                                                   |
| --------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `containerWidth`            | `--md-comp-search-container-width`               | 408px persistent root, including two 24px outer margins                                                     |
| `fullWidthMaxWidth`         | `--md-comp-search-full-width-max-width`          | 768px persistent full-width root cap                                                                        |
| `anchorMargin`              | `--md-comp-search-anchor-margin`                 | 24px persistent anchor inline margin                                                                        |
| `zIndex`                    | `--md-comp-search-z-index`                       | 1400 portal stacking level; unitless                                                                        |
| `backdropColor`             | `--md-comp-search-backdrop-color`                | System scrim mixed at 32% with transparent                                                                  |
| `viewMaxWidth`              | `--md-comp-search-view-max-width`                | 720px docked popup width cap                                                                                |
| `viewViewportMargin`        | `--md-comp-search-view-viewport-margin`          | 12px docked viewport gutter and fullscreen results inline/bottom margins                                    |
| `viewWidthIncrease`         | `--md-comp-search-view-width-increase`           | 24px added to measured anchor width before the docked cap                                                   |
| `viewMinAvailableHeight`    | `--md-comp-search-view-min-available-height`     | 240px reserved when clamping the docked top near a viewport edge                                            |
| `viewGap`                   | `--md-comp-search-view-gap`                      | 2px between header and results                                                                              |
| `viewContentColor`          | `--md-comp-search-view-content-color`            | System onSurface; inherited popup text                                                                      |
| `fullScreenContainerColor`  | `--md-comp-search-full-screen-container-color`   | System surfaceContainerLow fullscreen popup background                                                      |
| `fullScreenHeaderMinHeight` | `--md-comp-search-full-screen-header-min-height` | 72px fullscreen header minimum                                                                              |
| `fullScreenHeaderPadding`   | `--md-comp-search-full-screen-header-padding`    | 8px 12px fullscreen header inset                                                                            |
| `resultsMinHeight`          | `--md-comp-search-results-min-height`            | min(182px, calc(100dvh - 84px)) docked results minimum                                                      |
| `resultsMaxHeight`          | `--md-comp-search-results-max-height`            | min(calc(100dvh * 0.6667 - 58px), calc(100dvh - 84px)) docked results cap; fullscreen fills available space |
| `resultsPadding`            | `--md-comp-search-results-padding`               | 4px results inset                                                                                           |
| `resultsShape`              | `--md-comp-search-results-shape`                 | System extra-large corner, 28px fallback                                                                    |
| `resultsContainerColor`     | `--md-comp-search-results-container-color`       | System surfaceContainerHigh                                                                                 |
| `resultsContentColor`       | `--md-comp-search-results-content-color`         | Explicit viewContentColor, then system onSurface                                                            |
| `resultsFocusColor`         | `--md-comp-search-results-focus-color`           | System secondary for the result region focus-visible outline                                                |
| `loadingIndicatorHeight`    | `--md-comp-search-loading-indicator-height`      | 4px progressbar block size                                                                                  |
| `loadingIndicatorShape`     | `--md-comp-search-loading-indicator-shape`       | 2px progressbar corner                                                                                      |
| `loadingIndicatorColor`     | `--md-comp-search-loading-indicator-color`       | System primary                                                                                              |
| `emptyPadding`              | `--md-comp-search-empty-padding`                 | 16px loading/empty fallback padding                                                                         |
| `viewFontFamily`            | `--md-comp-search-view-font-family`              | System bodyLarge font family on popup content                                                               |
| `viewFontSize`              | `--md-comp-search-view-font-size`                | System bodyLarge size on popup content                                                                      |
| `viewLineHeight`            | `--md-comp-search-view-line-height`              | System bodyLarge line height on popup content                                                               |
| `viewFontWeight`            | `--md-comp-search-view-font-weight`              | System bodyLarge weight on popup content                                                                    |
| `viewLetterSpacing`         | `--md-comp-search-view-letter-spacing`           | System bodyLarge tracking on popup content                                                                  |

### SearchBar

Export: `searchBarClasses`. [Authoritative slot and class contract](../slots/search-bar.md).

| Key           | Stable class                 | Target, state or fallback                                       |
| ------------- | ---------------------------- | --------------------------------------------------------------- |
| `root`        | `md3e-SearchBar-root`        | Rounded SearchBar surface and pointer-to-input focus delegation |
| `input`       | `md3e-SearchBar-input`       | Actual Base UI Input searchbox                                  |
| `leading`     | `md3e-SearchBar-leading`     | Leading adornment wrapper; absent for leading={null}            |
| `trailing`    | `md3e-SearchBar-trailing`    | Trailing adornment wrapper when content is present              |
| `clearButton` | `md3e-SearchBar-clearButton` | Actual clear IconButton native root when clearable              |
| `disabled`    | `md3e-SearchBar-disabled`    | Root while the `disabled` prop is true                          |
| `fullWidth`   | `md3e-SearchBar-fullWidth`   | Root while the `fullWidth` prop is true                         |

Export: `searchBarTokens`.

| Key                      | CSS custom property                              | Target, state or fallback                                                                   |
| ------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `containerWidth`         | `--md-comp-search-bar-container-width`           | `360px`; `fullWidth` intentionally selects `100%`                                           |
| `containerMaxWidth`      | `--md-comp-search-bar-container-max-width`       | `min(100%, 720px)` on the root                                                              |
| `containerHeight`        | `--md-comp-search-bar-container-height`          | `56px`; shared with Search header geometry                                                  |
| `containerPadding`       | `--md-comp-search-bar-container-padding`         | `4px` root padding                                                                          |
| `contentGap`             | `--md-comp-search-bar-content-gap`               | `4px` between native parts                                                                  |
| `containerShape`         | `--md-comp-search-bar-container-shape`           | System `corner-full`, then `9999px`                                                         |
| `containerColor`         | `--md-comp-search-bar-container-color`           | Private composed Search/AppBar color, then system `surface-container-high`                  |
| `hoverContainerColor`    | `--md-comp-search-bar-hover-container-color`     | Existing 8% onSurface mix over the effective container color; enabled, unfocused hover only |
| `contentColor`           | `--md-comp-search-bar-content-color`             | System `on-surface`; inherited by the native input                                          |
| `focusColor`             | `--md-comp-search-bar-focus-color`               | System `secondary`; native and retained focus                                               |
| `focusWidth`             | `--md-comp-search-bar-focus-width`               | `2px` inset focus frame and forced-color outline                                            |
| `disabledOpacity`        | `--md-comp-search-bar-disabled-opacity`          | `0.38` on disabled roots                                                                    |
| `inputPaddingInline`     | `--md-comp-search-bar-input-padding-inline`      | `4px` native input inline padding                                                           |
| `inputEdgePaddingInline` | `--md-comp-search-bar-input-edge-padding-inline` | `12px` where the native input is the first/last child                                       |
| `placeholderColor`       | `--md-comp-search-bar-placeholder-color`         | System `on-surface-variant`                                                                 |
| `leadingWidth`           | `--md-comp-search-bar-leading-width`             | `48px` leading wrapper minimum inline size                                                  |
| `leadingHeight`          | `--md-comp-search-bar-leading-height`            | `48px` leading wrapper block size                                                           |
| `leadingColor`           | `--md-comp-search-bar-leading-color`             | Private composed leading color, then system `on-surface`                                    |
| `trailingColor`          | `--md-comp-search-bar-trailing-color`            | System `on-surface-variant` on the trailing wrapper                                         |
| `iconSize`               | `--md-comp-search-bar-icon-size`                 | `24px` for a direct leading SVG                                                             |
| `fontFamily`             | `--md-comp-search-bar-font-family`               | System bodyLarge font family                                                                |
| `fontSize`               | `--md-comp-search-bar-font-size`                 | System bodyLarge font size                                                                  |
| `lineHeight`             | `--md-comp-search-bar-line-height`               | System bodyLarge line height                                                                |
| `fontWeight`             | `--md-comp-search-bar-font-weight`               | System bodyLarge font weight                                                                |
| `letterSpacing`          | `--md-comp-search-bar-letter-spacing`            | System bodyLarge tracking                                                                   |

<!-- customization-contract:end -->
