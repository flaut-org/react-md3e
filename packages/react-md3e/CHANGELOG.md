# @flaut-travel/react-md3e

## 1.0.0-beta.6

### Patch Changes

- 89283e9: Keep menu dismissal reasons, tab and panel IDs, and grouped submit buttons consistent with native interactions.
  CalendarDay slot types now reflect the existing non-submitting button behavior.

  Restore press feedback, connected button shapes, and size-specific group spacing. Keep disabled controls quiet,
  vertical dividers inside their rows, and the floating toolbar stable during FAB motion. Correct bottom sheet corners
  and high-contrast handles, loading colors, and the minimum visible mark for positive progress.

## 1.0.0-beta.5

### Patch Changes

- b8d0983: Reduce per-frame style work when sheets and navigation drawers slide and Slider value labels change size. Built-in springs keep their existing durations and motion bounds.

  Calendar pages now slide without repositioning the grids on every frame. Menu and Autocomplete limit style updates to the rows that unfold. Search and pinned AppBar skip redundant work during scrolling.

## 1.0.0-beta.4

### Patch Changes

- 9815a93: Keep the full query selected when the mouse moves slightly during a click that focuses Autocomplete with `selectOnFocus`. Dragging across the text still selects a range.
- 67391af: Use a more pronounced spring when docked Search opens. If scrolling moves the bar during dismissal, return to the bar immediately instead of leaving the input floating over the page.

  Keep full-screen Search within the bar and viewport bounds during transitions. Opening Search no longer shifts the bar in a flex or grid layout.

## 1.0.0-beta.3

### Patch Changes

- 1df5f3a: Keep navigation and actions reachable when an enlarged title wraps as a flexible AppBar collapses.
- 9d09a3f: Keep keyboard focus in Calendar after selecting a month or year in the final view. You can move to another choice with the arrow keys without tabbing back into the calendar.
- 9ac91f0: Keep dates readable when selection changes in CalendarDay, Calendar, and RangeCalendar.
  The day number and circle now change color together.
- 1b2843b: Calendar and RangeCalendar no longer replay a completed month change when you turn off reduced motion or set `reduceAnimations` to `false`.
- d1d5a34: Keep `MenuSubmenu` closed when `onOpenChange` calls `preventDefault()` on a hover event that requests opening twice.
- 6646680: Draw the Checkbox checkmark from left to right as the box fills. Show the complete mark immediately
  on initial render, with reduced motion, or in forced colors.
- 545f359: Give Chip buttons separate 48×48px hit targets by default. Chips with both a primary and a remove
  button now need at least 96px of width. The chip stays 32px high.
- cab3bb3: Keep LoadingIndicator and circular ProgressIndicator square when a percentage sets their size in a rectangular container.
- cb8de74: Keep two-letter Avatar initials on one line and within the mask when the root font size increases, including in ListItem.
- 7e098db: Fix connected ButtonGroup corners snapping during selection changes. The default pill radius now follows each button's height, so the previous button returns to its resting shape without flashing square.
- 62394d3: Keep button labels and icons inside their actions when space is limited or users enlarge text. Buttons can grow taller to fit wrapped labels.
- 149d405: Preserve date and date range edits, validation errors, and submitted values when a form reset is canceled.
- e65548b: Keep long NavigationDrawer labels on one line with an ellipsis. The accessible name still includes the full label.
- 27d5121: Keep FabMenu actions aligned with the toggle as they open and close, so the reveal no longer pushes labels past the viewport edge.
- 56f7996: Keep the first and last lines of wrapped FabMenuItem labels visible inside the rounded corners at enlarged text sizes.
- 6635b67: Keep text icons centered in Fab buttons when users enlarge the page text.
- fe8b327: Fix a stale tab stop in selectable lists. After you click an option, Tab no longer returns to the previous selection.
- c4133fd: Keep arrow navigation and popup placement in sync when an ancestor's HTML `dir` changes.
  Tabs and ChipSet follow the new direction without losing selection. SideSheet opens at the correct logical edge.
