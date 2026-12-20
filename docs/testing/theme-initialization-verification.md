# Theme initialization verification, 2026-12-05

The implementer reviewed `fix/color-scheme-initialization` at base `5c3cf21`. The
[initial inventory](theme-initialization-invariants.md) predates the new checks.
The implementer already knew about the reported Flaut defect and existing implementation.
The independent review appears separately below. These results do not expand browser support.

## Architecture amendments and retained failures

1. Four browser cases failed. A saved light preference on a dark OS and a saved dark preference on
   a light OS both showed the OS palette despite the correct document `color-scheme`. The same
   divergence appeared with denied storage and a nonce-restricted Content Security Policy (CSP).
   The reviewer inspected a failure screenshot with hydration blocked. It showed a dark application
   with light native controls. The expected colors did not change.
2. Next.js compiled `light-dark()` into compatibility variables in production CSS. The provider
   set local values based on the OS. Changing the document's native scheme did not update the
   compiler's selectors. Native `inherit` alone was insufficient.
3. The fix changed the CSS-free bootstrap design, not the first-paint requirement. The tested build
   included 486 bytes of extracted document scheme CSS. System declarations moved to the provider's
   explicit system selector. The bootstrap loaded document selectors for light, dark, and system.
   It accessed no private compiler variables. The native Node graph stayed CSS-free. The
   [theming guide](../theming.md) explains document ownership and reset order.
4. Code inspection revealed that the aggregate stylesheet alone could opt an application into
   document scheme management. The TPI-007 regression required the script marker to activate
   the selectors. Importing CSS alone left the document unchanged. TPI-004 retained the original
   geometry check with before and after rectangles.

The review saved initial failures in `test-results/theme-initialization-initial-failure/` and final
runs in `test-results/theme-initialization/`. No visual baselines changed or received approval.

One npm invocation failed before compilation because it forwarded arguments incorrectly. A concurrent
lint run reported missing exports while the build replaced `dist/`. Rerunning the documented build
and then lint passed. Neither setup failure counted as verification. No lint rules changed.

## Executed checks

Environment: Node 26.13.1, npm 11.20.0, macOS arm64, headless Chromium 156.0.8078.4,
1280 x 720 desktop viewport, emulated opposing OS color schemes and reduced motion for the control
geometry scenario. Physical devices, Firefox and WebKit were not exercised.

