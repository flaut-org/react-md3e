# Surface UI QA report

**Overall result: FAIL.** Two confirmed user-facing failures: native `hidden` is overridden in all three engines; WebKit activates a child through a visually clipped corner. Two low-priority presentation-documentation proposals are separately classified.

Task: independent catalog audit/backlog only; exact original requirements in `../orchestration/original-user-request.md` and execution contract in `../orchestration/agent-brief.md`.
Purpose/public scope: server-compatible native container with MD3 fill/content colors, corner roles, optional clipping, outline and shadow; caller owns layout and interactions.
Reviewer: independent `/root/qa_surface`. HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`. Surface source diff remained empty. Only this diagnostic directory was changed. No component, test, threshold, baseline or implementation-documentation edits; no Issue or approval submitted.

## UI Invariant Discovery — complete before testing

Immutable inventory: `initial-inventory.md` (v1). Actual file creation: **2026-11-28T21:01:51.699Z**. First browser check: **2026-11-28T21:05:58.329Z** (`evidence/raw-results.json`). The inventory's manually entered 21:01:00 label was rounded prematurely; actual metadata is reported here without altering the original. The initial report was created at 21:05:53.205Z, before the browser run. Its 21:07 amendment labels were a timestamp transcription mistake; the preserved initial report is `evidence/report-before-execution.md`. Source/criterion amendments were written before observing the browser, as file creation and the sequential tool log establish. No retrospective blind-discovery claim is made for later amendments.

The inventory records all six bases, all seven categories, anatomy/state/input map, source access limits, legitimate counterexamples, tolerances, explicit/derived/hypothesis designations, per-invariant criteria, and two boundary journeys. Documentation's unsolicited Verification paragraph/test claims were exposed before discovery and explicitly excluded as oracles. Existing tests were read only after inventory save; no existing results/baselines were used as expected behavior.

Sources actually consulted before UI:

| Basis | Accessible basis / gap |
| --- | --- |
| Official specification | [Android Surface API](https://developer.android.com/reference/kotlin/androidx/compose/material3/Surface.composable), current page accessed 2026-11-28, API notes 1.4.0; shaped fill/content/border/shadow responsibilities. Web API intentionally differs in optional clipping and no tonal overlay. MD3 corner/elevation pages were JavaScript shells; pinned AndroidX source fetch failed; no Figma access/parity claim. |
| Component purpose | Structural container for caller-owned content; preserves reading and operability without inventing selection/click/overlay state. |
| Public contract | `docs/components/surface.md`, public `surface.types.ts`/index, `docs/theming.md`, README/architecture at audit HEAD. Nine native tags, ten corners, seventeen color pairs, elevation0–5, 1px outline, clip=false, native props/ref/class/style. |
| Spatial relationships | Root normal flow, opt-in clipping, fixed border-box bounds, nested theme roles; own shadow does not imply z-index or background tint. |
| Expected interactions | Passive root, native child input and consumer event bubbling, native hidden/inert; no Surface-specific dismissal/value state. |
| General UI quality | [W3C reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [focus visibility guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html), and [HTML hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute), Living Standard updated 2026-11-27. |

### Inventory amendments

| Revision / actual timing | IDs | Trigger and classification | Source/rationale and retained evidence | Affected check |
| --- | --- | --- | --- | --- |
| v1.1 / before first UI, report file21:05:53.205Z | SF-06 | Before observation: added official native-attribute support | HTML hidden defines nonrendered content and warns author display rules can override it; criterion unchanged. | Three-engine minimal hidden/control cases. |
| v1.1 / before first UI, report file21:05:53.205Z | SF-08 | Before observation: challenged marker invariance with documented border | 1px outlined border legitimately shifts an absolute child by its border inset. Root stays fixed; marker offset24–25px. Original source and amendment preserved in initial report. | Shared paired spatial rules; no post-run tolerance change. |
| v1.2 / after observation, 21:06–21:09Z | SF-06, SF-07 | Native controls exposed a hypothesis gap | Public `component` contract promises native tag/semantics, not preservation of UA display. `component="span"` is block in every engine, splitting the surrounding line; this alone is **not a confirmed defect**. Keep inline-layout expectation UNVERIFIED; propose documenting the default display. WebKit native Tab preference also needs a control, not an assumed focus-on-click oracle. | Minimal plain span/button/input and Surface comparisons; explicit focus+Enter/Space and Option+Tab. |
| v1.2 / after observation, 21:06–21:09Z | SF-11 | Raw root react-server import failed | `scripts/check-package.mjs:134` explains native Node does not interpret client-reference directives. The root barrel includes legitimate client leaves; the pure Surface subpath and actual Next RSC root import are appropriate controls. Preserve raw failure, correct only the unsupported raw-root oracle. | Pure react-server subpath succeeded; production root-import SSR/no-JS/streaming succeeded. |
| v1.3 / after observation, 21:09Z | SF-04 | Added source clarification, no relaxed safety criterion | [Overflow3](https://www.w3.org/TR/css-overflow-3/#corner-clipping), WD2025-10-07, confirms rounded clipping. [UI4 hit testing](https://www.w3.org/TR/css-ui-4/#pointer-events-control), WD2026-01-20, notes normal hit testing is not fully specified. [Masking1](https://www.w3.org/TR/css-masking-1/#clipping-paths), CRD2021-08-05, excludes clipped-out regions for clip paths. The Surface failure is a **derived usability/hit-region violation**, not a claim that overflow violates the clip-path specification. | Same real click rejects on Chromium/Firefox and activates on WebKit; native CSS control also activates. |
| v1.3 / after story/source observation | SF-12, visual/integration proposal | Discovery addition: Storybook controls omit public roles | Public docs expose17 roles; `stories/surface.stories.tsx` color options12 omit surfaceDim, surfaceBright, secondary, tertiary and error. Expectation that the playground exposes documented supported choices is an improvement proposal, not a shipped component defect. | Read public docs/story options; actual harness exercised all17. |

## Execution and invariant results

Executed macOS arm64, Node26.13.1/npm11.20.0 through asdf, pinned Playwright1.64.1. Browsers: **Chromium156.0.8078.4, Firefox157.0, WebKit27.2**. Firefox isolated `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-surface` used from first launch per documented host workaround. No launch failure occurred in this session.

Desktop1280×900, compact320×640, mobile390×844 (`innerWidth=clientWidth=390`, touchPoints1), DPR1. Main harness version `surface-v1`; minimal control `surface-native-v1`, immutable unique modules. No fixture-cache stale attempts. Light/dark defaults, forest light/dark, expressive palette/standard-motion theme, RTL and LTR, 32px vs16px text, fixed/constrained/scrolling/hidden/transformed ancestors, visible native/library child input, nested Popover composition. Shared services6106/6206/3100 were reused.

Reproduction commands (services already running):

```sh
asdf exec node test-results/ui-review/2026-11-28/surface/audit.mts
asdf exec node test-results/ui-review/2026-11-28/surface/investigate.mts
asdf exec node test-results/ui-review/2026-11-28/surface/native-frame-review.mts
asdf exec node test-results/ui-review/2026-11-28/surface/final-evidence.mts
```

These are isolated diagnostics, not changed repository tests. The scripts finished; criteria evaluation independently records four FAIL rows (hidden in3 engines, clipped hit target in WebKit) in `evidence/assertion-results.json`. No failures were suppressed. Native Node SSR and pure react-server subpath output are in `evidence/native-ssr.html`, `react-server-subpath.json`, `root-native-import.json`. The invalid raw-root react-server attempt is retained in `root-react-server-attempt.log`. Bundled ffmpeg could inspect metadata but lacked a VP9 decoder; native Chromium video decode/canvas extraction succeeded (`native-frame-review.json`). No video-derived claim relies on the failed ffmpeg attempt.

| Invariant / version | Result | Expected vs actual / scope | Evidence / limits |
| --- | --- | --- | --- |
| SF-01 /v1 | PASS | All default radii0/4/8/12/16/20/28/32/48/9999; custom18/23/37/53 match. All3 engines. | `raw-results.json`, `assertion-results.json`, viewed gallery images. Pinned MD3/Figma exact parity UNVERIFIED. |
| SF-02 /v1 | PASS | 17 role/background/foreground/child-color pairs ×5 scheme/theme states ×3 engines =255 paired samples, no mismatches; elevated fill remains primaryContainer. | Role references independently resolve public CSS variables. Custom nested portal tertiaryContainer also matches default roles. Generated contrast only representative axe, no universal arbitrary-theme contrast claim. |
| SF-03 /v1 | PASS | Six distinct shadows including none; 1px outlineVariant; fixed140×72 elevation and250×72 outlined bounds stay authored. All3. | Viewed light/dark gallery; Android shadow rasterization excluded by web adaptation. |
| SF-04 /v1+1.3 | FAIL | clip=false outside hit/paint preserved and real keyboard ring visible. clip=true visibly masks corner in all3, outside rectangle rejects all3. At rounded corner(2,2), WebKit still activates the invisible child; Chromium/Firefox reject. | Minimal native CSS control reproduces WebKit. `investigation-results.json`, `webkit-corner-click.json`, viewed `webkit-corner-hit-target.png`. Engine-exposed user-facing failure, not attributed to React. |
| SF-05 /v1 | PASS | Compact320 viewport actual scrollWidth320 in all3. 220px content at32px font wraps/grows to962px (961 WebKit); no inner overflow; following sibling starts at root bottom. Added text grows further; scroll action reachable. | `raw-results.json`, viewed compact screenshots. Unbreakable caller content intentionally configured to wrap; no claim Surface invents word wrapping. |
| SF-06 /v1+1.2 | FAIL | All9 tags/ref identities and caller attrs/style work; inert child rejects focus. Hidden=true is present but root remains display:block; minimal936×24 box and child focus/Enter activate all3. Plain hidden div has zero boxes. Inline span expected display remains an unresolved contract hypothesis. | `investigation-results.json`, native screenshots, root CSS source. Inline surprise is proposal only; hidden is confirmed. |
| SF-07 /v1+1.2 | PASS (visible child scope) | Visible children retain input/editing, one native/library click and one root bubble per action; passive root adds no Tab stop/role. Explicit focus Enter/Space gives two activations in each native button control, all3. Chromium/Firefox Tab full sequence; WebKit Option+Tab same native and Surface sequence. | Original WebKit click-did-not-focus assumption retained; corrected with explicit focus and plain control, not a Surface failure. Hidden keyboard behavior already FAIL under SF-06. |
| SF-08 /v1.1 | PASS (static stability); owned interpolation NOT APPLICABLE | 12 updates per normal/reduced case; root240px parent inset10 with root220×80 stable; marker24–25 inset. 37 paired frames each, no violations, no running root/subtree animations. | Shared recordMotion/analyzeSpatialConstraints, `spatial-no-preference.json`, `spatial-reduce.json`; max rAF gaps18.7/18.6ms, nontruncated. Static Surface owns no movement, overshoot or interpolation. Native video frames at2.6/3.2/3.8s viewed; not a full child-Popover motion audit. |
| SF-09 /v1 | PASS (Chromium forced-colors scope) | Canvas white/CanvasText black, visible1px boundaries, no shadows across all17 roles and outline. | Viewed `chromium-forced-colors.png`, raw system-color probes. Other-engine forced-color emulation unexecuted, UNVERIFIED. |
| SF-10 /v1 | PASS (Surface noninterference) | Visible native/library controls work; portaled nested Surface is painted, hit-testable and activatable from normal and max-width240/overflow-hidden/transformed parent. Escape completion restores trigger. | `investigation-results.json`, viewed settled popup. Initial immediate focus read was before close completion; resolved below. Full child widget transitions/stack audits are not claimed. |
| SF-11 /v1.2 | PASS (scoped) | Pure Surface react-server import succeeds, native SSR renders semantic section; no client directive/hooks in emitted Surface module, static CSS imports. Actual production Next root import renders custom radius18 without JS, hydrates refs without errors, streamed Surface appears radius12. | Raw Node root failure is invalid-oracle artifact; actual RSC bundler understands client boundaries. Package-wide all-bundler/tree-shaking/performance claims UNVERIFIED. |
| SF-12 /post-observation proposal | UNVERIFIED (acceptance choice) | Story controls offer12 supported roles; public API supports17 and harness verifies all17. Complete option inventory is proposed convenience, not current requirement. | Public docs and story source at HEAD; no product defect claimed. |

Spatial evidence: no violations in the static normal/reduced scenarios; 37 actual paired rectangles per rule, no truncation/insufficient coverage, max18.7/18.6ms. No overshoot policy is imposed on children. Surface itself has no transition and therefore no missing intermediate poses to invent. Native video is25fps; sampled screenshots establish selected native frames, not every frame/sub-frame certainty. Popup entry motion visible in an initial screenshot is child-owned and was not approved by this Surface audit.

## Anomalies and investigation beyond assertions

**SF-A01 / SF-06 — confirmed defect, medium/P2.** Native hidden Surface paints and child focuses/activates. Considered wrong native expectation, harness CSS override, missing attribute, intentional visible style. Minimal fixture imports only built Surface+ThemeProvider and has no stylesheet targeting hidden/display. Hidden attr remains true; same-attribute plain div does not render. Source root display:block explains the mechanism; HTML standard specifically warns author CSS must preserve hidden. `evidence/chromium-minimal-hidden.png`, `webkit-minimal-hidden.png`, `investigation-results.json`. FAIL. Fix/re-verification pending by design; no fixes in audit.

**SF-A02 / SF-04 — confirmed visible-region/input mismatch, low/P3.** WebKit clips paint but hits/activates the child at root x+2/y+2 (radius28). Chromium/Firefox reject. Competing explanations: recorder point error, actual painted content, library mask bug, native engine hit testing. Minimal same-sized native CSS control and actual mouse clicks distinguish them: both WebKit controls activate, their corner paint is absent; other engines reject. Red diagnostic markers added **after** actual clicks, pointer-events:none, are labeled in `webkit-corner-hit-target.png`; raw clicks/events in `webkit-corner-click.json`. Root cause is native WebKit behavior; no shipped Safari/device claim. FAIL against declared derived safe hit-region invariant. Mitigation/backlog is appropriate; normative overflow pointer-event prescription is not claimed.

**SF-A03 / SF-07 — closed native-browser/fixture assumption.** Initial WebKit Tab skipped native buttons, and click did not focus native action so immediate Enter/Space did not activate it. Plain controls reproduce this; Option+Tab walks plain and Surface buttons/links; explicit focus enables both Enter and Space in both controls. No Surface interference demonstrated. Native platform preference, not defect. Original records preserved; narrow SF-07 visible-child PASS.

**SF-A04 / SF-10 — closed premature observation.** Immediate Escape read still showed popup-action focus. The original screenshot also captured a fading entry state. Waiting for popup hidden after real Escape yields popover-trigger focus. Constrained/hidden/transformed-parent interaction also succeeds. This transient is consistent with a child-owned completion lifecycle; no Surface focus failure. Raw first read retained and settled screenshot viewed. This does not approve the child's motion envelope.

**SF-A05 / SF-11 — closed invalid raw-root oracle.** Native Node --conditions=react-server root import failed on useEffect in legitimate client leaf. Pure subpath succeeds; Next root import SSR/RSC works. Repository tooling documents the raw Node limitation. Preserve failure rather than report a library defect.

**SF-A06 / SF-06 — open display-contract hypothesis / documentation proposal.** `component="span"` has block display and splits a sentence; plain span stays inline. No public contract explicitly promises UA display preservation. A structural container may intentionally remain block across semantic tags. This is not labeled a bug; clarify documentation or make an explicit API decision before changing behavior. Existing vague inventory phrase “no inline content corruption” is insufficient to declare this a confirmed defect. Evidence retained in minimal screenshot; proposed documentation improvement only.

No additional unexplained deviations were found in inspected geometry, theme colors, shadows, focus traces, input events, portal hit testing, viewports or console logs. Console/pageerror arrays are empty in all3 main runs and controls; Next hydration console also empty. Automated axe had zero violations in the **visible child-interaction region only**, which does not negate hidden-content failure and is not screen-reader certification.

## Component checklist

| Category | Status | Evidence / precise scope and limit |
| --- | --- | --- |
| Functional correctness | FAIL | SF-06 hidden exposes content; other native tags/ref/color/radius/outline props meet tested contract. |
| Behavioral correctness | FAIL | Hidden child can focus and Enter-activate; WebKit invisible corner click SF-A02. Visible child controls and passive state behavior work. |
| Visual correctness | FAIL | Hidden content visibly paints. Viewed normal/dark/forced-color/corner/focus/compact/server images; MD3/Figma exact parity UNVERIFIED. |
| Motion correctness | NOT APPLICABLE | Static Surface owns no finite/continuous motion, trajectory, retargeting or carrier. SF-08 normal/reduced input spatial stability separately passed with adequate paired samples/native frames. |
| Layout stability | PASS | SF-05/SF-08: authored bounds through12 presentation updates, wrapping/growth/resize, paired37-frame recordings. The hidden native-layout defect is separately FAIL SF-06; no clean all-layout approval implied. |
| Accessibility | FAIL | Native hidden content remains visible/focusable/activatable; visible region axe0 and semantic checks cannot override this. No physical AT testing. |
| Keyboard interaction | FAIL | Hidden child can receive focus/activation. Visible native/Surface controls compare correctly including WebKit Option+Tab; root passive. |
| Touch interaction | PASS | Chromium390px emulated touch native/library/RTL visible actions fire once; physical devices, hidden-child tap and other-engine touch UNVERIFIED. |
| Responsive behavior | PASS | SF-05:320/1280 resize,220px parent,32px text, RTL/LTR, actual viewport/document no horizontal overflow. No mobile-device claim. |
| Integration | FAIL | Native hidden passthrough behavior and WebKit hit-mask fail. Positive nested theme/portal/constrained/scroll/hidden-transformed-parent evidence retained. |
| Theme compatibility | PASS | SF-01–03/09: default/forest light+dark and expressive palette; all17 roles×5 states; forced-colors Chromium. Arbitrary consumer overrides/other-engine forced-color UNVERIFIED. |
| RTL | PASS | Native dir forwarded; actual Arabic label activation, mirrored wrapping/container flow in320px with no horizontal overflow. Surface has no directional navigation algorithm. |
| SSR and hydration | PASS | Production Next custom-theme no-JS output, JS ref/hydration no errors, streaming; native SSR static section. Scope excludes every framework. |
| RSC compatibility | PASS | Pure react-server subpath import; emitted passive module; production Next root import/stream. Raw Node root is documented non-RSC-bundler artifact. |
| Browser compatibility | FAIL | All3 engines executed; hidden fails all3, rounded hit mask additionally fails WebKit27.2. WebKit is not actual Safari/iOS. |

## Findings and handoff

`findings.json` contains four independent actionable items: two confirmed bugs (medium hidden; low WebKit invisible corner activation) and two low/P3 proposals (document block span layout; expose missing5 Storybook color options). Root causes are distinguished from proposals. No changes/fixes were authorized in this audit; independent fix re-verification has not happened and must reuse retained inventory/rules.

Existing-test audit: `surface.browser.spec.ts` checks corners, two main color pairs, outline/overflow computed properties, shadow uniqueness, one dark role, server/streaming and forced colors. It does not protect native hidden, real rounded-corner hit testing, complete17-role coverage, WebKit native input preference, large-text/narrow consumers, or static paired spatial update behavior. No registered Surface-specific requirement existed in the seed `ui-requirements.json`; local SF IDs remain diagnostic only. Recommendations: register native hidden and clipped hit-region contracts and add meaningful cross-engine regression controls; keep picture-only corner/overflow assertions separate from hit testing.

Methodology gaps observed: exact timestamps should be captured mechanically rather than entered by hand (actual file metadata preserved here); native WebKit Tab/focus defaults require plain controls; native Node react-server roots require an RSC-aware bundler oracle; native video decoder availability should be checked before extraction (Chromium decode fallback worked). No core workflow exemption is inferred from green checks. No global builds/suites/formatters/baseline updates were run.

Unverified/out of finite scope: inaccessible MD3 JavaScript pages/pinned source and Figma comparison; physical AT/touch/iOS/Safari/Android; forced colors outside Chromium; every child overlay state; every bundled CSS-tree-shaking consumer/quantitative performance budget; API decision about default display on span; human baseline image/diff approval. Baseline candidates were not generated, and no signoff identity/URL exists. These limits do not erase confirmed failures.

Images actually opened with `view_image` (all under this directory's `evidence/`):

- `chromium-storybook.png`, `firefox-storybook.png`, `webkit-storybook.png`.
- `chromium-gallery-light.png`, `chromium-gallery-dark.png`, `firefox-gallery-light.png`, `webkit-gallery-light.png`, `webkit-gallery-dark.png`, `chromium-forced-colors.png`.
- `chromium-native-hidden.png`, `chromium-minimal-hidden.png`, `webkit-minimal-hidden.png`, `webkit-corner-hit-target.png`.
- `chromium-clipping-focus.png`, `webkit-clipping-focus.png` (initial programmatic focus, no focus-visible ring); `chromium-keyboard-focus-ring.png` (actual Tab and visible preserved ring).
- `chromium-compact-200text.png`, `firefox-compact-200text.png`, `chromium-touch.png`.
- `chromium-nested-popup.png` (child entry intermediate); `chromium-nested-popup-settled.png` (settled child surface).
- `chromium-stability-no-preference.png`, `chromium-stability-reduce.png`, `native-video-2_6.png`, `native-video-3_2.png`, `native-video-3_8.png` (decoded retained native25fps video).
- `chromium-production-nojs-corners.png`, `chromium-production-streamed-surface.png`.

Accessible references: links above and local AGENTS/README/architecture/Surface/public types/theming/motion/workflow/template/config at HEAD. Unavailable references are explicitly listed in initial inventory. No visual baseline or unavailable official kit was used as an oracle.
