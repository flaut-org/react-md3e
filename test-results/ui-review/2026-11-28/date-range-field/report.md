# DateRangeField independent UI QA report

Overall **FAIL**. Four actionable records: two confirmed defects (cancelled native reset, focused invalid colors), one low-priority optional unmasked-entry proposal, one unresolved transient focus-visual investigation. Parent consolidates shared mechanisms; no Issues/uploads/fixes performed here.

Task/original requirements: comprehensive component audit/backlog only, per orchestration/original-user-request.md and full agent-brief.md. Scope: public DateRangeField single/multi native entry, validation/forms and bounded integration. DateField/Calendar/Picker/TextField remain separately owned.
Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; tracked status clean at discovery and completion. Reviewer: /root/qa_date_range_field, independent session. Actual review date UTC2026-11-29; folder retains original audit batch2026-11-28.

## UI Invariant Discovery — completed before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), v1 mechanically saved2026-11-29T22:07:06.324Z, SHA256 f297d877eb3a53128a5a8211923bda19d7f9d52af77ba76db8dd29093fd52e42. First library-component UI observation: 2026-11-29T22:08:53.394Z, built Storybook. Original is unchanged.
Prior exposure: public docs/workflow coverage descriptions were read; no implementation source/test body/outcome/images/traces before v1. Exact official MD3 references were read in real Chromium before v1. Parent disclosed DateField reset/focus leads only after discovery; own reproductions/source controls independently establish DateRangeField findings. No blind independence claim is made for those later targeted probes.

| Discovery basis | Independent source/expectations/access |
| --- | --- |
| Official specification | Exact live MD3 date-pickers/guidelines,specs,accessibility HTTP200 rendered in real Chromium; Compose guidance updated2026-11-10. Pinned AndroidX text-field error tokens accessed after focused-error observation, revision89d9aa6a5b9fc6e4847002be42f3c6891b091c9e. source-access-control.json records access. Full downloaded bodies are local-only. No Figma parity. |
| Purpose | Two meaningful endpoints remain editable/correctable/submittable; no silent reordering, rollover or cancellation data loss. |
| Public contract | DateRangeFieldProps/inherited DateField/TextField types and docs/components/date-pickers.md at HEAD; two nullable endpoints, masked native textbox(es), ISO forms, controlled ownership/default reset. |
| Spatial relationships | Public TextField56px/container constraint, label/helper/adornment separation; multi endpoints distinguishable; native value scrolling and label truncation allowed with names preserved. |
| Expected interactions | Numeric sections, arrows/selection/delete/paste, Tab/clear, required/disabled/readOnly, trusted cancelled reset and native fieldset first legend; no picker open/accept semantics imposed. |
| General UI quality | HTML cancelable reset/disabled successful controls, accessible names/descriptions/focus, axe plus image/hit testing; no unsupported numeric visual oracle. |

Anatomy, state/input map, legitimate counterexamples, falsifiable scenarios, evidence methods and predeclared tolerances are fully retained in initial-inventory.md. Six bases and all seven categories are covered. Local IDs: geometry G1, layout L1, motion M1/M2, visual V1/V2, state S1–S5, interaction I1–I3, integration N1–N3. No category is N/A. N/A subcases: render/as polymorphism is absent, standalone field owns no calendar/overlay accept/cancel API, and intentional client component is not subject to server-purity.

Predeclared motion contract: stable inline input/control relative geometry, label x contained and y allowed within field expanded upward24px; expressive overshoot inside this envelope allowed. Parent Dialog may scale/translate; paired field/input/clear containment remains required. Numerical tolerance0.5CSSpx, >=2 paired samples/rule, monotonic times, nontruncated, maxrAF gap50ms. Normal motion needs actual intermediate label poses and native frames; reduced motion has no interpolation requirement.

