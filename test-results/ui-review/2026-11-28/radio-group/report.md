# UI QA report — RadioGroup

Task / original requirements: comprehensive independent catalog audit and actionable backlog, audit only; original preserved in ../orchestration/original-user-request.md. This reviewer owns RadioGroup, with Radio exercised only as its composition leaf.
Component purpose and public contract in scope: one-choice group, controlled/uncontrolled defaults, events, group restrictions, real native forms, keyboard composite, row/column, native div/ARIA/ref, themes/direction and server/hydration integration.
Commit/worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. No tracked modifications by this reviewer; pre-existing untracked Issue template owned by parent. All diagnostics confined here.
Reviewer / independent session: /root/qa_radio_group. No source/tests/thresholds/baselines/implementation docs changed, no Issue/approval writes.

## UI Invariant Discovery — complete before testing

Initial inventory: **RG-v1**, immutable [initial-inventory.md](initial-inventory.md), mechanically saved **2026-11-28T23:43:37.003Z**. First library UI observation: **2026-11-28T23:47:07.341Z**, from timing.json. Exact official MD3 articles were read as references before that.
Prior exposure: public radio and motion design docs included implementation/test-coverage claims; this is disclosed in the original inventory. No test outcomes, implementation code, component images/traces or sibling Radio findings were read before discovery. Parent cross-owner leads arrived after the save and were independently reproduced.

| Discovery basis | Sources/access and contract |
| --- | --- |
| Official specification | Exact MD3 overview/guidelines/specs/accessibility loadedHTTP 200 in real Chromium; metadata/revisions/access in references/source-access.json and initial inventory. AndroidX RadioButtonTokens v0_117 at pinned89d9aa6a5b9fc6e4847002be42f3c6891b091c9e loaded direct HTTPS. Figma not accessed. |
| Component purpose | Choose and submit one understandable option; no user-facing visible/native value disagreement or impossible disabled editing. |
| Public contract | docs/components/radio.md + public RadioGroupProps/RadioProps/exports at audit HEAD; defaults/value/null/native Event cancellation, group flags/form/name/required/row/dir/ref/native div. |
| Spatial relationships | Whole radio+label units,48 px target/20 px ring, growing/wrapping labels, stationary group/neighbor geometry during finite selection effects. |
| Expected user interactions | Exact MD3 keyboard article; WAI APG radio pattern; pointer/keyboard first entry and actual exits, arrows/Space, label/icon/touch, cancellation/repetition. |
| General UI quality | WAI-ARIA1.2 Recommendation2023-06-06; WHATWG HTML living source last updated2026-11-27; WCAG2.2 Recommendation2024-12-12. Exact accessible URLs and uncertainties are retained in the initial inventory. |

Anatomy/state/input map, all13 initial entries, legitimate counterexamples, planned scenarios, sources, tolerances and decision rules are preserved in initial-inventory.md. All seven discovery categories apply: geometryRG-07; layoutRG-08; motionRG-09; visualRG-10; stateRG-01/02/03/05; interactionRG-02/06; integrationRG-04/05/08/11/12/13. The report does not replace the initial version.

Pre-test motion/spatial contract: group, labels and neighboring targets remain stationary within0.5 CSS px while the mark/effects remain within its own ring/target. Intended internal scale overshoot would be allowed within the declared20 px/48 px envelopes; no generic no-overshoot rule. Actual ring/target/group/label/neighbor paired rectangles are measured, not transforms alone. Exact state/events have zero tolerance. Sampling requires>=8 paired samples, nontruncation and max50 ms rAF gap; normal mode also requires actual intermediate effects and native frames. Reduced mode has no interpolation requirement. Source gaps: no Figma or prescribed group gap; backward empty entry accepts the documented MD3/APG variation; horizontal row and null are explicit web adaptations.

### Inventory amendments (initial retained)

