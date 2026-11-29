from pathlib import Path
import json
p=Path('test-results/ui-review/2026-11-28/calendar'); rel=str(p)
amend=(p/'report.md').read_text().split('## Discovery / diagnostic amendments (append-only log)',1)[1]
source_doc='https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/calendar.md'
findings=[{
'id':'CAL-F01','component':'Calendar','title':'Final month or year selection drops keyboard focus out of Calendar','category':'accessibility','severity':'medium','priority':'P2','confidence':'confirmed',
'description':'When month or year is the final configured view, selecting a different choice with Enter remounts the active view and leaves document.activeElement on BODY. Subsequent arrow keys do not navigate the chooser. The value callback is correct, but keyboard users lose their place and must re-enter the widget. Confirmed in all three engines with normal motion and reduceAnimations.',
'steps':['Render Calendar with views={[\'month\']}, openTo="month", defaultValue="2024-02-29", today="2024-02-29".','Focus February, press ArrowRight to focus March, then Enter.','Wait for the transition, inspect document.activeElement, then press ArrowLeft.','Repeat with views={[\'year\']}, openTo="year", bounds 2023-01-01 through 2026-12-31; select 2025 from 2024.'],
'expected':'A final inline selection retains meaningful focus in the current active chooser; subsequent arrow navigation remains operable. Advancing to a finer view may deliberately hand focus to that view.',
'actual':'The selected value changes correctly (e.g. 2024-03-29/finish/month), but focus becomes BODY immediately and remains there after 750ms. ArrowLeft has no Calendar effect. Day-view and native-button Enter controls retain focus.',
'environment':'macOS arm64; Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2; built package HEAD 7d51532; normal and reduceAnimations; 1000×850.',
'invariantIds':['CAL-16','CAL-04','CAL-05'],
'sources':[{'url':source_doc,'note':'Public inline chooser, final view, radio and keyboard contracts; locally accessed at pinned HEAD.'},{'url':'https://www.w3.org/WAI/ARIA/apg/patterns/radio/','note':'Accessible radio navigation/selection reference. Focus-retention expectation is a derived inline-widget operability invariant; no modal dismissal applies.'}],
'evidence':[f'{rel}/focus-month-before.png',f'{rel}/focus-month-after.png',f'{rel}/focus-investigation-results.json',f'{rel}/focus-investigation-v2.mjs',f'{rel}/final-controls-results.json'],
'rootCause':'CalendarTransition keys its current frame by view/month and remounts it when final month/year selection changes month. Calendar.selectDate does not set pendingFocus for a final configured view; pendingFocus is set when changeView advances to another view. The month-change layout effect consequently does not restore focus.',
'suggestedSolution':'Preserve or explicitly restore keyboard focus to the active enabled choice when final-view selection remounts the current frame. Keep outgoing inert content unfocusable and respect consumers that intentionally remove the Calendar.',
'acceptanceCriteria':['Month-only and year-only keyboard selection retain focus in the active chooser after selecting a different month/year.','A subsequent arrow key moves focus to another enabled choice without tabbing back into the widget.','Normal, reduced-media and reduceAnimations behavior agree; outgoing frames never receive focus.','Date callbacks, partial/finish behavior and consumer-controlled values remain correct.'],
'regressionRecommendations':['Add a requirement for final coarse-view focus retention and a browser regression with real Enter/Space followed by another arrow.','Cover month-only/year-only, all three engines, normal/reduced motion and normal multi-view advancement as a control.'],
'affectedComponents':['Calendar']
},{
'id':'CAL-F02','component':'Calendar','title':'Define safe rendering or length guidance for custom weekday captions','category':'improvement','severity':'low','priority':'P3','confidence':'proposal',
'description':'dayOfWeekFormatter accepts arbitrary strings, but full localized weekday names paint over adjacent columns at the default 360px width. The overlap is reproduced independently without text enlargement. The public contract does not specify a caption-length limit, so this is a proposed robustness improvement, not an asserted MD3 conformance defect.',
'steps':['Render Calendar locale="de-DE" with dayOfWeekFormatter returning Intl weekday:"long" labels.','Observe the weekday row at the nominal 360px Calendar width.'],
'expected':'Document an appropriate formatter-length contract or contain custom labels through wrapping/truncation while preserving full accessible weekday names and column identity.',
'actual':'Montag, Dienstag, Mittwoch, Donnerstag and following labels collide; default narrow captions remain readable.',
'environment':'Nominal Chromium 156.0.8078.4 at 1000×850; also observed in three-engine custom-label matrix; 16px day/header text, no viewport zoom required.',
'invariantIds':['CAL-12','CAL-13'],
'sources':[{'url':source_doc,'note':'Public dayOfWeekFormatter and full weekday accessible-name contracts; no explicit caption-length guarantee.'},{'url':'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html','note':'Readability rationale; calendar 2D-layout exception is retained, no blanket 320px reflow claim.'}],
'evidence':[f'{rel}/geometry-long-weekdays.png',f'{rel}/geometry-controls-results.json',f'{rel}/geometry-controls.mjs'],
'rootCause':'Weekday columns use minmax(0,1fr); text overflow has no containment/wrapping policy. Intended consumer responsibility versus supported formatter length is unspecified.',
'suggestedSolution':'Define the formatter contract and either constrain visual text to its column or provide safe wrap/ellipsis behavior with the full accessible weekday name retained.',
'acceptanceCriteria':['Supported weekday-caption formats remain visually distinguishable without painting into neighboring columns.','Full accessible weekday names remain present.','Default narrow captions, ISO week-number alignment and RTL columns retain their geometry.'],
'regressionRecommendations':['Add a representative long-caption boundary check once the intended length/overflow contract is decided.'],
'affectedComponents':['Calendar']
},{
'id':'CAL-F03','component':'Calendar','title':'Clarify Calendar header height and navigation target dimensions','category':'nice-to-have','severity':'low','priority':'P3','confidence':'proposal',
'description':'The appearance paragraph says "56px navigation", while the actual navigation header is 56px high and each arrow button is 48×48px. The wording can legitimately refer to the header region, so no implementation defect is confirmed. Explicitly naming both dimensions would avoid an ambiguous conformance oracle.',
'steps':['Read the Material appearance paragraph in docs/components/calendar.md.','Measure the default Calendar header and previous/next button rectangles.'],
'expected':'Documentation explicitly distinguishes navigation/header region height from arrow-button target dimensions and notes constrained/week-number day widths where relevant.',
'actual':'56px navigation is ambiguous; nominal header=56px, arrow targets=48×48px, ordinary day targets=48×48px.',
'environment':'Nominal built Calendar, Chromium 156.0.8078.4, 1000×850; HEAD 7d51532.',
'invariantIds':['CAL-07'],
'sources':[{'url':source_doc,'note':'Ambiguous local public sentence; pinned AndroidX token fetch unavailable, so no independent button-size mandate is claimed.'}],
'evidence':[f'{rel}/geometry-controls-results.json',f'{rel}/geometry-nominal.png',f'{rel}/initial-inventory.md',f'{rel}/report.md'],
'rootCause':'Ambiguous documentation language; the initial QA reading interpreted navigation as button targets, but a 56px header is a valid counterexample to that interpretation.',
'suggestedSolution':'Specify header height and arrow target dimensions separately, linked to the actual intended web adaptation.',
'acceptanceCriteria':['The appearance contract names the header/navigation-region height and arrow-button target size separately.','The documented sizes can be independently verified without interpreting the word navigation.'],
'regressionRecommendations':['Keep dimension checks tied to named anatomy rather than ambiguous aggregate language.'],
'affectedComponents':['Calendar']
}]
(p/'findings.json').write_text(json.dumps(findings,indent=2)+'\n')
viewed=['chromium-initial.png','firefox-initial.png','webkit-initial.png','chromium-month.png','chromium-large-text.png','chromium-narrow.png','chromium-supp-locale-ar-SA.png','chromium-supp-actual-200-text.png','chromium-forced-focus.png','chromium-dark.png','chromium-motion-sheet.png','firefox-motion-sheet.png','webkit-motion-sheet.png','chromium-state-sheet.png','firefox-state-sheet.png','webkit-state-sheet.png','webkit-v3-baseline.png','focus-month-before.png','focus-month-after.png','chromium-supp-view-native-2.png','firefox-supp-view-native-2.png','webkit-supp-view-native-2.png','chromium-v3-nested-overlay.png','chromium-forest-storybook.png','geometry-long-weekdays.png','touch.png','touch-viewport-corrected.png','firefox-forced-keyboard-verified.png','webkit-forced-keyboard-verified.png','firefox-tab-focus-active.png']
checkrows=[
('Functional correctness','PASS','CAL-01/02/03/05/06: finite input, controlled-hold, callback, bounds, coarse/fine, slot and loading matrix; audit-v3-results.json and supplement-results.json. Focus tracked separately below.'),
('Behavioral correctness','FAIL','CAL-16/CAL-F01: final month/year selection loses focus in all engines; focus-investigation-results.json. Rapid navigation cleanup passes last-controls-results.json.'),
('Visual correctness','UNVERIFIED','Nominal/theme/RTL/day/month/year native images viewed. CAL-07 size wording ambiguous; custom full-weekday layout contract unresolved (CAL-F02/F03 proposals). No Figma parity.'),
('Motion correctness','PASS','CAL-09/10: actual normal next/previous/RTL pairs, native frames viewed, no violations/truncation; normal intermediate poses and reduced absence verified in all engines. Finite tested transitions only.'),
('Layout stability','UNVERIFIED','CAL-08 paired root/after dimensions stable; CAL-13 long custom captions collide and intended containment contract remains open. Hostile overflow:hidden clipping remains consumer-owned.'),
('Accessibility','FAIL','CAL-16 keyboard focus loss. Calendar-only/Storybook axe clean; nested WebKit focus-guard anomaly routed to parent. AT combinations unexecuted.'),
('Keyboard interaction','FAIL','CAL-04 day navigation and locale/RTL paths pass; CAL-16 month/year final selection fails. WebKit native Tab-control comparison distinguishes macOS policy.'),
('Touch interaction','PASS','Corrected hasTouch/isMobile 390×844 CSS viewport, scale1; real taps produce exactly two expected selections and navigation. Physical devices unverified.'),
('Responsive behavior','UNVERIFIED','280px parent, 320×568 resize, 200% root text and scroll/hidden boundaries exercised; standard captions readable. Custom full-caption overflow policy open; no universal reflow claim.'),
('Integration','UNVERIFIED','Nested Dialog/Popover selection and form non-submit pass; WebKit overlay focus-guard axe anomaly outside Calendar ownership unresolved. Transformed ancestors not independently exercised.'),
('Theme compatibility','PASS','Light/dark and actual forest Storybook theme verified across engines; computed primary/scheme in final-controls-results.json. Forced-color keyboard controls viewed, Firefox native-Tab control resolves heuristic artifact.'),
('RTL','PASS','ar-EG mirrored ArrowRight/Home and next-page motion, Ukrainian Monday/ISO week53, ar-SA/fa-IR/th-TH Gregorian caption controls pass finite cases.'),
('SSR and hydration','PASS','Production /calendars no-JS server CSS/date HTML and /streaming, plus hydrated selection/ref across all three engines; final-controls-results.json, no unexpected errors.'),
('RSC compatibility','UNVERIFIED','Calendar client directive and public production server-parent/streaming consumption observed. Full package graph/serialization/bundler suite not rerun by this owner.'),
('Browser compatibility','FAIL','Chromium156.0.8078.4, Firefox157.0, WebKit27.2 on macOS arm64 all execute native Temporal and core matrix; CAL-F01 reproduces in each. No physical browser/AT matrix claim.')]
summary={'component':'Calendar','slug':'calendar','overallResult':'FAIL','discoverySavedAt':'2026-11-28T20:20:26.335052Z','firstUiCheckAt':'2026-11-28T20:21:32.670Z','worktreeHead':'7d51532e4ab8785c9ccca063079a47de7272f435','browsers':[{'name':'Chromium','version':'156.0.8078.4'},{'name':'Firefox','version':'157.0'},{'name':'WebKit','version':'27.2'}],'checklist':[{'category':c,'status':s,'evidenceOrLimits':d}for c,s,d in checkrows],'findingsCount':len(findings),'confirmedFindingsCount':1,'proposalFindingsCount':2,'methodologyGaps':['Ad-hoc diagnostic default action timeout and month-label selector initially allowed a stalled attempt; failed attempts preserved and v3 bounded rerun isolated.','Motion selector and weekday-row versus text geometry mismatch generated invalid failures; corrected paired run preserved original contract/tolerances.','Results-file collision between diagnostic attempts required unique v3 outputs.','Mobile harness without viewport meta verified taps but not intended CSS viewport; corrected mobile control measured width390/scale1.','Programmatic focus in Firefox may not establish native focus-visible modality; real Tab path verified focus outlines.','Existing Calendar browser motion test pauses native animations and samples fixed fractions; it cannot establish real-clock cadence/cleanup/interpolation alone.','Existing tests omit final-only coarse-view focus retention and custom-caption contract.'],'unverified':['Figma pixel parity and JS-only Material specification detail.','Pinned AndroidX independent numerical confirmation (web fetch failed).','Ambiguous navigation size documentation and custom weekday-caption length/overflow contract.','Physical touch, screen readers and assistive-technology combinations.','Transformed-ancestor integration, full RSC/bundler/performance/CI matrix.','Nested WebKit overlay focus-guard accessible-name anomaly; parent/common overlay owner follow-up.'],'imagesViewed':[f'{rel}/{v}'for v in viewed]}
(p/'summary.json').write_text(json.dumps(summary,indent=2)+'\n')
report=f'''# UI QA report — Calendar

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
{amend}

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
'''
report+='\n'.join(f'| {c} | {s} | {d} |'for c,s,d in checkrows)
report+='''

## Images actually opened with vision tooling

The contact sheets are crops of retained native screenshots, not reconstructed component drawings; final-controls-results.json lists every source image per sheet. Sources were inspected at native size where an anomaly required discrimination. Viewed files:

'''+ '\n'.join(f'- `{v}`'for v in viewed)+'''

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
'''
(p/'report.md').write_text(report)
print(json.dumps({'overall':'FAIL','findings':len(findings),'confirmed':1,'proposals':2,'imagesViewed':len(viewed),'reportBytes':len(report)}))
