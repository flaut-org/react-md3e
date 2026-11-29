# DateRangePicker independent UI QA report

Task / original requirements: comprehensive independent public-component catalog audit, original request and complete orchestration brief read. Audit/backlog only; no component, test, threshold, baseline, implementation-documentation, server, or shared infrastructure edits.
Component: public DateRangePicker, its draft/confirmation/field/overlay/form integration. Calendar, RangeCalendar, DateRangeField, DatePicker, Dialog and Popover retain their independent owners; their full matrices were not repeated.
Commit/worktree: /Users/abriginets/react-md3e at 7d51532e4ab8785c9ccca063079a47de7272f435. All reviewer files are under this component directory.
Reviewer: /root/qa_date_range_picker. Report mechanically generated 2026-11-29T22:46:20.270Z.

**Overall FAIL. Four actionable findings: three confirmed medium defects, one low-priority proposal.** See [findings.json](findings.json). No fixes or baseline signoff were performed.

## UI Invariant Discovery — complete before testing

Initial inventory v1: [initial-inventory.md](initial-inventory.md), mechanically saved2026-11-29T22:22:06.517Z.
First library UI check:2026-11-29T22:23:53.826Z ([execution-start.json](execution-start.json)).
Inventory SHA256 remains53b0e1b156fc150bc483532bdf1572cb14f791fc65b9fbf47563448cab8ca3a2.
The dated audit directory is2026-11-28; actual execution occurred2026-11-29/30 UTC/local.

Prior exposure: public README/architecture/design documents describe implementation and historical verification scope; those descriptions were not treated as test evidence. No library UI, implementation source, test outcome, screenshot, trace or sibling finding was read before inventory storage. The parent supplied cross-owner reset/width/portal/guard leads after discovery; they guided bounded controls only. Each reported defect has independent evidence from this public component.

The immutable inventory contains all14 invariant entries with preconditions, bounds, exceptions, source/access, explicit/derived/hypothesis designation, decision/evidence method and checklist mapping. It is the pre-test contract, not a reconstruction from observations.

| Discovery basis | Consulted before component observation |
| --- | --- |
| Official specification | Exact MD3 overview/guidelines/specs/accessibility pages loaded HTTP200 in real Chromium, headings/content read; pinned AndroidX DatePickerModalTokens v0_210/562af10... fetched directly. Access metadata: [source-access-control.json](source-access-control.json). |
| Component purpose | Select an intelligible ordered interval, inspect drafts, commit deliberately or dismiss without losing saved values. |
| Public contract | Audited-HEAD public DateRangePicker/RangeField/DateField/Presentation/RangeCalendar types and docs/components/date-pickers.md; ISO/Temporal, lifecycle, validation, forms/reset, resize/fallback and portal ownership. |
| Spatial relationships | Whole-calendar fit, connected interval, modal month-list scrolling, persistent header/actions, clipped-parent escape, allowed docked anchor overlap. |
| Expected interactions | First-use pointer and keyboard, native icon activation/Alt+Down, range ordering/equality, mode raw-state retention, cancel/accept, controlled echoes/external updates, reset veto and rapid input. |
| General quality | APG dialog/grid and WHATWG reset sources; manual names/focus/hit tests, axe, readability, viewport/theme/RTL/reduced motion. Physical AT/Figma remain source/evidence gaps. |

Anatomy/state/input map: field wrapper → single or separate endpoint textboxes, clear/calendar controls and hidden canonical inputs → Popover/Dialog → task header, endpoint summary, mode control, range calendars/window navigation and confirmation actions. Consumer controls controlled value/open; picker separates saved baseline, draft, raw parser text and presentation mode. Empty/valid/equal/partial/reversed/invalid/readonly/disabled/open/accepted/cancelled/reset/resize states are mapped in v1.
All seven discovery categories apply: geometryDRP-07; layout08; motion10; visual09; state01–03; interaction04–05/14; integration02/06/11–13.
Legitimate exceptions retained: collision overlap, list scrolling, equal endpoints, disabled interior dates, visible reversed manual text, controlled ownership, optional empty values, expressive overshoot within the declared envelope and native field text scrolling. No global no-overshoot rule was imposed.

Pre-test motion envelope: visible popup stays within the viewport; header/actions/accept remain contained/coupled; resting label y stays fixed on icon opening. Docked shift may overlap its anchor. Fullscreen boundaries are viewport references; scrolling may move the month list. Numerical tolerance0.5CSSpx, at least2 actual paired samples/rule, maximum rAF gap100ms, no truncation; normal interpolation also needs actual poses/native frames. Those limits were not changed after observing data.