- 1f73229: Wrap long words in MenuGroup and MenuRadioGroup captions so narrow menus don't scroll sideways.
- 691da84: Keep keyboard focus visible in menus after pointer use in Firefox. Use the row text color for the focus ring on checked, selected, and vibrant items.
- 7e9e601: Keep keyboard focus in Menu when `onClose` or `onOpenChange` returns `false` for an outside press.
  The same press no longer requests dismissal twice.
- 6b2eda2: Keep menu labels and descriptions readable when enlarged shortcuts no longer fit beside them.
- 9e561cf: Limit the default width of modal BottomSheet panels to 640px. Custom widths still take precedence.
- a0ee5dc: Respect the native `hidden` attribute on styled controls, containers, and field slots. Hidden elements no longer occupy space or expose interactive children to keyboard and pointer input.
- ea332c6: Keep headings and actions reachable in Dialog and modal BottomSheet when enlarged text or a short viewport leaves too little room for the body.
- 4781062: Resolve portal container callbacks after sibling refs attach and on each opening so overlays inherit the current host's theme.
- 7a881a0: Return keyboard focus to the checked radio when you re-enter a RadioGroup after visiting a read-only option.
- 4720c4e: Make the entire destination row clickable and tappable in expanded navigation rails, regardless of the indicator width.
- 796782f: Keep the Search query editable in WebKit while the view closes after Escape. Typing, Enter, or ArrowDown reopens the view without submitting the form.
- cd7a8ef: Keep edited Search and SearchBar queries when a native reset listener or React `onReset` cancels a form reset.
- 9c04a08: Keep BottomSheet and SideSheet against the screen edge when you reverse a swipe past its starting point.
- 393f0b3: Keep rich Tooltip descriptions and actions reachable in short viewports. Scrolling reveals the actions without blocking clicks on the trigger.
- 5b404b6: Skeleton now hides plain text and numbers and reserves the full height of wrapped content.
- cd1d535: Keep enlarged Snackbar messages and actions reachable in short viewports. Actions wrap below
  the message, and the notification scrolls when its content exceeds the available height.
- cc8f967: Keep Snackbar open while you hover over it or focus an action, even when the app changes the timeout or window blur setting.
- 948e01a: Shift+Tab now closes the entire menu tree from a submenu and returns focus to the root trigger by default.
- c41a55b: Keep Switch from toggling when you release the pointer after losing focus during a drag.
- c634e0a: TextField now gives error messages `role="alert"` without moving focus. Set `role` or `aria-live` on the `formHelperText` slot to override this behavior.
- 6e3c62b: Keep TextField and DateField labels clear of text prefixes in both writing directions.
- f7f3d41: Vertical floating toolbars now scroll within short panes to keep focused actions visible.

## 1.0.0-beta.2

### Patch Changes

- f2bb046: Fix linear ProgressIndicator painting in WebKit. Wavy fills retain their moving crests and both
  indeterminate passes leave transparent gaps in the track, without a client-side rendering workaround.
- d06eb52: Restore button roles, Enter and Space activation, and disabled behavior for Button and NavigationItem when a custom component forwards its props and ref to a non-button element. Button now also respects the native hidden attribute. Native buttons and links retain their browser behavior.
- c8cadf3: Restore button semantics and Enter/Space activation for non-native Collapsible triggers, including components that forward props and refs. Keep disabled triggers out of the Tab order and preserve native button form behavior.
- f4e4fa4: Make overflowing DialogContent keyboard scrollable in paper and full-screen dialogs without adding a Tab stop to short content or overriding an explicit tabIndex.
- 4704090: Keep supplementary text inputs in ListItem keyboard navigation while preserving native editing keys and the action list's single Tab stop.
- c00d8e9: Update Base UI to 1.10.0 so tapping a focused input in a BottomSheet reopens the software
  keyboard after it was dismissed using the iOS 27 keyboard controls.
