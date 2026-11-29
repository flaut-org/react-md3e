# ButtonGroup independent UI QA report

Original task: comprehensive independent QA/backlog for all public components; this session owns only ButtonGroup. Original request/brief read first. No product source, tests, baselines or implementation docs changed. No Issues/uploads/fixes/approvals submitted.

Public contract: connected/standard group of related ButtonGroupButton choices/actions; single/multiple/none, cancellation, disabled/fullWidth/orientation, native div props/ref and inherited/explicit RTL. Child actions are integration scope. Worktree HEAD: 7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer: /root/qa_button_group, independent from implementers/other component results.

## UI Invariant Discovery — complete before testing

Initial immutable inventory: [initial-inventory.md](initial-inventory.md), version1.0, saved **2026-11-29T18:24:44.125Z**. SHA256 de2cc95672bd5c798ec1b4358b04b481dfd7c5b1d588644e8a20561e5fad17ed. First library-component UI observation: **2026-11-29T18:28:56.625Z**, built Storybook. Reference-only official browser access preceded discovery. The initial inventory contains all six bases, seven categories, anatomy/state/input map, explicit/derived/hypothesis sources, counterexamples, finite matrix, spatial envelopes and predeclared tolerances. It is incorporated here by reference and was not rewritten.

Exposure limitation: required architecture/design documents contain generic implementation verification claims; those were exposed during required reading, recorded in the initial inventory and never used as oracles. No component UI, test outcomes, screenshots/traces or component implementation source was inspected before initial save. Component tests/source were read only afterward.

Source access: exact official MD3 overview/specs/guidelines/accessibility pages rendered HTTPS200 in real Chromium; body references and actual numerical Measurements section read/viewed. Pinned AndroidX revision160825094a81825468a95b115bfb1b541e549856 and imported token files accessed directly over HTTPS. Current MD3 pages have no exposed version ID. Public native semantics references: HTML hidden, WAI Button/Toolbar APG and resize-text guidance; Base UI1.9.0 official docs. Source metadata is [source-access-control.json](source-access-control.json). Wholesale references and screenshots stay local-only under source-local/. Figma was not accessed and parity is not claimed.

### Inventory amendments and preserved corrections

### Dated amendment A1 — 2026-11-29T18:33:36.890Z (after component observation)

BG-M5 adequacy clarification: computed9999px corner values do not represent painted uniform corner radii when the40px-high surface clamps them to20px. Retain the original >=3 actual nonendpoint normal-motion poses criterion. Measure the effective uniform middle-child corner min(computed radius,half width,half height), then independently compare native frames; do not count many computed936–10928 px values as visible interpolation. Add BG-M5a: small connected unselected/selected press should show the pressed inner4px corner prescribed by pinned AndroidX ConnectedButtonGroupSmallTokens.kt (revision160825094a81825468a95b115bfb1b541e549856, v14_1_0) and official connected-pressed state guidance. This specific pressed-corner criterion was discovered after raw radius observation; it was not an initial numeric assertion. Check fresh real-clock pointer holds and native frames; expressive overshoot remains permitted within valid painted radii.

A2 — same discovery stage: BG-I8's universal roving assumption for none mode must be separated from valid native action collections. WAI ARIA group does not itself mandate a composite roving model; ordinary native Tab stops are a legitimate counterexample. Preserve the failed original roving assertions. Investigate as public docs/API consistency (docs claim Base UI owns roving/arrow navigation without mode limitation), not automatically an inaccessible widget. Selection modes retain the original roving contract.


A3 — 2026-11-29T18:45:18.225Z (after visual control investigation): preserve initial BG-L3 readability failure, but correct attribution language. Rectangles showed label overhang, not CSS clipping. Early same-width controls differed in selected foreground and surface shape; viewed images revealed this limitation. Fresh v6 controls match selected=true, pill appearance, width212px and flex-item context; they reproduce the same apparent edge loss with overflow:visible. Therefore shared constrained-Button text overflow/contrast loss is confirmed as an integration mechanism; group zero-basis equal allocation exposes it even though the aggregate intrinsic row fits. FullWidth does not explicitly promise automatic content-aware widths. Content-aware allocation is a proposed mitigation, not an invented public prop guarantee. Retain v1–v6 and the mistaken intermediate paint interpretation rather than hiding it.