Planned finite matrix completed to the stated evidence limits: Storybook; single/multi canonical/draft/clear; inclusive/equal/reversed/partial/impossible/leap dates; controlled echo/frozen; native reset/cancellation/comparators; fieldset/legend/readOnly/disabled; normal/reduced/rapid focus; long Ukrainian RTL280px host at320x568 and32px text; nested Dialog+Popover/resize; light/dark/brand/forced colors; touch390x844; real3 engines; production Next server HTML/hydration/RSC. Actual OS clipboard and exhaustive leap-section adjustment remain unexecuted.

### Inventory amendments (original preserved)

See [amendments.md](amendments.md) for mechanical timestamps and full rationale.

| Version | Timing/trigger | Change / affected checks |
| --- | --- | --- |
| v2 | Before nested observation | Initial fixed relative offset would reject legitimate documented Dialog scale. Corrected to paired containment, retaining50ms/0.5px criteria; no hidden nested failure. |
| v3 | After v1 fixture observations | Actual16px gate rejected intended200% fixture because token units were rem. Fresh immutable harness-v2 supports rem+px, actual32px gate passes. DialogTitle accessible name corrected locator from nonexistent Booking dialog to actual root/title. Original failed runs retained. |
| v4 | After viewed reversed-range/native frames | DRF-V2 explicit focused-error role added from pinned official tokens, then fresh focused-error-v2 rerun failed. DRF-M2 transient glyph overlap remains open hypothesis; equivalent TextField native control repeats it. |
| v4 metadata | After reset event-order observation | Earlier capture microtask was not final propagation; v3 stores event and reads final true defaultPrevented after trusted dispatch. Native input probe distinguishes intercepted section keys from actual input event forwarding. |

## Execution and invariant results

Commands used asdf exec node on own isolated scripts: official-sources, save-inventory, observe-first, run-functional-v1, run-motion-v1, run-cross-integration-v1, run-layout-nested-v2, check-next-v1, run-final-controls-v3, check-final-visuals-v1, investigate-focus-v1, check-disabled-native-v1, check-native-events-v1, check-focused-error-v1/v2 and evidence composition scripts. No builds/global suites/cleaners/formatters/baseline changes. Browsers: Chromium156.0.8078.4, Firefox157.0 (isolated app-data workaround), WebKit27.2, macOS arm64. Fixed today2024-02-29; real clock/timers for motion. Harness markers drf-v1/v2/v3 and actual viewport/no-Vite-overlay gates retained.

functional-v1.json:50 focused checks,44 passed,6 cancelled-reset failures from one confirmed mechanism; no runner/console errors. v1 cross run retained deliberate gate failures (16px enlarged setup) and bad Dialog-name timeout; v2 affected reruns passed3-engine layout/edit/clear/nested criteria with actual32px. Initial Python contact attempt failed because PIL absent; corrected composition used installed sharp. An accidental Node require of Markdown failed as a diagnostic read, unrelated to product. No product failures were hidden by fixture corrections.