- a1ba2be: Restore uncontrolled Checkbox, RadioGroup and Autocomplete defaults on native form reset. Keep visible selections, keyboard entry and submitted values in sync without overriding controlled values or firing change callbacks.
- 2cc75c5: Make Checkbox, Switch, Radio, RadioGroup, Slider and Search respect disabled fieldsets, including dynamic changes, nested fieldsets and the first-legend exception. A disabled Search source no longer exposes an editable query in its portal.
- 98ff08e: Keep both ends of an overflowing NavigationBar reachable by scrolling and keyboard focus in LTR and RTL. Inline destinations stay centered when they fit.
- 239dfc0: Animate both Accordion gutters in WebKit so expanding or collapsing a panel in a group no longer
  makes the header jump. The existing spacing, motion tokens and reduced-motion behavior are unchanged.
- d009b42: Fix BottomSheet and SideSheet disappearing immediately after a dismissal swipe. Modal sheets now
  slide from the release position to the screen edge unless reduced motion is enabled.
- db0bc21: Keep filter chips at their selected width so toggling a checkmark no longer shifts neighboring chips
  between rows. An iconless filter now centers its unselected label in the reserved space.

## 1.0.0-beta.1

### Patch Changes

- 92f1134: Fix circular indeterminate progress animation: synchronize flat arc endpoints with monotonic winding, hide its remaining track, and restore the separate slower wavy choreography. Preserve CSS-only animation, native slots, and static reduced-motion indicators.

  Synchronize track visibility in slot owner state, the root data marker, and the trackHidden class while retaining the mounted track slot.

- 5c2f254: Reset native Snackbar message heading typography and margins so supporting text uses the active BodyMedium scale and short messages retain their intended compact surface.
- b07bbc7: Stop closed Dialog backdrops intercepting pointer input during the paper's exit animation, preserving native motion and immediate reopening.
- bb90f32: Render a scrim for each nested Dialog and retain editing focus when an outside close request is vetoed.
- 56bbb5d: Promote the upcoming release to beta for consumer testing.

## 1.0.0-alpha.7

### Minor Changes

- b204a6b: Add the server-compatible Timeline family with seven composable parts, four positions, item position
  overrides, opposite content, filled/outlined colored markers, native root props and polymorphic roots.
  Export the family and its class/token/slot contracts from the root and /timeline, with automatic
  build-time CSS loading. Use Material 3 typography/colors; MUI System sx/theme overrides and MD2
  typography aliases are intentionally outside compatibility.
- 7ca95f6: Add Accordion, AccordionSummary, AccordionDetails and AccordionActions with MUI-style composition,
  controlled/default expansion and event-first change callbacks, accessible Base UI disclosure,
  mounted/unmounted panel lifecycle, extracted Material-themed motion, native slots, stable classes
  and inheritable design tokens. Export the family and individual parts with automatic component CSS.

  Keep adjacent collapsed panels connected without internal shadow/divider bands, preserve outside
  group corners and independently rounded expanded panels, and limit header hover tint to collapsed
  panels. Verify inherited standard/expressive motion and system/component overrides.

  Expose the Accordion boxShadow token for ordinary and connected-surface elevation paint.
  Connect Summary to the shared full-header ripple surface and avoid a duplicate solid pressed layer.
  Fade shared-edge shadow/outline on accepted state changes using inherited effects timing, without
  waiting for content hiding or interrupting the outside elevation contour.

- 47cd8c5: Add server-compatible Breadcrumbs with Material You typography, colors and composed Button
  navigation/actions, decorative RTL-aware separators, wrapping or local horizontal scrolling, semantic slots
  and stable class/token customization. Export the component from the root and /breadcrumbs with
  automatic precompiled CSS loading.

### Patch Changes