A4 — same stage: source-only first Measurements screenshot was taken during the official site's smooth scroll and showed the preceding section. Preserved it. A second instant-scroll screenshot md3-measurements-v2.png actually shows the existing18/12/8/8/8 source criteria. This changes source-image adequacy only, not numeric tolerances or expectations.



## Execution and invariant results

Completed 2026-11-29T18:51:12.175Z. macOS 27.2.1 (26B131), arm64; Node26.13.1/npm11.20.0 through asdf; Playwright1.64.1. Actual engines: chromium 156.0.8078.4, firefox 157.0, webkit 27.2. Firefox used the documented per-agent CFFIXED_USER_HOME at /private/tmp/react-md3e-qa-firefox-button-group; no launch failure occurred in this run. Local loopback/browser/HTTPS checks used authorized sandbox escalation. No global builds/tests/cleaners or service changes were run.

Built Storybook6106, isolated Vite6206 consuming the built public package, production Next3100. Harness versionsv1–v6 are immutable unique modules with verified markers. v2–v6 are targeted integration/oracle controls; failed/control iterations retained. Mobile viewport meta and actual innerWidth/clientWidth320 confirmed. Real clocks/timers/rAF used throughout; no clock fixture or CSS pause/extension was introduced.

Commands: asdf exec node scripts/browser-audit.mjs (206 checks;34 original failures retained), scripts/motion-audit.mjs (15 runs;9 spatial assertion failures all nonadjacent-width), scripts/investigation.mjs, scripts/completion-audit.mjs, bounded v4–v6 native/label source controls, and CSS-free native SSR render. All browser commands completed without a run exception. Source consult guessed ButtonGroupTokens.kt returned404; actual imported token paths returned200. Python Pillow was absent in a contact attempt; no package installed, native frames were composed through browser HTML instead. Initial too-fast nested Escape and reference smooth-scroll captures were retained and rerun as documented. All owned browser contexts/browsers closed.

| Invariant / inventory | Status | Expected vs observed / tested scope | Evidence / adequacy |
|---|---|---|---|
|BG-G1|FAIL|Connected2px gaps pass in5sizes×2orientations. Small/medium inner corners pass; XS/L/XL and square outer configuration fail.|browser-results.json; final-scope-controls.json; investigation-results.json; viewed geometry/square images|
|BG-G2|FAIL|Documented public12px passes all sizes; official XS/M/L/XL comparisons fail. Source conflict remains explicit, not an invalidated public-contract pass.|browser-results.json;3 engine geometry JSON; source-access-control.json|
|BG-L3|FAIL|Short labels at320and200percent text work. Asymmetric long labels overhang212px surfaces~17.45 px; matching selected controls confirm shared constrained-Button mechanism, content-aware row is a proposed mitigation.|label-selected-control.json; label-allocation-control.json; viewed selected-control image|
|BG-M4|FAIL|All root/outside/cross-axis/gap/containment/label rules pass. Nonadjacent fourth width changes151→~161.47 px; original spatial assertion retained.|motion-results.json; motion-summary.json;3 native standard contacts viewed|
|BG-M5|FAIL|Connected rectangle stability/gaps pass in normal/reduced/interrupted runs. Newly selected middle corner has only2painted endpoint poses; native bounded control has31/67/33 poses.|completion-results.json;3 corner native contacts viewed|
|BG-M5a (A1)|FAIL|Fresh pointer hold active=true but radius8px/no animation rather than pinned pressed4px. Added after observation with source amendment before rerun.|completion-results.json; viewed held/native frames|
|BG-S6|PASS|Single mandatory/optional, multi→empty, controlled locked/accepted, none ordinary semantics, callback payload/counts and no hidden form field agree with contract in3engines.|browser-results.json; native logs|
|BG-S7|PASS|False/preventDefault veto pointer/Space transitions; disabled group blocks activation; native fieldset suppresses outside-firstlegend action. Repeated/interrupted end state consistent.|browser-results.json; native logs; motion final records|
|BG-I8|FAIL|Selection-mode fresh keyboard/pointer paths and explicit/inheritedRTL/vertical pass. Hidden descendants reachable. none-mode native Tab model is legitimate but contradicts unqualified docs, per A2.|browser-results.json; investigation-results.json; final-scope-controls.json|
|BG-V9|FAIL|Reviewed light/dark,4 styles, forest/material, focus/disabled/selected and enlarged states. Label/corner deviations fail. Additional forced-color claims remainUNVERIFIED (native controls share Chromium anomaly; WebKit unsupported).|theme-contact.png; viewed forced-color controls; geometry/corner contacts|
|BG-N10|FAIL|Native ref/label/inert, fieldset firstlegend, explicit/default submit, reset/cancelled reset and no FormData field pass. hidden=true remains rendered/focusable/interactive. No auto selection reset imposed.|browser-results.json; investigation-results.json; native logs|
|BG-IN11|PASS|Tested clipped/transformed fitting parent, actual scroll selection, independent groups, Dialog→Popover interaction/resize and lifecycle-awaited focus restoration pass. Initial burst failed oracle retained.|investigation-results.json; completion-results.json; browser-results.json|
|BG-IN12|UNVERIFIED|SSR public subpath and3engine production hydration pass; CSS import/client directives and genuine Next RSC payload pass. Direct server-authored ButtonGroup/streaming not represented by existing fixture.|ssr-module-evidence.json; next server/RSC artifacts; completion-results.json|

