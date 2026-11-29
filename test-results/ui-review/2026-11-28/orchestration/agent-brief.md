# Independent catalog QA — original scope and execution contract

The user requests a comprehensive independent audit of EVERY implemented public React component,
one separate UI QA subagent per component, parallel batches under the concurrency limit. Audit and
backlog only: do not fix components, modify tests, update baselines, weaken criteria, or create Issues.
Report bugs, visual/specification/accessibility/API/performance defects, improvements, missing
features and nice-to-haves. Full Figma parity is not required. The parent consolidates duplicates,
creates an English GitHub Issue for each independent actionable finding, uses existing labels and
milestone 1, publishes permanent GitHub-hosted evidence, and verifies all created Issues.

You own ONLY the component assigned in your task and its diagnostic directory below. Other agents
are concurrently auditing other components; do not revert or modify their files. Public composition
parts have their own independent agents. Exercise composition as integration without claiming to be
the independent auditor for those other components. Shared architecture findings should list all
affected components with evidence and a common mechanism, not speculative catalog-wide claims.

Read AGENTS.md, README.md, docs/architecture.md, docs/testing/ui-quality.md,
docs/testing/ui-quality-report.template.md, .codex/agents/ui-qa.toml, relevant docs/components/*.md,
public types/exports and testing utilities. Complete and save a DATED initial UI Invariant Discovery
BEFORE UI checks, existing results/screenshots or implementation conclusions. Consult all six bases;
cover seven invariant categories; record sources/access/gaps, explicit vs derived vs hypotheses,
exceptions/counterexamples, predeclared tolerances, scenario matrix, spatial/motion envelopes and
decision/evidence criteria. At least two boundary/exploratory cases. Preserve initial-inventory.md;
append post-observation amendments in report.md. No existing test/snapshot is a correctness oracle.

Worktree: /Users/abriginets/react-md3e, original clean HEAD
7d51532e4ab8785c9ccca063079a47de7272f435 (2026-11-28 audit).
Node/npm: use asdf exec (26.13.1 / 11.20.0). Dependency versions are installed/pinned.
Parent rebuilds package, Storybook and production Next fixture ONCE. Do not run global builds,
formatters, baseline updates, root test suites, or global output cleaners.

Shared services (parent starts them; check readiness if first batch):
- Built Storybook: http://127.0.0.1:6106/iframe.html and /index.json.
- Diagnostic Vite: http://127.0.0.1:6206/ . Root is the repository.
  Create your own harness.html + harness.tsx under YOUR diagnostic directory, import React,
  createRoot from react-dom/client and components from @flaut-travel/react-md3e (BUILT PUBLIC
  PACKAGE, never TS source aliases). URL is /test-results/ui-review/2026-11-28/<slug>/harness.html.
  Vite handles JSX automatic. Include @fontsource/roboto weights as needed and ThemeProvider.
  This lets you test unsupported-by-storybook boundary scenarios without editing product/stories.
- Production Next: http://127.0.0.1:3100/ (read routes for relevant integration if applicable).
- Firefox/WebKit installation is owned by parent. Chromium is installed. Use installed Playwright.

Browser startup verified: Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2, macOS arm64.
Firefox on macOS 27 fails with "Could not find profile folder" because its app-data directory
lookup encounters TCC (https://github.com/microsoft/playwright/issues/42768). Parent verified the
documented isolated-app-data control succeeds. Launch Firefox with
`env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-<your-slug>' }`
after mkdir for that per-agent directory. This changes ONLY the spawned browser's app-data path,
not HOME or real user browser data. Retain the initial failure if you encounter it, record this
environment workaround, and test Firefox rather than treating the solved launch issue as a block.
The sandbox blocks ordinary loopback curl/browser launches on this host. Use exec_command with
require_escalated for authorized local HTTP and actual-browser QA from the first such operation;
repeated ECONNREFUSED/EPERM inside the sandbox is not a product/server failure.

DIAGNOSTIC CACHE CONTROL (discovered during first batch): Vite 7 ignores `test-results/` in its
watcher. A module already requested before edits can remain cached after editing the file. Never
rely on HMR/reload alone. After EVERY harness module edit use an immutable NEW module filename
(e.g. harness-v2.tsx and an HTML referencing it), or a distinct module `?v=` query, and verify an
explicit data-harness-version marker plus relevant actual DOM props/computed values. Preserve
invalid stale-fixture attempts as recorder/fixture artifacts and rerun only affected checks.
Initial loads of unique modules are fresh. This is diagnostic infrastructure, not a product defect.
For mobile contexts with isMobile:true, include a viewport meta tag and assert actual innerWidth /
documentElement.clientWidth against the intended CSS viewport. A configured viewport alone may
silently render a980px layout without that tag. Retain invalid attempts and correct before claims.

All diagnostics, scripts, harnesses, screenshots, clips, logs and reports go ONLY in
test-results/ui-review/2026-11-28/<your-slug>/ . Ensure any Playwright config/report/outputDir and
video/traces are also isolated here. Playwright's default output cleanup MUST NOT touch sibling dirs.
Do not launch shared services or edit shared config. For ad-hoc scripts, Node's TS stripping can
import the shared motion.ts/spatial.ts utilities; diagnostic TS may import utility source since it
is tooling, but the component consumer MUST import the built package. Use recordMotion and
analyzeSpatialConstraints/expectSpatialConstraints on actual paired rectangles. Stop takes a
TestInfo-like outputPath/outputDir/attach adapter in ad-hoc scripts. Run bounded commands; use
exec sessions/polling rather than blocking the orchestrator. Browser launch/loopback/network may
need exec_command require_escalated: this task explicitly authorizes QA in real browsers.

After discovery perform real-browser exploratory, visual, behavioral, intermediate normal/reduced
motion/layout and spatial checks, integration stress, keyboard, emulated touch, accessibility
(axe + manual semantics/focus), themes, RTL, constrained/long content, responsive resize, and
Chromium/Firefox/WebKit checks as applicable. Do not limit investigation to existing tests/stories.
Actually VIEW meaningful screenshots/native frames using tools.view_image; list viewed images.
Inspect console, event counts, focus, hit testing and anomalies even on green assertions. Use exact
accessible official MD3/Expressive, AndroidX or web standards sources via browsing. Record source
limitations and adaptations honestly. Measure cadence/truncation/intermediate poses; inadequate
motion evidence stays UNVERIFIED. Continuous animations and static parts need component-specific
contracts/NOT APPLICABLE rationale, never an invented generic no-overshoot rule.

Do not turn suspected anomalies into confirmed defects. Reproduce, compare states and discriminate
fixture/recorder/oracle vs component behavior; retain failed attempts. Confirmed defects are FAIL;
unresolved anomalies are UNVERIFIED with investigation next steps. Missing capabilities may be
improvement/missing-feature findings with a demonstrated public API gap and source/user rationale.
Known documented partial support is eligible backlog, not a surprise regression. Do not manufacture
one issue per unchecked checklist item; report reusable methodological gaps separately.

Required deliverables in your directory:
1. initial-inventory.md (saved before UI observation, immutable), report.md following template,
   scripts/harnesses/raw diagnostics and actually inspected visual evidence.
2. findings.json: JSON array (empty if none). Every item has id, component, title (English), category
   (bug|visual defect|specification deviation|accessibility|API inconsistency|performance|improvement|
   missing feature|nice-to-have|investigation), severity (critical|high|medium|low), priority (P0-P3),
   confidence (confirmed|investigation|proposal), description, steps (array), expected, actual,
   environment, invariantIds (array), sources (array of {url,note}), evidence (array of RELATIVE paths
   from repository root to images/raw evidence), rootCause (or unknown), suggestedSolution,
   acceptanceCriteria (array), regressionRecommendations (array), affectedComponents (array).
3. summary.json: component, slug, discoverySavedAt, firstUiCheckAt, browsers (actual versions),
   checklist (15 workflow rows with status + evidence/limits), findingsCount, methodologyGaps,
   unverified, imagesViewed (relative paths). Overall result FAIL if confirmed defect; otherwise
   UNVERIFIED when relevant coverage incomplete. State narrow PASS scopes precisely.

Return a CONCISE handoff: component, files, actual browsers, confirmed/proposed finding titles and
severities, image paths and important limits. Never post Issues/upload assets yourself. Parent is
orchestrator and uses your independent evidence. Keep agent turn focused but complete the assigned
component audit rather than stopping after source review or one happy-path screenshot.

Catalog-wide scope discipline: make depth commensurate with this component's actual contract. A
static composition part still needs independent invariants/browser evidence but does not need a
second exhaustive audit of its parent. Complete the finite scenario matrix, investigate relevant
anomalies with discriminating controls, and record unresolved limits honestly. Route unrelated-owner
observations to parent rather than recursively auditing those components. Prefer concise falsifiable
inventories/results and useful inspected contact sheets to repetitive boilerplate or redundant images.
Development Vite root imports are not a production tree-shaking/performance oracle; use production
consumer evidence for such claims. Full external source downloads stay local; cite exact accessible
official URLs/revisions in findings instead of attaching wholesale third-party text payloads.
For accepted native attributes, compare meaningful ordinary semantics with equivalent bare HTML
controls (including hidden where appropriate), not just attribute presence. Separate deliberate
consumer CSS overrides and stateful-widget visibility contracts from default presentation behavior.

Official-source access control: a web-tool cache miss on a pinned AndroidX URL does not establish
that HTTPS content is unavailable. Direct authorized HTTPS (curl/fetch with network escalation)
succeeded for pinned AndroidX revision160825094a81825468a95b115bfb1b541e549856 in the typography
audit, e.g. compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/
TypeScaleTokens.kt on raw.githubusercontent.com/androidx/androidx/<revision>/<path>. Use the relevant
revision/path from the component design document, try direct HTTPS before marking access blocked,
and retain status/revision/access date. Do not treat another component's numerical values as the
assigned component's specification. Cite exact source URLs; keep wholesale source downloads local.
For an accepted polymorphic component/render API, include a ref/DOM-prop-forwarding function
component with a non-native rendered tag and an equivalent intrinsic-string/native-tag control.
Derive the intended role, native/non-native activation and disabled behavior from the assigned
component's own public contract; typeof function is not itself evidence of native DOM semantics.
Do not extend this scenario to components whose public API intentionally rejects such composition.

IMPORTANT OFFICIAL MD3 ACCESS CONTROL (2026-11-28T21:37:15.203Z): web.open on m3.material.io
returns only "requires JavaScript", but the SAME official site renders successfully in the installed
real Chromium browser with JavaScript: HTTPS200, correct title,3828 visible body characters and zero
failed requests on the homepage after6s. See catalog/official-source-access-control.json. Therefore
DO NOT mark the official MD3 source unavailable based solely on the text/web tool shell. Open your
EXACT component specification URL in Playwright, wait for loaded guideline content, inspect relevant
styles/specs/guidelines tabs or links, and record access/URL/revision if available. A homepage probe
is not proof every component page works; confirm your actual source. Capture only useful excerpts/
metadata and cite exact official URLs, not wholesale copyrighted source text in public evidence.
Compare the independently declared contract to accessible official guidance. If this adds/corrects
an invariant, preserve the original and append source/timing/rationale before affected reruns.
Capture discovery/write/first-component-UI timestamps mechanically (Date.toISOString or file metadata),
not an estimated clock label. Official-source browser reading is reference consultation; record the
first library-component UI observation distinctly so the pre-observation discovery ordering is clear.
For form-like controls, cover supported native form/fieldset interoperation with equivalent native
inputs and actual input/callback/form outcomes; attribute presence or a disabled-looking wrapper
is insufficient. Derive applicable behavior from the assigned public contract and purpose, including
legitimate native first-legend exceptions. Do not impose form-control rules on unrelated bare spans.
For keyboard composites, compare pointer-first and keyboard-first entry on fresh pages/contexts,
then actual Tab/Shift+Tab exit as well as internal arrow navigation. Derive the permitted tab-stop
model from that component's own contract (plain collections and multi-action rows may differ).
Do not let earlier keyboard initialization silently substitute for first-use pointer behavior.
For form-participating controls with an accepted uncontrolled defaultChecked/defaultValue API, include
one native reset-button or form.reset() comparison after real user editing. Compare visible/ARIA
state, native checked/value and FormData against the initial default and equivalent bare control;
app reset/remount is a different operation. Preserve ordinary reset callback semantics and do not
invent automatic controlled-state reset. If only controlled ownership is public, record N/A with
API evidence instead of forcing unsupported props. Existing adequate retained evidence may be reused.
Keep wholesale external-reference downloads under your own source-local/ directory (or an explicitly
named source/reference local-only directory), and declare relative localOnlyDoNotPublish paths in
summary.json. Paraphrased access metadata and exact reference URLs stay public-safe; useful excerpt
images may be separate with citation. Do not put a direct finding attachment inside a local-only
source directory. This is publication curation, not permission to delete source evidence.
Environment controls (not evidence about your component): macOS WebKit ordinary Tab can skip bare
native buttons/links/radios under the current keyboard preference; compare equivalent native props,
actual focused opener, text-input sentinels and Option+Tab before product attribution. A computed
forced-colors media match does not prove real UA color substitution: check CSS.supports and native
auto/none controls in each engine; WebKit emulation on this host has shown unsupported adjustment.
Retain failed original oracles and classify corrected platform exceptions explicitly. Concurrent
locator screenshots can interfere with native recordings; use clean screenshot-free discrimination
if paint bands/padding anomalies appear. The cached Playwright ffmpeg lacks some fps/tile filters;
individual native-frame seeks and unaltered labelled contact composition work without installing tools.
Prefer source-access-control.json for sanitized public source metadata. If using a legacy filename
such as source-access.json or sources.json, declare that JSON path in summary.publicSafeSourceMetadata
(array of relative paths); parent reviews it so publication can distinguish metadata from wholesale
reference payloads. Never put full article/source bodies in that public-safe declaration.
RSC oracle control: bare Node --conditions=react-server does not transform 'use client' modules into
client references. A mixed root/family barrel can therefore fail on eager client-hook imports even
when real Next RSC boundaries work. Pure server-only subpaths are different. Do not classify that
standalone invocation as a product bug without an explicit promise; verify actual server-authored
Next import/text-x-component or streaming evidence and emitted boundaries. Ordinary SSR HTML alone
also cannot establish RSC purity, since client components can produce server HTML. Preserve each
failed diagnostic and distinguish native Node CSS-free import checks from framework RSC execution.

Native reset cancellation protocol: where uncontrolled defaults/native form participation are public, include one cancelled reset (React onReset and/or a native cancelable reset listener with preventDefault) against an equivalent bare input. Record event propagation/order, final defaultPrevented, visible/model/native/FormData outcomes and callbacks. A normal uncancelled reset and a consumer cancelling that reset are separate contracts; caller-controlled value ownership remains separate. This is a general native-form boundary case, not evidence that any assigned component fails.

Finite scope efficiency: keep inventories/reports component-specific and concise; do not reproduce raw JSON or create a full prop Cartesian product. A static composition part needs static semantics/layout/browser evidence plus one meaningful normal/reduced parent-motion integration, not a new exhaustive parent audit. Use a few useful viewed contact sheets and exact raw links instead of redundant frame/variant sweeps. Complete the declared finite matrix, discriminate relevant anomalies, and report residual limits; do not expand recursively into other owners. This narrows redundant work, never correctness criteria or source-supported constraints.
