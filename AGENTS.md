# Working in react-md3e

Read the [README](README.md), [architecture](docs/architecture.md), and the relevant
[component guide](docs/components/) or [migration inventory](docs/migration/homepage.md) before changing the package.
Limit work to the user's request. Write public documentation and source identifiers in English.

## Find the owner

- [packages/react-md3e](packages/react-md3e/) is the only publishable workspace.
  The [documentation site](apps/docs/), [Next.js fixture](apps/next-fixture/), [Storybook](stories/), and [Vite](packages/react-md3e/tests/vite-consumer/)
  consume built exports. Never alias them to library source.
- Follow [component ownership and test placement](docs/component-structure.md).
  Nest private children and public composition parts under their owner. Move shared implementations to
  the top component level only when multiple components use them.
- Keep Flaut's data fetching, analytics, search, currency, and calendar pricing in the application.
  The [homepage migration](docs/migration/homepage.md) does not require a chart library, an icon catalog, or React Aria.

## Run commands from the repository root

Use `asdf install` for the Node.js version in [.tool-versions](.tool-versions), then `npm ci`.
Prefix npm commands with `asdf exec` if your shell resolves a different runtime.
Install Chromium with `npm exec -- playwright install chromium` before browser tests.

| Task                                                     | Command                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------- |
| Build the package and generate example themes            | `npm run build`                                                     |
| Run the documentation site on port 3001                  | `npm run dev:docs`                                                  |
| Export and test the site after building the package      | `npm run build:docs`, then `npm run test:docs`                      |
| Start the Next fixture or Storybook                      | `npm run dev` or `npm run storybook` (each builds first)            |
| Watch UI source in a second terminal                     | `npm run dev:library`                                               |
| Apply [lint and formatting rules](docs/tooling.md)       | `npm run lint:fix`, then `npm run format`                           |
| Check the workspace, including production consumers      | `npm run check`                                                     |
| Run the separate [UI checks](docs/testing/ui-quality.md) | `npm run test:ui:container` or `npm run test:ui:extended:container` |

Build before standalone lint, type, or unit checks. Rebuild after changes to theme generation or declarations.
Keep exact dependency versions and update the root lockfile with dependency changes.

## Keep the documentation site in sync

Update the [documentation site](CONTRIBUTING.md#update-the-documentation-site) in the same change as
the component or its documentation. Edit the source Markdown, not a copy of the article.
Check affected live examples, props, defaults, accessibility notes, search results, and links.
Register new families and guides in the [catalog](apps/docs/lib/catalog.ts).
Rebuild the package and site, then verify the affected pages in the static export.
Never commit generated API data or the exported site.

## Preserve package boundaries

- Follow the [API policy](docs/component-api.md). Use Base UI for interaction and accessibility.
  Keep its internals private. Use Material 3 names and values. Do not add Material 2 aliases.
- Preserve individual `'use client'` directives. Never add one to the package root or just for styling.
  Keep `ThemeProvider` server-compatible and the [theme generator](docs/theming.md) out of the UI import graph.
- Before inspecting a trigger passed through a React Server Component, call
  [`resolveSlotElement`](packages/react-md3e/src/internal/slots/README.md).
  Do not read React's private lazy fields or introduce a client wrapper to inspect JSX.
- Follow [source import rules](docs/module-resolution.md). Omit JS and TS extensions, including in type imports.
  Keep CSS and JSON extensions. Fix emitted paths in the build, not in source imports.
- Record [design sources and adaptations](docs/design-sources.md). Preserve upstream copyright and license notices.
  Report only the Figma access and visual comparisons you verified.

## Change styles

1. Update the [slot guide](docs/slots/README.md) with class targets and token defaults before modifying component CSS.
   Follow the [customization workflow](docs/customization-implementation.md) and [ADR 0006](docs/decisions/0006-component-customization.md).
2. Use `satisfies StyleObject` in colocated `*.styles.ts` files. Linaria tags mark objects for build-time extraction.
   Do not generate rules at runtime. Read [ADR 0002](docs/decisions/0002-styling-engine.md) before changing the compiler.
3. Keep the `md3e` layer, native slot classes, and token fallbacks. Preserve [automatic CSS imports](docs/css-loading.md),
   CSS side effects, source maps, and the CSS-free Node build. Record CSS-only dependencies in
   `compositionCssDependencies` in [vite.library.config.ts](vite.library.config.ts).
4. Follow the [motion rules and exceptions](docs/motion.md), including reduced motion and monotonic indicator cycles.
   Use [build-time breakpoint queries](docs/breakpoints.md) for layout, not client observers.
   Restore [saved schemes](docs/theming.md#restore-a-saved-preference-before-first-paint) before paint, not in an effect.
5. After class, token, or slot reference changes, run `npm run docs:customization`, then `npm run check:customization`.
   Do not hand-edit generated sections or the [combined reference](docs/customization-classes.md).

## Verify UI changes

Follow the [UI quality workflow](docs/testing/ui-quality.md), including its checklist and evidence requirements.

- Before testing a component or reading implementation results, complete **UI Invariant Discovery**.
  Derive expectations independently of code and snapshots. Preserve the dated inventory and append justified revisions.
- Use a real browser and inspect the images. Check integration, keyboard, focus, controlled state, streaming,
  and intermediate frames with normal and reduced motion. Define allowed motion and overshoot before recording.
  Assert intermediate rectangles with the shared spatial constraints utility. Check cadence and missing frames.
- Investigate anomalies even when tests pass. Keep confirmed violations as `FAIL`.
  Report unexecuted checks, unresolved anomalies, and incomplete recordings as `UNVERIFIED`.
  Add regression coverage for each user-facing defect with [requirement IDs](docs/testing/ui-requirements.json) when feasible.
  Never weaken assertions, skip failures, or add retries to pass CI.
- For substantial changes, give the original requirements to [ui-qa](.codex/agents/ui-qa.toml) or a separate reviewer.
  Obtain independent verification again after fixes.
- Generate baseline candidates only with `npm run test:ui:update`. Never sign off as an agent.
  Follow the [human review rules](docs/testing/ui-quality.md#baseline-review) and report author confirmation as maintainer signoff.

## Submit changes

Follow [branch, commit, and PR conventions](CONTRIBUTING.md#name-branches-commits-and-pull-requests).
Use `feat/` or `fix/` for new task branches and Conventional Commits for commit subjects and PR titles.

Include a [changeset](.changeset/README.md) for user-facing package changes. Documentation, tests, and
internal tooling alone need none. Do not edit consumed notes, bump versions, or write changelogs by hand.
Read [release instructions](docs/releases.md) before release work. Use the repository wrappers, not raw Changesets
version or publish commands. Pushing, tagging, publishing, and changing repository visibility or settings require user authorization.
