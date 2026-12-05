# Theme initialization verification

Date: 2026-12-05. Implementation worktree: `fix/color-scheme-initialization`, based on `5c3cf21`.
This is the implementer's evidence, not independent QA or a browser-support expansion.
The [initial invariant inventory](theme-initialization-invariants.md) was recorded before new tests
were executed and is preserved. The previously reported Flaut defect and existing code were known.

## Architecture amendments and retained failures

1. **First browser run: four genuine failures.** Saved light on dark OS and saved dark on light OS
   displayed the OS palette despite a correct native document `color-scheme`; a storage-denied
   switch and nonce-restricted CSP reproduced the same divergence. The expected color assertions
   were retained. A viewed initial failure screenshot showed the dark application with native
   light controls while hydration was blocked.
2. Inspecting actual production CSS established the cause: Next's CSS compiler lowered
   `light-dark()` into declarative compatibility variables. The base provider's dual scheme
   established local OS-driven values, and changing native document style did not update the
   compiler's selectors. Native `inherit` alone was therefore insufficient.
3. The initial CSS-free-bootstrap implementation target was revised, not the first-paint oracle:
   the bootstrap now brings 486 bytes of extracted document-scheme CSS. System declarations moved
   from the provider base onto its explicit system selector, and document light/dark/system selectors
   accompany the bootstrap. No private compiler variables are read or written. The native Node
   graph remains CSS-free under the normal package contract. Documentation explains document
   ownership and placing generic resets below library rules.
4. Before testing the final edge, inspection found that the aggregate stylesheet could otherwise
   opt an application into global document scheme management without rendering the bootstrap.
   TPI-007 was extended with a scoped ownership regression: document selectors require the script
   marker's presence. Importing CSS alone remains inert. The original geometry invariant remains
   covered by TPI-004's before/after rectangles.

Initial failure artifacts are retained locally under
`test-results/theme-initialization-initial-failure/`; final runs use
`test-results/theme-initialization/`. No visual baselines were changed or approved.

An invalid npm argument forwarding attempt failed before a package compile and was rerun using
the documented build command. One lint run overlapped package clean/build and reported unresolved
exports while dist was temporarily absent; sequential lint after the completed build passed.
Neither incident was counted as verification or suppressed through rule changes.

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

Images actually opened with vision tooling: the initial failing light-on-dark screenshot, and both
`saved-light-before-hydration.png` and `saved-dark-before-hydration.png` in their corresponding final
test directories. They show the correct outer preference, independent contrasting nested scopes,
and the unhydrated controller placeholder. No unexplained visual anomaly remains in those inspected
frames. This is not an exhaustive accessibility, physical-touch, RTL, motion or full-catalog audit.

## Review and release limits

Independent QA completed in the separate `theme_independent_qa` agent session: PASS within its
retained pre-test inventory, with no confirmed defects or unresolved product anomalies. That reviewer
did not modify source, tests or expected values. Its local report and artifacts are retained under
`test-results/ui-review/theme-independent-qa/` rather than committed as generated output.

The independent session exercised 14 production Chromium browser cases (eight focused and six
existing automatic-CSS cases), 17 Node tests, 15 HTTP tests and 243 boundary assertions. It actually
viewed first-content native frames and screenshots; tested opposing OS preferences, custom/nested
scopes, genuinely chunked custom-color streams, nonce/hostile-key controls, denied storage writes,
normal/reduced geometry, keyboard, emulated touch and compact RTL/resizing; and obtained zero axe
violations or incomplete checks in both light and dark fixture modes. Two diagnostic HTML-rendering
setup errors and one apparent image-interpretation anomaly were investigated and retained, not hidden
as passing checks. Neither required a product change.

This independent QA is not a human PR approval or visual-baseline signoff. CI, full Webpack,
Storybook and Vite consumer rebuilds were not rerun for this targeted theme change and remain
UNVERIFIED here. Other engines, physical devices, assistive technologies, forced colors, arbitrary
consumer CSS conflicts and unrelated popup-family integrations remain UNVERIFIED. Existing package
checks do not substitute for those jobs. No Figma parity is claimed. The review follow-up below
corrects the initial additive/minor changeset classification to flag the source-breaking owner-state
type. Package version and publication state are deliberately unchanged. Flaut's repository is untouched.

## PR177 review follow-up: nonce diagnostics and callback migration

Recorded 2026-12-05 after the original verification. The retained original inventory is unchanged;
new pre-test criteria and failed/passing evidence are under
`test-results/ui-review/pr177-review-followup/`. This follow-up was verified by the implementing
agent, not represented as a new independent QA signoff.

The installed React19.3.1 reads a nonce through its DOM property during hydration, but the supported
minimum [React19.0.0 reads the hidden attribute](https://github.com/facebook/react/blob/v19.0.0/packages/react-dom-bindings/src/client/DOMPropertyOperations.js#L18).
An isolated React/React DOM19.0 development runtime reproduced a real nonce-only warning under an
actual CSP response, despite matching server/client props and successful button hydration. The
original warning, hidden attribute and unchanged nonce property were retained. No repository runtime
dependency or lockfile was changed to run this minimum-peer check.

The bootstrap now applies `suppressHydrationWarning` only when its own nonce is nonempty. It does not
suppress the document, siblings or a non-nonced script's configuration. The unchanged minimum-peer
harness subsequently passed three cases: matching nonce/CSP without warnings; different non-nonced
storage key with a real warning; unrelated sibling mismatch with a real warning. These positive
diagnostic controls prevent treating blanket suppression as the fix.

Playwright chooses the server React runtime before test imports, independently of the explicitly
development browser bundle. This reuses the already diagnosed Vite/SSR environment isolation from
the CSS integration work; fixture compilation cannot silently mix cached development JSX with a
production server renderer. An explicitly configured NODE_ENV is preserved.

On the pinned runtime, `playwright.theme.config.ts` now runs **11 passing cases**: the original eight
production no-flash checks and three new development SSR/hydration diagnostic cases. The new checks
assert actual CSP nonce hiding, a single initialization, hidden script layout and a genuinely hydrated
button increment. The `nonce-csp-hydrated.png` screenshot was opened with vision tooling; it shows only
the expected native Count1 button, not a rendered bootstrap. No visual baselines were created or updated.

Package/production Next builds, **490 unit tests**, **15 HTTP checks**, lint, full types (including
NodeNext/Bundler consumers), formatting, package boundaries and UI-contract checks passed locally.
Original fixture path and exact-optional-prop diagnostic setup failures were corrected without
loosening acceptance criteria. Fresh full CI is recorded on the PR; unrelated visual/browser/device
limits from the original report are not reclassified as newly tested by this small follow-up.

`ThemeProviderOwnerState.colorScheme` intentionally remains the honest four-valued scope type.
There is no callback compatibility shim or mapping of `inherit` to `system`. The changeset flags the
source break, and [the migration](../theming.md#alpha-migration-callback-scheme-types) explains changing
local/helper annotations to `ColorSchemeScope` or explicitly narrowing before persistence. Public type
fixtures cover both the inherited owner-state value and the narrowed three-valued preference.
