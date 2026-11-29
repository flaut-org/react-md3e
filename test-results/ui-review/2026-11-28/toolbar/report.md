# UI QA report — Toolbar

Task / original requirements: independent catalog audit/backlog only, original orchestration brief and user request read. Public Toolbar only; public ToolbarOverflow remains separately owned.
Component purpose and public contract: docked/floating grouped actions, named keyboard composite/passive group, primary/FAB survival, native props, scroll/cancellation/state ownership and constrained parent layouts.
Commit/worktree: 7d51532e4ab8785c9ccca063079a47de7272f435, /Users/abriginets/react-md3e. Parent owns pre-existing untracked issue-template/checkpoint files. This review changed diagnostics only.
Reviewer: independent qa_toolbar. Generated 2026-11-29T22:03:11.157Z. Overall **FAIL**: TB-F01 low/P3 and TB-F02 medium/P2.

## UI Invariant Discovery — complete before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), mechanically saved 2026-11-29T21:42:43.692Z; SHA256 5cd5d810284403b9ca0e27f700d83c57412841a243b60119195ed8a0c7bba755. First library UI check 2026-11-29T21:45:31.614Z. Official reference browsing preceded this check and is separately recorded.

Prior exposure: broad documentation reads disclosed old implementation validation claims before discovery. This limitation is explicitly preserved in the initial inventory; no live library UI, old component image/trace or result file defined expectations. Old green claims were never correctness oracles.

The six bases, seven categories, anatomy/state/input map, explicit/derived/hypothesis distinctions, legitimate counterexamples, finite matrix and per-invariant decision methods are preserved in the immutable inventory. Applicable sources are independently accessed MD3 overview/specs/guidelines/accessibility, WAI-ARIA APG, public types/docs at HEAD, component purpose, spatial relationships, user interactions and general usability. Exact links/access/revisions: [accessible-references.json](accessible-references.json). Figma was not accessed; no parity claim. Pinned AndroidX/Android raw sources were subsequently fetched HTTP200; source bodies remain local-only.

Predeclared tolerances:0.5CSSpx layout rounding, max rAF gap100ms, >=2paired samples plus >=3actual intermediate poses for normal finite motion, nondecreasing timestamps and no truncation. Reduced motion needs no intermediate poses. No observed-value threshold fitting.

### Inventory amendments and retained diagnostic failures

[amendments-v2.md](amendments-v2.md) mechanically dated2026-11-29T21:49:10.796Z and [motion-contract-amendment.md](motion-contract-amendment.md) dated2026-11-29T21:48:10.604Z preserve reasons/timing. The8px FAB endpoint-gap cap was identified as a wrong transient oracle before examining motion results. Positive gap overshoot is allowed; nonoverlap/pane containment remain. After observation, a whole-toolbar outbound hide cap was corrected because a fading toolbar has no backdrop-covering attachment requirement. Original failures remain in motion-v1-results; affected raw records were reanalyzed under directed opposing-edge bounds in motion-v2-analysis. The reserved-flow0.5px requirement was never relaxed.

V1 main-only200% scaling did not enlarge rem-based button text; v3 uses root rem scaling and verifies28px actual button text. Initial red/yellow native probe axe failures correctly identify that deliberate probe; raw full scans are retained and Toolbar-scoped scans arezero. V1 attempted to click a resize button covered by its open menu: geometry artifact; actual viewport resize/portal command rerun. Followup450ms Dialog focus assertion ran before its500ms native exit; source-supported completed-exit trace returns focus after about600ms. Final-controls-v1's first-Tab expectation ignored a native auto-focusable scroll container: raw corrected controls show firstTab=scroller, secondTab/reverse entry=Create and expansion. Python PIL was unavailable; native frame extraction/composition succeeded with installed sharp. No dependency, threshold, test or baseline was changed.

Later source/rationale correction: after reviewing the original260px vertical boundary, inner surface exceeded the root and24px margin. Original TB-G2/L1/L2/I1 already protect this case; no new criterion was invented. Shrinking the same supported parent to160px discriminated actual local-scroll failure with ordinary IconButtons in all engines.

