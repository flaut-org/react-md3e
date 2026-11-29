# UI QA report — SearchBar

Task / original requirements: ../orchestration/original-user-request.md; independent catalog audit, no fixes.
Component purpose and public contract: standalone native SearchBar query entry/clear/submit, not Search's popup.
Commit/worktree: 7d51532e4ab8785c9ccca063079a47de7272f435 in /Users/abriginets/react-md3e.
Reviewer: independent /root/qa_search_bar. Only this diagnostic directory modified.

## UI Invariant Discovery — completed before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), mechanically saved2026-11-29T18:00:19.527Z.
First library UI check:2026-11-29T18:03:32.196Z; audit execution started18:03:31.971Z.
All six bases, seven categories, anatomy/input/state map, counterexamples, tolerances, finite scenarios and
spatial envelopes are retained in the initial inventory. Required design/architecture reading incidentally
exposed implementation/coverage descriptions before discovery; no existing outcomes/images were read.
Test bodies were inspected after inventory save, before scenario execution. Their assertions were not used
to alter the retained criteria. Parent later disclosed a separate Search fieldset issue; standalone
SearchBar fieldset controls were decided and tested independently and passed.

### Inventory amendments (append-only relative to initial inventory)

| Revision/date-time | IDs | Timing/trigger | Source/rationale/correction | Preserved failure / affected rerun |
| --- | --- | --- | --- | --- |
| A1 / 2026-11-29T18:09:02.219Z | SB-I3 | After observation: hidden isolation helper expected typing after End to append exactly at the final character. On macOS all3 engines instead inserted before the last character. | Native-key/caret control; exact insertion index is irrelevant to hidden visibility. The criterion remains that hidden=true removes ordinary presentation and editing targets. No invariant relaxed. | motion-native-v1.json retains all3 failed helper assertions and changed actual strings; followup-v1 reruns actual value-change/focus/role evidence and confirms defect. |
| A2 / 2026-11-29T18:09:02.219Z | SB-S1,SB-N1; add SB-S1a | After observation: cancelled reset restored SearchBar while bare input preserved edit. | WHATWG form-control-infrastructure.html#resetting-a-form: reset dispatch is cancellable. Derived explicit native-form adaptation: if reset event is cancelled, uncontrolled SearchBar must retain current value and FormData without emitting input/clear change. Applies to React and native handlers; ordinary uncancelled reset still restores default. | followup-v1.json retains all3 failure observations. Before judging attribution, run reset-v1 dedicated React/native/capture/programmatic cases against native input and direct Base UI foundation controls. |

## Execution and invariant results

Execution ongoing; detailed final result table and checklist will be appended after bounded investigation.

Finalized mechanically:2026-11-29T18:18:29.501Z. Environment:macOS 27.2.1 arm64;Node26.13.1;PW1.64.1;Chromium156.0.8078.4,Firefox157.0,WebKit27.2. Firefox isolated app-data control used from first launch. No browser launch failures. All owned browser instances closed.

Commands executed: asdf exec node source-consult.mjs (official sources only, pre-component UI); audit-v1.ts; motion-native-v1.ts; server-v1.mjs; followup-v1.ts; reset-investigation-v1.ts; search-reset-comparator-v1.mjs; extract-native-frames.mjs; native-contact-sheets.mjs; blur-v1.ts; blur-contacts.mjs; final-controls-v1.mjs, each from this directory. Browser/loopback commands used authorized escalation. No root builds/suites, product/tests/docs/baseline changes, Issue submission or uploads. Existing SearchBar tests were read after discovery; no existing suite outcome was imported.

### Per-invariant results