| Invariant | Status | Expected/observed and evidence/limits |
| --- | --- | --- |
| DRF-G1 | PASS | Ordinary56px fields and contained input/clear actual paired rects in motion-analysis-v1.json; viewed static/control images. No measured Figma numeric parity. |
| DRF-L1 | PASS | Actual32px long uk-UA RTL at320px: no body overflow; endpoint edit/clear across3 engines and short resize. layout-nested-v2.json; native values scroll and labels truncate with full accessible names as allowed. |
| DRF-M1 | UNVERIFIED | No sampled spatial violations/truncation; normal outlined/filled63/66 distinct label poses, reduced2 poses. Some native recorder gaps exceed50ms; native frames viewed, temporal gaps not assumed safe. |
| DRF-V1 | FAIL | Static readability/themes usable, but DRF-V2 error focus violates role. DRF-M2 transient glyph overlap unresolved. |
| DRF-V2/v4 | FAIL | focused-error-v2.json explicitly compares computed role: focused invalid label/outline primary rgb(101,87,137) vs resolved error rgb(168,54,75); blurred invalid control passes. |
| DRF-M2/v4 | UNVERIFIED | Clean native glyph overlap reproduced in DateRangeField and TextField comparator. Permission/duration expectation unresolved; focus-comparison-contact.png and raw recorder/video. |
| DRF-S1 | PASS | Numeric both endpoints, equal/reversed/partial/impossible no reorder/rollover, correction/error recovery and separate endpoint preservation. functional-v1.json/final-controls-v3.json. |
| DRF-S2 | PASS | Echoed canonical changes, frozen caller ISO remains unchanged despite editable raw draft; external replace and controlled reset preserve ownership. functional-v1.json. |
| DRF-S3 | PASS | Inclusive min/max, required/invalid native submit blocking; past/future/coarse month/year and endpoint/interior validation boundaries. Valid controls pass. final-controls-v3.json/functional-v1.json. |
| DRF-S4 | FAIL | Trusted cancelled reset changes visible/model/ISO/FormData; final true defaultPrevented across3 engines; bare controls retain edits. Ordinary reset/no synthetic callbacks passes. |
| DRF-S5 | PASS | Mouse/key attempts do not mutate disabled fieldset/disabled controls or emit callbacks; first-legend clear works, disabled ISO omitted, readonly retained. disabled-native-v1.json + functional-v1.json. |
| DRF-I1 | UNVERIFIED | Executed digits/en-US/year-first, section arrow adjustment, select-all deletion, formatted separator fill, synthetic ClipboardEvent. Actual OS clipboard and every leap-adjust section boundary unexecuted. |
| DRF-I2 | PASS | Fresh pointer/keyboard entry, input Tab/Shift+Tab and keyboard/mouse clear;3-engine multi endpoint tab path; emulated taps. Manual names/helper/error and axe pass bounded scope. |
| DRF-I3 | UNVERIFIED | Current official no-typing-mask recommendation conflicts with explicit web adaptation; proposal only, not a conformance PASS or regression claim. |
| DRF-N1 | PASS | ISO dot names/overrides, external form association, refs DIV/INPUT, native input forwarding discriminated; no synthetic native event promise invented for keydown section updates. |
| DRF-N2 | PASS | Actual nested edit/clear/resize, popup hit target, focus and console;3-engine paired native geometry in v2. Parent comprehensive motion remains separately scoped. |
| DRF-N3 | FAIL | Common native reset semantics fail in all3 engines. Production Next no-JS server field/HTML, real text/x-component client reference and hydration interaction pass narrow integration scope. |

Spatial evidence: normal outlined132paired samples/rule,maxgap47.5ms; filled131/53.8ms; reduced outlined130/48.7ms; filled133/51.7ms. All8rules have complete paired geometry and zero sampled violations. Normal label y ranges122.9375–151.375px outlined and139.9904–149.6725px filled; expressive overshoot fits predeclared envelope. No subframe absence claim. Nested v2 gaps17.4/22/19ms with38/75/38paired frames; native video controls gaps73ms normal/57.7ms reduced exceed50ms, retained. Native-motion-contact.png and nested-native-contact.png were actually viewed; native seeks are estimated action offsets, not exact continuous-time duration measurements.

Axe: core main and compact RTL/enlarged main scans in all3 engines reported zero violations. This is limited automated/manual evidence, not screen-reader validation. Chromium forced colors match and CSS.supports true; native/field auto color adjustment resolves black input text with retained outline; other-engine forced-color substitution unverified.

Production Next/date-pickers:200HTML with labelled Server period before JS, value02/29/2024–03/10/2024; hydrated edit works/no errors; actual RSC200 text/x-component references DateRangeField/Server period. Built module retains use client. No bare --conditions=react-server oracle or server-pure claim.

## Anomalies and investigation beyond assertions