| Revision/date-time | IDs | Timing/trigger | Source/rationale and affected checks |
| --- | --- | --- | --- |
| REC-01 / 2026-11-28T23:47:54.862Z | recorder | After first observation | Initial harness used Radio id as visible root ID. Actual id is native input; visible focusable root has generated ID. Preserve invalid-v1 log and script; immutable v3 adds explicit data-radio-id and runner translates actual root focus/selection by that attribute. Invariant criteria unchanged; rerun all affected checks. |
| REC-02 / 2026-11-28T23:56:30.639Z | RG-06 | after observation; before discriminating reread/report | Original WebKit assertions expected Tab to reach native buttons. Bare generic tabindex span and native controls reproduce skipped buttons/radios. Immutable v4 text sentinels are actual eligible previous/next controls. Criterion refined to next eligible external control. Original button failures preserved in results-all.json; v4 actual pointer b→after→b→before passes all 3. Readonly reentry remains FAIL with v4. |
| RG-14 / 2026-11-28T23:56:30.639Z | RG-09,RG-14 | discovered after observing retained reduced-effect result, saved before formal affected rerun | Initial RG-09 spelled reduced geometry/input but omitted explicit zero-finite-effects criterion although source was available. New local requirement closes that discovery gap without silently fitting a rule. |
| REC-03 / 2026-11-28T23:56:30.639Z | recorder | after observation | Bundled ffmpeg lacks fps/tile filters; PNG decoding with supported crop/scale succeeded. System python lacks PIL; local installed sharp composed native contact sheets. No criteria changed. First Chromium expressive normal recording max rAF gap50.7 ms exceeds fixed50 ms, no geometric violations; native frames viewed, affected unsampled spatial interval remains UNVERIFIED. |

RG-14 is the only additional invariant. Its complete scenario/source/expected result/exception/verification fields are in amendments.json. It makes the explicit docs/motion.md disable-finite-transitions policy falsifiable for actual dot opacity, after an omission in RG-v1 was noticed. Six affected checks were formally rerun after the amendment; no prior exploratory failure was erased. Exact HTML hidden/focus sections were subsequently read to confirm unchanged RG-11 and the native WebKit exception: https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute and #sequential-focus-navigation.

## Execution and invariant results

Inventory used: RG-v1 plus preserved REC-01/02/03 and RG-14 amendments. Environment: macOS arm64; Node 26.13.1; Playwright 1.64.1; built package at HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Desktop1000×900 unless stated. Firefox uses isolated CFFIXED_USER_HOME app-data workaround from agent brief.

Commands: asdf exec node read-official.mjs (official reference consultation); run-audit.mjs all (135 records,120nominal true/15false before investigation); run-visual-motion.mjs (three-engine layouts/touch/themes and12native motion recordings); run-focus-controls.mjs; run-followups.mjs; rerun-reduced.mjs; decode-native.mjs; bounded native Node import/render and boundary probes. Scripts and raw JSON/logs are local. No root suites/global builds. API consumers import the **built public package**. Harness-v1 was corrected before first load; v2 visible-id recorder failed and was retained as run-audit-invalid-v1.*. Immutable v3 and v4 modules plus data-harness-version establish freshness. Mobile meta viewport and actual390px innerWidth/clientWidth were checked; Firefox uses hasTouch without unsupported isMobile.