## Execution and invariant results

Environment: Node26.13.1 / Playwright1.64.1 / macOS27 darwinarm64; Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox uses the documented isolated CFFIXED_USER_HOME control; no HOME/browser-profile mutation. Desktop1000×800,DPR1; emulated-touch390×700 with actual innerWidth/clientWidth390. Normal expressive/standard, reduced, light/dark/custom/vibrant, RTL.

Fresh immutable harnesses v1/v3/v4 import the built package and precompiled themes. Every input/native capture is preceded by explicit harness marker and no vite-error-overlay checks. No Vite stale-cache or 980px mobile-viewport artifact occurred. Shared6106/6206/3100 services were reused without rebuild. All own browser/context lifetimes ended in finally blocks.

Commands: asdf exec node source-probe.mjs; audit-v1.mjs; motion-v1.mjs; source-extra-v1.mjs; followup-v3.mjs; reverify-v1.mjs; final-controls-v1.mjs (retained invalid first-Tab assertion); final-controls-v2.mjs; palette-control-v1.mjs; vertical-boundary-v1.mjs. Native ffmpeg extraction and sharp composition scripts are retained. Each path is inside this diagnostic directory. No root test suite, baseline update or implementation changes were run. Raw PASS labels mean the named diagnostic completed its own assertions, not that unasserted UI behavior is correct; viewed anomalies overrode green geometry/axe commands where warranted.

| Invariant / inventory | Status | Expected vs observed / tested scope | Evidence / adequacy |
| --- | --- | --- | --- |
| TB-G1 | PASS | Regular64px/dense48px;48px icon targets; docked parent width; primary centered at180.992px against181px center in320px pane. Wrapping is source-permitted. | audit-v1-results.json; viewed layout-3.png |
| TB-G2 | FAIL | Horizontal intrinsic/margins/FAB endpoint gap pass; vertical absolute surface exceeds parent margin/short pane. | TB-F02; vertical-boundary-v1-results.json and viewed screenshots |
| TB-G3 | FAIL | FAB endpoints56/80px pass; expressive reserved-flow promise fails by2.2px. | TB-F01; paired geometry and native images |
| TB-L1 | FAIL | Local no-shrink horizontal focus reveal works with scrollY0. Default Button label readability fails shared group; vertical local scroll absent. | labels raw + TB-F02 |
| TB-L2 | FAIL | Menu/Overflow/Dialog portal activation/resize pass; bounded positioned vertical composition fails. | followup-v3-results; dialog-exit-discrimination; TB-F02 |
| TB-M1 | FAIL | Normal expressive size interpolation has actual intermediate poses and adequate cadence; flow sentinel violation survives valid oracle corrections. Standard/reduced controls pass. | motion-v2-analysis.json; reverify-v1-results.json; viewed native contacts |
| TB-M2 | PASS | Narrow tested scope: normal real-clock hide/show all four placements preserves directed opposite-edge envelope;23total initial records untruncated. Source-unsupported outbound cap removed with preserved failures. | motion-contract-amendment.md; amendments-v2.md; motion-v2-analysis; viewed hide frames |
| TB-V1 | FAIL | Normal standard/vibrant role/container/theme visuals pass tested samples; clipped vertical controls/shared text readability fail. Forced-color text plate matches bare native auto adjustment, actualWindows unresolved. | viewed theme/forced/palette images; scoped axe raw |
| TB-S1 | PASS | Tested40px cumulative threshold, reverse, resolver target, held controlled owner, returnfalse veto, focused/open-popup pause, focus-safe explicit collapse and keyboard re-expansion. | followup-v3-results; final-controls-v2-results; focused-collapse image |
| TB-S2 | PASS | Focused removal choosesThree; native hidden root matches bare hidden div in all engines. No root form state/reset API. | audit-v1-results |
| TB-I1 | FAIL | Fresh pointer-first/keyboard-first roving, RTL/vertical, Home/End, loopfalse, passive/native tab sequence pass. End in short vertical pane focuses clipped action. | audit-v1-results and TB-F02 |
| TB-I2 | PASS | Native editor caret and range keys retained; function child custom div button enters navigation and keeps own activation semantics. Native select included; dedicated select/contenteditable editing outcomes not asserted. | audit-v1-results; remaining editing-key breadth UNVERIFIED |
| TB-I3 | PASS | Tested mouse clicks/touch taps/native Space/Enter activate once; disabled coordinate click produceszero callbacks. Toolbar has no polymorphic root API. | final-controls-v1-results and followup-v3 touch |
| TB-N1 | FAIL | No product console/page errors in recorded local runs; scoped axe zero violations; both component defects reproduce across three actual engines. WebKit forced-colors UA adjustment unsupported. | audit/followup/reverify/palette controls |
| TB-N2 | PASS | Narrow actual production HTML/hydration plus passive Flight import control. ToolbarBehavior id36979 is in manifest but absent from passive Flight imports. Streaming not rerun. | next-flight-verification.json; next-server.flight.txt; followup-v3-results |

