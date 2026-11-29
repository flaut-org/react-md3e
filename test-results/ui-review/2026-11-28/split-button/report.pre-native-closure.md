# SplitButton independent UI QA report

Task / original requirements: comprehensive catalog audit and backlog only, `../orchestration/original-user-request.md`. This session owns SplitButton and its composition evidence only. No product, test, baseline or implementation-document edits were made; no Issues or approvals were posted.

Component purpose/public contract: leading primary action plus a separately named trailing Menu trigger, four variants/five sizes, two Tab stops, native primary form/ref forwarding, controlled/cancellable Menu, disabled/loading pair, logical layout and static CSS/passive wrapper boundary.

Worktree: `/Users/abriginets/react-md3e`, main, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`. Only pre-existing untracked Issue template work was observed at discovery. Reviewer: independent `/root/qa_split_button`.

## UI Invariant Discovery — completed before testing

Immutable [initial-inventory.md](initial-inventory.md) v1 saved2026-11-28T19:59:59.326382Z. Earliest retained UI screenshot is2026-11-28T20:01:21.341934Z; first navigation preceded it by approximately1s. No UI image, trace or existing test was inspected before discovery. The design document's verification-claim section was exposed during the broad initial read and is explicitly recorded; no claim of complete blindness is made. Parent later disclosed a similar Button finding after my own clipping screenshots/source review; independent same-width controls establish the shared mechanism.

The original inventory contains all six discovery bases, the anatomy/state/input map, counterexamples, all seven invariant categories, detailed scenario/evidence criteria, two boundary families and predeclared geometry/cadence tolerances. It is incorporated unchanged by reference. No category is inapplicable: this passive composition has observable geometry/layout, delegated interactive state, menu/chevron motion, visual states, user input and integration responsibilities.

| Discovery basis | Access and source |
|---|---|
| Official specification | Material SplitButton overview/specs/guidelines/accessibility first required JavaScript in text browser. Rendered Chromium access later succeeded; `official-*.txt/png`, `source-access.json`. W3C APG menu-button/menubar, WCAG target-size/resize-text accessed independently. Pinned AndroidX GitHub/raw requests failed; numerical parity not independently established. Figma unavailable/not claimed. |
| Component purpose | A primary action remains immediate; related commands are independently discoverable without activating primary. |
| Public contract | HEAD public SplitButton/Button/Menu types and `docs/components/split-button.md`; documented shape/dimension tables are local promises, not independent official pixel proof. |
| Spatial relationships | Fixed pair dimensions,2px gap, outer/inner corner roles, trigger/menu alignment/collision, actual48px hit fringe, stable surrounding layout. |
| User interactions | Real keyboard/mouse/touch, submitter data, controlled cancellation, repeat/rapid interruption, checkbox/submenu focus and nested overlay dismissal. |
| General UI quality | Readable label/icon, perceptible focus, semantics/names, enlarged typography, forced colors, usable constrained/edge popup, clean console and SSR/hydration. |

Accessible source URLs:

- `https://m3.material.io/components/split-button/{overview,specs,guidelines,accessibility}` — rendered current pages,2026-11-28. They independently support brief labels, four colors/five sizes, mirrored layout, fixed gap/optical offsets,48px targets, standard inward chevron rotation and collision-aware4dp final placement. Full numeric token table and exact official video choreography were not extracted.
- `https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/`, `https://www.w3.org/WAI/ARIA/apg/patterns/menubar/` — current accessible web contracts.
- `https://www.w3.org/WAI/WCAG22/Understanding/{target-size-minimum,resize-text,focus-visible,non-text-contrast}.html` — rationale, not a blanket conformance certificate.
- Local contract/tooling sources at audit HEAD: AGENTS.md, README.md, docs/architecture.md, docs/testing/ui-quality.md/report template, `.codex/agents/ui-qa.toml`, docs/components/split-button.md/menu.md, docs/motion.md, public types, shared motion.ts/spatial.ts.

### Inventory amendments

