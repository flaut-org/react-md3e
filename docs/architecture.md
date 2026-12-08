# Architecture

Status: Button, Fab, ExtendedFab, FabMenu/FabMenuItem, IconButton, AppBar, Toolbar/ToolbarOverflow, Dialog, List/ListItem, Checkbox, Switch, Slider, Radio/RadioGroup, Avatar, Badge, TextField, Autocomplete, Chip/ChipSet, Search/SearchBar, Popover, Menu, Surface, Shape, Card, Typography, Skeleton, Divider, Tooltip, Collapsible, ButtonGroup, SplitButton, SegmentedButton/ButtonSegment, Tabs/TabList/Tab/TabPanel, NavigationBar, NavigationRail, NavigationDrawer, NavigationItem, BottomSheet, SideSheet, Snackbar, and theme infrastructure implemented, 2026-11-26.

## Ownership and boundaries

Accordion owns AccordionSummary, AccordionDetails, AccordionActions and their disclosure context.
Base UI Collapsible owns interaction/measurement; the family adds MUI-style composition and an
event-first synthetic onChange callback, semantic heading/region, persistent-by-default content
and compiled expansion-panel presentation. Details/Actions remain passive RSC parts; only
Accordion/Summary and the private measured panel need client boundaries. Root and individual
subpath exports preserve automatic CSS and CSS-free native Node graphs. See [Accordion](components/accordion.md).

Timeline owns its public item/separator/dot/connector/content/opposite-content parts. Native ul/li
and CSS flex layout preserve source chronology; CSS handles inherited positions, alternation and
missing opposite columns in the rendered DOM. All seven parts remain RSC-compatible. Content
composes Typography; no context or interaction runtime is added. The family intentionally accepts
native root props alongside slots for MUI API compatibility. See [Timeline](components/timeline.md).

Component styling has a versioned semantic API: readonly class maps identify native parts and
prop-derived states; readonly component-token maps expose supported design controls. Private Linaria
classes remain implementation details. Extracted CSS consistently uses the `md3e` cascade layer,
with reset/library/application ordering independent of chunk arrival. Styling never adds client
boundaries, context or runtime rule generation. See [CSS customization](customization.md),
[the class reference](customization-classes.md), and [ADR 0006](decisions/0006-component-customization.md).

List/ListItem retain passive server wrappers and static rows. ActionListItem owns primary
button/link actions and Base UI Collapsible expansion; its private ActionListControl shares ripple
and compiled interaction styles. Independent action slots are siblings of the primary control.
The action-navigation hook registers DOM keyboard behavior through client rows, preserving a
CSS-only static List root and supporting nested/streamed lists. Selection retains its separate
ToggleGroup/Toggle listbox adapter. See [List](components/list.md) for API, exact expand-token
provenance and the inline-disclosure adaptation.

NavigationBar, NavigationRail and NavigationDrawer are passive server layout wrappers around shared
Navigation. Its native nav/items/header/footer composition is passed through NavigationSelection,
an interaction-only client boundary; selection survives modal portal unmounting. Navigation owns
navigation-panel/, the shared Base UI Drawer adapter, and its selection context. Public NavigationItem
lives at the top component level because all three families share it. It uses Base UI Button/native
links, the existing ripple and local keyboard reveal. Layout, intrinsic-width interpolation, indicator
and label motion stay in extracted CSS. Each family exports its CSS dependency closure. See
[Navigation](components/navigation.md) for API, exact sources, frame comparison and adaptations.

Tabs owns TabList, Tab/TabContent and TabPanel. Base UI Tabs supplies selection, focus, panel
registration and indicator geometry; extracted CSS supplies primary/secondary presentation and
standard/Expressive theme motion. TabContent observes label width and reveals selection inside its
owning scrollable row. All interactive parts preserve client boundaries, SSR/streamed children and
explicit `/tabs/styles.css`. See [Tabs](components/tabs.md).