Spatial evidence: shared recordMotion, analyzeSpatialConstraints and expectSpatialConstraints used actual same-frame rectangles. All 15 records are untruncated, monotonically timed, cover118–240 paired samples/rule and have max rAF gap<=48.9 ms (predeclared100ms). Normal standard active widths have43–138distinct actual poses; reduced widths have2endpoint poses and0s transitions. The only standard spatial rule failure is nonadjacent-d-width: e.g. Chromium expressive peak excess10.453 px, sampled failures672.2–2055.3 ms across multiple separate presses/release tails (not a claim of one continuous violation). Root, outside, containment, main/cross-axis/gap and label-box rules passed in those short-label recordings. Connected rectangles and2px gaps passed all recorded phases. This does not rescue failed shape interpolation.

Fresh connected/control records:126/251/130 paired samples, max gaps42.2/20/25 ms; no truncation. Actual middle effective radius has only8/20 px endpoints, whereas bounded same-spring control yields31/67/33distinct poses. Held middle radius8/no animation confirms pressed mismatch after A1. Sixty native extracted frames were actually reviewed via9labelled contact sheets, including standard/reduced/connected and fresh corner controls in all engines. Samples cannot prove sub-frame absence or whole-video playback parity. Native frames show no unexplained paint-band recorder artifact.

## Anomalies and investigation beyond assertions

