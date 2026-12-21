# Design and implementation sources

Use the [component catalog](../README.md#component-support) to find exact references, adaptations, and
verification limits. The initial reference inventory dates to 2026-11-14.
A live specification or a branch link can change. Record the URL, access date, and revision when adopting a value.

## Primary references

| Reference                                                                                                                                                                | Purpose                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| [Material 3 components](https://m3.material.io/components)                                                                                                               | Overview, specs, guidelines, and accessibility per component    |
| [Buttons specification](https://m3.material.io/components/buttons/specs)                                                                                                 | Example of concrete component appearance and state requirements |
| [Material 3 design tokens](https://m3.material.io/foundations/design-tokens/overview)                                                                                    | Reference/system/component token model                          |
| [Material motion](https://m3.material.io/styles/motion)                                                                                                                  | Expressive motion and token guidance                            |
| [Google Material 3 Figma kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit)                                                            | Visual variants, dimensions, and variables                      |
| [Material 3 in Compose](https://developer.android.com/develop/ui/compose/designsystems/material3)                                                                        | Official Material 3 Expressive implementation context           |
| [AndroidX Material3 tokens](https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens) | Implementation values to pin by commit when adopted             |
| [Material Color Utilities](https://github.com/material-foundation/material-color-utilities)                                                                              | Build-time color generation                                     |
| [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/)                                                                                                                | Browser keyboard and accessibility patterns                     |
| [Base UI](https://base-ui.com/react/overview/quick-start)                                                                                                                | Interaction and accessibility behavior                          |
| [MUI source](https://github.com/mui/material-ui)                                                                                                                         | Familiar API conventions and adaptable implementation patterns  |
| [Google Material Symbols](https://github.com/google/material-design-icons)                                                                                               | Official SVG assets, including the List expansion icon          |

The initial review did not inspect the Figma kit. Later reviews had different levels of access.
For example, the [motion audit](motion.md#sources-and-verification) inspected prototype transitions,
but could not verify playback. A page listing or a generated color scheme does not establish visual parity.

## Record provenance

For each design decision, cite the specification, pinned source file, or inspected Figma node.
Identify any differences between references and explain which values the web implementation uses.
For browser interaction, check native HTML and accessibility guidance as well as Android behavior.

For copied or adapted source, record the upstream path and commit. Preserve copyright and license notices
in the [distributed package](../packages/react-md3e/THIRD_PARTY_NOTICES.md). Examples include:

- [Shape](components/shape.md) uses AndroidX geometry. The [offline exporter](../scripts/shapes/README.md)
  documents its source revision, toolchain, and artifact checksums.
- [List](components/list.md) adapts the Google Material Icons `keyboard_arrow_down` SVG.
  The icon repository distinguishes official assets from third-party npm distributions.
- [ProgressIndicator](components/progress-indicator.md) adapts linear timing from MUI and circular timing
  from matraic/m3e. Neither implementation is a runtime dependency.
- [Spring sampling and ripple geometry](motion.md) adapt matraic/m3e.
  The [theme bundle](theming.md) includes Google's Material Color Utilities.

## Component references

The following guides explain where source values differ from the web implementation.

### Navigation and actions

- [Navigation](components/navigation.md) compares the rendered specifications with AndroidX
  `0fb269260ea4c1e7b27b58500699ab07cefdca83` and m3e `e8bf648be92ae30ca11f51645d4d9d0167730a5c`.
  The guide records the width measurements from Guidelines 27 and the Figma HTTP 403 response.
- [SplitButton](components/split-button.md) compares five AndroidX size token sets, version `18_0_18`,
  at `33b3d2d28722bf91670634ab0e707192330de497` with m3e `54bb59c2a8270dd6fde905b68761d3e968cad81a`.
  It documents optical offsets, standard-motion rotation, hit targets, and Menu composition.
- [Toolbar](components/toolbar.md) records Android Material Components v34.0.0 at
  `ca5b9e4ca22b23adc8f50e178f267793ac741ca4` and AndroidX defaults at `1b7fa70578d3045e52d699228a6c9e4d6490cb87`.
  The 2026-11-26 review inspected the rendered specification. Figma listed page `58295:22726`
  but rejected the detailed read because of the quota.

### Selection and input

- [Menu](components/menu.md) compares the November 2025 Expressive specifications with AndroidX
  `MenuTokens` v0_210 at `33b3d2d28722bf91670634ab0e707192330de497`.
  The guide records the Figma HTTP 403 response and the analysis of Guidelines 20 and 22.
- [Autocomplete](components/autocomplete.md) shares the Menu presentation, not its focus behavior.
  The m3e Menu and Autocomplete references at `54bb59c2a8270dd6fde905b68761d3e968cad81a` cover
  panel corners, `labelLarge` typography, tertiary selection, and leading checkmarks.
- [Slider](components/slider.md) and [SegmentedButton](components/segmented-button.md) use AndroidX
  `009564af4f3f92df06e213711cb5327ceabc4e47`, token versions `v2_3_5` and `v0_162` respectively.
  Their m3e references are `f5bf147ce86c68ee7f8aec15767042a907028a22` and
  `aa2f9ad252c06301e8874d3188d486464e8cc170`. Both guides identify limits on Figma access.
- [Search](components/search.md) compares the Expressive contained-search specifications with m3e
  `ea07174df53e40e723431fa7df2fa5d0e3a37ab1`. It adapts the motion without copying implementation code.
- [Calendar](components/calendar.md) uses AndroidX `DatePickerModalTokens` v0_210 and a full-width
  page transition. The [date picker references](components/date-pickers.md#references-and-evidence)
  cover date entry, overlays, and web adaptations using `Temporal` and `Intl`.

### Typography and web adaptations

[Typography](components/typography.md) uses the numerical metrics from AndroidX `TypeScaleTokens` v0_103
at `160825094a81825468a95b115bfb1b541e549856` for the emphasized roles.
[Timeline](components/timeline.md) adapts the MUI composition API to Material 3 roles.
It has no separate Material component specification. The guide records the MUI API versions and access limits.

### Homepage components

The 2026-11-16 audit used the rendered specifications for [Divider](https://m3.material.io/components/divider/specs),
[Tooltip](https://m3.material.io/components/tooltips/specs),
[Button groups](https://m3.material.io/components/button-groups/specs),
[Bottom sheets](https://m3.material.io/components/bottom-sheets/specs),
[Side sheets](https://m3.material.io/components/side-sheets/specs) and
[Snackbar](https://m3.material.io/components/snackbar/specs).
The pages have no pinned revision. The audit checked Drawer, Tooltip, ToggleGroup, Toggle, Collapsible,
and Toast against Base UI 1.9.0 without copying implementation code.
The [package manifest](../packages/react-md3e/package.json) records the current dependency.

The 2026-11-26 [Tooltip audit](components/tooltip.md) adds AndroidX `Tooltip.kt`, `PlainTooltipTokens`,
and `RichTooltipTokens` at `009564af4f3f92df06e213711cb5327ceabc4e47`, plus WAI-ARIA and MUI references.
The guide records outstanding Figma and assistive technology checks.

[Skeleton](components/skeleton.md) and [Collapsible](components/collapsible.md) are web utilities.
[Button](components/button.md) uses a circular loading visual distinct from the standalone
[LoadingIndicator](components/loading-indicator.md).

## Documentation site

The desktop home and Button layouts follow the [Stitch project](https://stitch.google.com/projects/1631036908458428029)
reviewed on 2026-12-21. The site uses real component dimensions, a responsive drawer, and a mobile table of contents.
Example code follows the public API rather than the static mockups.

The [Material Symbols Rounded subset](../apps/docs/app/symbols.woff2) uses the Google Fonts
[icon subset API](https://developers.google.com/fonts/docs/material_symbols), revision v392,
under [Apache 2.0](../apps/docs/public/material-symbols-license.txt).
To add an icon, extend the alphabetical `icon_names` list in the [font request](https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:FILL@0..1&icon_names=accessibility_new,account_tree,add,arrow_back,arrow_forward,auto_awesome,bookmark,bookmark_added,calendar_today,cancel,chat,check,chevron_right,close,code,code_blocks,content_copy,contrast,css,dark_mode,dashboard_customize,delete,description,devices,dns,download,edit,error,expand_less,expand_more,favorite,flight_takeoff,format_bold,format_italic,format_underlined,home,inbox,keyboard_arrow_down,keyboard_return,light_mode,link,mail,map,menu,menu_book,motion_mode,new_releases,notifications,open_in_full,open_in_new,palette,restart_alt,rocket_launch,search,search_off,settings_brightness,star,text_fields,toc,tune,widgets&display=block)
and replace the WOFF2 with the file returned by that stylesheet. Check the rendered glyphs after the build.

## Google Design MCP

The [published reference](https://developers.google.com/design-mcp/reference/mcp) for
`https://design.googleapis.com/mcp` lists `generate_color_scheme`, `search_icons`, `icons_instructions`,
`search_fonts`, and `describe_font`. These tools cover colors, icons, and fonts.
Local checks need no MCP connection or credentials.