- b204a6b: Keep TimelineDot circular around text and asymmetric icons while preserving their intrinsic
  dimensions, centering and padding. Preserve empty-dot size and existing customization tokens.
  Reserve the complete marker width in TimelineSeparator and preserve connector growth before and
  after the dot so large icons cannot overlap adjacent event content.

## 1.0.0-alpha.6

### Major Changes

- c4e3bae: Add the RSC-compatible InitColorSchemeScript bootstrap and an explicit inheriting ThemeProvider
  color scheme. Saved document preferences can take effect before hydration without a client theme
  provider, while independent nested system/light/dark scopes retain their existing behavior.

  BREAKING CHANGE: `ThemeProviderOwnerState.colorScheme` is now `ColorSchemeScope`, including `inherit`.
  Existing `slotProps.root` callbacks that assign this value to `ColorSchemePreference` need to use
  `ColorSchemeScope` for scope-local values/helper parameters, or explicitly narrow out `inherit` before
  using a stored preference. This affects the exported owner-state type even if a particular provider
  never uses `inherit`. `ColorSchemePreference` remains `light | dark | system`; inherited scopes are
  not silently mapped to `system`. See the callback migration in `docs/theming.md`.

  Keep nonce-related hydration diagnostics scoped to the nonced bootstrap script for supported early
  React 19 releases; unrelated and non-nonced configuration mismatches are not suppressed.

### Minor Changes

- 458768f: Expose stable semantic component class maps and component design-token maps for the public UI
  catalog. Put extracted library CSS in the `md3e` cascade layer so ordinary application classes can
  override component states without selector repetition or important declarations. Preserve automatic
  per-component CSS loading, native Node exports and RSC boundaries. Document reset/library/application
  layer ordering and shared floating-label/notch typography controls.

## 1.0.0-alpha.5

### Minor Changes

- 575650c: Add a server-compatible Link with native anchor navigation, theme-aware Material 3 typography and colors, underline modes, keyboard focus, polymorphic roots and explicit native slot props. Export Link from the package root and `/link` with automatic precompiled CSS and a compatibility stylesheet entry.

### Patch Changes

- a89caaa: Balance Autocomplete clear and popup actions with 40px painted state layers inside separate 48px
  interaction targets. Use the local onSurfaceVariant foreground for subtle hover feedback and align
  the trailing inset with the vertical insets, including RTL layouts.

  Deduplicate the existing TextField label spring timing in compiled CSS while preserving all
  transition properties, theme inheritance and reduced-motion behavior.

- 7f3e17d: Preserve Popover's themed entry and exit transitions for keyboard activation, Escape and focus-out dismissal instead of instantly hiding the panel.
- dab2afd: Keep Autocomplete option focus frames exclusive to keyboard navigation and automatic highlighting.
  Pointer hover retains its state layer without moving the keyboard active descendant, and clicking
  still selects the hovered option.
- 3dd2688: Keep AppBar colors synchronized with theme changes without a delayed background
  transition or a return to the previous scheme. Preserve the themed effects
  transition between resting and scrolled surfaces.

## 1.0.0-alpha.4

### Major Changes