| ID / inventory | Status | Expected vs observed and scope | Evidence (artifacts/) |
| --- | --- | --- | --- |
| SB-G1 | PASS | Actual default360×56px and input16px/24px across3engines; fullWidth narrow bars fit parent. | audit-v1.json; viewed main/stress images |
| SB-G2 | PASS | Paired input/action bounds disjoint and contained in tested240/320/360LTR/RTL; default glyph not tabbable; actions hit and work. | audit-v1.json; motion-native-v1.json |
| SB-L1 | UNVERIFIED | 9 stress cases pass overflow/operability; focus/type/clear static root and neighbor pass. One blur cadence gap prevents blanket continuous-layout claim. | audit-v1.json; motion-native-v1.json; blur-v1.json |
| SB-M1 | UNVERIFIED | 12focus/clear recordings meet all geometry/cadence constraints.11blur recordings adequate; Firefox reduced standard has56ms gap. No sampled spatial violation. Normal varying shadow poses/native frame development and reduced no-running-animation endpoints evidenced. | motion-native-v1.json; blur-v1.json; native/blur contact indexes |
| SB-V1 | UNVERIFIED | Round shape/bodyLarge/focus visible in viewed images. Default text contrast light10.41,dark13.09; hint5.24/7.15. Native forced-color controls pass inChromium/Firefox; unsupported WebKit capability leaves that scope unresolved. | contrast.json; forced-colors PNGs; motion-native-v1.json |
| SB-S1 + SB-S1a(A2) | FAIL | Ordinary uncontrolled reset and controlled freeze/update pass. Trusted reset cancelled later restores default anyway (SB-002), unlike native/BaseUI. | reset-investigation-v1.json; cancelled-reset viewed images |
| SB-S2 | PASS | Explicit disabled and fieldset-disabled prevent focus/edit/clear/FormData; first-legend native exception editable; readOnly focus/value/serialization/no-clear pass. | audit-v1.json; followup-v1.json |
| SB-I1 | PASS | Actual Enter latest value/search+submit exactly once, false/native preventDefault/input key veto suppress submission, focus retained; native composing-key flag suppresses search; actual empty required blocks submit. Real OS IME remains unverified. | audit-v1.json; final-controls-v1.json |
| SB-I2 | PASS | Ordinary names/type/role/no standalone popup semantics correct; fresh pointer/keyboard entry, Space clear, focus return and native Tab paths work with WebKit native preference control. Hidden-root failure separately SB-I3 affects checklist keyboard/accessibility. | audit-v1.json; motion-native-v1.json; followup-v1.json |
| SB-I3 | FAIL | Root/input refs and maxlength/required/description/inert/input hidden pass. Root hidden remains visible, editable, exposed and an actual Tab stop (SB-001). | audit-v1.json; followup-v1.json; final-controls-v1.json |
| SB-N1 | FAIL | Ordinary named input/external owner/Unicode/no duplicate serialization/normal reset correct; cancelled trusted reset alters query/FormData (SB-002). | audit-v1.json; reset-investigation-v1.json |
| SB-N2 | PASS | Built Storybook and isolated public consumer styled; bounded Dialog forms/focus work all3engines. Actual production Next SSR/RSC/streamed hydration pass inChromium, no console/page errors. | server-v1.json; audit-v1.json; viewed Next/Dialog images |

Spatial recording: shared recordMotion/analyzeSpatialConstraints used actual paired root/input/clear/neighbor rectangles at tolerance0.5CSSpx,min10samples,max50ms rAF. Focus/clear records69–145samples, min63pairedclear samples, max29ms gap, no truncation or violations. Normal focus has9–19 intermediate appearance samples and running native animations; reduced has only before/after shadow states and zero running-animation samples. Blur records29–57samples, no truncation/violations; normal shadows fade through multiple actual values, reduced switches directly. Firefox reduce/standard blur alone has56ms maxgap and remains UNVERIFIED for continuous sampled geometry. Native25fps sequential contacts were actually viewed; they show fixed root bounds and intermediate focus/blur paint, child press shape/ripple, clear/retype, and instant reduced feedback. No subframe certainty or Android/Figma motion parity claimed.

## Anomalies and investigation beyond assertions