Fab and ExtendedFab are passive wrappers around the private shared FabButton and existing Button.
FabMenu owns open state and composes Menu; its passive FabMenuItem delegates to MenuItem.
Extracted CSS supplies geometry, colors, intrinsic-width motion and finite build-time item stagger
configurations. No second popup/focus implementation is added. See [FAB family](components/fab.md).

SplitButton is passive server-compatible composition of Button and Menu. It owns connected geometry
and a build-time standard-motion chevron; those existing components own interaction and their client
boundaries. `/split-button/styles.css` includes their CSS dependency closure without duplicating Menu
presentation or adding a second popup primitive. See [SplitButton](components/split-button.md).

Menu composes Base UI Menu for focus, typeahead, selection, dismissal and cascading submenus.
It owns its public item/group/submenu parts, private popup/control adapters and presentation context.
MenuSurface and MenuItemContent are private top-level presentation shared with Autocomplete; they
reuse ListItemContent, SelectionIndicator and ripple. Autocomplete retains Base UI Combobox and its
input-focused listbox semantics, and adapts only field width and virtual focus presentation.
Grouped layout gives MenuGroup/RadioGroup separate surfaces with transparent gaps. An inherited
CSS progress and inverse item-body transform preserve glyph size during unfolding.
The explicit `/menu/styles.css` and `/autocomplete/styles.css` entries both include those shared CSS
assets without loading one another's interaction family or Popover. See [Menu](components/menu.md)
and [Autocomplete](components/autocomplete.md) for the contracts and source provenance.

Slider composes Base UI Slider for native inputs, keyboard/pointer behavior and commit lifecycle.
It owns private slider-track/ and slider-thumb/ children, shared family styles and validation helpers.
Three Material variants, five sizes and icon placement use extracted CSS; current values supply only
geometry variables. Its explicit `/slider/styles.css` entry has no Tooltip/Shape/ripple dependency.
See [Slider](components/slider.md) for API, provenance and web adaptations.

SegmentedButton owns ButtonSegment and their selection context. Its Base UI ToggleGroup/Toggle
adapter provides baseline outlined radio/checkbox selection with roving focus, hidden form values
and native reset. Both preserve interactive client boundaries and server-rendered markup; the explicit
`/segmented-button/styles.css` entry includes only family and ripple styles. See
[SegmentedButton](components/segmented-button.md) for API, provenance and web adaptations.

Switch composes Base UI Switch for state, keyboard/label accessibility and native form input. Its
private gesture hook adds direct pointer dragging through a geometry variable; CSS owns handle
position/size, state colors, ripple and motion. See [Switch](components/switch.md).

Badge is passive server presentation: small notification dots and large count/status labels use
compiled CSS, logical icon anchoring and the shared visibility springs. It has no client boundary,
interaction primitive or runtime dependency. See [Badge](components/badge.md).

Calendar and RangeCalendar add inline Temporal-based date selection. RangeCalendar composes Calendar;
Calendar owns its day, month/year-choice and transition children. Both are interactive client entries
with server-rendered markup and explicit `/calendar/styles.css` / `/range-calendar/styles.css` exports.
Date formatting uses native Intl on Temporal.PlainDate without a default timezone or adapter runtime.
See [Calendar](components/calendar.md) for compatibility and runtime requirements.
DateField/DateRangeField share private DateEntry formatting, validation and native form presentation.
DatePicker/DateRangePicker share DatePickerPanel, composing those fields and the existing grids with
Popover/Dialog. The date-picker-state hook separates saved values, drafts and raw entry errors;
responsive matchMedia subscriptions choose overlay behavior without a theme provider or UA sniffing.
See [Date pickers](components/date-pickers.md).

