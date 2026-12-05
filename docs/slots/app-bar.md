# AppBar slots

Reviewed 2026-12-03 against the official [MUI AppBar API](https://mui.com/material-ui/api/app-bar/)
(current page v9.6.0) and [MUI structure guidance](https://mui.com/material-ui/customization/overriding-component-structure/).
MUI AppBar documents its root styling rule but no formal slots table. `root` follows the shared
structural convention; four existing content wrappers below are explicit MD3 extensions. No MUI
implementation was copied. The API's linked [versioned source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AppBar/AppBar.js)
and corresponding declaration URL were attempted but unavailable through the browsing tool; source
inspection is not claimed. Existing MD3/AndroidX references remain in [AppBar](../components/app-bar.md).

| Slot             | Default  | Target                                                                         |
| ---------------- | -------- | ------------------------------------------------------------------------------ |
| `root`           | `header` | Actual app-bar surface, native attributes, class/style, generic events and ref |
| `navigationIcon` | `div`    | Existing wrapper around the supplied navigation control                        |
| `actions`        | `div`    | Existing wrapper around the supplied action controls                           |
| `title`          | `div`    | Existing title wrapper when title content is rendered                          |
| `subtitle`       | `div`    | Existing subtitle wrapper when a subtitle is rendered                          |

The positioning/scroll frame, content and row wrappers, shared label container and search container
are styling-only parts, not replaceable slots. `root` always targets the actual header inside its existing positioning frame. Slot
configuration adds no wrappers. Navigation/action slots decorate their wrapper; configure the
interactive child itself through that child's own API. Title/subtitle slots do not replace their
content, and title appearance does not automatically create a heading role.

```tsx
<AppBar
  title="Library"
  subtitle="Saved items"
  variant="mediumFlexible"
  slots={{ title: 'h1' }}
  slotProps={{
    root: { id: 'application-header', dir: 'rtl', className: 'header' },
    title: { style: { margin: 0 } },
    actions: ({ variant }) => ({ 'data-layout': variant }),
  }}
/>
```

Own props are `title`, `subtitle`, `navigationIcon`, `actions`, `children`, `variant`, `position`,
`titleAlign`, `scrolled`, `scrollBehavior`, `scrollTarget`, `slots` and `slotProps`. There is no
native top-level inheritance. Move former `id`, `dir`, native ARIA/data attributes, `className`,
`style`, DOM events and `ref` to `slotProps.root`. A native header tooltip string is
`slotProps.root.title`; the own `title` remains rendered content.

Every part supports a static object or an `AppBarOwnerState` callback. State contains the supplied
own content/scroll configuration with resolved `variant` (`small`), `position` (`fixed`),
`titleAlign` (`start`), `scrollBehavior` (`none`) and derived `hasSubtitle`. The optional `scrolled`
keeps the explicit override (`undefined` when automatic); it is not live scroll position. The
private client scroll controller updates DOM geometry/data without rerendering this server-compatible
layout. Slot callbacks therefore do not observe DOM-derived collapse/hidden/scrolled progress.
Callbacks resolve once per rendered part per render; unused title/subtitle parts do not resolve
when `children` supplies content or the search variant renders its child directly.

Classes/styles merge with extracted defaults. Slot refs target each actual native part and preserve
React 19 cleanup. Stable structural classes and root variant/position/alignment/scroll
configuration remain owned by AppBar. Compatibility `data-md3-app-bar-*` markers remain present. Required default geometry and scroll measurements rely on
these relationships; replacing a part must forward its native props, ref and children to one actual
HTMLElement and preserve valid HTML/layout. Broad replacement `ElementType` matches MUI's general
pattern; props/refs stay typed to each default element and do not infer custom required props.
Registered own-prop-only library replacements receive native decorations through the shared bridge.

The default remains an RSC-compatible native header layout with no hooks or client directive.
Opt-in automatic scrolling retains the existing private client marker and subscriptions. Event
handlers, callback refs and function-valued configuration must obey React server/client serialization.
No runtime styling, theme provider, MUI palette mapping, MD2 aliases, Paper API, `sx` or transition
slot is introduced. Replacement components can intentionally alter styling and must maintain the
layout/forwarding they need; identical MUI DOM is not promised.

Focused source type checks and five SSR/composition tests are recorded in
`test-results/ui-review/all-slots-2026-12-02/app-bar/`. Source smoke uses class-name stubs solely to
verify rendering/composition; it does not establish CSS extraction or visual correctness. Final
built package/RSC/hydration, browser input, responsive/RTL geometry, normal/reduced scroll motion,
viewed images and independent QA remain UNVERIFIED until parent integration.

<!-- customization-contract:start -->

## CSS customization

Import `appBarClasses`, `AppBarClassKey`, `appBarTokens` and `AppBarTokenKey` from
`@flaut-travel/react-md3e/app-bar` or the package root. Classes are readonly literal identifiers;
all library declarations belong to the `md3e` layer. See the [customization contract](../customization.md)
for reset/library/app layer ordering and native slot styles.

### Native parts

Every listed part retains its existing private extracted class and compatibility data markers. The
styling-only parts below add no wrappers or replacement slots. Slot configuration and native refs
still address the same five existing replaceable elements.

| Key              | Stable class                 | Actual target                                                                |
| ---------------- | ---------------------------- | ---------------------------------------------------------------------------- |
| `root`           | `md3e-AppBar-root`           | Native header surface inside the positioning frame; `slotProps.root` target. |
| `navigationIcon` | `md3e-AppBar-navigationIcon` | Wrapper around the supplied navigation control.                              |
| `actions`        | `md3e-AppBar-actions`        | Wrapper around supplied action controls.                                     |
| `title`          | `md3e-AppBar-title`          | Rendered title slot, including native/replacement heading elements.          |
| `subtitle`       | `md3e-AppBar-subtitle`       | Rendered subtitle slot; absent for search/custom children.                   |
| `scrollFrame`    | `md3e-AppBar-scrollFrame`    | Existing outer positioning/scroll-reservation frame.                         |
| `content`        | `md3e-AppBar-content`        | Existing header content wrapper.                                             |
| `row`            | `md3e-AppBar-row`            | Existing leading/title-or-search/actions grid.                               |
| `label`          | `md3e-AppBar-label`          | Single title/subtitle/custom-content wrapper; absent for search.             |
| `search`         | `md3e-AppBar-search`         | Search-variant persistent-field wrapper; absent for title variants.          |

### Render-known state classes

State values use `md3e-AppBar-<key>` with the exact keys below. Variant, alignment and subtitle
classes target the native header only. Position and scroll-behavior classes target both the native
header and its frame. Search alignment is also applied to its persistent-field wrapper. All are
computed from existing props, with no additional state or observers.

| Keys                                                                                        | Condition                                                                                     |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `small`, `searchVariant`, `mediumFlexible`, `largeFlexible`                                 | Exactly one corresponding `variant`; `searchVariant` avoids colliding with the `search` part. |
| `positionFixed`, `positionAbsolute`, `positionSticky`, `positionStatic`, `positionRelative` | Exactly one corresponding `position`.                                                         |
| `titleAlignStart`, `titleAlignCenter`                                                       | Exactly one corresponding `titleAlign`.                                                       |
| `hasSubtitle`                                                                               | The ordinary title/subtitle composition actually renders a subtitle.                          |
| `scrollNone`, `scrollPinned`, `scrollEnterAlways`, `scrollExitUntilCollapsed`               | Exactly one resolved `scrollBehavior`.                                                        |

Automatic scrolled/collapsed/hidden/settling/measurement states stay in the existing private DOM
controller and CSS inputs. They are deliberately not stale render-time class copies. The controlled
`scrolled` prop still changes the same surface state, with its existing compatibility attribute.

### Component tokens

Each value is `--md-comp-app-bar-` followed by the suffix in the table. Declare tokens on the native
root or a physical ancestor; they are never reset on descendants. The outer positioning frame is not
a descendant of the native root: `zIndex` must be placed on a common ancestor to affect automatic
scroll positioning as well as the header. Portaled Search content does not inherit from the header.
AppBar adjusts only the persistent Search field, not the results view.

Variant-specific heights fall back to the general `containerHeight` and then the exact per-variant
default. Subtitle-specific heights additionally fall back to the corresponding non-subtitle variant
height. General typography applies to both expanded and compact labels; each property otherwise
uses the original role for its variant, including during scroll interpolation. Dimensions need CSS
units; weights and `zIndex` are unitless. Token overrides do not manufacture new scroll observations.

| Keys                                                                                                          | Suffixes                                                                                                                | Default / effect                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerHeight`                                                                                             | `container-height`                                                                                                      | 64px compact/search minimum and top-row minimum; general fallback for flexible variants.                                                                |
| `mediumContainerHeight`, `largeContainerHeight`                                                               | `medium-container-height`, `large-container-height`                                                                     | 112px / 120px flexible minimum.                                                                                                                         |
| `mediumWithSubtitleContainerHeight`, `largeWithSubtitleContainerHeight`                                       | `medium-with-subtitle-container-height`, `large-with-subtitle-container-height`                                         | 136px / 152px flexible-with-subtitle minimum.                                                                                                           |
| `expandedLabelPaddingInline`                                                                                  | `expanded-label-padding-inline`                                                                                         | 16px expanded label inset, coupled to its interpolated scroll placement.                                                                                |
| `expandedLabelPaddingBlockEnd`                                                                                | `expanded-label-padding-block-end`                                                                                      | 12px expanded label bottom inset.                                                                                                                       |
| `mediumWithSubtitleLabelPaddingBlockEnd`, `largeWithSubtitleLabelPaddingBlockEnd`                             | `medium-with-subtitle-label-padding-block-end`, `large-with-subtitle-label-padding-block-end`                           | 16px / 20px, then general expanded bottom inset when explicitly supplied.                                                                               |
| `containerShape`, `zIndex`                                                                                    | `container-shape`, `z-index`                                                                                            | 0 radius / 1100 positioned stacking.                                                                                                                    |
| `containerColor`, `scrolledContainerColor`                                                                    | `container-color`, `scrolled-container-color`                                                                           | surface / surfaceContainer; scrolled falls back to an explicit general color. Same current-theme numeric scroll blend; no background-color scheme fade. |
| `contentColor`, `titleColor`                                                                                  | `content-color`, `title-color`                                                                                          | onSurface / inherited color.                                                                                                                            |
| `navigationIconColor`, `searchNavigationIconColor`                                                            | `navigation-icon-color`, `search-navigation-icon-color`                                                                 | onSurface / onSurfaceVariant. Search-specific falls back to an explicit general navigation color; icon-button adaptation uses the same effective color. |
| `actionsColor`, `subtitleColor`                                                                               | `actions-color`, `subtitle-color`                                                                                       | onSurfaceVariant.                                                                                                                                       |
| `scrolledElevation`                                                                                           | `scrolled-elevation`                                                                                                    | Existing level-2 two-part shadow; search remains flat.                                                                                                  |
| `searchContainerColor`, `scrolledSearchContainerColor`, `searchLeadingIconColor`                              | `search-container-color`, `scrolled-search-container-color`, `search-leading-icon-color`                                | surfaceContainer / surfaceContainerHighest / onSurfaceVariant; specific scrolled search color falls back to an explicit general search color.           |
| `titleFontFamily`, `titleFontSize`, `titleLineHeight`, `titleFontWeight`, `titleLetterSpacing`                | `title-font-family`, `title-font-size`, `title-line-height`, `title-font-weight`, `title-letter-spacing`                | titleLarge for small/compact, headlineMedium for mediumFlexible, displaySmall for largeFlexible.                                                        |
| `subtitleFontFamily`, `subtitleFontSize`, `subtitleLineHeight`, `subtitleFontWeight`, `subtitleLetterSpacing` | `subtitle-font-family`, `subtitle-font-size`, `subtitle-line-height`, `subtitle-font-weight`, `subtitle-letter-spacing` | labelMedium for small/compact, labelLarge for mediumFlexible, titleMedium for largeFlexible.                                                            |

Typography tokens participate in the existing scroll remeasurement signature so inherited token
changes preserve natural label geometry. No new runtime styling engine, wrapper, client boundary,
state subscription or observer is introduced.

```tsx
<AppBar
  title="Collection"
  subtitle="Saved items"
  variant="mediumFlexible"
  slotProps={{
    root: {
      className: 'collection-header',
      style: { [appBarTokens.titleFontSize]: '1.5rem' },
    },
    subtitle: { className: 'collection-subtitle' },
  }}
/>
```

```css
@layer reset, md3e, app;

@layer app {
  .collection-header {
    --md-comp-app-bar-container-color: #faf0ff;
    --md-comp-app-bar-subtitle-font-size: 0.875rem;
  }

  .collection-subtitle {
    letter-spacing: 0.02em;
  }
  .collection-header .md3e-AppBar-title {
    text-wrap: balance;
  }
}
```

Default geometry, reduced-motion/forced-colors/RTL behavior and theme-color synchronization must
remain unchanged. Focused source tests cannot establish extracted CSS, browser geometry, real refs,
RSC bundling or visual correctness; the parent integration run owns those checks.
<!-- customization-contract:end -->
