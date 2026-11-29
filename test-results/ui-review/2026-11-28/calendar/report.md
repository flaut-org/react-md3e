# UI QA report — Calendar

Task / original requirements: comprehensive independent component audit/backlog; see orchestration/original-user-request.md and agent-brief.md. No fixes, test edits, baseline updates or approvals. Parent creates Issues.
Component purpose/public scope: inline single-date Calendar root and its public date/view/focus/validation/locale/slot contract. CalendarDay and RangeCalendar are independent audit owners; their composition was exercised as integration only.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`; no component/test/source edits by this reviewer. Initial untracked Issue Template work belonged to orchestrator.
Reviewer: independent `/root/qa_calendar`, 2026-11-28. Overall result: **FAIL** — one medium confirmed keyboard accessibility defect; two low proposals. No fix/re-verification occurred under audit-only scope.

## UI Invariant Discovery — saved before testing

Immutable [initial-inventory.md](initial-inventory.md), v1 actual filesystem save **2026-11-28T20:20:26.335052Z**. Its embedded 20:21 timestamp was an approximate prepared timestamp; actual provenance is retained here without editing v1. First successful browser UI check **2026-11-28T20:21:32.670Z**. Sandbox launch failures before that did not open UI; retained in inspection-sandbox-launch-failure.json.
Prior exposure: public design docs describe choreography/historic verification. No source implementation, screenshots, existing results or implementer conclusions before v1. Those historical statements were never treated as result oracles.

All six bases and seven categories are recorded fully in v1: official Android/APG/Temporal/WCAG sources, date-selection purpose, public types/docs, spatial relationships, pointer/keyboard/touch input and general operability/readability. Anatomy: root group → header/live heading/nav → weekday row → fixed transition region → day grid or month/year radios/loading; outgoing frame inert/hidden. Value/view/month/focus can be controlled independently. Legitimate counterexamples include disabled zero-tab state, readOnly navigation, 2D grid scroll, year-list scroll, consumer clipping, deliberate paging and reduced-motion absence of interpolation.

| Discovery category | Initial protecting invariants |
|---|---|
| geometry | CAL-07 nominal anatomy/targets/alignment |
| layout | CAL-08 reserved six-week area; CAL-13 constrained/content growth |
| motion | CAL-09 opaque adjacent page trajectories; CAL-10 reduced modes |
| visual | CAL-11 meaningful selected/today/disabled/focus/theme states |
| state | CAL-01/02/03/05/06 values, ownership, validation, views, unavailability |
| interaction | CAL-04/06 keyboard, native activation, slots, inert states |
| integration | CAL-12 locale/RTL/DOM; CAL-14 overlays/forms/SSR |

Numeric criteria fixed before checks: .5 CSS px paired/stable relationship tolerance; 1px nominal dimension tolerance; max rAF gap100ms, at least2 paired samples, no truncation. Normal motion additionally requires distinct actual intermediate poses and native frames viewed. Fixed today/reference/value inputs, real animation clock; no test clock fixture. Previous/next slide envelopes ±one viewport width with no intended overshoot under this explicit page-slide contract; header/weekday/root/next sibling stationary, adjacent opaque paired frames, outgoing inert and removed after normal slide. Reduced modes hide outgoing and have no interpolation requirement. All initial per-invariant fields, exceptions, methods and scenario matrix remain in v1.

## Inventory amendments (original failures preserved)


- 2026-11-28T20:26Z, discovered after observation: initial view diagnostic attempted accessible month name `April` although the independently viewed month image uses `Apr`; public contract allows localized month captions. Original stalled attempt retained (`audit-results-attempt1.json`, `audit-command-attempt1.log`). This is a diagnostic selector artifact, not a component defect. V2 uses actual accessible labels and bounded 5s action timeouts; all affected scenarios rerun. Initial invariant remains unchanged.
- 2026-11-28T20:26Z, **before observation of alternative-calendar locales**: add CAL-15 integration/visual/state. Public date contract fixes ISO/Gregorian arithmetic and arbitrary Intl locale is exposed without restrictions. Therefore ar-SA/fa-IR and explicit gregory/iso8601 extensions must render a usable, internally consistent calendar or document a restriction; a locale must not crash a valid ISO-date chooser. Do not require lunar/Persian arithmetic: explicit local contract permits ISO-date-only implementation. Calendar captions, number labels, accessible names and emitted ISO dates must identify the same day/month; supported alternative-calendar presentation, if any, must not mix dates. Source: local `Values and time zones`, `locale` API; ECMA-402 Intl DateTimeFormat calendar negotiation and Temporal `HandleDateTimeTemporalDate` algorithm, accessed 2026-11-28. Compare en-US, ar-SA, ar-SA-u-ca-gregory, fa-IR, fa-IR-u-ca-gregory with fixed 2026-11-18; record resolved Intl calendar independently, snapshot console/DOM/date events. No numeric tolerance. Gap: no commitment to non-Gregorian arithmetic; this is localization robustness/consistency, not a missing lunar-calendar feature oracle.
- 2026-11-28T20:30Z, discovered after observation: the first motion diagnostics compared the weekday **row** y against its child header **text** y, yielding a constant 12px difference. This is a recorder-target mismatch, not evidence of weekday motion; original failures retained in audit-results.json and motion JSON. Also the outgoing selector was `data-calendar-outgoing`, while actual DOM uses `data-calendar-previous`; source inspected only to discriminate that missing evidence. Rerun records the actual row pre-action and actual previous/current paired rectangles, with the same .5px tolerance and 100ms cadence. No contract relaxed. Reduced mode may keep a hidden inert previous DOM frame; the explicit contract requires hiding, whereas normal slide requires cleanup.
- First custom localeText attempt serialized a callback through Playwright and failed before changing the component. Supplementary check constructs its function inside the browser; failed attempt retained.

- Diagnostic result-file collision: an earlier terminated attempt wrote after the v2 result rename; audit-results.json contains mixed-attempt provenance and is not the final correctness evidence. Original logs/results retained. V3 uses a unique results file and unique screenshot/video prefix, and reruns the finite non-motion matrix; corrected motion remains separately isolated in supplement-results.json. This is an audit artifact, not a product defect.
- 2026-11-28T20:30Z, discovered after observation: add CAL-16 interaction/state (cross CAL-04/05). A final configured month/year view is an inline chooser and does not dismiss the component; activating its focused radio with Enter/Space must retain a meaningful focus in the active chooser after any transition, allowing arrow navigation to continue. Native radio/keyboard activation and APG radio/grid guidance support this derived operability invariant; no numeric focus-position tolerance, no prescribed exact radio if validation changes availability. A transition to a finer view may deliberately hand focus to that view; component removal by consumer is an exception (absent in these fixtures). Trigger: supplemental year-only keyboard event snapshot had body as activeElement. Next discriminating check: repeat year-only/month-only/day with normal/reduced animations across engines; inspect focus timeline/next arrow and compare native controls. Do not infer a defect until this rerun confirms loss and rules out the recorded immediate timing/fixture.
- 2026-11-28T20:34Z, discovered after visual review: the first emulated-touch harness lacked a viewport meta tag, so mobile Chromium used its default wide layout viewport and scaled the image down. Taps/event evidence remains real emulated touch, but it does not verify the intended 390px CSS responsive layout. Preserve touch.png and rerun using a new harness-mobile.html and a unique module query. No product CSS changed.
- CAL-07 nominal geometry observation: Calendar navigation buttons measure 48×48px while the local appearance paragraph advertises "56px navigation". The header measures 56px high. Do not silently reinterpret the initial 56px navigation-target expectation after observation: literal documentation conformance is FAIL/low impact, while pointer usability meets the separate >=24px WCAG criterion. Independent AndroidX numerical source was inaccessible, so this establishes a documentation/implementation discrepancy, not which dimension should be authoritative for MD3.
- 2026-11-28T20:37Z, oracle adjudication after geometry measurement and independent challenge: preserve CAL-07's initial literal 56px-button failure. The actual 56px header/navigation **region** is a legitimate reading of `controls use 56px navigation`; the sentence does not unambiguously promise 56px arrow buttons. No accessible independent source resolved that ambiguity. Therefore the implementation dimension claim is UNVERIFIED/ambiguous oracle, not a confirmed defect; retain a low documentation-clarification proposal to explicitly name header and target sizes. This correction is source interpretation, not a tolerance change, and actual 48px/56px measurements remain unchanged.


- Firefox focus-visibility control: programmatically focusing a day after pointer navigation could leave `:focus-visible` false. A real mouse-to-Tab-to-grid-to-ArrowRight journey in Firefox normal and forced colors produced a visible 3px outline on the new focused day; firefox-focus-visible-control.json and viewed firefox-tab-focus-active.png. Closed as fixture/modality artifact for the original screenshot, not accepted as a product defect.

## Execution and invariant results

Final evidence: audit-v3-results.json (unique provenance), supplement-results.json (correct paired real-clock motion), focus-investigation-results.json, final-controls-results.json, geometry-controls-results.json, last-controls-results.json, touch-viewport-corrected.json. Scripts beside them are reproducible with `asdf exec node <script>`. Services: built Storybook6106, diagnostic Vite6206, production Next3100; built public-package imports only, no source alias. No root suites/builds/formatters were launched.
Browsers: Chromium156.0.8078.4, Firefox157.0, WebKit27.2, Playwright1.64.1, macOS arm64; 1000×850, 320×568, short/scroll cases and corrected390×844 touchscreen. Native Temporal/Temporal-aware Intl/getWeekInfo supported in all engines. Firefox used the supplied per-agent CFFIXED_USER_HOME path. Browser launch needed sandbox escalation; initial failures retained.
Expected invalid-date/type/zone errors occurred inside the deliberate ErrorBoundary inputs; production, Storybook and valid input console controls were clean. Development Vite style count stayed75 before/after rapid navigation; this is only absence of dynamic style insertion in that run, not a production bundle-performance claim.

| Invariant | Status | Expected vs observed / scope and evidence |
|---|---|---|
| CAL-01 | PASS | ISO/PlainDate/PlainDateTime/ZonedDateTime/Instant inputs and LA timestamp leap-date mapping; normalized ISO/default Temporal callbacks; invalid2023-02-29/ambiguous instant/nativeDate rejected, all engines. audit-v3 values. |
| CAL-02 | PASS | Held value/view/currentMonth/focus remain controlled; exact callback requested; navigation/focus emit no selection. Uncontrolled and updating production consumers select. Finite scenarios only. |
| CAL-03 | PASS | Inclusive single-day bounds, all-unavailable no tab stops/hang, past+future intersection, disabled date skipping; coarse year skip, predicate first-date logs. |
| CAL-04 | FAIL | Day arrows/Home/End/Page/year and RTL paths plus nonselecting focus pass; final coarse-view focus lost (CAL-16). WebKit plain-button Tab skip reproduced by native control, so exact after-button expectation corrected without hiding failure. |
| CAL-05 | PASS | Year2024-Feb29→2023-Feb28 partial; monthApr28 partial→dayApr30 finish; month-only finish callback; radio keys and year skip. Focus issue recorded separately under CAL-16. |
| CAL-06 | PASS | Disabled controls/days prevent selection; readOnly navigates without value change; loading status/header; slot veto/decorated day and disabled override protection. |
| CAL-07 | UNVERIFIED | Nominal360 root/12 padding,48 day target/40 visual,72×36 capsule measured; header56/arrow48. Initial literal56-arrow failure preserved; source wording admits header interpretation. CAL-F03 proposal, no false MD3 conclusion. |
| CAL-08 | PASS | Actual month days preserved with fixedWeekNumber1/6; six-row allocation and root/after dimensions stable during year→day (all engines). Weekday48+day288=336 vs choices336. |
| CAL-09 | PASS | Shared actual paired next/previous/RTL range/gap/y/width rules: zero violations, adequate samples/cadence, normal native screenshots viewed; cleanup and rapid convergence verified. Finite axes/viewport only. |
| CAL-10 | PASS | reduceAnimations and reduced media:0 intermediate poses, hidden previous frames and no current animation; same selection/nav semantics. |
| CAL-11 | PASS | Narrow tested visual scope: selected/today/disabled/focus states, transparent root, light/dark/forest and forced colors viewed; native Tab focus control resolves Firefox modality artifact. CAL-16 still fails focus retention. No parity/physical AT claim. |
| CAL-12 | PASS | Localized full names, Ukrainian Monday/ISO week53, ar-EG mirrored keys/labels, custom loading/nav text and ref/native data attrs; fixed date mapping consistent. |
| CAL-13 | UNVERIFIED | 280 parent/320 viewport/resize, actual16→32px root-text enlargement and scroll/hidden boundaries exercised. Custom full weekday captions visibly collide; formatter length/overflow responsibility unresolved (CAL-F02 proposal). Consumer overflow:hidden can clip by design. |
| CAL-14 | UNVERIFIED | Form has no accidental submit, nested Calendar selection works, server/streaming/hydration pass. WebKit unnamed Base UI focus guards in nested overlay remain outside-owner anomaly; transformed ancestors/full package graph not executed. |
| CAL-15 (amendment) | PASS | ar-SA/fa-IR/th-TH default calendar vs gregory-extension controls: usable Gregorian ISO date grid/captions in all3 engines. No non-Gregorian arithmetic claim. |
| CAL-16 (amendment) | FAIL | Month/year-only different selection loses focus to BODY in all3 engines, both normal/reduceAnimations; after750ms ArrowLeft still does nothing. Day/native controls retain focus. CAL-F01. |

Spatial evidence: all corrected recordings nontruncated, timestamps monotonic, every declared pair adequately sampled. Normal distinct intermediate x values: Chromium20 each direction, Firefox40–41, WebKit20. Next/previous/RTL adjacency coverage24–47 paired frames. Maximum recorded gap across corrected paging runs50.7ms (Chromium next); Firefox max21ms, WebKit max22ms; year→day root/after max33/27/21ms respectively. No violating frame/excursion. Root/after stability checked on actual rects, not transform values. Native screenshots in motion sheets show actual entering/exiting content; reduced rows show completed layout. No sub-frame continuity, physical velocity, exact continuous-duration or video-wide review claim. Retained videos were not watched in full; no cadence gap required video escalation.

## Anomalies and investigations beyond assertions

1. **A-CAL-FOCUS / CAL-16 — confirmed defect, FAIL.** Initial coarse-view snapshot showed BODY. Real-key controls isolated final month/year vs day and native button; repeat all3 engines, normal/reduced, immediate/750ms and next arrow. Independent source rationale added before rerun. Source inspection explains transition remount + absent pendingFocus for final view. Artifacts: focus-month-before/after.png, focus-investigation-results.json. Medium/P2; no fix authorized/performed.
2. **A-CAL-LABEL / CAL-12/13 — proposal/contract uncertainty, UNVERIFIED.** Full German weekday names collide even at16px nominal width; independent geometry text ranges/screenshot confirm actual overlap. Competing explanations: formatter intended only for short captions vs missing containment. API lacks length contract. Default narrow captions work. CAL-F02 suggests deciding support/containment; no asserted specification violation.
3. **A-CAL-SIZE / CAL-07 — ambiguous oracle, UNVERIFIED.** Header56/arrow48 counterexample resolves why initial56-arrow assertion cannot prove a defect. Original numeric failure retained. CAL-F03 asks explicit anatomy wording; no threshold was changed and no official Android size comparison claimed.
4. **A-CAL-WEBKIT-TAB — intended platform policy evidenced.** WebKit Tab from a plain native button skips other plain buttons, while radio entry works; Calendar Tab leaves widget toBODY under that policy. Exact after-button oracle was invalid for this engine; no inline trap. focus-investigation-results.json retains comparator and initial failure.
5. **A-CAL-GUARDS / CAL-14 — unconfirmed outside-owner anomaly, UNVERIFIED.** Nested WebKit axe reports aria-command-name on four clipped1px Base UI focus-guard spans role=button. Standalone Calendar/Storybook scans all clean; Chromium/Firefox nested scans clean. Parent notified with raw axe nodes. No Calendar-root attribution or independent overlay signoff.
6. **A-CAL-SELECTION-TRANSIENT — outside-owner observation.** Immediate post-click nested screenshot has new25 white text before background becomes visible and old18 circle remains during color transition. Could be intended finite state transition vs momentary contrast gap; parent/CalendarDay owner notified. No defect attribution here; source screenshot retained.
7. **Diagnostic artifacts closed with reruns.** Stalled April/Apr selector, callback serialization, row/text y mismatch, outgoing selector, mixed-attempt output, missing mobile viewport tag and focus-snapshot innerHTML typo all retained in logs. V3/core, corrected paired-motion, corrected390px touch and native Tab control provide final evidence; artifacts never earned PASS by themselves.

## Component checklist

| Category | Status | Evidence / limitation |
|---|---|---|
| Functional correctness | PASS | CAL-01/02/03/05/06: finite input, controlled-hold, callback, bounds, coarse/fine, slot and loading matrix; audit-v3-results.json and supplement-results.json. Focus tracked separately below. |
| Behavioral correctness | FAIL | CAL-16/CAL-F01: final month/year selection loses focus in all engines; focus-investigation-results.json. Rapid navigation cleanup passes last-controls-results.json. |
| Visual correctness | UNVERIFIED | Nominal/theme/RTL/day/month/year native images viewed. CAL-07 size wording ambiguous; custom full-weekday layout contract unresolved (CAL-F02/F03 proposals). No Figma parity. |
| Motion correctness | PASS | CAL-09/10: actual normal next/previous/RTL pairs, native frames viewed, no violations/truncation; normal intermediate poses and reduced absence verified in all engines. Finite tested transitions only. |
| Layout stability | UNVERIFIED | CAL-08 paired root/after dimensions stable; CAL-13 long custom captions collide and intended containment contract remains open. Hostile overflow:hidden clipping remains consumer-owned. |
| Accessibility | FAIL | CAL-16 keyboard focus loss. Calendar-only/Storybook axe clean; nested WebKit focus-guard anomaly routed to parent. AT combinations unexecuted. |
| Keyboard interaction | FAIL | CAL-04 day navigation and locale/RTL paths pass; CAL-16 month/year final selection fails. WebKit native Tab-control comparison distinguishes macOS policy. |
| Touch interaction | PASS | Corrected hasTouch/isMobile 390×844 CSS viewport, scale1; real taps produce exactly two expected selections and navigation. Physical devices unverified. |
| Responsive behavior | UNVERIFIED | 280px parent, 320×568 resize, 200% root text and scroll/hidden boundaries exercised; standard captions readable. Custom full-caption overflow policy open; no universal reflow claim. |
| Integration | UNVERIFIED | Nested Dialog/Popover selection and form non-submit pass; WebKit overlay focus-guard axe anomaly outside Calendar ownership unresolved. Transformed ancestors not independently exercised. |
| Theme compatibility | PASS | Light/dark and actual forest Storybook theme verified across engines; computed primary/scheme in final-controls-results.json. Forced-color keyboard controls viewed, Firefox native-Tab control resolves heuristic artifact. |
| RTL | PASS | ar-EG mirrored ArrowRight/Home and next-page motion, Ukrainian Monday/ISO week53, ar-SA/fa-IR/th-TH Gregorian caption controls pass finite cases. |
| SSR and hydration | PASS | Production /calendars no-JS server CSS/date HTML and /streaming, plus hydrated selection/ref across all three engines; final-controls-results.json, no unexpected errors. |
| RSC compatibility | UNVERIFIED | Calendar client directive and public production server-parent/streaming consumption observed. Full package graph/serialization/bundler suite not rerun by this owner. |
| Browser compatibility | FAIL | Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOS arm64 all execute native Temporal and core matrix; CAL-F01 reproduces in each. No physical browser/AT matrix claim. |

## Images actually opened with vision tooling

The contact sheets are crops of retained native screenshots, not reconstructed component drawings; final-controls-results.json lists every source image per sheet. Sources were inspected at native size where an anomaly required discrimination. Viewed files:

- `chromium-initial.png`
- `firefox-initial.png`
- `webkit-initial.png`
- `chromium-month.png`
- `chromium-large-text.png`
- `chromium-narrow.png`
- `chromium-supp-locale-ar-SA.png`
- `chromium-supp-actual-200-text.png`
- `chromium-forced-focus.png`
- `chromium-dark.png`
- `chromium-motion-sheet.png`
- `firefox-motion-sheet.png`
- `webkit-motion-sheet.png`
- `chromium-state-sheet.png`
- `firefox-state-sheet.png`
- `webkit-state-sheet.png`
- `webkit-v3-baseline.png`
- `focus-month-before.png`
- `focus-month-after.png`
- `chromium-supp-view-native-2.png`
- `firefox-supp-view-native-2.png`
- `webkit-supp-view-native-2.png`
- `chromium-v3-nested-overlay.png`
- `chromium-forest-storybook.png`
- `geometry-long-weekdays.png`
- `touch.png`
- `touch-viewport-corrected.png`
- `firefox-forced-keyboard-verified.png`
- `webkit-forced-keyboard-verified.png`
- `firefox-tab-focus-active.png`

## Accessible references and limits

- [Official Android date picker guidance](https://developer.android.com/develop/ui/compose/components/datepickers), accessed2026-11-28: purpose/container anatomy; no desktop inline exact pixel claim.
- [APG date grid](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/), updated2025-08-12, accessed2026-11-28; only grid sections apply, no modal trap requirement.
- [APG radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/), accessed2026-11-28: semantics/keyboard rationale; local explicit selection-on-activation adaptation retained.
- [Temporal PlainDate](https://tc39.es/proposal-temporal/docs/plaindate.html), [Temporal HandleDateTimeTemporalDate](https://tc39.es/proposal-temporal/#sup-temporal-handledatetimetemporaldate), [ECMA-402 DateTimeFormat](https://tc39.es/ecma402/#sec-intl-datetimeformat-constructor), accessed2026-11-28.
- [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), accessed2026-11-28; derived readability/operability with 2D-layout exceptions retained.
- Local public `docs/components/calendar.md`, `calendar.types.ts`, README/architecture/AGENTS/testing workflow and report template at HEAD7d51532, accessed before observation.
- Material specs URL returned JavaScript-only shell. Pinned AndroidX DatePickerModalTokens revision009564af4f3f92df06e213711cb5327ceabc4e47 GitHub/raw fetch failed. Figma kit was not accessed. No Figma parity or independently confirmed Android pixel conformance claimed.

## Findings and handoff

`findings.json`: CAL-F01 medium/P2 confirmed focus loss; CAL-F02 low/P3 formatter robustness proposal; CAL-F03 low/P3 documentation clarification proposal. Parent consolidates/creates Issues. No source, tests, baselines, implementation docs, approval commands or user-facing messages sent to external services.

Existing-test audit: calendar.browser.spec.ts covers ordinary day paths, multi-view advancement, validation, localization, server CSS and manually paused motion fractions. It misses final-only month/year focus retention; paused motion does not prove real-clock cadence or interpolation. Add a final coarse-view regression with requirement IDs after fixes; preserve initial contract and independently rerun across engines/normal/reduced plus multi-view controls. Caption support needs a decided contract before a strict regression oracle. Full package/bundler/CI/performance/AT/physical device matrix and transformed-ancestor integration remain UNVERIFIED.

Baseline candidates/human signoff: no baseline changes or candidates generated; approval/signoff **UNVERIFIED** and no agent approval attempted. No fix identity exists in audit-only scope; QA re-verification is pending a future implementation change.

## Focused motion-preference recheck — pre-test amendment v2

Saved 2026-11-28T20:45Z **before recheck UI execution**. Exposure: parent supplied a RangeCalendar owner's possible shared CalendarTransition observation (completed reduced-motion navigation may replay stale outgoing content when preference changes back). This recheck is not blind discovery; that observation is a hypothesis to discriminate, not an oracle. The other owner's results/screenshots were not read. Original initial-inventory.md and prior findings remain unchanged.

**CAL-17 / motion, state, layout / derived rest-state invariant with explicit lifecycle source.** Preconditions: Calendar has completed a finite month navigation; no further navigation, selection, view/month/value update or consumer remount occurs; wait700ms exceeds the documented375ms default slide plus scheduling headroom. Changes only to prefers-reduced-motion or reduceAnimations must alter the policy for subsequent transitions without replaying stale navigation. The displayed target month stays at the transition viewport's settled x/y; stale source-month content stays absent/hidden/inert. The current grid's actual x/y/width/height and stationary header/root/next-sibling relationships stay within .5 CSS px of their pre-change rest rectangles. Native animations must not restart a month slide in this case. Media preference changes may legitimately restyle decorative effects; a consumer-triggered month/view update may intentionally animate and is excluded. This is no blanket no-overshoot rule: the normal explicit navigation control retains the existing full-width page envelope CAL-09.

Source: docs/components/calendar.md Material appearance/motion section at HEAD7d51532 explicitly calls this a finite month-change choreography, removes an outgoing frame after a slide and hides outgoing/removes transitions under reduced mode. Purpose: a preference change is not a date-navigation request and must not expose a superseded month as if the user navigated again. CSS Media Queries5 prefers-reduced-motion defines the user's motion preference; it does not prescribe replaying completed component actions. Source accessed2026-11-28; no Figma detail needed. This invariant was added after earlier audit observations but before the targeted test.

Method/decision criteria: immutable harness-motion-pref-v1.tsx and HTML with unique version marker; separate updateCalendar API changes props without a remount. Verify exact marker, same root DOM identity, heading, dates, data-reduce, media match and no new month/change events. Per engine Chromium/Firefox/WebKit: normal navigation completion→reduce→no-preference control; reduced navigation completion→no-preference; reduceAnimations=true navigation then media toggle while prop remains true; reduceAnimations=true→false prop-only control. Arm shared recordMotion before policy changes; use analyzeSpatialConstraints on actual paired resting rectangles with .5px tolerance,100ms max rAF gap,>=2 samples and no truncation. Capture actual native frames after toggle and inspect images. A post-toggle non-endpoint pose/visible stale source month with adequate samples confirms violation; fixture remount, unexpected navigation callback or inadequate cadence leaves attribution/coverage UNVERIFIED. Preserve all evidence and rerun only affected control if diagnostics fail.


## Focused motion-preference recheck — execution and disposition

Latest inventory: original v1 plus pre-test CAL-17 amendment above. Fresh immutable module/HTML marker `calendar-motion-pref-v1` verified. All before/after samples retained the same Calendar root DOM identity and exactly one navigation/value event count before and after the policy-only change. Heading remained December2026, with no selection/view/month action or remount. Runtime/HEAD unchanged.

**CAL-17 FAIL / A-CAL-PREF-REPLAY confirmed defect / CAL-F04 medium P2.** Completed reduced-media navigation followed by no-preference, and completed reduceAnimations=true navigation followed by prop=false, replay the already completed slide in all3 engines. The current grid moves336px away from its settled position and stale November dates appear under December's heading. The normal-completed preference-cycle control and prop-true/media-change control pass in all3 engines.

| Engine | Scenario | Result | Spatial violations / distinct displaced poses / peak displacement | Max rAF gap / observed violation sample span | Visible outgoing sampled frames |
|---|---|---|---|---|---|
| chromium | normal-completed-preference-cycle | PASS | 0 / 0 / 0.0px | 24.2ms / 0.0ms | 0 |
| chromium | reduced-completed-to-normal | FAIL | 42 / 21 / 336.0px | 18.0ms / 330.2ms | 24 |
| chromium | prop-true-media-control | PASS | 0 / 0 / 0.0px | 17.3ms / 0.0ms | 0 |
| chromium | prop-true-to-false | FAIL | 42 / 21 / 336.0px | 18.1ms / 332.3ms | 24 |
| firefox | normal-completed-preference-cycle | PASS | 0 / 0 / 0.0px | 17.0ms / 0.0ms | 0 |
| firefox | reduced-completed-to-normal | FAIL | 82 / 41 / 336.0px | 10.0ms / 331.0ms | 46 |
| firefox | prop-true-media-control | PASS | 0 / 0 / 0.0px | 86.0ms / 0.0ms | 0 |
| firefox | prop-true-to-false | FAIL | 82 / 41 / 336.0px | 11.0ms / 332.0ms | 46 |
| webkit | normal-completed-preference-cycle | PASS | 0 / 0 / 0.0px | 26.0ms / 0.0ms | 0 |
| webkit | reduced-completed-to-normal | FAIL | 42 / 21 / 336.0px | 20.0ms / 333.0ms | 24 |
| webkit | prop-true-media-control | PASS | 0 / 0 / 0.0px | 19.0ms / 0.0ms | 0 |
| webkit | prop-true-to-false | FAIL | 42 / 21 / 336.0px | 19.0ms / 333.0ms | 24 |

Recording adequacy: all records nontruncated; monotonic timestamps; each declared paired relationship has adequate samples.100ms max-gap threshold and .5px tolerance were unchanged. Offending replay sequences max gaps10–20ms; the largest86ms gap is the nonmoving Firefox prop-locked control and remains below the predeclared100ms criterion. Observed violating sample spans330–333ms describe sampled evidence, not exact continuous/sub-frame duration. Native frames were actually viewed; no clock fixture or computed-transform-only oracle used. Original bounded constant-policy paging evidence remains valid; this newly tested lifecycle boundary changes current Motion/Visual/Layout checklist results to FAIL.

Competing explanations and discrimination: a new navigation/remount is excluded by unchanged root identity, heading and callback counts; fixture staleness excluded by new module/marker and observed media/data-reduce changes. A browser-only artifact is excluded by three-engine reproduction and passing normal-completed/prop-locked controls. Source inspected after reproduction shows CalendarTransition only clears previous/active on enter animationend; motion-disabled navigation never emits it, and policy re-enabling revives retained state. This explains the shared mechanism without editing implementation.

Actual images viewed during recheck:
- `chromium-pref-reduced-completed-to-normal-native-0.png`
- `chromium-pref-reduced-completed-to-normal-native-2.png`
- `firefox-pref-reduced-completed-to-normal-native-2.png`
- `webkit-pref-reduced-completed-to-normal-native-2.png`
- `chromium-pref-prop-true-to-false-native-2.png`
- `chromium-pref-normal-completed-preference-cycle-native-2.png`
- `chromium-pref-prop-true-media-control-native-2.png`

New artifacts: motion-preference-recheck-results.json, per-engine/per-scenario motion JSON and native frames, motion-preference-recheck-v1.mjs, fresh harness-motion-pref-v1.html/.tsx. Command: `asdf exec node test-results/ui-review/2026-11-28/calendar/motion-preference-recheck-v1.mjs` (authorized browser escalation). No unrelated audit repeated, implementation changes, baselines or approval.

Current handoff supersedes the earlier count only: **4 findings total:2 medium confirmed defects and2 low proposals**. CAL-F04 is one additional shared-motion finding to merge with the RangeCalendar owner's independent finding; this owner directly verifies Calendar only. Existing CAL-F01/02/03 remain unchanged. Full previous limitations remain. Fix and independent re-verification pending audit-only scope.


### Current checklist after focused recheck (supersedes earlier checkpoint statuses)

| Category | Current status | Evidence and limits |
|---|---|---|
| Functional correctness | PASS | CAL-01/02/03/05/06: finite input, controlled-hold, callback, bounds, coarse/fine, slot and loading matrix; audit-v3-results.json and supplement-results.json. Focus tracked separately below. |
| Behavioral correctness | FAIL | CAL-16/CAL-F01: final month/year selection loses focus in all engines; focus-investigation-results.json. Rapid navigation cleanup passes last-controls-results.json. CAL-17 policy-only change also replays completed navigation; CAL-F04. |
| Visual correctness | FAIL | CAL-17/CAL-F04: superseded November grid visible under December heading after policy-only toggle; native frames viewed across all3 engines. Existing dimension/caption proposals remain unresolved; no Figma parity. |
| Motion correctness | FAIL | CAL-17/CAL-F04: after completed reduced-media or reduceAnimations navigation, enabling motion replays stale slide in all3 engines. Original constant-policy CAL-09/10 scope still passes. Actual paired336px displacement and native frames; motion-preference-recheck-results.json. |
| Layout stability | FAIL | CAL-17 current-grid at-rest position changes by336px after policy toggle; root/header/after stay stable. Custom-label contract remains separately UNVERIFIED. |
| Accessibility | FAIL | CAL-16 keyboard focus loss. Calendar-only/Storybook axe clean; nested WebKit focus-guard anomaly routed to parent. AT combinations unexecuted. |
| Keyboard interaction | FAIL | CAL-04 day navigation and locale/RTL paths pass; CAL-16 month/year final selection fails. WebKit native Tab-control comparison distinguishes macOS policy. |
| Touch interaction | PASS | Corrected hasTouch/isMobile 390×844 CSS viewport, scale1; real taps produce exactly two expected selections and navigation. Physical devices unverified. |
| Responsive behavior | UNVERIFIED | 280px parent, 320×568 resize, 200% root text and scroll/hidden boundaries exercised; standard captions readable. Custom full-caption overflow policy open; no universal reflow claim. |
| Integration | UNVERIFIED | Nested Dialog/Popover selection and form non-submit pass; WebKit overlay focus-guard axe anomaly outside Calendar ownership unresolved. Transformed ancestors not independently exercised. |
| Theme compatibility | PASS | Light/dark and actual forest Storybook theme verified across engines; computed primary/scheme in final-controls-results.json. Forced-color keyboard controls viewed, Firefox native-Tab control resolves heuristic artifact. |
| RTL | PASS | ar-EG mirrored ArrowRight/Home and next-page motion, Ukrainian Monday/ISO week53, ar-SA/fa-IR/th-TH Gregorian caption controls pass finite cases. |
| SSR and hydration | PASS | Production /calendars no-JS server CSS/date HTML and /streaming, plus hydrated selection/ref across all three engines; final-controls-results.json, no unexpected errors. |
| RSC compatibility | UNVERIFIED | Calendar client directive and public production server-parent/streaming consumption observed. Full package graph/serialization/bundler suite not rerun by this owner. |
| Browser compatibility | FAIL | Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOS arm64 all execute native Temporal and core matrix; CAL-F01 reproduces in each. No physical browser/AT matrix claim. CAL-F04 additionally reproduces in all3 engines with normal-completed and prop-locked controls. |

## Source/native-contract closure — pre-test amendment v3

2026-11-28T22:19Z UTC (2026-11-29 Europe/Kyiv), before new controls. Exposure: parent requested actual-browser MD3 source access and supplied shared native-contract leads observed elsewhere. No other owner's native results, screenshots or traces were read. Original discovery inventory and completed audit remain intact. Earlier web.open JavaScript shell is not treated as proof of actual-browser source unavailability; the exact official Date pickers overview will be rendered and its actual Guidelines/Specifications/Accessibility links followed if present. Wholesale source text/HTML remains in local `official-*` files; sanitized source-access-control.json stores only access facts, brief paraphrases, reconciliation/delta/limits and useful viewed crops.

Public API eligibility inspected first at HEAD7d51532: CalendarProps extends native div props (omitting only defaultValue/onChange/children/autoFocus); native hidden is accepted and docs promise native attributes. Calendar has no polymorphic action-root `render`/`component` API. slots.day is a ComponentType but its documented contract requires forwarding to an actual button; a function-rendering-div replacement violates that contract and is NOT APPLICABLE for this Calendar root closure. No any-casts or rejected props will be exercised. CalendarDay native rendering belongs to its independent owner.

**CAL-18 / integration, state, geometry, interaction — explicit native prop plus derived native parity.** Scenario: ordinary boolean hidden=true on default Calendar root versus equivalent bare div, with no caller display override; defaultValue/today/referenceDate fixed. Expected: both hidden roots retain the attribute but produce no rendered client rectangles/occupied layout and cannot expose operable visible descendants through pointer/Tab. Toggling hidden=false via accepted React prop restores rendering without an unintended date event; toggling back hides it. Exceptions: explicit author display override, hidden='until-found' and consumer styles are excluded. Source: Calendar public native-div prop type/docs at HEAD, HTML hidden-attribute standard accessed2026-11-28. Tolerance: hidden root clientRects count exactly0 and offsetWidth/Height0; visible control must have positive dimensions, no observed-output-derived size bounds. Check3 actual engines with marker calendar-native-contract-v1 and DOM props/computed display/rects/visibility/accessibility snapshots; real Tab path skips hidden descendants. Capture useful paired visual state and actually view it. Mismatch with adequate control is FAIL; unsupported fixture/API or inadequate evidence remains UNVERIFIED. Function action-root scenario N/A as above.

### Source-driven amendment v3.1 — accepted before narrow target-size adjudication

2026-11-28T22:24Z UTC. Actual-browser official Date pickers accessibility article now read after Overview→Specs→Guidelines→Accessibility actual links; substantive content was accessible. It explicitly identifies48×48dp minimum interactive targets and warns about density reducing access. This corrects the earlier broad official-page-unavailability limitation; no Figma parity implied.

**CAL-19 / geometry, accessibility, integration / explicit official target requirement adapted to the library's explicit48px web target contract.** With displayWeekNumber=true on the nominal360px Calendar and no constrained parent or caller overrides, adding the noninteractive ISO week-number column must preserve each date's48×48 CSS-px hit rectangle. This follows the official48×48dp interactive-target minimum and docs/components/calendar.md's48px day-target promise. Web mapping uses the repository's existing CSS-px convention rather than physical device pixels. Allowed exceptions: caller-authored smaller override/hostile constraints excluded; no exception documented for displayWeekNumber. WCAG minimum24px is a different requirement and must not be falsely reported as violated. Exposure: earlier geometry-controls-results.json already measured42px widths, and original three-engine Ukrainian week-number snapshots exist; this is a newly accessible source adjudication after known observations, not blind discovery or a retrospectively predeclared criterion. Verify the already retained actual-browser data for root360/no parent override/all3 engines and source figure/semantics. No unrelated matrix rerun. Tolerance1px nominal dimension rounding as initial inventory; consistent42×48px is a confirmed local/Material target-contract violation if no source-supported adaptation exception exists. Narrow-parent behavior is context only and not needed for this nominal case.

Other reconciliations: official modal/container/headline/action/input anatomy remains DatePicker/application-owned, so inline Calendar's transparent body is an explicit web composition adaptation. Official dialog Enter dismissal and month-boundary Home/End wording do not override Calendar's explicitly documented inline/APG focus and locale-week navigation; current implementation/focus findings keep those web-specific oracles. The source's48px targets support actual48px arrow controls and56px navigation-region interpretation, leaving CAL-F03 only a wording proposal.

### CAL-19 refinement v3.2 before affected hit-region controls

2026-11-28T22:27Z UTC, source/parent challenge recorded before new UI checks. A42px button border rectangle alone does not establish a42px interactive target: pseudo-elements, transparent expansion or a parent handler could enlarge it. Decision criterion therefore uses actual browser hit regions and real activation, plus pseudo/parent geometry. Compare normal360px Calendar without week numbers versus the same360px supported displayWeekNumber layout, under default styles/no caller display override. Sample target identity across a61px horizontal line through the date center, inspect day/td/::before/::after bounds and pointer handling, and click/tap at center±23px (inside the published48px centered target, allowing1px rounding). If another date is activated in the week-number case while the normal control retains the intended date, effective target compression is independently confirmed. Use bounded mouse controls in3 engines and a Chromium emulated-touch control; physical touch remains unverified. Do not use the280px hostile/narrow parent case to confirm this finding. Fine-pointer/WCAG minimum24px remains a separate weaker threshold; this issue is specifically the library's published48px Material target promise and the official48dp interaction guidance with the documented CSS-px mapping. If effective expansion or an explicit applicable web density exception is evidenced, retain as proposal/investigation instead of automatic defect.

Source-crop diagnostic limit: first figure locator detached/reindexed while lazy images loaded, and a subsequent fixed-coordinate viewport crop cut the paragraph's left edge; the modal-named crop actually shows a preceding color-role figure after lazy-load scroll shift. These artifacts are preserved and do not establish measurement-figure conformance. Capture the exact target-policy paragraph element (not a guessed viewport coordinate) and read/inspect the source figure only if its actual high-resolution response is accessible. The target-policy text is already substantively rendered/read; no pixel claim depends on blurred placeholders or the mislabeled viewport.


## Source/native closure — execution, source reconciliation and current result

Source access **CONFIRMED**: actual Chromium156 rendered/read official Date pickers Overview, Specs, Guidelines and Accessibility on2026-11-28T22:20–22:27Z UTC. Overview→Specs→Guidelines→Accessibility actual article links were followed. The first missing-link entries arose from traversal order; they do not mean those pages are unavailable. Sanitized source-access-control.json contains URLs/status/final URLs/access times/brief paraphrases/outcome/delta/limits. Full articles, image metadata, attempt records and the high-resolution docked figure are retained in local `official-*` files and must not be attached wholesale. The exact target-policy paragraph crop was viewed and is readable. The full source diagram was read locally:360dp width/12dp side padding/40dp visible date indicators; it does not conflate visible indicator with hit region. No Figma parity claimed. Exact pinned AndroidX access remains a separate limit.

**CAL-18 PASS / native hidden positive control.** Calendar's accepted ordinary hidden=true matches the bare div in Chromium/Firefox/WebKit:display:none,zero client rectangles/offset dimensions,no visible descendant buttons,no Tab entry into either hidden subtree. Hidden=false restores both; hidden=true hides again; no date events. `native-contract-control.json` records raw geometry, semantics,Tab behavior,marker and scripts. Chromium hidden/shown plus Firefox/WebKit hidden screenshots actually viewed. The separate function-rendering-div action-root lead is **NOT APPLICABLE** because no such Calendar root API exists and a div day slot violates its actual-button contract. No any-casts/rejected props tested; no Calendar native-hidden finding.

**CAL-19 FAIL / CAL-F05 medium P2 / confirmed supported-layout target-contract violation.** Existing adequate3-engine default360px/week-number screenshots already recorded42×48px button rectangles. New bounded affected controls discriminate actual target area: no-week-number control owns horizontal integer offsets[-24,+23] around November18; week-number mode owns[-21,+20]. Both pseudo-elements are40px (inside the button),td matches42px, and no transparent/parent expansion rescues it. Real center±23px clicks select18 in the normal control but17/19 with week numbers in all3 engines. Chromium emulated coarse-pointer touch confirms right+23→18 normally versus19 with week numbers. Thus the defect is an effective42px target, not merely a40px visible indicator or border rectangle. The360px supported week-number case has no caller override or impossible narrow parent. The official48dp/local48px contract applies; the weaker WCAG24px criterion is not alleged to fail. Geometry tolerance remained the original1px nominal rounding allowance.

Competing explanations resolved: visual-vs-hit confusion ruled out by actual hit line and real activations; pseudo/transparent expansion ruled out by computed pseudo geometry plus target identities; hostile constraints ruled out by420px parent/360px root; a fine-pointer-only adaptation is unsupported by the local promise and also fails the explicit coarse-pointer control. The cause is eight equal columns sharing336px rather than preserving seven48px date targets. No unrelated successful matrix repeated. Target and native fixtures use new immutable version markers.

Source adaptations retained: full DatePicker fields,modal headline/actions/container,dismissal and input modes remain outside standalone Calendar ownership. Calendar's documented inline/APG keys and fixed six-week web choreography remain the accepted local adaptation despite different native dialog examples. Source48px guidance supports existing48px navigation arrows and leaves the56px wording clarification CAL-F03 a proposal; other original findings stay unchanged.

Diagnostic crop artifacts retained: failed/reindexed lazy-image locator; fixed-coordinate viewport crop with cut left text; modal-named crop that actually shows preceding color roles; anchored paragraph selector that did not match the paragraph's introductory text. None establishes measurement conformance. The exact paragraph selector succeeded in v4; the actual linked high-resolution figure returned HTTP200 and was viewed from a local official-* file. Current useful shareable source evidence is `source-target-policy-exact-crop.png`, not the mislabeled/blurred crops.

New images actually viewed:chromium-native-hidden.png,chromium-native-shown.png,firefox-native-hidden.png,webkit-native-hidden.png,chromium-target-normal.png,chromium-target-weeks.png,source-target-policy-exact-crop.png; source-interaction-targets-crop.png/source-modal-day-measurements-crop.png were inspected as artifacts; official-docked-measurement-original.png was viewed local-only and is not attachment-eligible.

Latest result remains **FAIL**, now **5 findings:3 medium confirmed defects,2 low proposals**. CAL-F05 is the only new finding from this closure. No hidden/action-root defect is added. No product/source/test/baseline/GitHub changes. No fixes or independent fix re-verification under audit-only scope.

### Current checklist after source/native closure

| Category | Status | Current evidence/limits |
|---|---|---|
| Functional correctness | PASS | CAL-01/02/03/05/06: finite input, controlled-hold, callback, bounds, coarse/fine, slot and loading matrix; audit-v3-results.json and supplement-results.json. Focus tracked separately below. CAL-18 accepted native hidden matches bare div and restores without events in all3 engines. |
| Behavioral correctness | FAIL | CAL-16/CAL-F01: final month/year selection loses focus in all engines; focus-investigation-results.json. Rapid navigation cleanup passes last-controls-results.json. CAL-17 policy-only change also replays completed navigation; CAL-F04. |
| Visual correctness | FAIL | CAL-17/CAL-F04: superseded November grid visible under December heading after policy-only toggle; native frames viewed across all3 engines. Existing dimension/caption proposals remain unresolved; no Figma parity. |
| Motion correctness | FAIL | CAL-17/CAL-F04: after completed reduced-media or reduceAnimations navigation, enabling motion replays stale slide in all3 engines. Original constant-policy CAL-09/10 scope still passes. Actual paired336px displacement and native frames; motion-preference-recheck-results.json. |
| Layout stability | FAIL | CAL-17 current-grid at-rest position changes by336px after policy toggle; root/header/after stay stable. Custom-label contract remains separately UNVERIFIED. CAL-19 week-number mode compresses effective date targets to42px at nominal360px. |
| Accessibility | FAIL | CAL-16 keyboard focus loss. Calendar-only/Storybook axe clean; nested WebKit focus-guard anomaly routed to parent. AT combinations unexecuted. CAL-19 nominal week-number Material/local target-size violation independently confirmed by boundary hits and touch; not a WCAG24px minimum claim. |
| Keyboard interaction | FAIL | CAL-04 day navigation and locale/RTL paths pass; CAL-16 month/year final selection fails. WebKit native Tab-control comparison distinguishes macOS policy. |
| Touch interaction | FAIL | CAL-19/CAL-F05 nominal week-number effective targets42×48px; real Chromium coarse-pointer boundary tap activates adjacent date within published48px region. Prior corrected390px ordinary interaction scope still passes; physical devices unverified. |
| Responsive behavior | UNVERIFIED | 280px parent, 320×568 resize, 200% root text and scroll/hidden boundaries exercised; standard captions readable. Custom full-caption overflow policy open; no universal reflow claim. |
| Integration | UNVERIFIED | Nested Dialog/Popover selection and form non-submit pass; WebKit overlay focus-guard axe anomaly outside Calendar ownership unresolved. Transformed ancestors not independently exercised. |
| Theme compatibility | PASS | Light/dark and actual forest Storybook theme verified across engines; computed primary/scheme in final-controls-results.json. Forced-color keyboard controls viewed, Firefox native-Tab control resolves heuristic artifact. |
| RTL | PASS | ar-EG mirrored ArrowRight/Home and next-page motion, Ukrainian Monday/ISO week53, ar-SA/fa-IR/th-TH Gregorian caption controls pass finite cases. |
| SSR and hydration | PASS | Production /calendars no-JS server CSS/date HTML and /streaming, plus hydrated selection/ref across all three engines; final-controls-results.json, no unexpected errors. |
| RSC compatibility | UNVERIFIED | Calendar client directive and public production server-parent/streaming consumption observed. Full package graph/serialization/bundler suite not rerun by this owner. |
| Browser compatibility | FAIL | Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOS arm64 all execute native Temporal and core matrix; CAL-F01 reproduces in each. No physical browser/AT matrix claim. CAL-F04 additionally reproduces in all3 engines with normal-completed and prop-locked controls. CAL-F05 actual42px target and boundary activation reproduce all3; native hidden control passes all3. |