- 6bc53b3: Expose semantic slots and slotProps across the public component catalog, using shared server-safe
  slot prop resolution and React 19 ref composition. Slot names follow Material UI where the Material
  3 anatomy and Base UI behavior support them; component documentation records differences.

  Replace inherited native HTML props at the top level with explicit component-owned APIs. Pass native
  attributes, DOM events, className, style and ref through the corresponding slotProps entry. Preserve
  component state callbacks, CSS extraction, module boundaries and the existing Material 3 appearances.

  Fix reduced-motion radio indicator selector specificity and preserve callback-chosen checkbox menu
  item IDs through native slot composition.

  Preserve React element keys through registered native composition without reserved-prop warnings.

  Resolve DateField clear-icon callbacks once per rendered part and honor positional range-field
  labels, with explicit endpoint labels retaining precedence. Picker root slots now describe the
  entry scope; calendarRoot identifies the embedded calendar root.

  Preserve composed trigger identities, accessible names and disabled state, including FAB menus and
  collapsible panels. Honor new SplitButton popup-slot precedence and the nearest sheet direction
  when resolving logical anchors. Keep picker opening controls alongside custom input adornments.

  Keep modal sheets attached to their anchoring edge during spring motion and retain IconButton
  behavior and geometry when replacing their close roots. Preserve native hidden Surface composition
  and decorative TabList indicator accessibility. Reserve space for Slider value feedback and keep
  Calendar day targets at 48px within constrained layouts.

  Adapt picker calendar sizing and compact input fallback to week-number columns and Dialog gutters,
  preserving complete day targets and draft values across responsive layout changes.

  Prevent crowded floating Toolbar actions from painting over and intercepting each other; retain
  native scrolling, keyboard focus reveal and ToolbarOverflow measurement.

  Keep passive SplitButton composition functional across RSC boundaries through a private native
  trigger adapter, and remove unsupported aria-readonly from individual Radio roles while retaining
  read-only group behavior.

  Retain Autocomplete's owned indicator glyph when a compatible replacement introduces inner wrappers.
  Keep fullscreen picker surfaces at viewport width when week-number calendars are enabled.
  Retain horizontal docked range panels and popup collision gutters when applying week-number sizing.
  Preserve readable selected Button and ButtonGroupButton labels with the user's forced-color palette.
  Prevent autofocus from scrolling sheet positioning viewports and canceling their actual entry travel.

- 64fe7a8: Give ThemeProvider an explicit component API with slots.root and slotProps.root, backed by shared
  server-safe slot types and prop composition. Move native attributes, className, style, events and
  ref from the top level into slotProps.root. Export ThemeProviderSlots and ThemeProviderSlotProps
  from the root and theme-provider entries. Root replacements retain the CSS scope, generated token
  styles and component-owned theme attributes without adding hooks or a client boundary.

### Patch Changes

- 2f13c3d: Keep modal navigation drawers attached to their viewport edge throughout spring entry, exit and swipe settling, including RTL focus handoff, while preserving the selected motion scheme and reduced motion.

  Bound modal navigation rail swipe settling to the same anchoring edge while preserving expressive intrinsic-width animation.

- 2f13c3d: Keep long resting TextField labels within the field's text area so they cannot overlap trailing adornments,
  including DatePicker calendar icons in narrow RTL fields with enlarged typography.
  Preserve the wrapping multiple Autocomplete composition when using the shared field layout.

## 1.0.0-alpha.3

### Minor Changes

- b0ccf00: Add opt-in AppBar scroll behavior: pinned surfaces, exitUntilCollapsed flexible headers, and enterAlways quick return for all variants. Automatically detect the nearest scroll container or accept an explicit element/window target, preserve title/input DOM and native header refs, and use extracted theme springs for settling with reduced-motion support. Static AppBar stays server-compatible without a scroll controller. Mark the four app bar variants and scrolling support as implemented.
- efc2635: Automatically load extracted component and ThemeProvider CSS through static implementation imports.
  Root named imports and component subpaths retain CSS tree-shaking, shared assets and RSC boundaries.
  Keep explicit CSS exports for compatibility and add a CSS-free native Node export graph.
  Add a /theme-provider subpath for compositions that use only component subpaths.
  Next Webpack root imports require Next's optimizePackageImports setting for CSS pruning;
  fully qualified component subpaths work without that setting.