Spatial evidence: initial23recordings cover15collapse/expand/interruption and8hide/show transitions. Max rAF gaps<=55.6ms meet the predeclared100ms criterion; none truncated, paired surface/FAB coverage recorded separately from hidden frames. Normal size/translation records have13–29/21–22 distinct actual poses; reduced has2endpoint poses as intended. Native25fps videos and extracted unscaled frames were viewed. For TB-F01 initial violation samples1072–1156.8ms span84.8ms; peak at1089.4ms is2.21875px. Paired root/FAB/sentinel coverage43frames; visible surface/gap15paired frames. Reproduction: Chromium normaldelta2.21875/maxgap53ms; Firefox2.25/15ms; WebKit2.234375/27ms. Reduced delta0all engines. No sub-frame claim or formal CLS result. The first generic repro contact sampled FF/WebKit too early; timing-targeted native pose contacts corrected evidence adequacy and were actually viewed.

## Anomalies and investigation beyond assertions

- **TB-A01 → TB-F01 (confirmed defect):** paired expressive frame/FAB/sentinel rise together above reserved80px; standard/reduced controls isolate motion envelope from flow reservation. Native images/plots reviewed. Root min-block-size80px allows overshoot to enlarge actual flow. FAIL retained; no fix authorized.
- **TB-A02 → shared button-constrained-labels / Button:BTN-F02 (confirmed shared defect; no duplicate own finding):** default long Button labels overlap in narrow Toolbar. Same row content172px and same Button widths53.734/53.578/56.688px reproduce identically in bare flex; actual label widths90.547/89.891/104.078px. Roomy/default and narrow flexShrink0 controls remain readable and local End reveal is hittable with pageScrollY0. This supports parent QA-002 draft; separate Toolbar fitting attribution was rejected. Source and raw labels files retained.
- **TB-A03 → TB-F02 (confirmed defect):** outer vertical max frame112px but inner surface220px in160px pane, no inner scroll range. End focuses Three outside pane; hitfalseall engines. Native IconButtons isolate from Button/Overflow; parent clips unsupported excess, rather than causing a legitimate extra48px target minimum. Violates existing containment/reachability/margin contract.
- **TB-A04 (native/host forced-color limitation):** Chromium selected textT becomes a white plate. Survives600ms settling. V4 shows SVG in the same Toolbar remains legible; equivalent bare native aria-pressed+Highlight/HighlightText inner span with auto adjustment reproduces the text plate, while none adjustment retainsT. Standalone IconButton differs under native adjustments; this does not establish a Toolbar defect. Highlight/HighlightText were purple-alpha/white in this run, not equal colors. Actual Windows HCM remains UNVERIFIED; no library finding manufactured. WebKit matches the emulated media but lacks forced-color-adjust and leaves the red/yellow native probe unchanged.
- **TB-A05 (diagnostic artifacts closed by controls):** full-harness axe native probe contrast, covered resize button, firstTab scroll-container focus, early Dialog exit check, wrong motion upper bounds and incomplete first native contacts all retain their original output/failures and source-backed discrimination. These corrections do not establish PASS for unaffected/unexecuted cases.

## Component checklist