`@flaut-travel/react-md3e` owns its MD3 Expressive appearance and public API. Base UI is the intended
behavior foundation for interactive primitives. Button composes the Base UI Button and is a client
component for semantics and press ripple behavior. IconButton shares those primitives and the
private ripple controller. AppBar is a native header layout and stays server-compatible; its
actions can contain independent client controls. Optional scroll behavior mounts a private
app-bar-scroll/ client marker, whose callback-ref cleanup owns browser subscriptions and measured
geometry. The single server label moves into the compact layout through extracted CSS; a positioning
frame preserves scroll range. Surface state is automatic unless overridden with scrolled.
Button and IconButton render HTML on the server and hydrate for interaction; AppBar itself needs
no hydration in its default static mode when used from RSC. ThemeProvider and style modules remain server-compatible without
client context.

MUI conventions may be reused where appropriate, but there is no runtime/type dependency or promise
of MD2 compatibility. Linear indeterminate progress adapts MUI's numerical animation parameters under MIT, recorded
in the package's THIRD_PARTY_NOTICES.md; it has no runtime coupling to MUI.

Flaut search, fetching, analytics, routing, currency, and calendar-price logic remain in the
application. The first migration target is the complete homepage.

## Workspace

| Path                                                   | Responsibility                                                    |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| `packages/react-md3e`                                  | The single publishable package                                    |
| `.storybook`, `stories`                                | Storybook consumer of the built package and precomputed themes    |
| `apps/next-fixture`                                    | Production Next.js RSC/client and streaming consumer              |
| `scripts`                                              | Artifact validation, build housekeeping, and theme precomputation |
| Component/module `tests` directories                   | Colocated unit, type and Chromium browser checks                  |
| `packages/react-md3e/tests`, `apps/next-fixture/tests` | Package consumer and application integration checks               |
| `docs`                                                 | Contracts, decisions, references, API, and migration status       |

Use npm workspaces and one lockfile. `.tool-versions` pins Node.js 26 LTS; use asdf locally. CI
reads that file through `actions/setup-node`. Both Storybook and Next consume `dist` through package
exports without aliases to source.

## Source and API

- `src/tokens/material-tokens.ts`: role names, tones, and baseline type-scale measurements.
- `src/theme`: generator, serializable types, CSS scope, and ThemeProvider.
- `src/components/button`, `src/components/icon-button`: Base UI composition, types, and styles.
- `src/components/list`: server wrappers/static ul-li presentation, shared item content, and a
  Base UI ToggleGroup/Toggle listbox adapter for single/multiple selection. Only interaction adds
  a client boundary; selection metadata context does not provide theme values.
- `src/components/app-bar`: server-compatible header layout, types, and styles.
- `src/components/dialog`: Base UI modal, accessible title/description, server-compatible content
  and actions, and extracted appearance.
- `src/components/surface`: server-compatible themed surfaces, corners and elevation.
- `src/components/loading-indicator`, `src/components/progress-indicator`: passive RSC progress semantics, build-time geometry and CSS-only timelines; shared range logic in `src/internal/indicators`.
- `src/components/shape`: build-time Expressive masks and compatible morph contours, independent
  of ordinary surface corners.
- `src/components/card`: Surface-based static composition with an isolated client action area.
- `src/components/popover`: Base UI anchored interactive panel, a nested PopoverClose action,
  typed positioning/focus contracts and compiled theme-aware appearance.
- `src/internal/hooks/use-portal-container.hook.ts`: resolves the nearest CSS theme/portal host
  from a hidden DOM anchor without copying or computing theme styles.
- `src/styles/theme-tokens.ts`: shared build-time color/typography references and spring sampling;
  evaluated during extraction and absent from the distributed UI runtime graph.
- `src/internal/hooks`: private React hooks, including the input/geometry controller in
  `use-ripple.hook.ts`.
- `src/internal/slots`: shared server-safe slot types, owner-state resolution, native prop merging
  and React 19 ref composition. Public components expose their own props plus semantic `slots` and
  `slotProps`; native props belong to a named slot. An internal composition adapter routes Base UI
  native props into another library component's registered native slot without changing its public
  API. See [component slots](slots/README.md) for the inventory and compatibility boundaries.
