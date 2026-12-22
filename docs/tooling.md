# Formatting, linting, and CI

Run commands from the repository root after [setup](../CONTRIBUTING.md#set-up-the-workspace).
Build the package before standalone lint and type checks. Both resolve public exports and generated files.

| Task                                                         | Command                                         |
| ------------------------------------------------------------ | ----------------------------------------------- |
| Build the package and generate example themes                | `npm run build`                                 |
| Apply lint fixes, then formatting                            | `npm run lint:fix` followed by `npm run format` |
| Check without writing files                                  | `npm run lint` and `npm run format:check`       |
| Check workspace types and published declarations             | `npm run typecheck`                             |
| Check generated class and token references                   | `npm run check:customization`                   |
| Run the full local sequence, including both Next.js bundlers | `npm run check`                                 |

[UI comparisons, extended browser coverage, and mutation checks](testing/ui-quality.md) have separate commands.

## Prettier

[.prettierrc.yaml](../.prettierrc.yaml) defines formatting, including 120 columns, two spaces,
semicolons, single quotes, trailing commas, consistent property quoting, and LF line endings.
[.editorconfig](../.editorconfig) agrees on indentation and line endings.
[.prettierignore](../.prettierignore) excludes generated artifacts. Do not add a second formatter configuration.

## ESLint

[eslint.config.mjs](../eslint.config.mjs) uses the base, TypeScript, React, accessibility, and import
presets from [Airbnb Extended](https://github.com/eslint-config/airbnb-extended).
The pinned ESLint 9 satisfies the preset's `^9.0.0` peer range. React Hooks checks cover TS and TSX.
`eslint-config-prettier/flat` disables conflicting formatting rules before the project applies
its control-flow and spacing rules.

[tsconfig.eslint.json](../tsconfig.eslint.json) supplies types for the package, fixtures, stories,
tests, and tooling. The [consumer profiles](../packages/react-md3e/tests/types-consumer/) check built
declarations separately under NodeNext and Bundler with `skipLibCheck: false`.

### Scoped rules and exceptions

Keep exceptions local. Explain the constraint in the config and here rather than disabling unrelated rules.

- React 19 uses the automatic JSX runtime. TypeScript replaces PropTypes and required default props.
  Named exports support both the package API and Storybook stories.
- [Code imports](module-resolution.md) omit extensions, including type imports. CSS and JSON retain them.
- Configs, stories, scripts, tests, extracted style files, and the bundled theme generator can import
  development dependencies. Library code cannot import MUI, Emotion, styled-components, or Next.js.
- ES2022 supports `for...of` without a polyfill. The config still rejects `for...in`, labels, and `with`.
- Scripts and tests permit sequential awaits for server polling, stream reads, and ordered checks.
  The ripple hook can mutate its private `press` records. Other parameter mutation checks still apply.
- The documentation app resolves `@/` through its own TypeScript config. Only its
  [API generator](../apps/docs/scripts/generate-api.mjs) uses bitwise `&` and `|` to inspect TypeScript
  symbol flags and combine type formatting options.
- `label-has-associated-control` recognizes Checkbox, Radio, and Switch because they include label-associated inputs.
- Airbnb's `anchor-is-valid` assumes a top-level `href` on Link. The [Link API](components/link.md)
  routes native attributes through `slotProps.root` and also permits other root elements.
  Link and Breadcrumbs fixture routes and stories, plus Link type tests, keep checks on native anchors only.
  Other consumers retain the shared preset.
- SearchBar delegates pointer focus to its input. SearchView handles keyboard events bubbling from native
  child actions in the results region. Their local accessibility exceptions do not change other components.

## Readable control flow

| Rule                                                                                                       | Project setting                                                           |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [`curly`](https://eslint.org/docs/latest/rules/curly)                                                      | `all`: braces for every conditional and loop body                         |
| [`@stylistic/curly-newline`](https://eslint.style/rules/curly-newline)                                     | Nonempty blocks have line breaks after `{` and before `}`                 |
| [`@stylistic/padding-line-between-statements`](https://eslint.style/rules/padding-line-between-statements) | Blank lines around declaration groups, around blocks, and before `return` |

Keep related declarations together. Use positive conditional blocks for optional work.
Separate measurements and DOM creation from lifecycle code when they obscure the main flow.
For example, [useRipple](../packages/react-md3e/src/internal/hooks/use-ripple.hook.ts) delegates
measurement to `measureRipple` and node creation to `createRippleInk`.

## Browser test synchronization

After client navigation, target elements on the destination route. While Next.js streams the new page,
a selector can still match a trigger on the previous page. For example, the Dialog test waits for
`/streaming` and uses the streaming-ready region. Verify that the streamed content loads its own styles
without relying on a stylesheet from the previous page.

When a Playwright test runs `AxeBuilder` against a Storybook iframe, use the Storybook global
`a11y.manual:!true` in that iframe's URL globals. The addon and AxeBuilder share an axe instance.
Concurrent automatic and manual scans can throw "Axe is already running". This setting is scoped to the
explicitly scanned iframe. Await the `AxeBuilder` scan and assert its results.
Other stories retain automatic checks. `!true` is Storybook's boolean
URL encoding, not the string "true".

Motion frame tests arm a `MutationObserver` before changing a component state. It pauses CSS motion
in the browser microtask that starts the transition, so a delayed Playwright command cannot miss a
short animation on a busy runner. Sampled search tests advance paused native animations through
`requestAnimationFrame` and `ResizeObserver` callbacks, then resume their remaining duration for Base UI's
native animation-end unmount and focus handoff.

Ripple geometry assertions use the feedback layer's local layout dimensions. Map pointer coordinates
from visual bounds into that space before checking the farthest-corner radius: `clientWidth` rounds
fractional widths, while `boundingBox()` retains them and includes transforms. `RIP-003` exercises a
fixed fractional surface with and without nonuniform scaling.
See the [PR #170 investigation](testing/pr-170-ci.md).

## CI job graph

[CI](../.github/workflows/ci.yml) runs on pushes to `main`, pull requests, and manual dispatch.
[Release](../.github/workflows/release.yml) calls the same workflow with the commit to verify.

1. **Install dependencies** restores an exact cache or runs `npm ci`. The key covers the runner platform,
   Node.js version, npm configuration, lockfile, and workspace manifests. The job caches root and workspace
   dependencies together, including symlinks. There are no partial-key fallbacks.
2. **Build package** uploads `dist` and generated theme files once. In parallel, **Prepare Playwright runtime**
   prepares a separate npm cache inside the pinned Playwright Noble image. Browser jobs use that cache,
   not native modules from the host runner. The image includes browsers, FFmpeg, and system libraries.
3. **TypeScript**, **Lint**, **Prettier**, **Customization reference**, **Package validation**, and
   **UI contract** run in parallel against the package build. One failure does not cancel the other checks.
4. **Unit tests** runs `npm run test:coverage` and `npm run test:release` after validation.
   Release verification runs `npm run test:unit` instead of collecting coverage again.
   HTTP tests need a production Next.js build and run later. Locally, `npm test` runs unit and HTTP tests.
5. The build matrix runs `build:fixture`, `build:fixture:webpack`, `build:webpack-subpaths`,
   `build:vite-fixture`, `build:storybook`, and `build:docs` in parallel. Next.js archives include hidden output and links
   but exclude the compiler cache. The [CSS checks](css-loading.md#verification) compare root and subpath imports.
6. **HTTP integration** and **Playwright** test Turbopack and Webpack separately.
   Each bundler uses four Playwright shards, with one worker per shard, zero retries, and no focused tests.
   Each shard uses its Next.js build, the Vite cases, and the Storybook preview.
   A separate [coverage run](#test-coverage) profiles Chromium without enabling the profiler in either test matrix.
7. **UI visual and interaction checks** uses the package and Storybook builds in the same pinned container.
   It compares checked-in images without updating them. The job also runs `npm run test:docs` against
   the static documentation artifact. **UI Quality Gate** requires this job to pass.
   [Baseline approval](testing/ui-quality.md#baseline-review) is a separate human review.
8. **check** aggregates prerequisites. Failed, skipped, or cancelled prerequisites fail the aggregate check.

The [dependency restore action](../.github/actions/restore-dependencies/action.yml) requires the exact
cache key. A missing cache fails the job. Build artifacts last one day. Browser diagnostics and
specification reports last seven days. The bundler, shard, and attempt distinguish browser artifacts.
UI evidence lasts fourteen days.

The container avoids repeated system package installation. In a [2026-12-03 CI run](https://github.com/flaut-org/react-md3e/actions/runs/47154961382/job/144429230842),
one shard spent 12 minutes 5 seconds downloading 35.1 MB of Ubuntu packages, compared with about
8 seconds for the browser tools. Caching only browser binaries would not remove that cost.
Each runner still pulls the image independently. See [Playwright containers](https://playwright.dev/docs/ci#via-containers),
[browser caching](https://playwright.dev/docs/ci#caching-browsers), and [GitHub cache strategies](https://github.com/actions/cache/blob/main/caching-strategies.md).

[Extended UI quality](../.github/workflows/ui-quality-extended.yml) runs manually, weekly, and on selected
PR events with the `ui-extended` label. It checks Chromium, Firefox, WebKit, reduced motion, Chromium touch
input, and isolated mutations.

### Test coverage

Run `npm run build` first. For unit coverage, run `npm run test:coverage`. The command rebuilds the theme
generator with a source map, runs `npm run test:unit`, and writes `coverage/unit/lcov.info`.

For E2E coverage, build the browser fixtures with source maps and run the [Chromium profile](../playwright.coverage.config.ts):

```sh
MD3E_E2E_COVERAGE=1 npm run build:fixture
MD3E_E2E_COVERAGE=1 npm run build:storybook
MD3E_E2E_COVERAGE=1 npm run build:vite-fixture
npm run test:coverage:e2e
```

The [Turbopack coverage build](../apps/next-fixture/next.config.ts) disables client minification and scope hoisting
to preserve each module's line mappings. With those optimizations, some hooks mapped to a single TypeScript line.

Before running HTTP tests again, run `npm run build:fixture` without the coverage variable.
Turbopack adds source map references to CSS, which changes the byte counts. CI keeps the two builds separate.

CI splits the same browser suite across four shards. The [report script](../scripts/e2e-coverage/browser-report.mjs)
merges the V8 counters. It uses indexed and flat source maps to trace Turbopack, Storybook, Vite,
and inline scripts back to TypeScript.
It writes `coverage/e2e/lcov.info`. This report measures client JavaScript, not server rendering or HTTP tests.
On each page, profiling stops before [the motion recorder](../packages/react-md3e/tests/browser/ui-quality/motion.ts)
starts sampling frames. The report excludes interactions after that point.

Both reports use the same [Monocart filters](../mcr.config.mjs) and count untested files in
[the package source](../packages/react-md3e/src/). The filters exclude tests, type declarations,
re-export indexes, generated files, and configuration files. They also exclude static styles, CSS selectors,
class maps, and token maps. Both reports still count theme generation, motion calculations, and geometry helpers.

For initial setup, grant the [Codecov GitHub App](https://github.com/apps/codecov) access to `flaut-org/react-md3e`.
CI uploads the reports to [Codecov](https://app.codecov.io/gh/flaut-org/react-md3e) on pushes to `main`,
pull requests, and manual runs. Use the `unit` and `e2e` flags to inspect each suite. The README badge shows
combined coverage. Uploads use GitHub OIDC instead of a stored token.
Codecov accepts tokenless uploads for pull requests from public forks.
[Project and patch coverage](../codecov.yml) are informational and do not block the `check` job.

### Reproduce a browser shard

After `npm run build`, run `npm run build:fixture` or `npm run build:fixture:webpack` for the target bundler.
Then run `npm run build:vite-fixture` and `npm run build:storybook`.
For the first shard, run `npm run test:browser -- --shard=1/4 --workers=1`.
Replace `1` with `2`, `3`, or `4` for another shard. Omitting both flags runs the full suite with two
local workers. See [Playwright sharding](https://playwright.dev/docs/test-sharding).

## GitHub Pages deployment

The [Documentation workflow](../.github/workflows/docs.yml) exports the Next.js site and publishes
`apps/docs/out/`. It does not publish the npm package. After enabling **GitHub Actions** in
**Settings → Pages → Build and deployment**, run **Actions → Documentation** on `main`.
Subsequent pushes to `main` rebuild the site when Pages is enabled.

The workflow takes the [base path](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath)
from `actions/configure-pages`. The default project URL uses `/react-md3e`. A custom domain uses the root.
Rebuild after changing domains because Next.js embeds the path at build time.

To use `react-md3e.flaut.travel`, verify the domain and save it in **Settings → Pages** before editing DNS.
Set the `react-md3e` CNAME to `flaut-org.github.io` without a repository path.
Enable **Enforce HTTPS** when the certificate is ready. An Actions deployment needs no CNAME file.
See [GitHub's custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