### Inventory amendments / exposure / diagnostic corrections

No invariant bounds were relaxed. The initial file remains immutable. Amendments are recorded here after observation, with affected reruns and original failures retained:

| Revision / timing | IDs / reason | Change, preserved attempt and rerun |
| --- | --- | --- |
| A1, after discovery; parent lead before boundary checks, recorded with this report | DRP-06/07/11 | Reset veto, narrow320x700 and callback timing were already covered by the retained contract; added360/390 width controls/static-host control for discrimination. Parent outcomes were not imported as proof. |
| A2, post-observation | DRP-12/14 | English accessible-name locator failed for Ukrainian UI. audit-v1-results.json retains timeout; fresh v3 uses native-haspopup locator and actual marker. Corrected localized run passed operability. |
| A3, post-observation | DRP-07/14 | First mobile fixture used native fieldset min-content sizing, producing horizontal overflow and tap interception. Fresh immutable v3 adds parent minWidth0 and lang; actual innerWidth/clientWidth/scrollWidth390 checked. Original touch failure/image retained. |
| A4, post-observation | DRP-05 | Initial300ms close snapshots were during exit. Settled hidden/focus checks passed. Zero-gap Tab burst observations were compared with40ms user-key cadence; queued guard focus is documented, continuous ultra-burst/AT containment remains UNVERIFIED. |
| A5, post-observation | DRP-04/14 | Firefox unfocused fill appended suffix through insertCompositionText. Explicit en-US/MM/dd/yyyy, matching DateRangeField, multi-input, actual numeric typing, pre-focused fill and explicit selection controls discriminate focus/driver effects; no parser defect asserted. Physical composition remains open. |
| A6, post-observation | DRP-10 | Original native input-mode frames show partial background paint bands. Screenshot-free real-clock control has intact backgrounds and independently measured input opacity/current-window geometry. Original evidence retained; exact cause remains unknown, so broad motion visual signoff remains UNVERIFIED. |
| A7, post-observation | DRP-09/11 | Initially present later-sibling ref was not a valid early-ref control; both first/reopen used fallback. A DOM host existing before React mount works in all engines, establishing the positive container control. |

## Execution and invariant results

Inventory: v1 plus the documented scenario/diagnostic amendments above. Node26.13.1/npm11.20.0 through asdf. Actual engines: Chromium156.0.8078.4, Firefox157.0 and WebKit27.2 on macOS arm64. Firefox uses the authorized per-agent CFFIXED_USER_HOME workaround.
Viewports:1440x1000,1280x900,900x900,720x600,390x844,844x390,320x480 and320/360/390x700. Light/dark/forest, expressive and standard smoke, RTL Arabic/Ukrainian, root text200%, reduced motion and Chromium forced colors. Emulated touch is identified separately from physical devices.

Commands: source-discovery.mjs; smoke-v1.mjs; audit-v1.mjs; motion-v1.mjs; followup-v1.mjs; discriminate-v1.mjs; final-controls.mjs; clean-motion-control.mjs; matrix-completion.mjs; evidence-v1.mjs; frame extraction/contact scripts, each through asdf exec node. No global build/root suite/formatter/baseline update was run. [diagnostic-attempts.json](diagnostic-attempts.json) preserves fixture/oracle/tool failures; raw results are retained.

Declared finite scenarios S01–S16 were executed: exact source review; built Storybook; docked ordering/equality; modal draft/accept/cancel/modes/invalid input; controlled echo/no-echo/external baseline; native form/reset/fieldset; cold keyboard/pointer paths; hidden/transformed parent and live resize; compact/short/wheel month-list; themes/RTL/text scale/forced colors; nested Dialog/Popover and repeated opening; real normal/reduced native motion/interruption; touchscreen; Firefox/WebKit; production Next; existing-test audit/anomaly controls. Narrow scope/gaps are stated per invariant rather than hidden by an execution count.

