# Flaut homepage migration

The first migration covers the homepage and its shared locale layout. The
[source inventory](homepage-inventory.json) describes the consumer on 2026-11-14, not its current deployment.
It does not establish that any route has migrated.

## Source snapshot and method

The audit used `flaut-org/flaut-nextjs` at `b99a09ff403d9f1f499377f4e86bc2fa553cf44c`.
The project declared React 19.3.1, Next.js 16.4.3, and MUI 9.4.0.

The audit starts at `src/app/[locale]/page.tsx` and `src/app/[locale]/layout.tsx`.
It follows relative value imports, re-exports, and literal dynamic imports after TypeScript removes type imports.
It excludes tests and generated files. It does not resolve aliases, execute modules, or model tree-shaking.

An imported file can contain unused exports and legacy implementations.
Check what the route renders before replacing an API. Import counts cannot predict production bundle size.

## Scope

The complete homepage includes:

- Skip-to-content link and main landmark.
- App bar, desktop and mobile navigation, theme control, language and currency selection.
- Hero, form container, full search form, autocomplete, passenger and cabin class controls,
  desktop and mobile calendar shells, and validation and error feedback.
- Discover and advantages sections.
- Special offers, popular directions, origin-city selectors, and blog cards.
- Loading, empty, and error states under the existing Suspense boundaries.
- Footer, including asynchronously loaded entity links.
- Shared locale-layout UI, including the language suggestion toast and theme initialization.

Keep data fetching, analytics, pricing, and search submission in Flaut. Flaut also manages the locale and currency.
Preserve its existing calendar behavior while adapting presentation and overlays. Adding React Aria
to the library is not a prerequisite.

## Conservative component inventory

The page graph includes 120 files that use MUI, 43 files that import MUI `styled`, and 44 component names.
The shared layout adds three names. To check the counts against the recorded snapshot, run this at the repository root:

```sh
node --input-type=commonjs -e '
  const [page, layout] = require("./docs/migration/homepage-inventory.json").roots;
  const names = Object.keys(page.componentImports);
  console.log(page.muiSourceFiles, page.styledSourceFiles, names.length);
  console.log(Object.keys(layout.componentImports).filter(name => !names.includes(name)));
'
```

| Group                   | Names in the snapshot                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------------------- |
| Layout and text         | Box, Container, Grid, Stack, Typography, Link, Divider, Skeleton                                   |
| Surfaces                | Surface, Card, CardContent, CardMedia, Avatar                                                      |
| Actions                 | Button, ButtonBase, ButtonGroup, IconButton                                                        |
| Header and lists        | AppBar, Toolbar, List, ListItemButton, ListItemIcon, ListItemText                                  |
| Inputs                  | TextField, Input, InputAdornment, FormControl, FormControlLabel, Radio, RadioGroup, Autocomplete   |
| Overlays                | Dialog, DialogActions, DialogContent, DialogContentText, Drawer, SwipeableDrawer, Popover, Tooltip |
| Feedback                | Alert, Snackbar                                                                                    |
| Motion                  | Collapse, Grow, Slide                                                                              |
| Shared-layout functions | CssBaseline, InitColorSchemeScript, Unstable_TrapFocus                                             |

The audit notes refer to MUI `Paper`, but the JSON snapshot labels those entries `Surface`.
Check the consumer import before replacing it. For MUI `Paper`, use
[Surface](../components/surface.md), not the decorative [Shape](../components/shape.md).
The inventory does not require a public replacement for every name. Some uses need only CSS or composition.

The audit found 45 distinct MUI icon imports and no MUI X Charts import in the page graph.
Neither a full icon package nor a chart library is required for this route.

## Implementation and migration sequence

Use the [component catalog](../../README.md#component-support) and [slot guides](../slots/README.md)
to check each replacement. The [essentials fixture](../../apps/next-fixture/app/essentials/)
and [Storybook examples](../../stories/) show the library APIs, not the consumer migration.

1. Check the rendered components and existing DOM selectors. Define the [cascade order](../customization.md)
   and how the old and new themes coexist while both libraries are present.
2. Replace the page shell, form container, hero, and footer.
3. Migrate the discover and advantages sections, the blog, and the offer and destination cards with their fallbacks.
4. Migrate header controls, navigation, [saved theme preferences](../theming.md#restore-a-saved-preference-before-first-paint),
   language selection, and currency overlays.
5. Migrate the complete search form, autocomplete, calendar containers, and mobile panels.
6. Check the whole route and shared layout before moving to another page.

## Homepage acceptance

- The shell and fallbacks remain available while offers, directions, and blog data load.
- Static presentation gains no client boundary from styling. Production consumers load compiled CSS.
- Keyboard interaction, autocomplete state, focus restoration, mobile overlays, and form selection still work.
- Error feedback, locale changes, and theme preferences work with the shared layout.
- The application uses explicit Material 3 roles and variants instead of relying on Material 2 aliases.
- Integration and accessibility checks exercise the new DOM and public APIs.

The audited `src/web/app/pages/home/homepage-streaming.test.tsx` mocks MUI.
Retain its streaming assertions and check the production route with real library styles.
Inspect the emitted JavaScript and CSS before reporting any bundle reduction.