- dc6dda0: Add Material 3 Expressive Menu with standard/vibrant colors, action and link items, checkbox/radio selection, labeled groups, dividers and nested submenus. Include keyboard/typeahead navigation, controlled state and cancellation, theme-preserving portals, collision handling, reduced-motion/forced-color styles and an explicit `/menu/styles.css` entry.
- a7c19a3: Add Material 3 SegmentedButton and ButtonSegment with single/multiple selection, accessible radio/checkbox semantics, keyboard navigation, native form values and reset, selection indicators, RTL, disabled/read-only states, ripple and precompiled theme-aware styles. Export the components from the root and /segmented-button, with explicit /segmented-button/styles.css loading.
- a151b6f: Add Material 3 primary and secondary Tabs, TabList, Tab and TabPanel with fixed/scrollable rows, icons and badges, controlled/uncontrolled selection, accessible keyboard navigation, RTL, persistent panels and theme-driven standard/Expressive indicator motion. Export the family from the package root and `/tabs`, with explicit `/tabs/styles.css`.
- f941706: Add ListItem primary button/link actions, independent leading/trailing action slots, and controlled or uncontrolled nested expansion. Preserve static RSC rendering and existing selection modes; add action keyboard navigation, compiled state/ripple feedback, official List Expand color/shape tokens, and reduced-motion support.
- 6b59088: Add NavigationBar, NavigationRail, NavigationDrawer and their shared NavigationItem. Include baseline and flexible bars, baseline and expandable Expressive rails, standard/modal drawers and rails, controlled/uncontrolled destination selection, native links, focus and ripple feedback, RTL and reduced motion. Export separate JavaScript/type/CSS entries with server-compatible layouts and Base UI modal behavior.
- b1f67d7: Add SplitButton with four color styles, five sizes, connected shape transitions and the prescribed
  standard-motion chevron. Reuse Button and Menu for primary actions, dropdown content, keyboard/focus
  behavior and shared styling, with explicit `/split-button/styles.css` dependency loading.
- 9ca2855: Add Material 3 Expressive Toolbar and ToolbarOverflow with docked and floating layouts, standard/vibrant scoped component colors, horizontal/vertical floating placement, FAB composition, expansion, scroll behavior and accessible keyboard navigation. Include server-compatible layout, automatic CSS and public `/toolbar` and `/toolbar/styles.css` entries. Add optional local color tokens to Button, IconButton, Divider and Fab without changing their standalone defaults.
- a1ca12e: Add Fab, ExtendedFab and FabMenu/FabMenuItem with Material 3 Expressive sizes and color roles,
  native button/link support, lowered elevation, collapsible extended labels, and coordinated
  floating menu motion. Reuse Button and Menu for interaction, focus, keyboard navigation and ripple.
  Publish individual JavaScript/types and build-time CSS entries with their dependency closures.
- 7025993: Add Material 3 Slider with standard, centered and range variants, five Expressive sizes, horizontal/vertical layouts, stops, value indicators and optional inset icons. Include Base UI pointer/keyboard behavior, controlled/uncontrolled values, native form inputs, change vetoes, RTL, reduced motion and forced colors. Export Slider and its types from the root and /slider, with explicit /slider/styles.css loading.
- dc6dda0: Add Menu layout="grouped" with separate MenuGroup/RadioGroup surfaces and transparent gaps. Preserve text/icon size while menu surfaces unfold, retain leading icons on visually selected command items, and provide grouped examples with keyboard, RTL and reduced-motion coverage.
- 3962922: Add a server-compatible Material Badge with small notification dots and large count/status labels,
  RTL icon placement, error/onError theme colors, count limits and Unicode-aware label truncation.
  Support controlled visibility with theme spring transitions, reduced motion, forced colors, native
  span refs and badge slot props. Export Badge from the package root and /badge with a separate
  /badge/styles.css entry.
- 79790ba: Add public Material 3 Chip and ChipSet components with assist, filter, input and suggestion types,
  outlined/elevated states, optional Expressive selection shapes, accessible keyboard navigation,
  selection and removal. Passive input chips remain server-compatible and component CSS loads
  automatically through root or subpath imports. Autocomplete now uses the shared input Chip instead
  of its private chip styling while preserving Combobox behavior.
