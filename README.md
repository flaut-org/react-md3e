<p align="center">
  <a href="https://react-md3e.flaut.travel" target="_blank">
    <img width="128" height="128" src="https://raw.githubusercontent.com/flaut-org/react-md3e/refs/heads/main/logo.svg" alt="Material UI logo">
  </a>
</p>

<h1 align="center">react-md3e</h1>

<div align="center">

![GitHub License](https://img.shields.io/github/license/flaut-org/react-md3e?style=for-the-badge&color=%232196f3)
![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/flaut-org/react-md3e/ci.yml?style=for-the-badge)
[![Codecov](https://img.shields.io/codecov/c/github/flaut-org/react-md3e?style=for-the-badge)](https://app.codecov.io/gh/flaut-org/react-md3e)

</div>

`@flaut-travel/react-md3e` provides [Material 3 Expressive](https://m3.material.io/) components for React 19.
Components ship with precompiled CSS. You can render presentation components and `ThemeProvider` in React Server Components.
Interactive controls use [Base UI](https://base-ui.com/react/overview/quick-start) and hydrate in the browser.

## Usage

Install the beta in a project with React 19 and React DOM 19. The API can change before the stable release.
Check the [changelog](packages/react-md3e/CHANGELOG.md) before upgrading.

```sh
npm install @flaut-travel/react-md3e@beta
```

This form uses native submission. Replace `/preferences` with your form endpoint.

```tsx
import { Button, Checkbox, ThemeProvider } from '@flaut-travel/react-md3e';

export default function Preferences() {
  return (
    <ThemeProvider>
      <form action="/preferences" method="post">
        <label>
          <Checkbox name="updates" /> Send me updates
        </label>
        <Button variant="filled" slotProps={{ root: { type: 'submit' } }}>
          Save
        </Button>
      </form>
    </ThemeProvider>
  );
}
```

Use `slotProps` to pass native attributes, event handlers, styles, or refs to a specific element.
Use `slots` to replace a part. The [slot guides](docs/slots/README.md) identify each target and explain
exceptions such as native root props on Accordion and Timeline. Define browser event handlers in a Client Component.

The API follows Material UI conventions where they fit Material 3. It is not a drop-in replacement.
For example, choose `variant="filled"` instead of `contained`. Set a heading's HTML level independently
of its [typography role](docs/components/typography.md).

## CSS customization

Root and component imports load CSS automatically in CSS-aware bundlers. For Next.js with Webpack,
enable [`optimizePackageImports`](docs/css-loading.md#nextjs-webpack-root-imports) to exclude unrelated styles
from root imports. Alternatively, use only subpaths such as `@flaut-travel/react-md3e/button`
and `@flaut-travel/react-md3e/theme-provider`. Turbopack and Vite need no extra setting.
[Native Node.js imports](docs/css-loading.md#native-node-and-ssr-compatibility) do not load stylesheets.

Declare `@layer reset, md3e, app;` before the first library stylesheet. Put resets in `reset` and overrides in `app`.
Use [component tokens](docs/customization.md) to change design values and [class maps](docs/customization-classes.md)
to target parts. For example, `textFieldClasses.inputLabel` identifies the label and
`textFieldTokens.labelFontSize` names its font size variable.

## Themes and fonts

- [Create a theme](docs/theming.md) on the server or at build time. Import `createTheme` from
  `@flaut-travel/react-md3e/theme`, not from the package root.
- Configure [motion](docs/motion.md) independently of the color palette. Use [breakpoints](docs/breakpoints.md)
  for shared layout widths.
- [Load fonts in your application](docs/fonts.md). The default font stack names Roboto but does not download it.

### Saved color-scheme preference

To [restore a saved preference before first paint](docs/theming.md#restore-a-saved-preference-before-first-paint),
render `InitColorSchemeScript` before the page content and use `<ThemeProvider colorScheme="inherit">`.
The default, `system`, follows the operating system even when the document specifies a different scheme.

## Component support

The first column links to Google's [Material 3 catalog](https://m3.material.io/components). The second links to the library API, including composition parts,
web adaptations, and verification limits. An available API does not imply visual parity with Figma.

| Material guidance                                                                            | Component guide                                            | Known gaps                                                        |
| -------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| [App bars](https://m3.material.io/components/app-bars/overview)                              | [AppBar](docs/components/app-bar.md)                       |                                                                   |
| [Badges](https://m3.material.io/components/badges/overview)                                  | [Badge](docs/components/badge.md)                          |                                                                   |
| [Bottom sheets](https://m3.material.io/components/bottom-sheets/overview)                    | [BottomSheet](docs/components/bottom-sheet.md)             | Snap points and swipe-to-open are absent.                         |
| [Button groups](https://m3.material.io/components/button-groups/overview)                    | [ButtonGroup](docs/components/button-group.md)             |                                                                   |
| [Buttons](https://m3.material.io/components/buttons/overview)                                | [Button](docs/components/button.md)                        |                                                                   |
| [Cards](https://m3.material.io/components/cards/overview)                                    | [Card](docs/components/card.md)                            |                                                                   |
| [Carousel](https://m3.material.io/components/carousel/overview)                              | Not implemented                                            |                                                                   |
| [Checkbox](https://m3.material.io/components/checkbox/overview)                              | [Checkbox](docs/components/checkbox.md)                    |                                                                   |
| [Chips](https://m3.material.io/components/chips/overview)                                    | [Chip](docs/components/chip.md)                            |                                                                   |
| [Date pickers](https://m3.material.io/components/date-pickers/overview)                      | [DatePicker](docs/components/date-pickers.md)              |                                                                   |
| [Dialogs](https://m3.material.io/components/dialogs/overview)                                | [Dialog](docs/components/dialog.md)                        |                                                                   |
| [Divider](https://m3.material.io/components/divider/overview)                                | [Divider](docs/components/divider.md)                      |                                                                   |
| [Extended FABs](https://m3.material.io/components/extended-fab/overview)                     | [ExtendedFab](docs/components/fab.md)                      |                                                                   |
| [FAB menu](https://m3.material.io/components/fab-menu/overview)                              | [FabMenu](docs/components/fab.md)                          |                                                                   |
| [Floating action buttons](https://m3.material.io/components/floating-action-button/overview) | [Fab](docs/components/fab.md)                              |                                                                   |
| [Icon buttons](https://m3.material.io/components/icon-buttons/overview)                      | [IconButton](docs/components/icon-button.md)               |                                                                   |
| [Lists](https://m3.material.io/components/lists/overview)                                    | [List](docs/components/list.md)                            |                                                                   |
| [Loading indicator](https://m3.material.io/components/loading-indicator/overview)            | [LoadingIndicator](docs/components/loading-indicator.md)   |                                                                   |
| [Menus](https://m3.material.io/components/menus/overview)                                    | [Menu](docs/components/menu.md)                            | No context menu gestures, horizontal layout, or baseline variant. |
| [Navigation bar](https://m3.material.io/components/navigation-bar/overview)                  | [NavigationBar](docs/components/navigation.md)             |                                                                   |
| [Navigation drawer](https://m3.material.io/components/navigation-drawer/overview)            | [NavigationDrawer](docs/components/navigation.md)          |                                                                   |
| [Navigation rail](https://m3.material.io/components/navigation-rail/overview)                | [NavigationRail](docs/components/navigation.md)            |                                                                   |
| [Progress indicators](https://m3.material.io/components/progress-indicators/overview)        | [ProgressIndicator](docs/components/progress-indicator.md) |                                                                   |
| [Radio button](https://m3.material.io/components/radio-button/overview)                      | [Radio](docs/components/radio.md)                          |                                                                   |
| [Scroll fields](https://m3.material.io/components/scroll-fields)                             | Not implemented                                            |                                                                   |
| [Search](https://m3.material.io/components/search/overview)                                  | [Search](docs/components/search.md)                        | The divided search style is absent.                               |
| [Segmented buttons](https://m3.material.io/components/segmented-buttons/overview)            | [SegmentedButton](docs/components/segmented-button.md)     |                                                                   |
| [Side sheets](https://m3.material.io/components/side-sheets/overview)                        | [SideSheet](docs/components/side-sheet.md)                 |                                                                   |
| [Sliders](https://m3.material.io/components/sliders/overview)                                | [Slider](docs/components/slider.md)                        |                                                                   |
| [Snackbar](https://m3.material.io/components/snackbar/overview)                              | [Snackbar](docs/components/snackbar.md)                    | Swipe dismissal is absent.                                        |
| [Split buttons](https://m3.material.io/components/split-button/overview)                     | [SplitButton](docs/components/split-button.md)             |                                                                   |
| [Switch](https://m3.material.io/components/switch/overview)                                  | [Switch](docs/components/switch.md)                        |                                                                   |
| [Tabs](https://m3.material.io/components/tabs/overview)                                      | [Tabs](docs/components/tabs.md)                            |                                                                   |
| [Text fields](https://m3.material.io/components/text-fields/overview)                        | [TextField](docs/components/text-field.md)                 | A built-in character counter and select mode are absent.          |
| [Time pickers](https://m3.material.io/components/time-pickers/overview)                      | Not implemented                                            |                                                                   |
| [Toolbars](https://m3.material.io/components/toolbars/overview)                              | [Toolbar](docs/components/toolbar.md)                      |                                                                   |
| [Tooltips](https://m3.material.io/components/tooltips/overview)                              | [Tooltip](docs/components/tooltip.md)                      |                                                                   |

Other components and web adaptations:

- Layout and content: [Avatar](docs/components/avatar.md), [Shape](docs/components/shape.md),
  [Skeleton](docs/components/skeleton.md), [Surface](docs/components/surface.md),
  [Timeline](docs/components/timeline.md), and [Typography](docs/components/typography.md).
- Navigation and disclosure: [Accordion](docs/components/accordion.md), [Breadcrumbs](docs/components/breadcrumbs.md),
  [Collapsible](docs/components/collapsible.md), [Link](docs/components/link.md), and [Popover](docs/components/popover.md).
- Input: [Autocomplete](docs/components/autocomplete.md) and [Calendar](docs/components/calendar.md).
  Calendars and date pickers require `Temporal.PlainDate` and compatible `Intl` support on the server and in the browser.

## Documentation site

Run `npm run dev:docs` after [workspace setup](CONTRIBUTING.md#set-up-the-workspace).
Open [the documentation site](http://localhost:3001) to try components, search the API, and export a theme.
See [how to update and test the site](CONTRIBUTING.md#update-the-documentation-site).

## Local development

Follow the [setup instructions](CONTRIBUTING.md#set-up-the-workspace). Run `npm run storybook` for
[Storybook](http://localhost:6006) or `npm run dev` for the [Next.js fixture](http://localhost:3000).
See [architecture](docs/architecture.md) for package boundaries and [UI quality](docs/testing/ui-quality.md)
for browser checks and baseline review.

## Releases

[Release instructions](docs/releases.md) cover Changesets, npm channels, and GitHub Releases.

## License

[MIT](LICENSE) covers original code. See [third-party notices](packages/react-md3e/THIRD_PARTY_NOTICES.md)
for the licenses and sources of bundled and adapted material.