| Category | Status | Invariants/anomalies / evidence / limitation |
| --- | --- | --- |
| Functional correctness | FAIL | TB-F02: lower ordinary actions are unreachable in a supported short pane. State/event/cancellation controls passed. |
| Behavioral correctness | FAIL | TB-F02: End focuses a clipped action. Controlled collapse handoff, focus/popup pause, cancellation and keyboard expansion passed. |
| Visual correctness | FAIL | TB-F01/TB-F02 plus shared Button readability corroboration. Listed screenshots and native frames were actually viewed. No Figma/pixel-parity claim. |
| Motion correctness | FAIL | TB-F01 in all engines. Other recorded envelopes passed amended source-supported contracts; standard/reduced controls retained. |
| Layout stability | FAIL | TB-F01 reserved-flow displacement; TB-F02 inner surface exceeds capped frame. No formal CLS/performance assertion. |
| Accessibility | FAIL | TB-F02 invisible focus/action access; scoped axe zero violations in tested light/dark scenes does not cover geometry. Actual Windows HCM/screen readers unverified. |
| Keyboard interaction | FAIL | TB-F02 End selects an unrevealed clipped action. Fresh pointer-first/keyboard-first entry/Tab exit, RTL/vertical/Home/End/loop/passive/editing controls passed. |
| Touch interaction | PASS | Narrow tested scope: Chromium emulated touch390×700 actual CSS viewport verified, Two/One taps each invoke once. Physical devices and short-pane touch exploration unverified. |
| Responsive behavior | FAIL | TB-F02 short pane and shared Button label stress. Surface viewport containment alone missed child overflow. |
| Integration | FAIL | TB-F02 clipped positioned parent; shared Button flex-label evidence. Overflow/Menu/Dialog command/dismissal and production interactions passed within tested scope. |
| Theme compatibility | UNVERIFIED | Light/dark/custom normal roles and scope reviewed; Chromium/Firefox native forced-color substitution checked. WebKit forced-color-adjust unsupported, actual Windows HCM unverified. No blanket theme signoff. |
| RTL | FAIL | Horizontal logical arrows passed in all engines; long localized/RTL constrained label readability fails through shared Button issue, not a new Toolbar issue. RTL short-pane/full-motion Cartesian product unverified. |
| SSR and hydration | PASS | Narrow tested scope: production /toolbars HTML and hydrated controlled interaction, no page errors; /toolbars/server HTML/Flight. Streaming route not rerun. |
| RSC compatibility | PASS | Narrow passive /toolbars/server: real text/x-component response has no import of ToolbarBehavior manifest id36979; source wrapper has no client directive. No standalone Node condition oracle used. |
| Browser compatibility | FAIL | Both Toolbar defects reproduced in actual Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on darwinarm64. No release Safari/iOS/Windows claim. |

All categories apply to this public composite. Root form registration/defaultValue/reset and root polymorphic rendering are NOT APPLICABLE: the accepted Toolbar API is a native div wrapper without form value/default or component/render replacement; child native widgets own those contracts. No full recursive audit of ToolbarOverflow, Menu, Dialog or IconButton was claimed.

## Findings and handoff

[findings.json](findings.json) has two independent Toolbar findings with severity, reproduction, exact sources, actual/expected behavior, raw/viewed evidence, root-cause scope, suggestions, acceptance criteria and regression recommendations. No fix or post-fix verification occurred. Shared Button corroboration is carried separately in summary.sharedFindingsOutsideOwner under parent consolidation group button-constrained-labels, source Button:BTN-F02, current draft QA-002.

Owner-test audit: current FAB test asserts56/80px endpoints, not paired intermediate root/sentinel motion. Oversized custom-composition tests do not protect default shrinking long labels. Short vertical coverage is primarily Overflow-based; ordinary IconButton inner surface bounds and focused-hit reachability are missing. Existing toolbar keyboard test begins through programmatic before.focus; this audit additionally uses fresh pointer-first/keyboard-first actual input in all engines. No tests, registry entries or baselines were edited.

Images actually opened through view_image:

- test-results/ui-review/2026-11-28/toolbar/storybook-docked.png
- test-results/ui-review/2026-11-28/toolbar/chromium-keyboard-first.png
- test-results/ui-review/2026-11-28/toolbar/layout-3.png
- test-results/ui-review/2026-11-28/toolbar/layout-4.png
- test-results/ui-review/2026-11-28/toolbar/layout-6.png
- test-results/ui-review/2026-11-28/toolbar/layout-7.png
- test-results/ui-review/2026-11-28/toolbar/layout-8.png
- test-results/ui-review/2026-11-28/toolbar/fab-expressive-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/fab-standard-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/fab-reduced-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/embedded-expressive-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/vertical-fab-expressive-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/hide-top-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/hide-bottom-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/hide-start-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/hide-end-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/chromium-v3-same-width.png
- test-results/ui-review/2026-11-28/toolbar/firefox-v3-custom-dark.png
- test-results/ui-review/2026-11-28/toolbar/webkit-v3-enlarged.png
- test-results/ui-review/2026-11-28/toolbar/v3-touch.png
- test-results/ui-review/2026-11-28/toolbar/chromium-v3-forced-colors.png
- test-results/ui-review/2026-11-28/toolbar/firefox-v3-forced-colors.png
- test-results/ui-review/2026-11-28/toolbar/webkit-v3-forced-colors.png
- test-results/ui-review/2026-11-28/toolbar/native-frames-v1/vertical-fab-expressive-0.90.png
- test-results/ui-review/2026-11-28/toolbar/native-frames-v1/hide-bottom-1.82.png
- test-results/ui-review/2026-11-28/toolbar/webkit-keyboard-first.png
- test-results/ui-review/2026-11-28/toolbar/firefox-pointer-first.png
- test-results/ui-review/2026-11-28/toolbar/chromium-v3-enlarged.png
- test-results/ui-review/2026-11-28/toolbar/reserved-flow-measurements.png
- test-results/ui-review/2026-11-28/toolbar/reverify-three-engine-native-contact.png
- test-results/ui-review/2026-11-28/toolbar/palette-control-v1.png
- test-results/ui-review/2026-11-28/toolbar/chromium-forced-colors-settled.png
- test-results/ui-review/2026-11-28/toolbar/reverify-firefox-native-poses.png
- test-results/ui-review/2026-11-28/toolbar/reverify-webkit-native-poses.png
- test-results/ui-review/2026-11-28/toolbar/reverify-chromium-native-poses.png
- test-results/ui-review/2026-11-28/toolbar/vertical-boundary-chromium-160.png
- test-results/ui-review/2026-11-28/toolbar/vertical-boundary-firefox-160.png
- test-results/ui-review/2026-11-28/toolbar/vertical-boundary-webkit-160.png
- test-results/ui-review/2026-11-28/toolbar/chromium-v3-roomy.png
- test-results/ui-review/2026-11-28/toolbar/chromium-v3-noshink.png

Accessible references: [accessible-references.json](accessible-references.json), [source-access-control.json](source-access-control.json), [source-extra-access-control.json](source-extra-access-control.json). Wholesale external content stays in source-local/ and is NOT for publication. Hashed automatic duplicate videos/ are local-only; meaningful named videos/native images/raw geometry may be published by parent.

Remaining UNVERIFIED: Full Figma parity, pixel-baseline comparison and human baseline approval. Actual Windows high-contrast modes, physical touch devices and screen-reader user testing; WebKit forced-color emulation lacks real UA adjustment. Default scroll ancestor/window target selection, native sticky placement, safe-area hardware and all position/theme/direction Cartesian combinations were not executed; resolver/element scrolling and absolute parent composition were executed. Production /streaming route, JS-disabled interactive toolbar behavior, production bundler/performance/tree-shaking sweeps and consumer-defined style factories were not rerun. Exact continuous/velocity-preserving physics and sub-frame trajectory guarantees; native videos are25fps. Fixes and independent post-fix verification: task authorizes audit only; both findings remain open FAIL.

Baseline candidates/human review: UNVERIFIED. No candidate generated and no approval submitted. No human signoff identity/review exists for this audit. Parent owns Issue consolidation/publication; this reviewer created no Issue/upload.