| Invariant / version | Status | Expected versus observed, tested scope | Evidence |
| --- | --- | --- | --- |
| RG-01 | PASS | Controlled updating/held/null, uncontrolled/default/empty, exact visible/ARIA/native choice and rapid selection reviewed. Reset exception is separately FAIL in RG-05. | results-all.json; followups.json |
| RG-02 | PASS | Native Event/string, one callback per changed choice, same-choice Space no callback, preventDefault pointer and arrow cancellation. | results-all.json; followups.json |
| RG-03 | PASS | Explicit group disabled/readOnly overrides leaf false; disabled data omitted, readonly retained. Disabled arrow skip demonstrated. Ancestor fieldset fails separately RG-05. | results-all.json; boundary-checks.json |
| RG-04 | PASS | Required invalid empty and valid submission after real choice; external form association and correct chosen name/value all 3. | results-all.json |
| RG-05 | FAIL | Uncontrolled reset visible b/native+FormData a; disabled fieldset permits custom edits/callback while native disabled control ignores input. First legend exception passes. | proof-reset.png; proof-fieldset.png; results-all.json; followups.json |
| RG-06 | FAIL | Fresh pointer and keyboard actual entry/exit pass eligible controls; arrows wrap/skip disabled/Space/cancel pass. Readonly-focused re-entry targets unchecked RO, not checked B. | focus-controls.json; boundary-checks.json; proof-reentry.png |
| RG-07 | PASS | 48×48 targets and20 px rings all 3; center hits and real label activation; four square corners choose correct same-option enclosing label/control. No independent leaf shape/ripple parity claim. | visual-motion-results.json; boundary-checks.json; corner-hit-control.json; followups.json |
| RG-08 | PASS | 320 px reflow no horizontal document overflow;180px+200% type row/column RTL keeps48 px targets and readable growing labels. Resize and constrained scroll parent keep choice usable. | visual-motion-results.json; chromium-narrow-row-rtl-large.png; followups.json |
| RG-09 | UNVERIFIED | No sampled group/target/ring/label/neighbor geometry violation;11/12 records adequate. First Chromium expressive normal37 samples maxgap50.7 ms exceeds fixed50 ms. Native video reviewed, but unknown interval is not PASS. | *-motion.json; visual-motion-results.json; native-normal-contact.png |
| RG-10 | PASS | Viewed regular light/dark/disabled/readonly/error/focus/RTL/forced states. Sample text contrast12.09/15.40 and selected ring6.07/11.36 exceed declared minima. Visual reset/hidden and reduced effect exceptions fail under RG-05/11/14. | visual-contact.png; contrast.json; viewed images list |
| RG-11 | FAIL | Ref is visible DIV; id/data/class/ARIA/dir/native events observed, required/readonly/disabled semantic state present. Accepted hidden stays display:flex/visible/reachable vs bare native hidden. | proof-hidden.png; results-all.json |
| RG-12 | PASS | Nested Dialog+Popover group changes c without altering sibling a; rapid keys/clicks, selected disabled omission, selected removal and recovery stay coherent. Scroll/transformed parent reveals selected c. | results-all.json; followups.json; nested-overlay.png |
| RG-13 | PASS | Production no-JS server group/selection/styles and hydrated interaction plus streaming read all 3. Built Node import/render and client directives confirmed; narrow component integration scope. | results-all.json; node-server-boundary.json |
| RG-14 (amended) | FAIL | Explicit library finite-reduced-motion contract: all 6 formal reruns retain8/17/9 intermediate dot samples; preference-aware CSS control has0; matchMedia true. Native frame sheets viewed. | amendments.json; reduced-rerun.json; native-reduced-contact.png |

Spatial evidence: all12 records nontruncated;37/36/38/36 Chromium samples,74/73/73/73 Firefox,39/38/40/39 WebKit. Every rule has paired samples and zero geometric violations. Maxgap values are respectively50.7/47.9/43/49.3ms;11/12/12/11ms;24/26/25/27ms. **The first50.7 ms recording is UNVERIFIED for its unsampled interval**, unchanged from the50 ms contract. Native25fps videos were decoded with the bundled ffmpeg crop/scale filters and actual frames viewed. Normal dot effects have8/17/8–9 intermediate rAF opacity samples; reduced mode incorrectly does too. Dot pseudo-elements have no independent DOM rectangle: actual ring/target rectangles and native frames bound that presentation; no sub-frame certainty or detailed leaf-ripple parity is claimed.

Images actually opened with vision tooling (27 files; composite sheets list their input filenames in the image):

- chromium-native-reset.png
- chromium-hidden.png
- chromium-narrow-row-rtl-large.png
- native-normal-contact.png
- native-reduced-contact.png
- visual-contact.png
- chromium-dark-focus.png
- chromium-reentry.png
- chromium-fieldset.png
- nested-overlay.png
- firefox-expressive-no-preference-native-contact.png
- firefox-expressive-reduce-native-contact.png
- webkit-expressive-no-preference-native-contact.png
- webkit-expressive-reduce-native-contact.png
- chromium-standard-no-preference-native-contact.png
- chromium-standard-reduce-native-contact.png
- firefox-standard-no-preference-native-contact.png
- firefox-standard-reduce-native-contact.png
- webkit-standard-no-preference-native-contact.png
- webkit-standard-reduce-native-contact.png
- chromium-reentry-settled.png
- chromium-fieldset-settled.png
- chromium-scroll-parent.png
- proof-reset.png
- proof-reentry.png
- proof-fieldset.png
- proof-hidden.png