1. **A-HIDDEN / BG-N10, BG-I8 — confirmed defect (BG-QA-001).** Visible hidden group in all 3 engines; bare div control unrendered. Actual Tab and false→true activation prove user impact, not merely computed display. Root display rule explains default behavior. FAIL; no fix/re-verification authorized yet.
2. **A-LABEL / BG-L3,V9 — confirmed readability defect (BG-QA-002), proposed allocation mitigation.** The initial rectangle checks were green because they checked outer group fit only; viewed long-label image exposed loss. Competing explanations: intended equal widths, insufficient total space, native Button overflow, fixture/font mismatch. Fresh fonts/640 px/selected/shape/flex matching controls show~506 px total intrinsic room, group forced212px slots and shared Button overhang. Early unmatched-color paint interpretation was wrong; A3 preserves/corrects it. This is not an explicit auto-fit prop promise, and root allocation/shared child presentation must be consolidated carefully.
3. **A-REDISTRIBUTE / BG-M4 — confirmed defect (BG-QA-003).** Root stable and active-growth assertion alone passes; independent nonadjacent-width assertion fails in all schemes/engines. Pinned source limits compression to direct neighbors; computed factors explain normalization. Native frames agree with paired geometry. FAIL.
4. **A-SOURCE-SIZES / BG-G1,G2 — confirmed source deviations (BG-QA-004/005).** Uniform groups avoid mixed-size counterexamples. Small positives retained. Public12px documented behavior passes, official size comparison fails. Web minimum48px may be an adaptation rationale but does not establish undocumented all-size official parity. No Figma claim.
5. **A-ACTION-KEYS / BG-I8 — confirmed docs/API inconsistency (BG-QA-006).** Original universal composite oracle failed. Plain native action Tab stops are legitimate for role=group; A2 narrows attribution to unqualified docs. Actual actions/ordinary semantics pass. No invented toolbar/radio semantics.
6. **A-RADIUS / BG-M5 — confirmed shape-motion defect (BG-QA-007).** Green bbox spatial checks and22–44 computed radius values did not demonstrate interpolation. Native frames and fresh real-clock bounded control distinguish the engine/recorder from unbounded9999px interpolation. Departing effective corner also clamps to0during the huge tween; this is evidence of the same endpoint problem, not a generic prohibition of expressive overshoot. FAIL.
7. **A-SQUARE / BG-G1,V9 — confirmed accepted-shape inconsistency (BG-QA-008).** Fresh uniform square children retain data-shape=square but unselected connected outer end is9999px. Standard square control responds correctly. Separate from size-token and interpolation causes. FAIL.
8. **A-PRESSED / BG-M5a — confirmed source deviation (BG-QA-009).** Amended after observation with pinned4px source before affected rerun. Active held middle remains8/no animation; high-specificity group rule defeats shared active presentation. FAIL.
9. **A-NESTED-BURST / BG-IN11 — timing/oracle artifact closed by scoped rerun.** Original two immediate Escapes left focus on popover/nested child. Competing product vs pending lifecycle explanations were tested fresh. Await popup hidden/focus restoration, then dismiss Dialog and await its hidden state: opener restored in all 3 engines. No Group defect attributed; no blanket claim that arbitrary event bursts on other overlays pass.
10. **A-FORCED-COLORS / BG-V9 — unconfirmed environment/browser anomaly.** Viewed Chromium selected labels are white rectangles. Same outcome on bare native Highlight/HighlightText direct/span controls and standalone selected Button; Firefox readable. Computed colors alone do not explain paint. WebKit media matches but CSS.supports/auto-none control proves UA adjustment unsupported. Chromium physical Windows/real forced-colors and upstream attribution remain unresolved; affected forced-color claims UNVERIFIED and no Group-specific finding asserted.
11. **A-SOURCE-CAPTURE — reference/recorder artifact.** First official Measurements image caught the preceding smooth-scroll section. Retained and actually viewed; corrected instant-scroll v2 shows the numeric reference. No criteria changed.

Observed outside assertions: label paints/ranges, focus-ring visibility and overlap, corner endpoints, intermediate surfaces, root/outside stability, disabled/native form logs, hit/action outcomes, independent/nested state, actual scroll and all instrumented warning/error/pageerror logs. Main baseline axe scans reported0violations in3engines; they do not cover every geometry/theme/state or the forced-color anomaly. No runtime console errors were observed in the instrumented main/motion/Next runs.

## Component checklist