- **SB-A-HIDDEN / SB-I3 — confirmed defect SB-001.** Standard hidden root unexpectedly occupied360×56px and rendered searchbox/action. Competing explanations: consumer CSS, stale fixture, native hidden override. Unique initial module marker confirmed; no consumer display override; equivalent hidden div and inputProps.hidden were controls. All3 roots computed flex; input hidden worked; actual pointer edit and fresh Tab reached hidden-root query; accessibility snapshot exposed it. Source unconditional display:flex explains override. Ordinary/default hidden semantics remain FAIL.
- **SB-A-RESET / SB-S1a,N1 — confirmed defect SB-002.** Cancelled reset produced Initial versus native Edited in3engines. Dedicated React/native/capture/programmatic/ordinary cases and direct BaseUI/controlled controls discriminate dispatch timing from primitive reset failure. Trusted React or later target native cancellation fails; capture/programmatic cancellation passes; ordinary reset passes; controlled stays Edited. No change callback, yet FormData changes. Source exact shared useSearchValue listener and logs support early microtask timing explanation. One parent-authorized Search Chromium comparator independently reproduces shared affected scope; no full popup audit repeated.
- **SB-A-END / SB-I3 — diagnostic oracle artifact, corrected A1.** Three helper checks expected End+typing to append exactly, but macOS inserted before final character. Those FAILs are retained in motion-native-v1.json. Followup-v1 uses the relevant value-change/focus criterion and confirms the original hidden defect; no product criterion relaxed.
- **SB-A-NARROW / SB-L1 — intended native behavior.** Viewed Firefox240px image shows the beginning of New query clipped after blur. Component value remains complete. Same-width/font/padding native control also horizontally scrolls; component/client width66px versus74px outer matches native. Different scroll offsets are history-dependent and permitted by initial inventory; no query data loss or failed edit/action. followup-v1.json preserves controls.
- **SB-A-WKTAB / SB-I2 — platform exception evidenced.** WebKit ordinary Tab skips plain submit/reset buttons but visits explicit component action tabs. Bare native before→button→after control likewise skips button; Option+Tab includes it. Fresh product Option+Tab visits input→clear→trailing→submit→reset→after and reverse exits correctly. No component trap attributed.
- **SB-A-VIDEO / SB-M1 — recorder alignment artifact corrected.** Context-start wall time did not accurately align each engine native video to focus; some early selected extracts were already post-clear. Retained originals/approximate index; sequential25fps unscaled contacts show actual frame order and loaded focus/blur paint. Contacts do not infer exact event timestamps. rAF appearance and geometry remain independent real-clock evidence; no clock fixtures were used.
- **SB-A-GAP / SB-M1 — unconfirmed scheduling anomaly / verification limit.** Firefox reduced standard blur maxgap56ms exceeds declared50ms, all57samples paired/no truncation/no spatial violation. Competing host contention/browser scheduling/recorder effect versus genuine visible stutter not attributed. Native video/frames viewed: reduced transition has no interpolation requirement and root remains visually stationary. This cannot repair missing rAF evidence; affected continuous claim remains UNVERIFIED. No threshold changes or blind retry.
- **SB-A-FORCED / SB-V1 — environment capability limit.** WebKit matches forced-colors but CSS.supports(forced-color-adjust:none) is false; native auto/none controls do not establish real high-contrast substitution. Chromium/Firefox controls show black/white auto colors and red/blue opt-out with usable focus. WebKit forced-color compatibility is UNVERIFIED, not a product failure.
- Console/error observations: audit3engines, production hydration and isolated motion runs recorded no attributable console warnings/errors or page errors. Loading frames before fonts/root readiness are retained in native clips; tested motion window begins only after document.fonts.ready. No claim about pre-font startup painting or universal performance SLA.

## Component checklist