- 9ddca1a: Add a Material Switch composed with Base UI, with controlled/uncontrolled state, native form
  integration, keyboard and pointer activation, RTL-aware dragging, optional handle icons, and
  disabled/read-only states. Use extracted CSS for Material state colors, handle sizing, ripple,
  standard/Expressive spring transitions, reduced motion and forced colors. Export Switch from the
  package root and /switch with a separate /switch/styles.css entry.
- 6184ffe: Add Material plain/rich Tooltip variants with React content, named nonmodal rich actions, headline/action slots,
  persistent activation, long press input, optional carets and explicit anchor spacing. Preserve existing plain
  Tooltip APIs and add disableInteractive as an alias. Correct empty controlled content and apply Material tokens,
  shared spring motion, viewport-aware layout and focus-safe dismissal.
- b0ccf00: Add the Material 3 Expressive search AppBar variant, composing the existing Search for query input and docked/full-screen results. Support inside/outside actions, centered text, RTL and scrolled container colors while preserving AppBar's server boundary. Include Search dependencies in the AppBar CSS entry.

  Remove the unsupported aria-expanded attribute from Search's searchbox; retain its dialog relationship through aria-haspopup and aria-controls.

- 8869310: Add localized section masks to date and range fields, with automatic digit advancement, section selection,
  deletion and clipboard editing while preserving Temporal validation. Keep empty labels stationary when
  calendar buttons receive focus and keep calendar height stable across year/month/day transitions.

  Add Popover's optional collisionStrategy="shift" and use it to keep docked calendar grids fully visible,
  including inside dialogs. Fall back to modal/input presentation when the viewport cannot fit a complete
  calendar. Render range preview dashes continuously across each week without cell-boundary seams.

- 8869310: Add Temporal-based DateField, DateRangeField, DatePicker and DateRangePicker, including localized
  numeric entry, shared validation, native ISO form values, docked/responsive/modal presentation,
  range input layouts, confirmation/cancellation and accessible keyboard/focus behavior. Reuse
  Calendar, RangeCalendar, TextField, Popover and Dialog with extracted, automatically loaded CSS.
  Share month/year availability predicates with RangeCalendar without changing existing date values
  or Calendar callback contracts.

### Patch Changes

- Include the navigation drawer/rail edge anchoring and long TextField label layout corrections
  already present when the alpha.3 release PR was merged. Keep modal navigation attached to its
  viewport edge during entry, exit and swipe settling, including RTL focus handoff. Bound long
  resting labels to the field text area without overlapping trailing adornments, while preserving
  wrapping multiple Autocomplete composition. The two pending changesets remain tracked for alpha.4.

- a1ca12e: Center text and font icons within ExtendedFab's leading icon area and apply the size-specific
  icon font size, keeping collapsed icons centered with equal insets in LTR and RTL.
- 79790ba: Correct Input Chip removal to use a 24px circular icon-button state layer, ripple and focus surface
  around its 18px close icon while preserving the larger invisible touch target. Keep text clear of
  the hover surface in LTR and RTL, highlight the whole chip for primary actions, and preserve
  Autocomplete removal and focus behavior. Align text-only assist/filter/suggestion padding with
  current MD3 measurements and identify input chip examples consistently.
- b0ccf00: Keep the search header opaque while morphing from and back to its measured bar rectangle, animate suggestions/results separately, and retain the source handoff through the closing transition. Match the originating surface color and support bars wider than the docked view without stretching text. Pointer dismissal releases editing focus; keyboard dismissal restores focus and allows typing, paste, IME completion or Enter to reactivate search with the query preserved.
- f941706: Center leading and trailing List action controls and their state layers within their slots by distributing the existing inline padding equally, including RTL layouts. Preserve slot widths, primary text placement and independent control interactions.
- efc2635: Keep indeterminate linear progress properties registered after Webpack minifies zero units, preserving smooth flat and wavy segment interpolation.
- dc6dda0: Correct submenu highlight corners at menu and group edges by identifying the last menu item independently of portalling and focus-management nodes. Preserve checked and selected item shapes.
- a151b6f: Correct Tab keyboard focus to use a rounded inward frame, keep the selected indicator clear, and pulse once from 3px to 6px and back according to the supplied Material reference. Preserve fixed layout, reduced-motion support and forced-color visibility.
- b0ccf00: Keep the Search focus frame continuous when Escape restores keyboard focus. Animate Back/Search
  icon changes, centered query alignment and persistent trailing adornments before returning to the
  source bar, honoring reduced motion and retaining a single interactive adornment tree.