Regular state images have readable text,48 px targets and visible keyboard focus; viewed long RTL text grows without overlapping choices. Initial immediate post-key/tap screenshots contain allowed normal fading selection marks, so settled350 ms images were separately captured for re-entry and fieldset findings. Do not infer two simultaneous checked values from a fading old dot. Chromium forced colors and all 3light/dark views were inspected through visual-contact.png, with detailed raw dark/re-entry/fieldset images also viewed. Color samples in contrast.json satisfy the predeclared thresholds for sampled text/selected ring; this is not exhaustive leaf color/AT conformance.

## Anomalies and investigation beyond assertions

1. **RG-F001 / RG-05: confirmed defect, high.** Native reset button runs; bare native resets correctly and FormData changes to a, while visible/ARIA b persists after350 ms in all 3engines. Controlled reset ownership is exempt; this is uncontrolled. Competing native-browser/consumer-reset explanations are ruled out by same-form bare control, actual onReset log and exact native input evidence. Exact internal repair unknown. Evidence proof-reset.png and results-all.json. Functional/integration/visual state claims FAIL; no fix performed.
2. **RG-F002 / RG-06: confirmed defect, medium.** RO focus without selection is legitimate; keeping it as re-entry target conflicts with checked-entry contract. Actual key traces and settled image in text-sentinel consumer distinguish this from a transient dot or generic tabindex count. All 3engines reproduce. proof-reentry.png, focus-controls.json, followups.json. Keyboard/behavior/accessibility FAIL. Exact adapter repair unknown.
3. **RG-F003 / RG-05: confirmed defect, medium.** Group outside first legend edits under effective native fieldset disabledness. Actual non-forced visible click and Space/callback show the leak; forced real pointer on equivalent native disabled input leaves it unchanged/no callback. First-legend exception independently works and is not a defect. proof-fieldset.png, followups.json, results-all.json. Functional/integration/behavior FAIL; internal exact repair unknown.
4. **RG-F004 / RG-11: confirmed defect, medium.** hidden=true remains rendered/reachable; native hidden div0rectangles. Consumer does not override display. Default extracted display:flex is the discriminating CSS mechanism; HTML explicitly warns authors to preserve hidden styling. proof-hidden.png, results-all.json. Native prop/visual/keyboard claims FAIL.
5. **RG-F005 / RG-14: confirmed documented-contract deviation, low.** Formal amended-contract rerun has matchMedia=true, finite dot samples8/17/9 in both schemes, and0 intermediate samples for equivalent preference-aware CSS control. Viewed native reduced clips confirm a fade. This does not infer a general WCAG opacity ban. reduced-rerun.json, native-reduced-contact.png. Motion FAIL; shared Radio leaf finding should be consolidated by parent.
6. **REC-01: confirmed fixture/recorder artifact.** Public Radio id targets native input; generated visible ID invalidated original selector comparisons. Explicit data-radio-id on visible root and immutable module resolved it; original failed comparisons retained. No component finding from those invalid assertions.
7. **REC-02: source-supported native behavior / invalid oracle, not a RadioGroup defect.** WebKit skips native buttons/radios by ordinary Tab on this Mac; a generic tabindex span reproduces it. Eligible text sentinels give the required one-entry/exit path in all 3engines. HTML focus processing allows user/browser policy. Original WebKit button failures remain in results-all.json. This does not excuse the independent readonly re-entry failure, which persists with eligible sentinels.
8. **REC-03: unconfirmed recorder/scheduling anomaly.**50.7 ms first Chromium gap versus fixed50 ms, no geometry violations. Video viewed but cannot fill sub-frame uncertainty; cause may be recording/browser scheduling, exact cause unresolved. Retain RG-09/first spatial interval UNVERIFIED. Bundled ffmpeg fps/tile and absent PIL attempts were diagnostic-tool failures; supported decoding/sharp composition succeeded.
9. **Intended bounded variations.** Horizontal row is an explicit library web adaptation despite MD3 caution; empty initial/null selection is expressly supported and official accessibility permits it. Constrained long labels may grow/scroll; selected option removal need not choose an app value automatically. Normal fading old dot is a finite presentation transition, not extra aria/native choice. Square target corner hits may resolve to the same-option wrapping label because the visible control is circular; actual corner clicks choose the intended option. A separate corner-hit-control.json probe confirms all four corners hit that same-option label in every engine, so the RG-07 same-label exception applies. None of these supply exceptions for the five confirmed failures.