| Category | Status | IDs / evidence / scope and limits |
| --- | --- | --- |
| Functional correctness | FAIL | SB-S1/SB-I3/SB-N1; SB-001 hidden and SB-002 cancelled reset. Ordinary value/clear/form constraints passed3engines. artifacts/audit-v1.json, artifacts/reset-investigation-v1.json, artifacts/final-controls-v1.json |
| Behavioral correctness | FAIL | SB-001/SB-002; frozen/updated controlled values, normal reset, native disabled/readOnly and cancellation of search passed. artifacts/audit-v1.json, artifacts/followup-v1.json, artifacts/reset-investigation-v1.json |
| Visual correctness | FAIL | SB-001 renders a root explicitly hidden by consumer. Default56×360/bodyLarge/round shape and inspected stress/theme images otherwise satisfied scoped checks. WebKit forced colors remains unverified. artifacts/chromium-hidden.png, artifacts/chromium-stress-320-rtl.png, artifacts/contrast.json |
| Motion correctness | UNVERIFIED | SB-M1: all12 focus/clear/retype recordings adequate, actual intermediate shadow paint verified.11/12 blur recordings meet declared50ms cadence; Firefox reduce/standard blur has56ms gap, retained and native frames viewed. No observed spatial violation. artifacts/motion-native-v1.json, artifacts/blur-v1.json, artifacts/native-contact-index.json, artifacts/blur-contact-index.json |
| Layout stability | UNVERIFIED | SB-G2/SB-L1: zero overflow/nonoverlap failures in9 stress cases; static root/neighbor stable in focus/clear recordings. Firefox reduced-standard blur56ms gap limits continuous spatial claim. artifacts/audit-v1.json, artifacts/motion-native-v1.json, artifacts/blur-v1.json |
| Accessibility | FAIL | SB-001 hidden root remains searchbox and actual Tab target. All3 static axe main scans had zero violations; names/native constraints/focus/manual contrast exercised. Real AT/OS IME and WebKit forced colors not verified. artifacts/final-controls-v1.json, artifacts/chromium-axe.json, artifacts/firefox-axe.json, artifacts/webkit-axe.json |
| Keyboard interaction | FAIL | SB-001 enters Tab navigation. Ordinary fresh keyboard and pointer-first paths, Space clear and Tab/ShiftTab exit work. WebKit native ordinaryTab skip controlled by bare/OptionTab comparison. artifacts/audit-v1.json, artifacts/motion-native-v1.json, artifacts/followup-v1.json, artifacts/final-controls-v1.json |
| Touch interaction | PASS | Narrow scope: Chromium hasTouch/isMobile390px actual viewport asserted; real tap query/clear/trailing action in RTL dark. Physical devices and other touch engines unverified. artifacts/motion-native-v1.json, artifacts/chromium-touch-rtl.png |
| Responsive behavior | PASS | Narrow scope SB-G1/G2/L1: desktop1000→390 resize;240/320/360 parents, long mixed script query, omitted leading and200% text; all3 engines no root overflow or action overlap; native query clipping/scroll allowed. artifacts/audit-v1.json, artifacts/followup-v1.json, artifacts/chromium-stress-320-rtl.png, artifacts/firefox-stress-240-ltr.png |
| Integration | FAIL | SB-N1 reset cancellation fails; native internal/external serialization, disabled fieldset/first legend and Dialog form/focus interaction otherwise pass in all3 engines. Bounded Search shared-hook defect established in Chromium. artifacts/reset-investigation-v1.json, artifacts/search-reset-comparator-v1.json, artifacts/audit-v1.json |
| Theme compatibility | UNVERIFIED | Material light/dark,forest dark+RTL+200% and Expressive light viewed; default text/hint contrast≥4.5. Chromium/Firefox forced-color native controls show substitution. WebKit CSS.supports(forced-color-adjust:none)=false despite media match; no real forced-color claim. artifacts/contrast.json, artifacts/motion-native-v1.json, artifacts/webkit-forced-colors.png |
| RTL | PASS | Narrow scope SB-G2/L1/I2: native query and logical leading/trailing/clear arrangement operable at320/360px, long Ukrainian/Japanese/Arabic content, dark/enlarged and touch. All3 desktop engines tested; no text-direction loss. artifacts/audit-v1.json, artifacts/chromium-stress-320-rtl.png, artifacts/chromium-touch-rtl.png |
| SSR and hydration | PASS | SB-N2 scoped Chromium production: actual JS-disabled HTML bar retains initial value and56px CSS, server-authored/streamed bars hydrate for typing and clearing; no page/console error observed. Ordinary Node SSR also passed. artifacts/server-v1.json, artifacts/chromium-next-nojs.png |
| RSC compatibility | PASS | SB-N2 scoped actual Next: server-authored /search returns text/x-component containing SearchBar client reference and serialized initial query; /streaming delivers shell then bar. Emitted intentional client boundary and passive root checked; no standalone react-server oracle used. artifacts/server-v1.json |
| Browser compatibility | FAIL | Actual Chromium156.0.8078.4,Firefox157.0,WebKit27.2/macOS27.2.1. Both confirmed defects reproduce all3 for SearchBar; no broad untested OS/browser claims. artifacts/audit-v1.json, artifacts/reset-investigation-v1.json, artifacts/final-controls-v1.json |