| Category | Status | Invariants / evidence / rationale / limits |
|---|---|---|
|Functional correctness|FAIL|BG-S6, BG-S7, BG-N10 — Selection modes, callbacks, cancellation, disabled, native submit/reset/cancelled reset and no hidden field passed; hidden root remains interactive (BG-QA-001). Evidence: browser-results.json, investigation-results.json, artifacts/chromium-native-logs.json|
|Behavioral correctness|FAIL|BG-M4, BG-M5a, BG-I8 — Direct-neighbor coupling/pressed shape and public none-mode keyboard description fail. Correctly awaited nested dismissal passed; original burst retained. Evidence: motion-summary.json, completion-results.json, investigation-results.json|
|Visual correctness|FAIL|BG-G1, BG-G2, BG-L3, BG-M5, BG-V9 — Actually viewed label loss, size/shape differences and shape motion. Source conformance differs from documented12px behavior. No baseline or Figma parity claim. Evidence: artifacts/chromium-geometry-light.png, artifacts/chromium-label-selected-control.png, artifacts/theme-contact.png, artifacts/chromium-radius-control-native-contact.png|
|Motion correctness|FAIL|BG-M4, BG-M5, BG-M5a — 15 paired normal/reduced/interrupted runs plus3 fresh native corner controls; geometry stable for connected but shape interpolation/press and nonadjacent standard coupling fail. Evidence: motion-results.json, motion-summary.json, completion-results.json, native-frame-index.json, radius-control-frame-index.json|
|Layout stability|FAIL|BG-M4, BG-L3 — Root/outside/cross-axis/gaps/containment passed in motion; nonadjacent width changes and label overhang violate scoped constraints. Evidence: motion-summary.json, label-selected-control.json|
|Accessibility|FAIL|BG-N10, BG-I8, BG-V9 — Hidden actions are focusable/operable. Named normal group axe scan0violations in3engines; manual pressed/name/disabled semantics checked. Chromium forced-colors native anomaly/real AT and target perimeter remain UNVERIFIED. Evidence: browser-results.json, investigation-results.json, artifacts/chromium-axe.json, artifacts/firefox-axe.json, artifacts/webkit-axe.json, completion-results.json|
|Keyboard interaction|FAIL|BG-I8, BG-N10 — Fresh selection-mode keyboard/pointer entry, Tab/ShiftTab, disabled skip, vertical and explicit/inherited RTL passed. Hidden Tab exposure and action-mode docs mismatch remain failures; ordinary action Tab sequence is itself legitimate. Evidence: browser-results.json, final-scope-controls.json, investigation-results.json|
|Touch interaction|PASS|BG-S6, BG-S7 — Bounded scope: real emulated tap input in all 3 engines at actual320px CSSviewport,3 short labels, correct final choice and2changes. Firefox hasTouch without isMobile; physical devices/perimeter48px target coverage UNVERIFIED. Evidence: completion-results.json, artifacts/webkit-touch-320.png|
|Responsive behavior|FAIL|BG-L3, BG-G1 — 320/640/1280 resize and200percent short-label text cases work; long asymmetric labels fail readability despite aggregate room. All 5vertical sizes keep2px gaps. Evidence: browser-results.json, completion-results.json, final-scope-controls.json, artifacts/theme-contact.png, label-allocation-control.json|
|Integration|FAIL|BG-N10, BG-IN11, BG-IN12 — Hidden div interoperability fails. Native fieldset/firstlegend, form actions, cancelled reset, independent groups, constrained/scrolling parents, Dialog→Popover lifecycle and production Next interactions otherwise passed in tested scope. Evidence: browser-results.json, investigation-results.json, completion-results.json|
|Theme compatibility|UNVERIFIED|BG-V9, BG-M4, BG-M5 — Light/dark, material/forest,4container styles and2motion schemes exercised; ordinary visual states reviewed. Chromium forced-color label loss also occurs on bare controls; WebKit UA substitution unsupported. Cross-platform forced-color accessibility unresolved. Evidence: artifacts/theme-contact.png, artifacts/chromium-forced-colors-control.png, artifacts/firefox-forced-colors-control.png, completion-results.json|
|RTL|PASS|BG-I8, BG-G1 — Bounded default-small scope: inherited RTL in public harness and explicit dir=rtl Storybook in all 3 engines; arrows follow visual direction and viewed dark focus order/outline is coherent. Full variant/size Cartesian combinations are not claimed. Evidence: browser-results.json, final-scope-controls.json, artifacts/theme-contact.png|
|SSR and hydration|PASS|BG-IN12 — Native Node CSS-free subpath render has2buttons/selected markup; production Next HTML has8groups before JS; actual Dark selection updates after hydration in3engines with no instrumented console errors. Evidence: ssr-module-evidence.json, artifacts/ssr-public-subpath.html, artifacts/next-server.html, completion-results.json|
|RSC compatibility|UNVERIFIED|BG-IN12 — Client directives and genuine Next RSC payload/client reference verified, but existing fixture nests groups inside client EssentialsDemo. Direct server-authored ButtonGroup composition/streamed-child ownership is not exercised; no standalone react-server false oracle used. Evidence: ssr-module-evidence.json, artifacts/next-rsc.txt, completion-results.json|
|Browser compatibility|FAIL|BG-G1, BG-G2, BG-L3, BG-M4, BG-M5, BG-N10 — Chromium156.0.8078.4/Firefox157.0/WebKit27.2 on macOS27.2.1; all reported component deviations reproduced. Browser emulation is not physical Safari/iOS/Windows evidence. Evidence: browser-results.json, motion-results.json, completion-results.json|