- **A1 / DRF-S4 — confirmed defect:** reset cancellation. Expected retained edits vs restored defaults; capture/native/React and bare controls discriminate fixture/intendedness. Final v3 event proves native cancellation. Findings DRF-001; no fix/reverification performed (audit-only).
- **A2 / fixture gates — closed recorder/setup artifacts:** v1 intended200% was actual16px and nested title locator timed out. Fresh v2 marker/32px/name controls passed affected runs. Failures preserved, no criteria relaxed.
- **A3 / DRF-M1 — evidence limit:** native record cadence exceeds50ms in some cases despite visible actual interpolation. No sampled violations; viewed native frames show no gross detachment. Gaps prevent temporal PASS, do not establish product defect. Next control would use higher-cadence native capture/measurement under same contract.
- **A4 / DRF-M2 — unconfirmed anomaly:** glyph collision during initial floating label motion. Possible intended hint transition, shared TextField choreography defect, or inadequate temporal readability oracle. Screenshot-free native controls repeat it; geometry alone misses glyphs. Keep UNVERIFIED; DRF-004 requests contract decision, not an asserted bug.
- **A5 / DRF-N2 — intended transient:** initial nested popup image looked faded; source Popover documents opacity entry motion. Fresh screenshot-free normal/reduced control settles to opacity1 through every ancestor, no inert/aria-hidden ancestor, direct hit targets actual input. nested-settled images viewed; transient appearance does not show settled layering defect.
- **A6 / DRF-V2 — confirmed defect:** viewed reversed state had focused primary outline/label. Pinned source added after observation, criterion recorded, then repeated against resolved error-role reference. Blurred invalid/valid focused controls distinguish deliberate valid-focus color from erroneous invalid-focus priority. DRF-002; no fix available to rerun.

## Component checklist

| Category | Status | Evidence / scope / limit |
| --- | --- | --- |
| Functional correctness | FAIL | DRF-S4; final-controls-v3.json cancelled reset. Entry/validation/controlled/FormData bounded checks pass. |
| Behavioral correctness | FAIL | Cancelled reset discards drafts; repeated clear/focus/ownership and nested edit checks otherwise pass. |
| Visual correctness | FAIL | DRF-V2 focused invalid primary colors confirmed; transient DRF-M2 remains UNVERIFIED. Static images actually viewed. |
| Motion correctness | UNVERIFIED | All sampled spatial rules pass; filled native rAF gaps53.8/51.7ms and nested native73/57.7ms exceed predeclared50ms; glyph-overlap contract unresolved. |
| Layout stability | UNVERIFIED | No sampled host/input/control instability or clipping violation; temporal absence across recorder gaps not established. |
| Accessibility | UNVERIFIED | Axe core and three-engine compact layout scans zero violations; manual labels/descriptions/focus passed. Official mask guidance conflict/proposal and AT remain unverified. |
| Keyboard interaction | UNVERIFIED | Native numeric sections, arrows, Tab/Shift+Tab, keyboard clear and deletion executed; actual OS clipboard paste and full leap-section adjustment matrix not executed. Synthetic paste passed. |
| Touch interaction | PASS | Chromium emulated touch390x844, verified CSS viewport; tap both endpoints and Clear. Physical devices/keyboards UNVERIFIED. |
| Responsive behavior | PASS | Bounded320x568/390x844/568x320 and nested resize; actual32px typography gate, no body overflow, endpoints/clear usable; native value scrolling allowed. |
| Integration | FAIL | Native cancellation defect; normal reset, fieldset/legend, readonly/disabled, external form, Dialog+Popover bounded composition passed. |
| Theme compatibility | FAIL | Focused error color role fails material light. Viewed forest dark200%, expressive dark/standard motion and Chromium forced-color states otherwise usable. |
| RTL | PASS | Three-engine uk-UA RTL field identity, entry, clear, long label accessible names and constrained32px text; no full locale or AT matrix claim. |
| SSR and hydration | PASS | Production Next/date-pickers no-JS Server period value and associations present; hydration edit works with no console errors; next-ssr-hydration-v1.json. |
| RSC compatibility | PASS | Intentional client entry preserves use client, consumed from server page; real text/x-component response references DateRangeField/Server period. Not server-pure claim. |
| Browser compatibility | FAIL | Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2; cancelled reset fails all3. Common entry/equal/reversed/RTL32px/nested checks otherwise pass. |