## Findings and handoff

- **SB-001 — medium,P2,confirmed — SearchBar overrides the native hidden attribute and remains visible and focusable.** SearchBarProps accepts ordinary div attributes, including hidden. With no consumer display override, hidden=true is forwarded but the compiled display:flex keeps the entire bar rendered. Its input can be edited by pointer and is the first real Tab stop; the equivalent hidden native div is not rendered. This can expose a query interface the application has explicitly hidden. Reproduce:Open the isolated harness.html?case=hidden from the diagnostic Vite server. Render <SearchBar hidden label="Hidden root query" defaultValue="Should be hidden" /> beside <div hidden><input /></div>. Observe the round bar, click and type in its input, or press Tab on a fresh page. Expected:An ordinary hidden=true root is absent from rendering and focus navigation, matching the accepted native div contract. Actual:All3 engines compute display:flex on the hidden root with360×56px bounds. The equivalent hidden div computes display:none with zero bounds. Pointer typing changes the query and actual Tab focuses Hidden root query. The input remains exposed as a searchbox in the browser accessibility snapshot. Evidence:test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-hidden.png, test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-hidden-confirmed.png, test-results/ui-review/2026-11-28/search-bar/artifacts/audit-v1.json, test-results/ui-review/2026-11-28/search-bar/artifacts/followup-v1.json, test-results/ui-review/2026-11-28/search-bar/artifacts/final-controls-v1.json. Root cause/solution/acceptance/regression detail is retained in findings.json. No fixes applied; original contracts remain FAIL and require independent re-verification after implementation.
- **SB-002 — medium,P2,confirmed — Search query resets even when a trusted reset-button event is cancelled.** Clicking a native reset button silently restores an uncontrolled SearchBar to defaultValue even when React onReset or a later native reset listener prevents the reset. The equivalent bare input and direct Base UI Input retain their edited values. Search uses the same useSearchValue hook and reproduces the same outcome in one bounded Chromium comparison. This discards user query edits after the consumer explicitly vetoes reset. Reproduce:Open reset.html from the diagnostic Vite server. In the react form, edit the uncontrolled SearchBar, bare input and direct Base UI Input from Initial to Edited. Click Reset react; the form onReset calls preventDefault(). Compare visible values and new FormData(form). Expected:After the cancelled reset, all uncontrolled controls retain Edited and serialize Edited, with no input/clear change callbacks. An uncancelled reset still restores Initial. Actual:In Chromium, Firefox and WebKit the uncontrolled SearchBar becomes Initial and serializes q=Initial while bare and direct Base UI controls remain Edited. No SearchBar change callback is emitted. Later target bubble cancellation also fails. Early capture cancellation and programmatic form.reset() cancellation pass. Ordinary reset passes; controlled SearchBar remains application-owned. Bounded Search Chromium comparator also serializes Initial versus bare Edited. Evidence:test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-cancelled-reset-react.png, test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-cancelled-reset-native.png, test-results/ui-review/2026-11-28/search-bar/artifacts/reset-investigation-v1.json, test-results/ui-review/2026-11-28/search-bar/artifacts/followup-v1.json, test-results/ui-review/2026-11-28/search-bar/artifacts/search-reset-comparator-v1.json, test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-search-shared-cancelled-reset.png. Root cause/solution/acceptance/regression detail is retained in findings.json. No fixes applied; original contracts remain FAIL and require independent re-verification after implementation.