No category is silently NOT APPLICABLE: all 15apply to the interactive group. Specific native field-selection auto-reset and root polymorphic-render scenarios are NOT APPLICABLE because the public root is div-only, has no name/hidden-field/form-control contract, and child component/href are intentionally excluded. Native child submit/reset/cancelled reset were still exercised as integration. Physical touch and speech are not substituted by emulation.

## Findings and handoff

Overall **FAIL**. Nine confirmed scoped findings:2medium and7low. See complete [findings.json](findings.json). Conformance/documentation findings are explicitly distinguished from behavioral regressions and proposals. Suggested content-aware allocation and optional implementation choices are proposals, not implemented fixes. No missing-feature Issue was manufactured for optional Android overflow-menu APIs.

| ID | Severity / category | Finding | Main visual evidence |
|---|---|---|---|
|BG-QA-001|medium / bug|ButtonGroup overrides the native hidden state and leaves hidden actions interactive|artifacts/chromium-native-hidden-form.png|
|BG-QA-002|medium / visual defect|Full-width ButtonGroup can make a label unreadable while the labels fit the available row|artifacts/chromium-label-selected-control.png, artifacts/chromium-long-label-control.png|
|BG-QA-003|low / visual defect|Pressing a middle standard button resizes a nonadjacent button|artifacts/chromium-standard-expressive-normal-native-contact.png, artifacts/firefox-standard-expressive-normal-native-contact.png, artifacts/webkit-standard-expressive-normal-native-contact.png|
|BG-QA-004|low / specification deviation|Connected ButtonGroup uses the small inner corner at every size|artifacts/chromium-geometry-light.png|
|BG-QA-005|low / specification deviation|Standard ButtonGroup applies small-size spacing to all five sizes|artifacts/chromium-geometry-light.png|
|BG-QA-006|low / API inconsistency|Action-only ButtonGroup contradicts the documented roving keyboard model|artifacts/chromium-none-mode-focus.png|
|BG-QA-007|low / visual defect|Connected selection corners jump because the spring animates to9999px|artifacts/chromium-radius-control-native-contact.png, artifacts/firefox-radius-control-native-contact.png, artifacts/webkit-radius-control-native-contact.png|
|BG-QA-008|low / API inconsistency|Connected ButtonGroup ignores the accepted square outer shape|artifacts/chromium-square-connected.png|
|BG-QA-009|low / specification deviation|Connected ButtonGroup suppresses the prescribed pressed corner shape|artifacts/chromium-radius-control-native-contact.png, artifacts/firefox-radius-control-native-contact.png, artifacts/webkit-radius-control-native-contact.png|

Each JSON finding contains reproduction, expected/actual, invariant IDs, source revisions, raw/visual paths, cause/limits, suggested solution, acceptance and regression recommendations. No fixes were made; independent fix re-verification remains pending against this inventory and amendments. Consolidate the shared constrained-Button label mechanism and connected-corner evidence with separate child owners before Issue publication. Native child submit-value behavior is owned by the ButtonGroupButton reviewer and not independently re-audited here.