Examined beyond assertions: all group/option/native state logs, callback counts/types, focus traces, native FormData/validation, console, actual hit/activation, paired geometry and native paint frames, themes/RTL/readability, production disabled-JS/hydration. Harness/followup console and page errors were empty. Storybook controlled followup also logged no console/page errors. No unrelated-owner defect was promoted from these checks.

## Component checklist

| Category | Status | Invariants/evidence/limitations |
| --- | --- | --- |
| Functional correctness | FAIL | RG-01/02/04 ordinary modes/cancellation/forms pass; RG-05 native reset and fieldset fail. Evidence: results-all.json, followups.json, proof-reset.png. |
| Behavioral correctness | FAIL | RG-06 read-only re-entry and RG-05 disabled fieldset fail; rapid keys and group restrictions work. Evidence: focus-controls.json, followups.json, proof-reentry.png. |
| Visual correctness | FAIL | Viewed states/readability pass for shown themes/layouts; hidden visibility and reset visual/native contradiction fail. No Figma/baseline parity. Evidence: visual-contact.png, proof-hidden.png, proof-reset.png. |
| Motion correctness | FAIL | RG-14 finite reduced dot fade fails all 6 cases; RG-09 first Chromium expressive normal spatial interval UNVERIFIED after50.7 ms gap. Evidence: visual-motion-results.json, reduced-rerun.json, native-reduced-contact.png. |
| Layout stability | UNVERIFIED | No sampled geometry violations;11/12 paired records adequate, but first Chromium expressive normal gap50.7 ms exceeds fixed50 ms. Native video viewed; no sub-frame/unsampled-interval PASS. Evidence: visual-motion-results.json, native-normal-contact.png. |
| Accessibility | FAIL | Axe0 in all 3; labels/group required/readonly/disabled metadata and explicit descriptions observed. Hidden/fieldset/re-entry fail; AT and full WCAG remain unverified. Evidence: results-all.json, focus-controls.json, proof-hidden.png. |
| Keyboard interaction | FAIL | Actual pointer/keyboard entry/exit, arrows/wrap/disabled skip/Space/cancel tested all 3. Checked re-entry after readonly focus fails; native WebKit button tab policy controlled with text sentinels. Evidence: focus-controls.json, boundary-checks.json, followups.json. |
| Touch interaction | PASS | Narrow PASS: real emulated taps choose B at asserted390px CSS viewport in all 3. Firefox uses hasTouch without unsupported isMobile. Physical devices and all disabled/cancel touch permutations unverified. Evidence: visual-motion-results.json, visual-contact.png. |
| Responsive behavior | PASS | Narrow PASS:320/390/1000CSSpx, resize700/720/900px heights,180px constrained row/column+200% type, RTL and260×120 scroll/transformed parent. Arbitrary consumer clipping/zoom devices not exhaustive. Evidence: visual-motion-results.json, chromium-narrow-row-rtl-large.png, followups.json. |
| Integration | FAIL | Nested Dialog+Popover independent selection, external form/required and scroll parent pass; native reset/fieldset/hidden fail. Evidence: results-all.json, followups.json, nested-overlay.png. |
| Theme compatibility | PASS | Narrow PASS: material light/dark all 3, explicit scheme selection and Chromium forced colors; detailed Radio leaf state parity, other brands and forced colors other engines unverified. Reduced-motion contract separately FAIL. Evidence: visual-contact.png, contrast.json, visual-motion-results.json. |
| RTL | PASS | Explicit dir=rtl row physical Left→next/Right→previous and constrained translated layout tested all 3. Inherited-direction-only navigation not claimed. Evidence: results-all.json, visual-motion-results.json, chromium-narrow-row-rtl-large.png. |
| SSR and hydration | PASS | Narrow PASS: production selection-controls with JS disabled then hydrated selection and no mismatch all 3. Explicit server labels; arbitrary consumer hydration not exhaustive. Evidence: results-all.json, ssr-nojs.png, node-server-boundary.json. |
| RSC compatibility | PASS | Narrow PASS: built public native-Node import/render, preserved client directives, actual RSC parent/streamed selection fixture all 3. No new global package/build validation or arbitrary styled factories. Evidence: node-server-boundary.json, results-all.json. |
| Browser compatibility | FAIL | Actual Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2 on macOS arm64 tested. Confirmed defects common all 3; physical iOS and other OS unverified. Evidence: results-all.json, visual-motion-results.json, focus-controls.json. |

