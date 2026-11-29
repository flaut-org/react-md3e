# UI QA report — CalendarDay

Task / original requirements: independent catalog audit and actionable backlog; see ../orchestration/original-user-request.md. Audit only, no fixes/Issues/baseline changes.
Component purpose and public contract: public native date-button composition part; Calendar/RangeCalendar own date selection, validation, locale, roving focus and range row geometry. This audit independently checks the Day part and uses roots only as integration.
Commit/worktree: main, 7d51532e4ab8785c9ccca063079a47de7272f435; no product changes; unrelated .github/ISSUE_TEMPLATE/ existed on entry.
Reviewer: independent /root/qa_calendar_day.

## UI Invariant Discovery — completed before testing

Initial inventory: [initial-inventory.md](initial-inventory.md), v1 saved 2026-11-28T20:41:38.376Z. First UI check 2026-11-28T20:44:48.428Z. The immutable inventory contains the six discovery bases, anatomy/state/input map, eleven invariants, all seven categories, legitimate counterexamples, predeclared 0.5 px geometry/100 ms cadence tolerances, motion envelopes and finite planned scenarios.

Exposure: required public calendar design document's verification claims were encountered; no tests/results/images read before initial save. After save the parent routed a possible selection-paint observation. Its screenshot was not opened; this audit generated independent evidence before disposition. Parent root focus-loss finding was explicitly excluded from this scope.