- `src/internal/ripple`: geometry measurement helper and extracted ripple styles.
- `src/styles/style-object.types.ts`: author-time CSS property, variable, nesting, and keyframe
  types.

Component implementations form an ownership tree: a private child is nested under its parent;
shared components live at the top component level. List owns ListItem and its static/selectable/action
variants. ListItemContent is shared by the row implementations and lives in its own top-level
component directory. Dialog owns its title/content/actions parts, and DialogContent owns its text
part. Popover owns its PopoverClose composition action. ThemeProvider has its own directory under the theme feature.

Each implementation uses `component-name.component.tsx`; its types and styles stay in that directory.
Contexts live in the owner's `contexts` directory, using the nearest common owner for shared child
branches. Tests live beside the component/module in `tests`; package and application integration
checks use their respective package/application `tests` directories.

See [component structure](component-structure.md) for the concrete tree and test discovery. Framework
route files keep their reserved names. Internal hooks remain in `src/internal/hooks` as `*.hook.ts`.

Public exports:

| Entry                | Exports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| package root         | Button, Fab, ExtendedFab, FabMenu/FabMenuItem, IconButton, AppBar, Toolbar/ToolbarOverflow, Dialog, List/ListItem, Checkbox, Switch, Slider, Radio/RadioGroup, Avatar, Badge, TextField, Autocomplete, Chip/ChipSet, Search/SearchBar, Popover, Menu, Surface, Shape, Card, Typography, Skeleton, Divider, Tooltip, Collapsible, ButtonGroup, SplitButton, SegmentedButton/ButtonSegment, Tabs/TabList/Tab/TabPanel, BottomSheet, SideSheet, Snackbar, ThemeProvider, and public UI/theme types |
| `/button`            | Button and its types                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `/icon-button`       | IconButton and its types                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `/app-bar`           | AppBar and its types                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `/dialog`            | Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, and types                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/list`              | List, ListItem and public presentation/selection types                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `/checkbox`          | Checkbox and its types                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `/switch`            | Switch and typed state, native form and handle-icon props                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `/slider`            | Slider and typed Material variants, sizes, range, marks and value-label contracts                                                                                                                                                                                                                                                                                                                                                                                                               |
| `/radio`             | Radio and its types                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `/radio-group`       | RadioGroup and its types                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `/avatar`            | Avatar, size/shape types and native image props                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/badge`             | Badge, Material small/large variants and native span slot props                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/text-field`        | TextField and its typed input/container slot contracts                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `/chip`              | Chip/ChipSet: assist, filter, input and suggestion; shared input chips for Autocomplete                                                                                                                                                                                                                                                                                                                                                                                                         |
| `/autocomplete`      | Generic Autocomplete, selected-value types and render contracts                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/typography`        | Typography and its polymorphic semantic/style/color/alignment types                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `/surface`           | Surface and typed surface/corner/elevation contracts                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `/shape`             | Shape, the 35-variant catalog and its types                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `/card`              | Card, CardContent, CardActions, CardMedia, CardActionArea and their types                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `/search`            | Search, SearchBar and own query/view/layout types                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `/menu`              | Menu, MenuItem, MenuCheckboxItem, MenuRadioItem, MenuRadioGroup, MenuGroup, MenuDivider, MenuSubmenu and types                                                                                                                                                                                                                                                                                                                                                                                  |
| `/popover`           | Popover, PopoverClose and own positioning/focus/state types                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `/skeleton`          | Server-compatible loading placeholders and types                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `/divider`           | Server-compatible separators and types                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `/tooltip`           | Plain/rich Tooltip, named rich content/actions, and own variant/placement types                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/collapsible`       | Base UI disclosure and types                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `/button-group`      | ButtonGroup, ButtonGroupButton and selection types                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `/fab`               | Fab, native button/link props, size and color types                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `/extended-fab`      | ExtendedFab, native button/link props and sizes                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/fab-menu`          | FabMenu, FabMenuItem and menu/toggle composition types                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `/split-button`      | SplitButton and its own action/menu/composition types                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `/tabs`              | Tabs, TabList, Tab, TabPanel and selection/presentation types                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `/segmented-button`  | SegmentedButton, ButtonSegment and discriminated single/multiple selection types                                                                                                                                                                                                                                                                                                                                                                                                                |
| `/bottom-sheet`      | BottomSheet and own panel/state types                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `/side-sheet`        | SideSheet and own panel/state types                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `/snackbar`          | Snackbar and notification types                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/calendar`          | Calendar, CalendarDay and Temporal date/view/slot types                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `/date-field`        | DateField, validation/context/localization types                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `/date-range-field`  | DateRangeField and range entry props                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `/date-picker`       | DatePicker and presentation/callback types                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `/date-range-picker` | DateRangePicker and props                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `/range-calendar`    | RangeCalendar and range/position types                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `/theme-provider`    | ThemeProvider and its props/slot types; automatic scope CSS, independent of the generator                                                                                                                                                                                                                                                                                                                                                                                                       |
| `/theme`             | createTheme, themeToCss, and generation/token types                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `/styles.css`        | Optional compatibility stylesheet for the entire catalog; components load their CSS automatically                                                                                                                                                                                                                                                                                                                                                                                               |

Keep generation in `/theme`. A UI import must never pull that entry or a CSS compiler into the
browser. `scripts/check-package.mjs` follows the actual emitted UI import graph.

## Build

1. Clean the package output.
2. Build the independent theme entry, bundling official Material Color Utilities so it also works in
   Node despite upstream extensionless ESM imports.
3. Generate default theme data for static CSS interpolation.
4. Compile UI with Vite 7, Linaria 8, and WyW 2. Preserve ESM modules and client directives; extract
   CSS into private module assets and import them from owning implementation modules. Keep dependency-aware public `dist/<component>.css` and `dist/theme.css` compatibility entries. Emit a parallel CSS-free `dist/node` ESM graph for native Node imports. `dist/styles.css` remains an explicit compatibility opt-in.
5. Emit declarations with TypeScript, then normalize relative module paths with the declaration
   finalizer. TypeScript resolution supplies the actual file or directory index; published imports
   use explicit `.js` paths.
6. The root postbuild generates Storybook theme JSON and the fixture's custom theme CSS.

Vite 7 is a supported Storybook 10/WyW integration. The color bundle is distinct from the small UI
modules. Compilers and color utilities are build dependencies, not runtime package dependencies.
React/React DOM are peers; React 19 is the initial range.

Author rules as objects with `satisfies StyleObject`, backed by csstype, including nested selectors,
media queries, and keyframes. Linaria tags only mark the object for compile-time extraction. Types
and complete style objects are erased from UI JavaScript.

Source imports omit JS/TS extensions. Vite resolves them during development and writes explicit ESM
paths in distributed JS; the declaration finalizer does the same for `.d.ts`. CSS/JSON imports retain
their extensions. See [module resolution](module-resolution.md).

Normal consumers import built JS and CSS without installing a compiler. Consumer-authored `styled`
extensions need a separate compiler integration; no public styled factory has been implemented. Do
not claim that path is validated by the current class-based components.

## Theme and runtime behavior

ThemeProvider renders a div by default containing a compiled CSS scope. Its own props stay at the
top level; `slots.root` replaces the scope element and `slotProps.root` supplies its native props,
classes, styles and ref through the shared internal slot contract. A server-created theme can provide
values in its style attribute; static `themeToCss` export can deliver those values in a stylesheet
instead. No theme context, style registry, effect, or CSS rule insertion is involved.

The optional `/init-color-scheme-script` entry restores a saved document preference synchronously
before displayed HTML, with a tiny compiled document stylesheet and no hooks or client directive. It owns the document's
`data-color-scheme` and native `style.colorScheme`; consumer interaction controls update the same
fields and storage, but mounting only reads them. ThemeProvider's additive `inherit` scheme follows
the parent while its unchanged `system` default creates an independent OS-following scope. See
[first-paint initialization](theming.md#restore-a-saved-preference-before-first-paint).

CSS color-scheme and light-dark select modes. DOM attributes and pseudo-classes select Button
states, sizes, and shapes. A sampled Expressive spring is compiled to CSS linear; it does not
require animation JavaScript or promise velocity-preserving retargeting.

Button adds a bounded pointer-origin ripple and centered keyboard/assistive ripple. A private
controller manages transient DOM spans, coordinates, touch delay, and cleanup. Geometry measurement
and calculation live in `ripple-geometry.ts`; node setup is isolated in `createRippleInk`, while
`start` orchestrates the optional effect inside positive conditional blocks. All animations live
in compiled CSS; the only dynamic style values are coordinates and dimensions passed to existing CSS
variables. No React render loop or CSS rule insertion drives animation.

Dialog adds a Base UI client boundary for modal focus, portals, scroll locking, and dismissal.
Its title and short description use client context; content/actions remain server-compatible.
The portal mounts after hydration inside the nearest theme/portal scope by default, preserving
CSS inheritance. See `components/dialog.md` for custom containers and rendering semantics.

Client event handlers belong in consumer client components. The Next fixture verifies hydration,
keyboard/touch input, state changes, and streaming alongside server-rendered themes.

## Verification and limits

Checks cover complete package artifacts and notices, ordinary/react-server imports, NodeNext and
Bundler consumers with `skipLibCheck: false`, and absence of
generators from the UI graph, theme generation, public prop types, actual Next/Storybook production
builds, streamed styled content, native behavior, themed CSS, and accessibility.

Chromium is covered; other browser engines and Figma parity are not claimed. CSS modern features are
part of the support contract. Consumer-authored styled factories, dynamic image extraction,
variable-font axes and Android-specific sparkle shaders remain unimplemented.

Checkbox and Radio share SelectionIndicator presentation with selectable ListItem, while Base UI
owns their separate form-control semantics. RadioGroup owns radio selection and native form naming.
The Avatar wrapper/initials path stays server-compatible; only its nested image-loading branch uses
Base UI's client state. Each component has a public subpath, Storybook stories and colocated tests.
See [Checkbox](components/checkbox.md), [Radio](components/radio.md), and [Avatar](components/avatar.md).

TextField owns the shared filled/outlined input, label, helper and adornment layout. Autocomplete
composes it through slots, with private input/option adapters and Base UI Combobox behavior. Its chip
adapter delegates presentation to public Chip; Combobox retains removal and focus ownership.
Chip keeps passive input tokens on the server and delegates actions/selection/removal to client
leaves; ChipSet owns Base UI Toolbar navigation. See [Chip](components/chip.md).
Its popup inherits the nearest theme scope and parent portal. See [TextField](components/text-field.md)
and [Autocomplete](components/autocomplete.md) for API, form and accessibility details.

Popover uses the shared portal host resolver to preserve theme inheritance and composes Base UI
positioning, nonmodal/modal focus and dismissal. Its trigger is server-rendered; portal content mounts
after hydration. Arbitrary form content remains application-owned. See [Popover](components/popover.md)
for rendering semantics, API, nested interactions and custom anchor/container behavior.

Surface and Card use the full MD3/Expressive corner scale through theme CSS variables. Shape's abstract
silhouettes are separate static masks derived from pinned AndroidX definitions. `scripts/shapes`
contains a maintainer-only offline exporter; regular Node/asdf builds consume checked-in paths and
extract them into CSS. A private build-only sampler creates matching polygon contours for native
CSS morph transitions. The geometry generator, sampler and path data do not enter the UI JavaScript
graph; Shape keeps its server boundary even when morphing is enabled.
Card's content/actions/media remain server components; only its primary action area is interactive.
See [Surface](components/surface.md), [Shape](components/shape.md) and [Card](components/card.md).

Search owns a public nested SearchBar (Base UI Input), private SearchView (Base UI Dialog), and
private search icons. Its query is independent of selected-item Autocomplete behavior. The portal
resolver preserves CSS themes; the anchor hook supplies measured geometry and the originating
surface color and input/adornment geometry through CSS variables. The opaque search header morphs
between rectangles; text offsets and icon slots interpolate while results and adornments fade.
SearchView owns a private inert source-adornment picture without mounting duplicate React children.
Base UI completion coordinates the return to the persistent bar. Search/SearchBar hydrate for input/overlay behavior, while theme and
styles stay server-compatible. See [Search](components/search.md).

Typography is a server-compatible presentation primitive with independent HTML semantics and MD3
visual variants. createTypography resolves 15 baseline and 15 emphasized styles only in the isolated
theme bundle. The shared typography helper expands paired CSS variable references during extraction;
component JS receives no token table or generator. Per-style theme overrides preserve the existing
baseline token names and add canonical emphasized prefixes. See [Typography](components/typography.md).

Link composes Typography into one native anchor or explicitly selected root. The browser owns native
navigation, keyboard activation and history; CSS owns theme colors, underline modes and focus-visible
presentation. It adds no hooks or client boundary. Root and `/link` exports bring both components'
compiled CSS through their ordinary import graph. See [Link](components/link.md).

Breadcrumbs is a passive native nav/ol/li composition with Button navigation/actions and consumer-owned current-page semantics.
React's public child traversal handles arrays, fragments and deferred JSX; no child control is cloned.
Compiled CSS supplies Material typography, composed Button controls, decorative RTL separators,
wrapping and opt-in local horizontal scrolling. Root and `/breadcrumbs` exports preserve the CSS-free
native Node graph. The root adds no interaction client boundary; its actual Button children own Base UI and ripple.
The CSS-only composition dependency includes Button styles. See [Breadcrumbs](components/breadcrumbs.md).

The homepage primitives add no runtime dependency. Skeleton and Divider are pure server presentation.
Tooltip, Collapsible, ButtonGroup and Snackbar wrap Base UI interaction primitives. BottomSheet and
SideSheet share the private top-level Sheet implementation because both use it. It owns sheet-panel/
and Drawer keyboard/portal/viewport composition; public panel bodies mount after hydration, including
standard inline sheets. ButtonGroup owns its context and ButtonGroupButton; Snackbar owns SnackbarView.
The toast timer and input selection controller live in internal/hooks. Styling stays extracted and
portals inherit CSS scopes without React theme context or generated rules.

Tooltip composes Base UI Tooltip for plain descriptions and Base UI Popover for rich nonmodal content.
Headline/body/actions keep their Material presentation in family styles; the internal tooltip
controller adds cancellable state and long press without a second positioning engine.
React content/context survive portals; Base UI tracks content size and nonmodal focus order.
See [Tooltip](components/tooltip.md) for explicit rich naming and browser adaptations.

Release tooling uses Changesets 3 outside the UI dependency graph. A single public npm workspace
is versioned; the private fixture follows its exact version. The wrapper starts new alpha/beta
channels at .1, keeps the lockfile synchronized and explicitly selects dist-tags through a packed
publish plan. CI-gated GitHub automation creates release PRs and GitHub Releases, with OIDC for
registry publication. See [Releases](releases.md) for setup and recovery boundaries.

Toolbar owns server layout and scoped component tokens, private toolbar-behavior/ focus and scroll
controllers, and public toolbar-overflow/ composition. Base UI supplies the interactive Toolbar root;
a DOM adapter supports arbitrary native/custom controls. The passive named-group path adds no
ToolbarBehavior instance. ToolbarOverflow owns ResizeObserver distribution and composes existing
Menu/IconButton. Fab and Divider are CSS-only composition dependencies. See [Toolbar](components/toolbar.md).