## Findings and handoff

Findings fully structured in [findings.json](findings.json): DRF-001 medium/P2 confirmed; DRF-002 low/P2 confirmed; DRF-003 low/P3 proposal; DRF-004 low/P3 investigation. Two confirmed mechanisms may consolidate with separately evidenced DateEntry/TextField family findings. No other component is listed affected solely from source similarity.

Owner existing test audit: date-range-field.browser.spec.ts covers partial/reversed/equal and multi correction. It does not protect cancelled native reset, final propagation state, fieldset/legend actual input, focused-error role, native label glyph choreography, normal/reduced cadence or constrained larger typography. Promote local IDs/regressions in implementation follow-up; QA did not edit tests/requirements.

Images actually opened with vision tooling (contact sheets include unaltered crops of native source frames):
- test-results/ui-review/2026-11-28/date-range-field/storybook-single.png
- test-results/ui-review/2026-11-28/date-range-field/harness-core-initial.png
- test-results/ui-review/2026-11-28/date-range-field/range-reversed.png
- test-results/ui-review/2026-11-28/date-range-field/cancel-reset-before.png
- test-results/ui-review/2026-11-28/date-range-field/cancel-reset-after.png
- test-results/ui-review/2026-11-28/date-range-field/cancel-reset-comparison.png
- test-results/ui-review/2026-11-28/date-range-field/native-frames/motion-outlined-no-preference-2.png
- test-results/ui-review/2026-11-28/date-range-field/native-motion-contact.png
- test-results/ui-review/2026-11-28/date-range-field/chromium-v2-rtl-large-compact.png
- test-results/ui-review/2026-11-28/date-range-field/firefox-v2-rtl-large-compact.png
- test-results/ui-review/2026-11-28/date-range-field/webkit-v2-rtl-large-compact.png
- test-results/ui-review/2026-11-28/date-range-field/chromium-v2-rtl-large-short.png
- test-results/ui-review/2026-11-28/date-range-field/chromium-v2-nested.png
- test-results/ui-review/2026-11-28/date-range-field/nested-native-contact.png
- test-results/ui-review/2026-11-28/date-range-field/nested-settled-no-preference.png
- test-results/ui-review/2026-11-28/date-range-field/nested-settled-reduce.png
- test-results/ui-review/2026-11-28/date-range-field/focus-comparison-contact.png
- test-results/ui-review/2026-11-28/date-range-field/storybook-multi-expressive-dark-standard.png
- test-results/ui-review/2026-11-28/date-range-field/forced-colors-focused.png
- test-results/ui-review/2026-11-28/date-range-field/touch-core.png
- test-results/ui-review/2026-11-28/date-range-field/next-hydrated.png
- test-results/ui-review/2026-11-28/date-range-field/disabled-fieldset-native-control.png
- test-results/ui-review/2026-11-28/date-range-field/focused-invalid-range-v2.png
- test-results/ui-review/2026-11-28/date-range-field/blurred-invalid-range-v2.png

Accessible references: exact MD3 guidelines/specs/accessibility and Compose URLs with access metadata in source-access-control.json; official HTML Standard reset algorithm; pinned AndroidX token URL above; public docs/types at HEAD. Full external source-local/ is **localOnlyDoNotPublish**. No Figma source access or parity asserted.

Remaining UNVERIFIED: motion across cadence gaps and subframe behavior; unresolved glyph-overlap oracle; actual AT/physical touch/mobile keyboards/OS clipboard; full locale/timezone/cartesian API matrix; performance benchmarking, canonical Linux baseline comparisons and human signoff. Baseline candidates: none generated; human approval/signoff UNVERIFIED; no approval submitted. All own browsers/commands closed. No product, tests, thresholds, baselines or shared infrastructure changed. Independent fix re-verification awaits actual implementation changes and must reuse initial inventory plus documented amendments.