| Invariant | Result | Expected vs observed / evidence / limits |
| --- | --- | --- |
| DRP-01 | PASS | In exercised ISO sessions, drafts preserve uncontrolled form baseline; cancel/Escape/clickAway restore, no accept on dismissal; valid accept occurs once and persists. audit-v1-results.json; matrix-completion-results.json. |
| DRP-02 | PASS | Echoed draft authoritative for forms; cancel restores parent; external non-echo becomes baseline; refusing parent keeps canonical props/open. Direct open updates synthesize no callbacks. audit-v1-results.json. |
| DRP-03 | PASS | Reversed/incomplete input disables OK; correction accepts; earlier end restarts partial; equal interval accepts; endpoint-disabled interior does not reject range; required empty blocks native submit. audit-v1-results.json. Loading/custom predicates are not exhaustive. |
| DRP-04 | UNVERIFIED | Single/multi and modal mode raw-state retention, manual invalid correction and real digits/focused replacement pass. Mandatory-mask official divergence is proposalDRP-P01. Firefox physical composition/paste and duplicate composition callbacks remain unverified; failed unfocused fill is not a confirmed parser bug. |
| DRP-05 | UNVERIFIED | Cold pointer vs keyboard, icon Enter/Space, arrows/Page/Home/End, roving day, docked Tab exit, readonly/disabled, settled Escape return and40ms modal wraps work. Unsettled ultra-fast guard/background focus and physical AT remain unresolved. |
| DRP-06 | FAIL | ISO saved/draft/accepted serialization, required submit, disabled fieldset/bare legend, ordinary default reset and controlled reset ownership pass. Cancelled trusted reset discards edits: DRP-F01. |
| DRP-07 | FAIL |1080px three-month docked panel escapes260px hidden/transformed parent and actual cross-month clicks accept; normal days48px.320px modal grid296px/day42.28px/effective42–43px violates accepted bounds: DRP-F02. |
| DRP-08 | FAIL |390x844 fullscreen, short844x390/320x480 input fallback,720x600 open resize and recovery work. Wheel634px leaves header/actions unchanged and April selection accepts. Width-only fallback at320x700 fails.200% text keeps actions usable but mixed-script summary readability is unverified. |
| DRP-09 | FAIL | Viewed default/light/dark/forest/forced-colors states and enabled names/contrasts via axe; portal late-host color is wrong (F03); narrow layout contract fails (F02). All palette contrast ratios were not exhaustively measured. |
| DRP-10 | UNVERIFIED | All retained paired spatial constraints pass with adequate coverage/no truncation; actual normal entry/exit/input/window poses and reduced controls observed. Original native paint-band cause unresolved; no broad visual-motion approval. |
| DRP-11 | FAIL | Nested picker Escape leaves parent, nested Popover editing/dismissal works, clipped parent selection and resize work. Stable callback host committed before first open/reopen is ignored: F03; static host works all engines. |
| DRP-12 | UNVERIFIED | Arabic RTL/forest/standard smoke navigates May window and accepts correct ISO baseline. Ukrainian RTL200% heading wraps/reorders visually; exact readable endpoint grouping is unresolved. |
| DRP-13 | UNVERIFIED | Production Next server200 includes initial range; hydrated picker opens/cancels with zero errors; emitted component retains use client. Direct server-authored range RSC/streaming and independent full package graph checks not run. |
| DRP-14 | FAIL | Actual three-engine lifecycle and corrected axe/manual checks plus390px touch work;320px real emulated touch still has undersized targets. WebKit guard AT semantics and physical devices remain unverified. |

Spatial evidence: [motion-summary.json](motion-summary.json), [clean-motion-summary.json](clean-motion-summary.json), individual motion JSON, [matrix-completion-results.json](matrix-completion-results.json). No sampled violations. Original14 normal/reduced records and screenshot-free10 records are not truncated. Maximum recorded gap95.5ms is below the predeclared100ms bound; native video is25fps, not sub-frame proof. Clean normal entry/exit each31 surface geometries, input10 opacity values and window24 current-frame geometries. Reduced input/window have1 opacity/geometry pose as expected. Two real entry interruptions each had2 running native animations,4 paired samples/rule, max gap46.3/45.3ms, no stale dialog, focus restored.
These are precise sampled claims; no continuous/global interpolation claim follows from helper PASS.

Images actually viewed: the29 exact repository-relative paths are in [summary.json](summary.json). Meaningful views include Storybook/default, invalid multi-input, compact/short, target geometry, native normal/reduced contacts and selected full-resolution frames, dark200% RTL, Arabic RTL, forced colors, Firefox/WebKit, cancelled reset and static/late portal comparisons. Native contacts contain unaltered source frames resized for inspection; not every source frame was opened individually.

## Anomalies and investigation beyond assertions