| Check                                                             | Result          | Scope                                                                                                                                                                                |
| ----------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run build`                                                   | PASS            | Theme generation, extracted document/provider CSS, JS and native Node graphs, declarations.                                                                                          |
| Focused script/provider unit tests                                | PASS, 10 tests  | Preference validation/fallback, storage exceptions, escaped custom key, nonce, existing slots and explicit inheritance.                                                              |
| `npm run test:unit`                                               | PASS, 490 tests | Complete existing library unit/slot suite after provider semantic changes.                                                                                                           |
| `npm run check:package`                                           | PASS            | All exports, CSS closure, packed files, native `react-server` bootstrap import, UI graph and source-map boundaries.                                                                  |
| `npm run typecheck`                                               | PASS            | Library/fixture, tooling and strict NodeNext/Bundler consumers; scope and preference types remain distinct.                                                                          |
| `npm run build:fixture`                                           | PASS            | Actual Next/Turbopack consumer compilation, including lowered static colors and server-created inline palette.                                                                       |
| `npm run test:http`                                               | PASS, 15 tests  | Production shell ordering, streamed content and existing server/automatic-CSS contracts.                                                                                             |
| `npm exec -- playwright test --config playwright.theme.config.ts` | PASS, 8 tests   | First-content frames before hydration, mount stability, persistence/reload, live system, denied storage, nested/custom scopes, disabled JavaScript, CSP and aggregate-CSS ownership. |
| `npm run check:ui-contract`                                       | PASS            | 90 registered requirements and eight test-policy checks; no skips, only, expected failures or weakened thresholds.                                                                   |
| `npm run lint:fix`, `npm run format`, `npm run format:check`      | PASS            | Sequential final checks after the package build; no unrelated source edits.                                                                                                          |

The focused browser config owns port 3115 and does not start or reuse the standard 3100/6106/3200
servers. Its server terminates when the run finishes. The library/fixture source graph remains RSC:
only the example's consumer controls hydrate, not the bootstrap or scope.

## Per-invariant results

| Invariant | Status | Evidence and limits                                                                                                                                                                                                   |
| --------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TPI-001   | PASS   | rAF samples begin when the scope exists, with external framework scripts gated. Both inverse OS/saved combinations remain the saved palette through hydration; no hydration console errors or initial system rewrite. |
| TPI-002   | PASS   | Invalid/inaccessible storage, browser live media changes and JavaScript-disabled production server HTML. Entirely disabled JS intentionally cannot read localStorage.                                                 |
| TPI-003   | PASS   | Explicit nested light/dark/system, nearest-parent inheritance and a server-created custom palette remain independent.                                                                                                 |
| TPI-004   | PASS   | Pointer and native keyboard activation, real storage readback, a new page/reload without the seeding init script, denied persistence and stable scope rectangles within the predeclared 0.5 CSS px tolerance.         |
| TPI-005   | PASS   | Native react-server import/package graph and production HTTP ordering show script before shell and streamed server scope. No runtime CSS generation/context added.                                                    |
| TPI-006   | PASS   | Escaped closing-script delimiters/HTML-sensitive data, nonce preservation and actual nonce-restricted response CSP while framework hydration is blocked.                                                              |
| TPI-007   | PASS   | Script is layout-inert; user switching retains geometry. The emitted public stylesheet alone leaves document ownership unchanged; its marker activates/deactivates the document rules.                                |

The reviewer inspected the original light-on-dark failure, `saved-light-before-hydration.png`,
and `saved-dark-before-hydration.png`. The final images showed the saved outer preference,
independent contrasting nested scopes, and the controller placeholder before hydration.
No visual anomaly remained in those frames. The review did not cover all accessibility,
physical touch, RTL, motion, or catalog scenarios.

## Review and release limits

The separate `theme_independent_qa` review passed within its pre-test inventory. It found no confirmed
defects or unresolved product anomalies. The reviewer changed no source, tests, or expected values.
The review saved local evidence in `test-results/ui-review/theme-independent-qa/`.

Independent checks included 14 production Chromium cases, 17 Node tests, 15 HTTP tests, and 243
boundary assertions. The Chromium cases comprised eight focused checks and six automatic CSS checks.
The reviewer inspected native frames at first paint and screenshots. Tests covered opposing OS
preferences, custom and nested scopes, chunked custom-color streams, nonces, hostile storage keys,
and denied writes. They also covered geometry with and without reduced motion, keyboard, emulated
touch, compact RTL, and resizing. In both light and dark modes, axe reported no violations or
incomplete checks. The review retained two diagnostic HTML setup errors and one apparent image
interpretation anomaly. Neither investigation required a product change.

Independent QA did not approve the PR or visual baselines. CI and full Webpack, Storybook, and Vite
consumer rebuilds were UNVERIFIED for that review. Other engines, physical devices, assistive technology,
forced colors, arbitrary consumer CSS conflicts, and unrelated popup integrations were also UNVERIFIED.
The package checks did not establish Figma parity. The later review corrected the initial minor
changeset to flag a source-breaking owner state type. The package version, publication state, and
Flaut repository did not change.

## Nonce diagnostics and callback migration in PR #177

The implementer verified this follow-up on 2026-12-05, without a new independent signoff.
The original inventory stayed intact. The review saved new criteria and failed and passing runs
under `test-results/ui-review/pr177-review-followup/`.

React 19.3.1 read the nonce through its DOM property during hydration. The minimum supported
[React 19.0.0 read the hidden attribute](https://github.com/facebook/react/blob/v19.0.0/packages/react-dom-bindings/src/client/DOMPropertyOperations.js#L18).
An isolated development build with React and React DOM 19.0 reproduced a nonce-only warning under
a CSP response. Server and client props matched, and the button hydrated successfully. The reviewer
retained the warning, hidden attribute, and unchanged nonce property. No dependency or lockfile changed.

The bootstrap applies `suppressHydrationWarning` only when its own nonce is nonempty. It does not
suppress warnings on the document, siblings, or scripts without a nonce. Three checks passed on
the same minimum peer version:

- Matching nonce and CSP produced no warning.
- Different storage keys without a nonce produced a warning.
- An unrelated sibling mismatch produced a warning.

Playwright selects the server React runtime before test imports and preserves an explicit `NODE_ENV`.
The browser bundle uses development mode separately. This prevents Vite fixture compilation from
mixing cached development JSX with a production server renderer.

On the pinned runtime, [the theme configuration](../../playwright.theme.config.ts) passed the eight
original production checks and three development hydration checks. The latter checked nonce hiding,
a single initialization, invisible script layout, and an increment after button hydration. The reviewer
inspected `nonce-csp-hydrated.png`. Only the expected native counter button was visible.
No visual baselines were created or updated.

Local checks passed for package and production Next.js builds, 490 unit tests, 15 HTTP checks,
lint, types, formatting, package boundaries, and UI contracts. Type checks included NodeNext and
Bundler consumers. The reviewer corrected the fixture path and exact optional property setup
without relaxing acceptance criteria. [PR #177](https://github.com/flaut-org/react-md3e/pull/177)
records the later CI run. It does not change the original visual, browser, or device limits.

`ThemeProviderOwnerState.colorScheme` accepts four scope values.
There is no callback compatibility shim or mapping of `inherit` to `system`. The changeset flags the
source break, and [the migration](../theming.md#alpha-migration-callback-scheme-types) explains changing
local/helper annotations to `ColorSchemeScope` or explicitly narrowing before persistence. Public type
fixtures cover both the inherited owner-state value and the narrowed three-valued preference.