Sources actually accessed: AGENTS.md; README.md; docs/architecture.md; docs/testing/ui-quality.md; report template; .codex/agents/ui-qa.toml; docs/components/calendar.md; public CalendarDay types/exports; shared motion.ts/spatial.ts. Official readable [Android guide](https://developer.android.com/develop/ui/compose/components/datepickers), [APG grid example](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/), [WCAG target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) and [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), accessed 2026-11-28. [Material specs](https://m3.material.io/components/date-pickers/specs) returned a JavaScript requirement; pinned AndroidX GitHub/raw token URLs returned cache miss. No Figma inspection or parity claim.

| Invariant category | Initial contract IDs |
| --- | --- |
| geometry | CD-G1 nominal 48 px target/40 px circle, centering, actual hit bounds |
| layout | CD-L1 stable/readable adjacent dates, constraints and enlarged text |
| motion | CD-M1 local target remains anchored; paint interpolation allowed; parent page-slide excluded |
| visual | CD-V1 perceivable date/selection/today/focus and theme states |
| state | CD-S1 supplied flags own rendering; activation does not mutate controlled flags |
| interaction | CD-I1 native props/ref/events/children/disabled/keyboard/form contract |
| integration | CD-IN1..4 slots/ranges/overlays/SSR; CD-B1 real engines/runtime prerequisite |

Amendments: [amendments.md](amendments.md) retains A1 range painting owner, A2 coupled legibility investigation, A3 standalone reset observation and A4 offscreen hit-test artifact. Additional amendments after observation:

| Revision/time | IDs | Trigger/source/rationale | Preserved failure and disposition |
| --- | --- | --- | --- |
| A5 /20:49Z | CD-M1 | Extended Firefox v2 reached 360 frames before sequence end; original native 25 fps video and unlimited paint log continue | Long Firefox spatial analysis remains UNVERIFIED; complete v1 normal/reduced and bounded hover recordings independently cover local target contract. No threshold changed. |
| A6 /20:50Z | CD-V1 | Early forced-color images were taken during the existing 150 ms color transition | Settled 400 ms controls rerun all three engines; media query active and system Highlight/HighlightText resolved. Palette-specific system colors are user-agent controls, not token parity. Original images retained; no new resting contrast defect inferred. |
| A7 /20:50Z | CD-IN2 | Native decoder v3 calendar crop used wrong column | Retain v3 artifacts; v4 corrects x=24 for  actual date 25 cell and redecodes same source video. No component judgment from wrong crop. |
| A8 /20:51Z | CD-G1 | Public docs limit CalendarDay purpose to day-slot composition; 40 px geometry promised in calendar owner | Standalone 42 px ring/content-box vs Calendar 40 px/border-box is evidenced but not a confirmed supported-slot defect. Original broader standalone expectation is not satisfied; its promise remains UNVERIFIED. No geometry criterion silently widened. |

## Execution and invariant results

Environment: macOS arm64; Node 26.13.1/npm 11.20.0 via asdf exec; Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Firefox uses the parent-verified isolated app-data CFFIXED_USER_HOME workaround. Native Temporal and Temporal-aware Intl work in all three engines. Real clocks; fixed 2024-02-29 today and explicit calendar dates; no animation pausing/time alteration. Viewports 1280x1000,820x1000,320x640,390x844 touch; light/dark, RTL/Arabic, forced colors, normal/reduced.

Commands: asdf exec node run-v1.mjs; investigate-v2.mjs; decode-native-v3.mjs; decode-native-v4.mjs; finish-v4.mjs; make-strips-v5.mjs, each in this directory with retained logs. Initial sandbox curl loopback failed exit 7; authorized escalated browser/loopback access succeeded. No global builds, test cleaners or baselines ran. Harness v1 imports built public package; v2 uses an immutable new module+HTML and explicit version marker to avoid Vite test-results watcher cache.

| Invariant | Status | Expected vs observed / actual evidence / limits |
| --- | --- | --- |
| CD-G1 | UNVERIFIED | Targets 48 × 48 nominal; parent visual 40 px border-box; standalone today 42 px content-box and 1 px offset, owner reset control explains. raw-results-v1, investigation-results-v2, geometry original/control viewed. |
| CD-L1 | PASS | Targets/numerals readable at 280 px parent and 200% text. Corrected onscreen 36.58 × 48 target remains hit/focus after resize. The explicit 336 px nominal standalone diagnostic grid overflows 320 px itself; isolated Calendar remains within parent. |
| CD-V1 | FAIL | Resting selected/today/outside/disabled/custom states and light/dark/focus/forced-color images reviewed; normal selection paint fails legibility CD-F01. No Figma/token parity. |
| CD-S1 | PASS | Controlled Day stays unselected after click; updates only after parent toggle; disabled emits zero clicks. Native disabled/readOnly parent and veto tests preserve state. |
| CD-I1 | FAIL | Ref identity/native id/class/style/ARIA/tabIndex/children forward; click+Enter+Space exactly three ordinary clicks, disabled 0; explicit submit/reset ignored CD-F02. |
| CD-IN1 | PASS | Decorated slot gets normalized date/state, full-date name/current semantics, one roving tab stop; veto date 15 emits no change, validation date 16 stays disabled despite slot disabled:false; right-arrow skips date 16 and selects date 17. Root complete keyboard/focus behavior outside scope. |
| CD-IN2 | PASS | Real fractional RangeCalendar has 40 px band and continuous viewed preview; RTL logical state and Arabic names retained; real start=end date 14 has  both flags and band display:none. No second full range/drag audit. |
| CD-M1 | FAIL | All six v1 normal/reduced recordings have paired cell/day samples, no violations/truncation, max gaps 18.30/28.30 ms Chromium, 18/15 ms Firefox, 29/31 ms WebKit; hover/press geometry also passes. Normal native intermediate poses expose CD-F01; reduced does not. Extended Firefox v2 is truncated and cannot support long-run PASS. |
| CD-IN3 | FAIL | Day activates once and is hit in Popover inside Dialog; transformed scroller and enlarged text inspected; no page errors; default form safe but accepted type mismatch. Nested overlay focus/trapping owned elsewhere. |
| CD-IN4 | UNVERIFIED | Production /calendars 200, server selected today 29 equals hydrated HTML, decorated 20 selects, console empty. Emitted use-client retained. Dedicated react-server/streaming package validation unexecuted. |
| CD-B1 | FAIL | Same public behavior and two known findings reproduce in all three actual engines; axe zero violations each. Does not establish real devices/AT/other OS correctness. |

Spatial evidence: recordMotion/analyzeSpatialConstraints use actual paired rectangles with predeclared tolerance 0.5 px, minSamples 2, maxFrameGap 100 ms. v1 frame counts 50/50 Chromium, 85/86 Firefox, 47/48 WebKit, no missing pairs/truncation. Extended v2 records are retained; only Firefox hits capacity. Native source videos were decoded with requestVideoFrameCallback; v4 native  frame counts 107/117, 125/121, 114/123 respectively, encoded cadence 40 ms. These frames prove visible interpolation and allow no subframe certainty. No fixture clock discrepancy occurred.

Images actually opened with vision tooling: all paths in [summary.json](summary.json) imagesViewed (37 files), including all three light/dark state images, focus/forced-color controls, range/one-day RTL, nested overlay, constrained target, normal/reduced press, production decorated day, normal/reduced native contact sheets and three compact native strips. Images not in that list are captured evidence only and were not visually signed off.

## Anomalies and investigation beyond assertions

- **A-CD1 /CD-V1,CD-M1 / confirmed defect CD-F01.** Parent-routed observation then independently reproduced through public standalone Day and real Calendar, both directions, three engines. Competing explanations were an intended fade, native capture timing, fixture clock, or uncoupled paint. CSS source plus real-clock rAF/native frames distinguish uncoupled paint. Interpolation itself is allowed; disappearance/faint date is the violation. Chromium Calendar date 25 ratio 1.0006 at 2596.2 ms, below 4.5 through 2639.8 ms, next 2656.5; reduced first 6.0786. Native strip includes effectively blank 25 at 2.560 s. Severity medium/P2. Screenshot-free paint logs retain timing; exact continuous interval not claimed.
- **A-CD2 /CD-I1 / confirmed API inconsistency CD-F02.** Intentional non-submitting date semantics are legitimate; public native-type acceptance is inconsistent. Runtime button +click only in all three engines vs native submit/reset controls discriminate fixture wiring. Severity low/P3. Prefer narrowing accepted type; do not automatically force unsafe form submission.
- **A-CD3 /CD-G1 / unsupported-scope observation, no backlog defect.** Standalone today/selectedtoday 42 px ring vs Calendar 40 px. Computed content-box border adds 2 px; diagnostic border-box control removes it. Supported slot under owner meets 40 px. Docs say CalendarDay is for day-slot composition; broader standalone 40 px promise remains UNVERIFIED. No threshold adjusted and original evidence retained.
- **A-CD4 /CD-L1 / fixture measurement artifact closed.** v1 narrow hit=false measured offscreen y=850; v2 scrollIntoView then hit=true / focus retained. Document horizontal overflow=352 belongs to explicit 336 px diagnostic nominal grid, not 280 px Calendar. Original raw failure retained.
- **A-CD5 /CD-M1 / recorder limit.** Firefox long v2 truncated at 360 frames; cannot claim that full spatial run PASS. Native complete video and unlimited paint log remain adequate for observed paint violation; all six v1 complete records cover narrow geometry.
- **A-CD6 /CD-V1 / media-transition timing.** Early forced-color screenshots show previous palette while foreground already changes; settled 400 ms control resolves to system colors in all three engines. No extra resting palette defect inferred. This supports the same paint coupling mechanism only.
- **A-CD7 /CD-IN2 / decoder crop artifact closed.** v3 wrong column did not support a date 25 claim; v4 same video corrected from actual DOM coordinates and viewed.

Console/event/focus/hit observations: no harness warning/pageerror in all three engines and no production hydration error; events/native form counts, selected/current attributes, ref identity, keyboard focus and pointer hit were inspected outside assertions. Axe scans had zero violations but do not refute transient visual failure. No performance regression was inferred from development Vite imports or video encoding overhead.

## Component checklist

| Category | Status | Evidence / limitation |
| --- | --- | --- |
| Functional correctness | FAIL | CD-I1/CD-F02: controlled flags, native activation and validation pass; accepted native type ignored. raw-results-v1.json |
| Behavioral correctness | PASS | CD-S1/CD-IN1: controlled click does not mutate flags; veto/disabled/readOnly correct; slot arrow+selection routing and nested activation pass. Full root behavior delegated. |
| Visual correctness | FAIL | CD-V1/CD-F01: native normal selection frames lose/fade date numeral; settled day states/themes inspected. Official/Figma parity unavailable. |
| Motion correctness | FAIL | CD-M1 geometry passes, paint coupling fails CD-F01. All six v1 records complete/paired; Firefox long-v2 diagnostic truncates and cannot earn long-run motion PASS. |
| Layout stability | PASS | CD-G1/CD-L1/CD-M1: actual target/cell rectangles stationary within 0.5 px, no sampled spatial violations; normal/reduced hover/press and selected updates. Standalone pseudo reset scope limit retained. |
| Accessibility | FAIL | CD-V1/CD-F01; axe zero violations in all three engines; full-date slot labels, current/selected semantics, visible focus, disabled suppression pass. Real AT unverified. |
| Keyboard interaction | PASS | CD-I1/CD-IN1: native Tab, Enter, Space, one roving grid stop, day-arrow skip of disabled 16 and selection 17. Complete root keyboard matrix outside Day scope. |
| Touch interaction | PASS | CD-I1: real Playwright emulated tap emits exactly one click in all three engines; no physical-device claim. |
| Responsive behavior | PASS | CD-L1: 320x640 viewport, 280 px Calendar parent, corrected onscreen hit 36.58 × 48 and resize while focused ; 200% day text fits. Harness nominal state grid itself overflows 320 and is not a Calendar defect. |
| Integration | FAIL | CD-IN1..4: built slots/Range/Popover-in-Dialog/production hydration pass narrow smoke; form accepted type inconsistency CD-F02. |
| Theme compatibility | FAIL | CD-V1: light/dark/forced-color settled states viewed; normal light selection defect CD-F01. Custom generated brand/motion schemes unverified. |
| RTL | PASS | CD-IN2: inherited RTL/Arabic full-date name, mirrored range row, one-day range cap and actual RTL date 20 selection in all three engines. Full root mirrored navigation delegated. |
| SSR and hydration | PASS | CD-IN4: production Next /calendars 200; server selected today 29 markup equals hydrated markup; decorated 20 selects; no hydration/pageerror. Chromium scope. |
| RSC compatibility | UNVERIFIED | CalendarDay is an appropriate client interaction part; emitted use-client retained and production RSC route consumes it. Dedicated react-server/streaming package validation not rerun in this scoped audit. |
| Browser compatibility | FAIL | CD-B1: actual Chromium 156.0.8078.4/Firefox 157.0/WebKit 27.2, native Temporal/Intl supported, same two findings reproduce. No other platforms/AT claim. |

Continuous/loading animation is NOT APPLICABLE: CalendarDay owns only local button state effects. Full root paging, range dragging, picker mode changes and overlay focus management are separate owners; their omission here is scope, not a pass.

## Findings and handoff

Overall **FAIL**: CD-F01 medium accessibility and CD-F02 low API inconsistency, detailed in [findings.json](findings.json) with reproduction/sources/evidence/acceptance. Consolidate CD-F01 with RangeCalendar's direct endpoint integration evidence as one shared style issue. No fixes were authorized/performed; independent re-verification after a future fix remains UNVERIFIED. No proposals/investigation issues requested from this finite part audit.

Existing-test audit: calendar.types.tsx checks slots/date inputs but has no native Day type restriction; calendar.browser.spec.ts checks semantic selection, slot veto, root refs, forced colors and calendar paging. No dedicated direct CalendarDay form type case or normal foreground/fill intermediate legibility assertion was found. Endpoint selected CSS/axe can pass while CD-F01 occurs. Add meaningful regressions matching retained contract; no tests/registry/thresholds were modified here. Existing tests were read only after initial discovery; no existing outcome used as oracle.

Methodology gaps: Default 360 frame recordMotion capacity can truncate a short Firefox real-clock sequence on high-cadence displays. Detect capacity before expanding scenarios; split transitions or increase diagnostic capacity before run without relaxing cadence/geometry criteria. Axe/endpoint CSS checks cannot establish transient text/container legibility. Preserve native intermediate paint evidence and coupled color diagnostics. elementFromPoint on an offscreen element yields invalid hit evidence. Ensure onscreen preconditions; original failure retained and corrected in v2. Native-video crop coordinates require anatomy validation. v3 calendar crop targeted the wrong column; v4 preserves original and corrects to actual date 25 cell. Native 25 fps frames limit subframe claims. Public composition-part inherited native props can promise unsupported values despite parent behavior tests passing. Audit public types against actual native semantics.

Remaining unverified: Official Material JavaScript-only page and pinned AndroidX GitHub/raw cache misses prevented independent numeric/token comparison; Figma was not inspected and parity is not claimed. No physical touch device, screen reader/real assistive technology, Windows forced-color environment or browsers beyond the three listed macOS engines. Dedicated react-server import/streaming check, custom brand/motion schemes, container pixel baselines and human baseline review were not executed. Firefox extended-v2 spatial records hit the 360 frame recorder limit; affected long-run spatial coverage is UNVERIFIED. Complete v1 normal/reduced and hover records cover the original local contract. Standalone CalendarDay pseudo-element dimensions depend on the owner reset; 40 px standalone geometry is not established as a documented promise. Contradictory range flags remain undefined.

Baseline candidates/human image-diff review: **UNVERIFIED**; no candidates generated or approved; no human signoff route claimed. Report does not approve release or merge resolution. Local artifacts remain for parent consolidation and permanent GitHub-hosted evidence publication.


## Focused source/native closure — 2026-11-29 Europe/Kyiv

The initial inventory and historical execution above are preserved. New pre-test criteria and exposure were saved in [source-native-closure-plan.md](source-native-closure-plan.md) before the bounded native controls. HEAD is unchanged; no product, tests, baselines or GitHub changes.

**Official source access correction:** [source-access-control.json](source-access-control.json) records exact URLs, final URLs, HTTP 200, article readiness, timestamps and brief facts for rendered official DatePicker Specs, Guidelines and Accessibility articles. A real Chromium browser read all three articles. The earlier web-extractor JavaScript shell was not source unavailability. Full official article payloads remain local and must not be attached as evidence.

The official accessibility article explicitly requires 48×48 dp targets, date/background contrast at least 4.5:1 and full-date screen-reader labels. This strengthens retained CD-V1/CD-F01 and CD-IN1. No criterion was retrofitted to observed selection: the readable-date/4.5:1 contract already existed. The source does not permit the initial constrained-target size exception as Material conformance; prior operability evidence stands, while Material constrained-target conformance is now **UNVERIFIED** and routed to the Calendar layout owner. Its week-number target finding is not automatically a CalendarDay defect. The 40 px indicator remains a documented token/web adaptation without new diagram-pixel parity. Picker chrome, dismissal/text-entry and mode-level shortcuts remain parent-owned.

**CD-N1 / FAIL / new confirmed CD-F03, medium/P2:** ordinary native hidden=true is accepted and reflected but the default Day display:inline-flex defeats hiding. Proper Calendar owner composition reproduces in Chromium 156.0.8078.4, Firefox 157.0 and WebKit 27.2: hidden Day remains 48×48 px, has one client rectangle, is hit and activated by physical click plus Enter/Space. Bare native hidden day slot is display:none, zero rectangles, no hit and refuses focus; shown Day is usable. No consumer button display override is present. Keeping the calendar cell as a placeholder is allowed. HTML's intentional author-CSS override counterexample is acknowledged and excluded; built-in default styling has no documented hidden override purpose. See [native-contract-control.json](native-contract-control.json), raw v2 and the three native-hidden-owner-v2 images.

**CD-N2 / NOT APPLICABLE:** public CalendarDay has no render/component/as replacement API. The diagnostic public-type key check passes without casts. A generic slots.day function can technically return arbitrary JSX, but docs require forwarding to an actual button. A function-div slot violates that composition contract and was not injected/tested as a supported replacement. Native controls remain intrinsic buttons.

Controls: original v1 retained; final v2 uses explicit public annotations, a fresh immutable module/version marker and no casts. Both attempts have the same native outcome. All six new three-engine screenshots were actually viewed; the v2set is the actionable visual evidence. Source/native console is empty. New lead did not repeat the selection/calendar matrix or add a motion requirement. Native hidden=until-found, real assistive technology and consumer-authored overrides remain outside this bounded check.

Checklist delta: Functional/Integration/Browser remain FAIL and gain CD-F03. Behavioral and Keyboard change PASS→FAIL due CD-N1. Responsive changes PASS→UNVERIFIED for official target conformance pending its owner. All other prior narrow results and limits remain. Findings are now three confirmed items, with CD-F01 consolidated across shared day paint and CD-F03 eligible for consolidation with independently evidenced hidden-style defects. Prior findings/summary JSON snapshots are preserved with the before-source-native-closure suffix. The immutable initial inventory SHA256 remains 00c2bc39566e88e1772bf4ed0d536735e6cd5f4469480d18b53488ac95b8d547.