NOT APPLICABLE subscenarios: RadioGroup has no polymorphic render/component API, own overlay surface transition or continuous animation; no standalone Radio state API belongs to this owner. All15 checklist rows are applicable and individually accounted for. PASS scopes above are bounded; they do not approve the full library or imply the unexecuted cases passed.

## Findings and handoff

Overall **FAIL**: five confirmed findings,1high/3medium/1low, with complete machine-readable reproduction/expected/actual/source/artifact/acceptance/regression data in findings.json. Parent should consolidate shared reset, readonly-entry, fieldset and reduced-indicator findings with the separate Radio owner, and add this group root to verified native-hidden scope. No Issue was created, no fix attempted; independent QA after fixes remains required against this inventory and amendments.

Existing test audit: packages/react-md3e/src/components/radio-group/tests/radio-group.browser.spec.ts was read only after discovery. Its RTL test uses direct focus + arrow and a tabindex-count assertion, which misses actual pointer-first/Tab paths and readonly re-entry. Its SSR/Storybook/axe test omits reset, fieldset, native hidden, constrained text and real reduced-effect sampling. No existing result was used as oracle. Recommended regressions are in findings.json; registry has no matching RadioGroup requirement IDs, so local IDs were retained rather than editing requirements/tests.

Methodological gaps:

- Original RadioGroup tests check tabindex counts and focused arrows, not actual fresh pointer-first Tab entry/exit or readonly checked re-entry.
- Existing form coverage omits native uncontrolled reset, effective disabled fieldset/first legend and accepted hidden semantics.
- Initial discovery captured reduced spatial/input criteria but omitted the explicit zero-finite-effects decision rule; RG-14 was appended with source before affected formal reruns.
- Native macOS WebKit eligible-tab policy must be controlled with bare native/sentinel comparisons before classifying external-button focus failures.
- Recorder cadence and actual native interpolation are independent; a50.7 ms gap cannot be silently rounded to a50 ms PASS.
- Bundled ffmpeg only supports limited filters; decode PNGs then compose with installed sharp. Python PIL unavailable; these are diagnostic tooling limits, not component defects.

Unverified/limits:

- Chromium expressive normal first recording has50.7 ms rAF gap against predeclared50 ms; affected unsampled spatial interval unverified despite native-frame review.
- Physical touch devices, screen readers/AT, full WCAG conformance, real iOS and OS/platform matrix beyond this Mac.
- Figma parity and human visual baseline signoff; no baseline comparisons or approvals performed.
- Canonical Linux/CI, new global build/test/package/bundle tree-shaking/performance profiling not run.
- Forced colors outside Chromium, all custom brands, canceled native reset, arbitrary native prop/event combinations and arbitrary consumer clipping are not exhaustive.
- Read-only option removal focus-recovery hypothesis not adjudicated; tested selected disable/removal correctly leaves no stale submitted present option.

Baseline candidates and human image/diff review: **UNVERIFIED**, none generated/approved. Signoff route/reviewer/reviewURL/head: not applicable to this audit; no human approval inferred. Accessible references are listed in initial-inventory.md, findings.json and references/source-access.json. Third-party article/source downloads under references/*-local.* are local consultation only, not public Issue evidence and not Figma parity.