- b0ccf00: Synchronize Search text and icon-slot motion with one bounded 200ms transition. Prevent clipped
  text on expansion, repeated transition retargeting and incorrect centered alignment on dismissal.
  Allow pointer, keyboard and committed IME input to reactivate Search during its closing transition.
- 79b2746: Align Autocomplete with Expressive Menu surfaces, option typography, selection shapes and colors,
  and fast unfolding animations. Reuse shared Menu presentation and ripple while preserving combobox
  focus, filtering, selection, form submission and custom option rendering.
- 8869310: Share default breakpoint constants between theme generation and date picker media queries through
  a plain TypeScript module. Remove the generated picker media JSON dependency so source checks no
  longer require that build artifact. Existing breakpoint values and picker behavior are unchanged.
- dc6dda0: Use the fast spatial spring for Menu opening and closing, matching AndroidX's token assignment and
  making expansion more responsive while preserving text and icon dimensions.
- 7025993: Keep Slider handle-facing track corners unchanged at the bounds. Restore value indicators on repeated presses of an already-focused handle and play their CSS animation forward/backward from the handle-facing edge, preserving interrupted motion and reduced-motion behavior.
- 044ac69: Align standard and expressive shared spring durations and sampled curves with the pinned m3e web reference. Update the shared press ripple to use the same stationary blurred expansion, hold and immediate release fade, avoiding a duplicate solid pressed layer while preserving keyboard, touch-scroll, cancellation and static reduced-motion/disableRipple feedback.
- 6b59088: Keep collapsed NavigationRail labels centered under their icons regardless of navigation stylesheet load order. Match expanded content-sized navigation targets to their visible pills, so hovering or clicking unused row space does not activate a destination; retain full-width targets for the fullWidth indicator. Prevent focus from scrolling the clipped modal rail during its width reveal.

## 1.0.0-alpha.2

### Minor Changes

- 5599399: Add server-compatible LoadingIndicator and ProgressIndicator with CSS-only motion, accessible progress ranges, contained/uncontained morphing shapes, linear/circular flat and wavy tracks, themes, reduced motion and separate component CSS entries.

  Match LoadingIndicator to the recorded forward-only winding and morph choreography. Use two monotonic staggered passes for linear indeterminate progress, with synchronized transparent track gaps; keep theme spatial springs for circular indeterminate movement and reduced-motion support for both.

- fdd7558: Add configurable theme breakpoints with CSS variables and build-time media query helpers. Dialog supports xs/sm/md/lg/xl and false maxWidth values, inherits scoped width tokens through portals, and preserves its default MD3 width.
- 457bc1d: Add independent standard/expressive motion schemes with the six MD3 spring tokens, build-time CSS curves, themed component transitions, and reduced-motion support. Expressive is the default.

### Patch Changes

- be2372a: Add explicit per-component CSS exports and a separate theme stylesheet. Component CSS includes its shared dependencies while unused families, including Shape geometry, stay off routes that do not import them. Keep the full stylesheet as a compatibility opt-in and preserve CSS-free server-safe JavaScript exports.

## 1.0.0-alpha.1

### Major Changes

- f37998b: Introduce the Material 3 Expressive React library: themed components, build-time CSS,
  server-compatible presentation, accessible Base UI interactions, and typed public exports.

### Patch Changes

- 2adb779: Preserve controlled Autocomplete query updates made while its popup is closing instead of resetting them to the previous selection after the animation.