[amendments.md](amendments.md) preserves each post-observation correction and trigger. Principal amendments: official rendered access; collision precondition correction; constant4px entry-gap hypothesis narrowed to an anchor-edge operability envelope; explicit paint/effects readiness; invalid landmark fixture corrections; nested-icon measurement-selector correction; same-width standalone Button attribution; video/rAF cadence controls; mixed pointer→keyboard focus exploration. Original failing logs/JSONs are retained. Numeric0.5px geometry tolerance and50ms cadence ceiling were never weakened.

The initial4px-every-frame criterion was derived, not an explicit animation prescription. Source/current-purpose analysis supports unfolding from the anchor edge while reaching the4px final offset. Corrected tested envelope permits0–4px ±0.5px, constant selected end-edge alignment, expressive height overshoot, stable buttons and no trigger-paint intrusion. Exact normative entry-gap choreography remains UNVERIFIED rather than silently promoted to official behavior.

## Execution and invariant results

Actual engines: Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOSarm64; Node26.13.1/npm11.20.0 via asdf. Firefox uses only the spawned browser's documented isolated CFFIXED_USER_HOME. Services were parent-owned built Storybook6106, diagnostic Vite6206 and production Next3100. Browser consumers import built `@flaut-travel/react-md3e`; only diagnostic tooling imports shared source utilities.

Reproducible commands: `asdf exec node test-results/ui-review/2026-11-28/split-button/{probe,audit,sources,investigate,final-controls,comparison,motion-control,residual-controls,focus-modality,filmstrips}.mjs`. Logs/JSONs are adjacent; no global build/suite/formatter or baseline update was run. Fixture files are immutable versions with checked DOM-version markers, avoiding the documented Vite watcher cache problem.

| Invariant | Result and tested scope | Evidence/adequacy |
|---|---|---|
| SB-G1 geometry | PASS local promised heights, trailing/icon widths and2px gap across4×5 matrix; official numerical parity UNVERIFIED. | audit-results.json geometry, matrix images viewed; residual-controls.json corner endpoints. |
| SB-G2 targets | PASS actual primary/trailing vertical fringe hits for extraSmall/small and real event separation. | hit-regions.json raw HTML/events. Its displayed closest-action string has a noted diagnostic bug; no conclusion depends on that string. Touch actions run separately. |
| SB-L1 content | FAIL — confirmed enlarged-label overflow, including recommended two-word label and same-width public Button controls. RTL constrained long content also loses readability. | comparison.json; all3 comparison images actually viewed; boundary images. |
| SB-L2 stability | PASS tested opening/closing: primary/trailing rectangles stable±0.5px, gap2px. | shared spatial analyzer, motion-control-results.json plus six raw recordings. |
| SB-M1 menu envelope | PASS corrected narrow operability envelope; original literal4px throughout entry UNVERIFIED. Initial left-side fixture collision fallback was legitimate. | Source guidelines, centered records, native filmstrips; actual positioner origin at anchor edge explains final-gap growth. |
| SB-M2 chevron/shape | PASS tested actual intermediate inward rotation, mirrored RTL, contained glyph and stable coupled pair. Both motion schemes and five-size hover/held/open corner endpoints checked. | Native decoded frames viewed; motion-control JSONs; residual-controls.json; compiled standard-chevron scope. Exact source video parity unverified. |
| SB-M3 reduced/interrupt | PASS ready reduced-motion0s transitions, correct final state and normal5-toggle rapid interruption. | investigation-results.json; reduced-ready-open image captured; no image-specific signoff inferred for that unviewed file. |
| SB-V1 visual | FAIL SB-F01; mixed-input Firefox focus perception UNVERIFIED (A8). Default/dark/forced-colors/nested/size states reviewed. |42 actually viewed images listed in summary.json. |
| SB-S1 independent state | PASS primary increments exactly once; trailing/menu/checkbox/submenu do not invoke primary; label/names retained. | all-engine event logs, axe-final.json, form refs. |
| SB-S2 unavailable | PASS pair disable/loading and individual-half paths; already-open disabled/loading pair exposes unavailable actions while retaining application-owned open state. | audit-results.json, residual-controls.json and both viewed state images. No auto-dismiss promise is invented. |
| SB-S3 controlled | PASS locked/following and cancelled opening/closing after readiness; initial premature first-click assertions retained. | investigation-results.json all3 engines. preventDefault cancellation variant/direct controlled prop update events were not separately exercised. |
| SB-I1 keyboard | PASS pure-keyboard functional paths all engines; mixed-input visual focus adequacy UNVERIFIED. | Tab order, Enter/Space/Up/Down, End/submenu direction, Escape levels and Tab exit logs; focus-modality.json. |
| SB-I2 pointer/touch | PASS bounded mouse and Chromium coarse emulated touch action/dismissal paths; physical devices untested. | audit-results.json touch/events. |
| SB-N1 native forms | PASS submitter intent exactly once; trailing type=button; native group/primary/trailing/Menu ref elements correct. | audit-results.json all engines. |
| SB-N2 nested/parents | PASS tested hidden/transformed/scroll parents, collision/resize, long-menu end scrolling/hit and nested Dialog Escape. A8 inherited focus appearance unresolved. | integration images/JSON, final-controls.json all-engine edge last-item screenshots viewed. Custom external portal containers untested. |
| SB-N3 distribution/server | PASS automatic CSS in built consumers, no built Storybook style-rule change through open/close, passive wrapper/client boundaries, production SSR and streamed action. | distribution-inspection.json, motion-control-results.json staticStyles, next-server-html.txt, viewed JS-disabled screenshot, hydrated/streaming event/focus checks. |
| SB-N4 engines | PASS narrow core functionality in all3 engines; FAIL SB-F01 all3, UNVERIFIED A8 Firefox modality perception. | actual versions/events/controls; no emulation claim of real iOS. |