- **A-reset / DRP-06 — confirmed defectF01.** Final trusted defaultPrevented=true; visible/canonical values revert while bare edit persists. Competing explanations were app cancellation ordering, controlled ownership and field/parser state. React/native cancellation routes and ordinary/controlled/bare controls discriminate them. Chromium/WebKit valid-edit proof; Firefox raw-edit caveat retained. Source listener ignores event. FAIL.
- **A-narrow / DRP-07/08/14 — confirmed defectF02.** Default320x700 width verified without author calendar CSS overrides;48px cells at360/390 vs42.28 at320, unique hit domains measured excluding neighboring cells and real mouse/touch activates them. This is not a circle-only BCR inference. Source fit lacks modal width. FAIL.
- **A-container / DRP-11 — confirmed defectF03.** Supplied ref host exists150ms before open; first/reopen ancestry remains fallback/light. Initially mounted later sibling ref also fails, which alone is not an early-host control. Static host adopted/dark in all engines. Hook visibility dependency is not supplied. FAIL.
- **A-fixture / DRP-12/14 — diagnostic artifacts, closed with reruns.** Ukrainian English-only locator, missing HTML lang and native fieldset min-content mobile overflow explain original failures. No product attribution. Fresh immutable version/actual viewport guarded; localized/touch/axe reruns pass in stated scopes.
- **A-exit / DRP-05 — intended finite exit with adequate source/rerun.**300ms DOM presence/focus were sampled before completion. Actual wait-for-hidden then opener focus passes; do not claim stale layer from endpoint delay.
- **A-firefox / DRP-04/14 — driver/selection artifact established for malformed unfocused fill; physical composition and duplicate callback behavior UNVERIFIED.** Matching explicit locale/format and bare date-range-field reproduce append on driver insertCompositionText. Pre-focus/select-all/focused insertion and real numeric typing produce valid04/05–04/10 ISO. Exact native inputType/data/selection/raw bytes retained. No confirmed parser defect or physical-IME conformance claim.
- **A-guards / DRP-05/14 — unconfirmed accessibility anomaly.** WebKit axe reports two visually hidden unnamed role-button focus guards, also present in unfiltered ARIA snapshot. Installed BaseUI1.9 FocusGuard explicitly uses roles for VoiceOver virtual-cursor containment. Actual focus visits guard transiently; no physical VoiceOver outcome. Retain both rationale and finding; do not suppress axe nodes or call them harmless. Physical AT check is the discriminator.
- **A-tab-burst / DRP-05 — unconfirmed transient/measurement boundary.** Immediate0ms successive Tabs can observe a guard/body/background input before queued rAF focus restoration;40ms settled sequence remains entirely in modal across12 Tabs. Source confirms queued focus. This does not prove all rapid assistive-key streams safe; claim remains UNVERIFIED. A realistic native AT/burst outcome with event timing is the next check.
- **A-paint / DRP-10 — unconfirmed native recorder/paint anomaly.** Original normal native frames, e.g normal-2.20.png, show partial stale-looking background bands after screenshot sampling. Geometry passes. Screenshot-free real-clock control shows intact backgrounds and actual fading/sliding poses, but fixture/timing differed and exact source attribution was not isolated. Original evidence remains; broad visual-motion claim UNVERIFIED. Next check is exact-fixture screenshot/no-screenshot native A/B, then native browser/compositor comparison if persistent.
- **A-RTL / DRP-08/12 — open readability hypothesis.**200% Ukrainian inside forced RTL wraps/reorders the date summary, while full accessible dates/actions remain operable. Normal Arabic control is coherent. Wrapping is an accepted exception, but no supported whole-endpoint grouping oracle was resolved; do not declare either a proven bug or broad PASS.

## Component checklist