Oracle/test gaps:
- No ButtonGroup requirements in the seed registry. Existing tests cover small endpoints/one active width; they miss fresh-entry none mode, native hidden, all-size source conflicts, nonadjacent redistribution and real painted corner interpolation.
- Computed radius variation/animation counts and adequate rAF cadence do not establish visible shape interpolation. recordMotion lacks corner-paint fields, so effective-radius/native-frame controls were required.
- A text range outside a button does not establish CSS clipping or its cause. Same-width controls must also match selected color, shape and flex context; invalid intermediate paint interpretations are retained and corrected.
- Official MD3 pages require JS and use internal smooth scrolling. Web text shell failure and fullPage source screenshot existence cannot prove source unavailability or that a numerical section was viewed.
- Forced-color media emulation needs native substitution and same-color controls; WebKit support and Chromium Highlight paint anomaly limit attribution.
- Production client-demo SSR/RSC evidence does not establish direct server-authored group composition; the current fixture leaves that specific contract unverified.
- Performance profiling, physical touch/AT and complete48px hit-perimeter coverage were not executed; the15-row checklist has no separate performance row.

Remaining verification limits:
- Chromium forced-colors selected-label readability: same failure on bare native Highlight/HighlightText direct/span controls; browser/platform-emulation attribution unresolved. No ButtonGroup defect asserted from this anomaly.
- WebKit forced-color-adjust is unsupported here and native auto/none colors are unchanged; real UA forced colors unverified.
- Direct server-authored ButtonGroup RSC composition and streamed-child ownership (existing production fixture uses client EssentialsDemo).
- Physical touch devices, assistive-technology speech, real iOS/Safari/Windows, performance profiling and exhaustive48px target perimeter interactions.
- Full Figma parity (not required), snapshot baseline comparisons/candidates and human baseline signoff; none attempted or approved.
- Additional content/size/shape/theme/input Cartesian combinations beyond the explicitly finite scenarios; no blanket catalog or exhaustive conformance claim.

### Images actually opened with vision tooling

Only the following image files are claimed viewed. Source-local images are local-only; native source frame files were visually reviewed through their labelled contacts rather than each as a separate tool opening. Captured but unlisted images are retained raw evidence and have no independent visual signoff.

- artifacts/chromium-native-hidden-form.png
- artifacts/chromium-none-mode-focus.png
- artifacts/chromium-geometry-light.png
- artifacts/chromium-enlarged-320.png
- artifacts/chromium-long-label-640.png
- artifacts/chromium-dark-forest-rtl-outline-focus.png
- artifacts/chromium-standard-expressive-normal-native-contact.png
- artifacts/chromium-connected-expressive-normal-native-contact.png
- artifacts/chromium-standard-expressive-reduced-native-contact.png
- artifacts/firefox-standard-expressive-normal-native-contact.png
- artifacts/webkit-standard-expressive-normal-native-contact.png
- artifacts/webkit-connected-expressive-normal-native-contact.png
- artifacts/chromium-long-label-control.png
- artifacts/chromium-forced-colors.png
- artifacts/firefox-forced-colors.png
- artifacts/webkit-forced-colors.png
- artifacts/chromium-forced-colors-control.png
- artifacts/firefox-forced-colors-control.png
- artifacts/chromium-square-connected.png
- artifacts/webkit-touch-320.png
- artifacts/chromium-elevated.png
- artifacts/chromium-radius-control-native-contact.png
- artifacts/firefox-radius-control-native-contact.png
- artifacts/webkit-radius-control-native-contact.png
- artifacts/theme-contact.png
- artifacts/chromium-label-allocation-control.png
- artifacts/chromium-label-flex-control.png
- artifacts/chromium-label-selected-control.png
- source-local/md3-specs.png
- source-local/md3-measurements.png
- source-local/md3-measurements-v2.png

Accessible references: exact URLs/access/revision details in [source-access-control.json](source-access-control.json) and initial inventory. No unavailable source or Figma parity inferred.

Baseline candidates/human image-diff signoff: **UNVERIFIED**, none generated or approved. No /approve-ui-baselines or review submitted. Parent receives evidence for backlog/fix planning; this is not release/merge approval.