Spatial evidence: quiet control runs have45–47 samples,26–41 actual paired popup relationships, no truncation, max gaps18.6–27.3ms against50ms ceiling,11–21 distinct menu poses and22–23 chevron transforms. No revised-envelope violations. Captures include actual bounding rectangles, not transform/endpoints alone. Earlier native-video runs had52.9–65ms gaps and remain inadequate as those particular rAF captures; their native25fps WebM frames were decoded and viewed in three filmstrips. Native video proves visible poses but not sub-frame coverage. This is real-clock testing; no slowed/paused CSS was used. Scripted closing is also recorded. Accessible source permits expressive size/corner overshoot; no universal no-overshoot rule was imposed.

Console: initial browser audit recorded no warning/error/pageerror; Vite informational connection/React DevTools output is diagnostic infrastructure. Production hydration checks recorded no error. No claim is made for an unexecuted canonical Linux suite or profiling.

## Anomalies and investigation beyond assertions

| ID | Observation / competing explanations / discriminating check | Disposition |
|---|---|---|
| A1 SB-L1/V1 | Green action checks and screenshots still showed lost icon/label. Could be unsupported very-long labels, fixture CSS or library content overflow. Recommended two-word label, clean minimal public consumer, actual text Range and same-width Button controls reproduce all engines. | Confirmed defect SB-F01, medium/P2. Shared Button mechanism; consolidate with BTN-F02, retaining this consumer regression. |
| A2 SB-S3/M3 | Immediate controlled/reduced click had no callback. Could be product controlled handling or incomplete initial effects. Explicit effects/paint readiness and real key reruns pass all engines; failure happened before meaningful cancellation paths. | Demonstrated setup artifact; original assertions/logs retained, affected checks rerun. No first-click latency guarantee is claimed. |
| A3 SB-M1 | Default popup aligned start rather than asserted end. Could be wrong placement or collision fallback. Actual trigger at x111 with a popup wider than left space; official guidance permits edge fallback. Centered fixture retains end alignment. | Intended collision behavior; initial scenario violated no-collision precondition. |
| A4 SB-M1 | Top gap grew from about0 to final3.53px instead of4px throughout. Could be detach/overlap or transform-origin unfolding. Source final-placement guidance is not an all-frame trajectory prescription; native frames/actual origin at anchor edge show coherent entry with stable pair. | Original exact-gap oracle unsupported; corrected operability bounds pass. Exact official all-frame trajectory UNVERIFIED. |
| A5 a11y | Whole-page axe region warning came from portal outside main; first correction nested two mains and added landmark warnings. Could be inaccessible Menu or invalid consumer landmarks. Immutable v4 single-main fixture passes six full axe scans without rule suppression. | Both are retained fixture artifacts, no component defect established. |
| A6 geometry tooling | Early span:last-child returned nested icon width rather than label, and fringe display string called all button hits primary. Could invalidate measurements. Correct direct-child Range controls reproduce actual text overflow; raw hit HTML/events establish actual independent target actions. | Recorder/selector artifacts corrected explicitly, not hidden. |
| A7 motion cadence | Native-video captures exceeded50ms rAF ceiling. Could be animation issue or capture overhead. Video decoded/viewed; quiet real-clock reruns satisfy unchanged ceiling and actual intermediate pose criteria. | Original recordings inadequate, quiet controls adequate. No original-gap PASS or inferred interpolation. |
| A8 SB-V1/I1/N4 | Firefox pointer-open→ArrowDown/End focuses correct item without ring;8% highlight remains. Could be native Firefox heuristic, Base UI modality, Menu rendering or an insufficient indicator.12 real-input path controls isolate browser/modality; pure keyboard path and other engines show ring. No native/isolated primitive control or highlight contrast decision completed. | Unconfirmed anomaly SB-I02, low/P3 investigation. Affected mixed-input visual-focus claims UNVERIFIED. No confirmed WCAG/SplitButton-specific defect asserted. |
| A9 SB-S2 | Already-open menu remains when pair becomes disabled/loading. Could be stale inaccessible state or valid controlled ownership. Both buttons and menu actions become disabled; no auto-dismiss contract exists. | Intended state under current public contract; viewed and logged. |