| Category | Status | Evidence / limitations |
| --- | --- | --- |
| Functional correctness | FAIL | DRP-01/02/03 pass in exercised ISO lifecycle scope; DRP-F01 cancelled native reset loses edits. Default Temporal callback object identity and all loading/custom slot combinations not independently checked. |
| Behavioral correctness | FAIL | Ordinary cancel/Escape/clickAway, settled focus return, controlled/external baseline and actual entry interruption pass; reset veto and custom host reopen defects remain. |
| Visual correctness | FAIL | Default/brand/RTL/native frames actually viewed; default compact grid compresses against the unscaled layout contract. Enlarged mixed-script headline readability and original native paint-band attribution remain unverified. |
| Motion correctness | UNVERIFIED | Declared surface/header/actions/accept/label spatial rules pass all sampled normal/reduced records; no truncation, adequate paired geometry, max gap95.5ms; entry/exit31+ poses, input10 opacity poses and page-window24 geometries. Original native background paint bands disappear in screenshot-free control but exact attribution is unresolved, so broad visual-motion signoff is withheld. |
| Layout stability | FAIL | Full docked panels escape clipped parent and preserve dimensions on resize; modal scroll leaves header/actions fixed; DRP-F02 compresses day width at320px. |
| Accessibility | FAIL | Corrected Chromium/Firefox axe zero violations; WebKit reports unnamed VoiceOver guards (upstream rationale, actual AT effect unverified).320px targets violate accepted48px contract. Names/grid roving/dialog semantics and required validity manually examined. |
| Keyboard interaction | UNVERIFIED | Fresh pointer/keyboard entry, arrows/Page/Home/End, native icon Enter/Space, docked Tab exit,40ms modal wrap and settled Escape return pass. Unsettled zero-gap Tab bursts briefly reach guard/background before queued focus; no physical AT/burst outcome established. Do not turn the settled PASS into continuous containment proof. |
| Touch interaction | FAIL | Actual390px emulated touch selection/accept/cancel/focus return pass; actual320px touch retains42.3px days. Physical devices and software keyboards unverified. |
| Responsive behavior | FAIL | 390x844 fullscreen and short844x390/320x480 input fallback work;720x600 open resize/revert works.320x700 width fit defect remains. |
| Integration | FAIL | Nested Dialog/Popover, hidden transformed parent real date clicks, ISO forms and native disabled fieldset controls exercised. DRP-F01 and DRP-F03 violate native reset/portal integration. |
| Theme compatibility | FAIL | Light/dark/forest and Chromium forced-color substitution observed; supplied dark callback host is ignored when attached late. Other engines' real forced-color substitution and every custom palette unverified. |
| RTL | UNVERIFIED | Normal Arabic RTL forest/standard motion navigation and ISO accept pass. Ukrainian RTL200% text remains operable but wraps/reorders endpoint summary; readability expectation lacks a resolved grouping oracle. No broad RTL visual signoff. |
| SSR and hydration | PASS | Narrow scope: production Next/date-pickers server response200 contains range label/initial text/RSC bootstrap; hydrated Modal range opens/cancels with preserved field and zero console errors in Chromium. |
| RSC compatibility | UNVERIFIED | Emitted DateRangePicker retains use client and real Next client-demo integration works. Direct server-authored DateRangePicker import/streaming graph and full package validation were not independently run; no pure-RSC claim for this interactive component. |
| Browser compatibility | UNVERIFIED | Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2 lifecycle exercised. Firefox unfocused fill is driver/focus sensitive; real digits/focused replacement work, physical composition unverified. WebKit physical VoiceOver guard effect unverified. |

## Findings and handoff

- **DRP-F01 — medium/P2, confirmed:** cancelled native reset loses uncontrolled range edits; DRP-06; [cancelled-reset.png](cancelled-reset.png) plus raw event/native controls.
- **DRP-F02 — medium/P2, confirmed:** compact calendar width compresses48px targets to42px; DRP-07/08/14; [narrow target](narrow-320-effective-targets.png), [actual touch](touch-320-narrow-target.png).
- **DRP-F03 — medium/P2, confirmed:** stable callback fails committed host on first/reopen; DRP-11; [static dark host](container-static-comparison.png) versus [late ref light fallback](container-late-comparison.png).
- **DRP-P01 — low/P3, proposal:** optional unmasked manual range entry to address the explicit official/public-design divergence; DRP-04; no demonstrated physical screen-reader failure.

Existing DateRangePicker test-source audit occurred after independent checks. Browser tests cover across-month acceptance, reversed modal text/cancel,390px fullscreen scroll and bounded window navigation; visual test force-overrides month width335/320 for preview dashes. They do not establish default320px fit, cancelled reset, late callback adoption, controlled external baseline, native fieldset, first-use keyboard, physical composition or cross-engine guard semantics. Add regressions forF01–F03 with traceable requirement IDs in a fixing change; QA made no test edits.

Accessible references: exact MD3 four URLs, pinned AndroidX file, official Compose guidance, WAI APG and WHATWG reset listed in initial inventory/source metadata. Full external text stays in source-local/ and must not be published. Figma was not accessed and parity is UNVERIFIED.
Baselines: no candidates generated/approved; human baseline signoff UNVERIFIED, no approval submitted. No Issues/uploads were created. All owned browsers/commands closed; shared services left untouched.
Fix identity and independent re-verification: not applicable to this audit-only handoff; confirmed findings remain FAIL until fixes are supplied and independently rerun against retained v1 plus justified amendments.