Existing-test audit: search-bar.browser.spec.ts covers ordinary form/reset, disabled/readOnly attributes, no-clear, SSR and Storybook. It lacks cancelled trusted reset dispatch with native primitives/capture/programmatic controls; accepted root hidden visibility/focus semantics; inherited disabled fieldset/legend interaction outcomes; native real validation; explicit frozen/updated ownership; fresh native keyboard control, emulated touch, constrained/RTL/enlarged geometry and actual intermediate3engine feedback. No existing test failure was hidden and no assertions were modified. Diagnostic assertions are local review scripts only; implementation owner should register new requirements/regressions.

Not applicable subcases: SearchBar owns no popup transition/portal/result navigation, predictive-back, overlay escape or roving result keys; Search owns those. No public polymorphic/render API, so custom tag/ref composition tests are N/A. Controlled automatic reset is N/A because consumer owns value. Standalone geometry has no intended translation/expansion; child feedback was meaningfully tested rather than declaring all motion N/A. Browser/OS/AT/Figma gaps remain limits, not N/A.

Images actually opened with vision tooling (39 total):

- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-hidden.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-stress-320-rtl.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-main-focus.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-stress-240-ltr.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-dialog.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-no-preference-standard-native-before.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-no-preference-standard-native-60.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-no-preference-standard-native-140.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-no-preference-standard-native-280.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-no-preference-expressive-native-60.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-no-preference-expressive-native-60.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-no-preference-expressive-native-140.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-no-preference-standard-native-60.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-no-preference-standard-native-60.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-reduce-expressive-native-100.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-reduce-expressive-native-100.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-reduce-expressive-native-100.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-cancelled-reset-react.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-cancelled-reset-native.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-hidden-confirmed.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-touch-rtl.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-forced-colors.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-forced-colors.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-forced-colors.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-no-preference-expressive-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-no-preference-standard-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-no-preference-expressive-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-no-preference-standard-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-no-preference-expressive-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-no-preference-standard-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-reduce-expressive-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-reduce-expressive-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-reduce-expressive-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-no-preference-expressive-blur-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-no-preference-expressive-blur-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/firefox-reduce-standard-blur-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/webkit-no-preference-expressive-blur-native-contact.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-search-shared-cancelled-reset.png
- test-results/ui-review/2026-11-28/search-bar/artifacts/chromium-next-nojs.png

Accessible references: source-access-control.json has exact URLs/revisions/status/access times; live MD3 specs/guidelines/accessibility were read in realChromium HTTP200, pinned AndroidX directHTTPS200; WAI-ARIA1.2,WHATWG native forms/hidden and WCAG22 read via primary web content. Wholesale MD3 text and AndroidX source under source-local/ are LOCAL ONLY — DO NOT PUBLISH. No Figma access/parity claim.

Baseline candidates/human image-diff review: UNVERIFIED; none generated/updated. Signoff route/human identity/review URL: NOT APPLICABLE; no signoff requested or submitted. This audit is FAIL with2confirmed findings and stated verification gaps. Parent owns consolidation/Issues; this agent created none.

Remaining unverified scopes:

- Firefox reduced-motion standard blur has one56ms rAF gap against predeclared50ms limit. Native frames viewed show no geometry excursion; continuous sampling claim remains UNVERIFIED.
- WebKit real forced-color substitution unavailable in this host capability control, despite matching media query.
- Physical mobile/touch devices, real OS IME, assistive technology, Figma/pixel parity and untested operating systems.
- Quantified contrast covers default Material light/dark text/hint only; forest/Expressive visual inspection is not a full contrast certification.
- Native video is25fps and rAF samples cannot establish absence of sub-frame artifacts.

### Additional source-supported oracle correction A3

At 2026-11-29T18:19:30.032Z, after implementation observation and before the wider control, the fullWidth wording of SB-G1 was corrected to retain the official Search bar maximum720px already consulted during discovery. Original uncapped parent-width criterion was overbroad for a900px parent; the independently accessible MD3 Measurements maximum supplies a legitimate counterexample. Both criteria/outcomes are retained in artifacts/wide-control-v1.json. All3 engines:900px parent→720px bar; original uncapped oracle FAIL, source-amended capped oracle PASS. This is an oracle correction supported by official source, not a product defect or hidden failure. No initial inventory was modified. G1 PASS remains bounded by this amended maximum; no unbounded-width claim.