## Component checklist

| Category | Status | Evidence and limitation |
|---|---|---|
| Functional correctness | PASS | SB-S1/S2/S3,N1; independent actions, native forms/refs, both disable paths, controlled/cancellation reruns pass. audit-results.json; investigation-results.json; residual-controls.json |
| Behavioral correctness | UNVERIFIED | Focus/dismissal, checkbox persistence, submenu levels and rapid interruption pass; mixed-input Firefox focus perception remains A8/SB-I02. audit-results.json; investigation-results.json; focus-modality.json |
| Visual correctness | FAIL | SB-F01 label overflow confirmed all engines. Reviewed sizes/colors, forced colors, nested overlays and normal/enlarged controls; A8 unresolved. comparison.json; chromium-comparison.png; matrix-light.png; native-filmstrip-0.png |
| Motion correctness | UNVERIFIED | Corrected spatial envelope passes real-clock opening/closing with intermediate poses/native frames; original literal4px-every-frame hypothesis is not source-established. Native-video recorder gaps retained, quiet controls adequate. Exact official trajectory parity is unverified. motion-control-results.json; motion-centered-0.json; native-filmstrip-0.png; amendments.md |
| Layout stability | FAIL | SB-L2 pair rectangles stable±0.5px and2px gap throughout; SB-L1 enlarged content overflows the stable primary surface. motion-control-results.json; comparison.json |
| Accessibility | FAIL | SB-F01 enlarged-label readability failure; six valid-landmark axe scans have0 violations; names/roles/expanded/disabled,48px fringe targets and forced colors checked. A8 mixed-input indicator remains unverified; no formal WCAG conformance claim. axe-final.json; hit-regions.json; focus-modality.json; forced-colors-open.png |
| Keyboard interaction | UNVERIFIED | Two logical Tab stops, Enter/Space/Up/Down, checkbox/submenu/Escape/Tab focus pass all engines. Firefox mouse→keyboard indicator adequacy remains A8. audit-results.json; final-controls.json; focus-modality.json |
| Touch interaction | PASS | Chromium coarse emulated390×844 touch taps primary/trailing/item once; small/extraSmall expanded hit fringe real mouse probes. Physical devices not tested. audit-results.json; hit-regions.json |
| Responsive behavior | FAIL | 320×480 edge menu remains scrollable, last action focuses/hits/activates all engines; constrained/enlarged primary label fails SB-L1. final-controls.json; comparison.json; chromium-edge-last.png |
| Integration | UNVERIFIED | Forms, hidden/transformed/scroll parents, nested Dialog Escape and production stream pass tested cases. A8 inherited Menu focus-modality adequacy unresolved; arbitrary custom containers not tested. audit-results.json; final-controls.json; next-server-nojs.png |
| Theme compatibility | FAIL | Light/default and dark/forest images inspected, forced colors usable; supported enlarged label typography reproduces SB-F01. All arbitrary theme roles are not exhaustively tested. matrix-light.png; matrix-dark-forest.png; chromium-comparison.png |
| RTL | FAIL | Logical order/ArrowLeft submenu/chevron motion and stable pair geometry pass; RTL constrained content loses visible label content (SB-L1). audit-results.json; boundary-3.png; motion-control-results.json |
| SSR and hydration | PASS | Production Next /split-buttons renders styled named pair with JS disabled; hydrated primary activates once, no recorded hydration/page errors. next-server-nojs.png; next-server-html.txt; audit-results.json |
| RSC compatibility | PASS | Production server-authored SplitButton and /streaming action exercised; built wrapper has no client directive, Button/Menu retain directives, native Node graph CSS-free. Narrow verified route/graph scope. distribution-inspection.json; audit-results.json |
| Browser compatibility | FAIL | Core interactions/forms/disabled/RTL/nested/edge cases run in actual Chromium156,Firefox157,WebKit27.2 macOSarm64. SB-F01 all engines; A8 Firefox limit. Other platforms/engines untested. audit-results.json; comparison.json; final-controls.json; focus-modality.json |

## Findings and handoff

1. **SB-F01 — medium/P2, confirmed visual defect.**240px fullWidth pair, Schedule delivery plus SVG start icon,14px→28px supported typography. Expected readable/meaningfully discoverable primary content; actual text grows beyond190px primary to about221.9px, overlaps trailing action and loses paint contrast. Same-width standalone Button reproduces; shared Button nowrap/center/fixed-size/label-overflow policy is evidenced. Parent accepted consolidation with Button BTN-F02; no distinct SplitButton-only fix is supported. Source/tests/baselines remain unchanged. Independent post-fix rerun is pending.
2. **SB-I02 — low/P3 investigation.**Firefox pointer→keyboard Menu focus indication differs from pure-keyboard and other engines. Reproducible observation, unresolved indicator adequacy/responsible layer. Route to Menu/browser owner; consolidate rather than manufacture a SplitButton-specific confirmed issue.

Full issue-ready schema and relative image/raw-evidence paths: [findings.json](findings.json). Machine-readable checklist, actual browser versions,42 images opened with vision tooling, methodology gaps and limits: [summary.json](summary.json).

Existing test audit: the colocated SplitButton suite provides useful actions/forms/refs/state/SSR/streaming coverage. Its all-size checks finish/reduce motion, and its chevron test extends CSS duration to5s and pauses/seeks a transform; neither proves native interpolation/spatial coverage. FullWidth coverage uses short Send and outer group bounds, missing primary label/icon overflow. Focus assertions miss mixed-input indicator appearance. No SplitButton IDs were found in the seed requirement registry. Recommended follow-ups are behavior-based content/spatial/native-motion/focus tests with requirement IDs, preserving all current thresholds.

No baseline candidates were generated or approved. Human baseline/image-diff signoff: UNVERIFIED/not requested. No release/merge approval is given. This audit returns findings for fixes; no fixes were authorized or applied, so independent post-fix re-verification remains pending. Physical devices/AT, other OSes, arbitrary external containers/themes, canonical Linux snapshots, exact Figma/video parity and profiling remain outside the executed evidence.
