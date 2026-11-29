# UI QA report — Switch

Latest bounded reset closure 2026-11-29T00:08:56.547Z: 4 actionable findings (3 original defects + 1 documented native-reset capability gap); see final closure section and summary.json.

Task / original requirements: comprehensive independent catalog audit and backlog, Switch owner only; see ../orchestration/original-user-request.md and agent-brief.md. No product fixes, tests, thresholds, documentation or baselines changed.
Component purpose/public contract: binary immediate standalone setting, fixed Material track/handle, Base UI state/label/native-form behavior, public controlled/uncontrolled/veto/native props, drag/cancel, themes/RTL/motion. Full public contract and six-source derivation in [initial-inventory.md](initial-inventory.md).
Worktree: HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; concurrent untracked issue-template work observed at start; this agent wrote only this diagnostic directory. No shared builds or service/config changes.
Reviewer: independent /root/qa_switch. Report saved mechanically 2026-11-28T23:06:52.341Z. Overall **FAIL**:3 confirmed defects (1 high,2 medium),0 unconfirmed anomalies.

## UI Invariant Discovery — complete before testing

Immutable initial inventory v1 saved 2026-11-28T22:50:05.463Z; first library UI check 2026-11-28T22:53:12.733Z. Dates are mechanical artifacts raw/discovery-saved.json and raw/run-start.json. The public design document's self-reported verification statements were read with its API; no existing component UI/results/tests/code/styles were observed before discovery, and those claims were never an oracle. Component code and existing tests were read only afterward. Post-discovery parent reported fieldset/hidden leads from Checkbox; Switch applicability and independent all-engine results were established here.

All six bases consulted: exact rendered official MD3 overview/specs/guidelines/accessibility (HTTPS200;2026-11-28T22:48:05Z–22:48:28Z), pinned AndroidX Switch token/behavior reference, setting purpose, wrapper public docs/types, track/handle/target spatial relationships, keyboard/pointer/touch journeys, WAI APG and HTML native form/hidden rules, general accessibility/responsive quality. Figma not accessed. Official source exact URLs/access metadata in raw/official-access.json; full local reference downloads are research material, not proposed issue attachments.

All seven categories represented: geometry SW-01/02/03; layout SW-02/10; motion SW-03/04/07; visual SW-01/04/06; state SW-05/07/08; interaction SW-05/06/07/09; integration SW-08/09/10/11/12. No category was waived.

Anatomy/state/input map, core journeys, counterexamples, exceptions, scenarios, tolerances and adequacy criteria are preserved in the initial inventory. Main predeclared numeric contract:0.5CSSpx geometry tolerance, track52x32/target52x48, handle16/24/28, icons16,40px state layer; paired actual rectangles, nontruncated,min3 samples,max50ms rAF gap, actual intermediate normal poses plus native-frame review. Expressive overshoot was explicitly permitted where the full handle remained contained in the track; state layer/focus may extend track. No monotonic trajectory or zero-overshoot oracle was imposed.

### Inventory amendments / post-observation refinements

| Revision/timing | IDs | Trigger and source | Contract effect / retained failure / rerun |
| --- | --- | --- | --- |
| v1 retained; parent lead recorded after discovery | SW-08/09 | Checkbox lead only after parent notification that inventory was saved | No new criterion; both already independently inventoried. No Checkbox results used to declare Switch results. |
| Exploration, deep run 2026-11-28T22:55:24.171Z | SW-08 | Locator.click treated fieldset proxy as disabled before trying interaction | Preserve3 timeout logs in raw/results.json. Real coordinate mouse plus actual Space/Tab, native controls/first-legend/dynamic reenable in raw/deep-results.json. No product exception invented. |
| Exploration, supplement 2026-11-28T22:58:53.109Z | SW-07 | Blur reset followed by release toggled; doc explicitly promises blur cancellation | No relaxed criterion; add4px no-blur control and real Tab blur (both below midpoint), both initial values and all 3 engines; traces in raw/blur-investigation.json, raw/supplement-results.json. |
| Exploration, final control raw/final-controls.json | SW-02 | Initial before/after narrow-root viewport y differed by883/885/884px following locator auto-scroll | Record initial data; corrected coordinate acquisition after scrolling/focusing, then keyboard toggles. All root/label/neighbor rectangles and scrollY identical before/after in all 3. This was recorder setup, not movement defect. |
| No invariant amendment | SW-07 | Synthetic dispatched pointercancel followed by real mouseup produced trusted click | Invalid native-cancellation simulation retained in raw/results.json. Actual native CDP touchCancel restores state with 0 new callbacks. Blur bug separately confirmed via trusted Tab/focus/click paths. |

No initial criteria were deleted or softened. No unresolved oracle hypotheses were promoted to PASS.

## Execution and invariant results

Browser/OS: Chromium156.0.8078.4, Firefox157.0, WebKit27.2, macOS27arm64; Node26.13.1 via asdf, Playwright1.64.1. Headless real browsers. Firefox used isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-switch per documented host workaround; no user HOME/browser data changed. Local HTTP/browser execution was authorized with sandbox escalation.
Built Storybook :6106, immutable harness-v1.tsx built public package import via :6206, production Next :3100. data-harness-version=switch-v1 was verified each load; no module was edited after loading. Touch viewport meta + measured inner/clientWidth390. Themes were generated once in this diagnostic directory via public /theme in Node, never in UI runtime.

Commands (repository cwd): asdf exec node test-results/ui-review/2026-11-28/switch/scripts/<script>.mjs, with script names read-sources, audit, deep-audit, investigate-blur, supplement, final-controls, remaining-contracts, blur-proof, contact-sheets and cross-sheet. Individual ffmpeg native-frame seeks are retained in raw/video-extraction.log and raw/cross-video-extraction.json. First fps-filter extraction failed because bundled ffmpeg lacks that filter; single-frame seeks succeeded. PIL contact-sheet attempt failed because PIL is absent; browser canvas reproduced labelled unaltered crops. These are tooling artifacts, not Switch failures.

| Invariant / v1 | Status | Observed tested scope and evidence / adequacy |
| --- | --- | --- |
| SW-01 | PASS | All 3 engines exact52x48 root,52x32 track/2px border,16/24 handles,24 icon handle/16 icon, centers16/36 mirrored. Press28 and direct movement measured; images viewed. raw/results.json initial-geometry; raw/deep-results.json finite-motion. |
| SW-02 | PASS | Fixed target with80px parent, wrapping long label/200% text;320/390/760/1280 widths. Corrected all-engine root/label/neighbor/scroll before=after under repeated input. raw/final-controls.json; images/chromium-320-large.png and viewed integration sheet. Initial auto-scroll artifact retained. |
| SW-03 | PASS |8 both-scheme/both-direction normal recordings plus rapid reversal, all 3 representative normal/reduced and short drag recordings: actual paired rectangles, no violations, no truncation, actual normal intermediate poses; viewed native video frames. Full trajectory cross-product in every browser not claimed. Cancellation outcome separately FAIL SW-07. |
| SW-04 | FAIL | Enabled/disabled-prop/readOnly/icon/focus/noRipple appearance, light/dark/nested themes and all 3 actual forced-color media/images acceptable in reviewed scopes; reduced geometry immediate/no ripple. Fieldset-inherited disabled proxy remains visually enabled (SW-FIND-01). No Figma/pixel-parity claim. |
| SW-05 | FAIL | All 3 uncontrolled click/Space/Enter, controlled updating/frozen/code update, pointer/keyboard/label/native-input veto and direct native readOnly/disabled activation behave correctly. Native Event+next boolean, exact event logs. Blur canceled drag late event violates SW-07. raw/results.json; raw/remaining-contracts.json. |
| SW-06 | FAIL | Core labels (wrap/sibling/ARIA), stable role/name, described/invalid props, root span/input checkbox refs, fresh keyboard entry/exit pass. Explicit disabled skipped/readOnly retained. Hidden and inherited disabled controls get actual Tab focus. Chromium axe WCAG2A/AA/2.1A/AA0 violations is limited static evidence. |
| SW-07 | FAIL | All 3 normal drag commits once, small drag retains state, RTL mirrors, veto works. Native Chromium tap/drag/touchCancel/pan-y pass. Short4px real Tab-blurred drag later toggles on release in all 3; normals0 callbacks versus blurred1. Trusted traces, proof images. |
| SW-08 | FAIL | All 3 actual required submission blocked0 submit events when off/focus proxy; on yields1 submit event and correct custom/default/readonly/external data, omission rules and explicit app reset/remount work. Inherited fieldset disables native input/data/validation but proxy still commits/focuses. First-legend and native controls support diagnosis. |
| SW-09 | FAIL | All 3 hidden Switch computed inline-flex/52x48 and actual Tab target while bare hidden span/input display:none/zero boxes. No consumer display override. raw/results.json and raw/final-controls.json; viewed hidden image. |
| SW-10 | PASS | Inherited RTL all 3, nested dark standard theme; Chromium nested Dialog+Popover switches click and remain usable after1280→390resize. No console errors or Switch focus interference observed. Other-engine nested overlay integration UNVERIFIED. |
| SW-11 | PASS | Production Chromium JS-disabled /switches returnsHTTP200/styled explicit named states,52px root/16–24handle; hydrated server control toggles and /streaming checked Switch appears;0 page errors. Existing server page imports built public barrel. Other-engine hydration UNVERIFIED. |
| SW-12 | FAIL | Core three-engine matrix completed and no core console warnings/errors; all 3 share3 defects. No perpetual finite animation found in settled geometry records. Performance benchmarking, full distribution graph and new global suites UNVERIFIED. |

### Spatial / native motion evidence

| Chromium normal scenario | Frames | Actual intermediate centers | Max rAF gap ms | Thumb center x relative to root | Violations |
| --- | --- | --- | --- | --- | --- |
| expressive-ltr-on | 41 | 5 | 18.20 | 16.000..37.852 | 0 |
| expressive-ltr-off | 41 | 5 | 17.50 | 14.141..36.000 | 0 |
| expressive-rtl-on | 41 | 5 | 17.20 | 14.148..36.000 | 0 |
| expressive-rtl-off | 43 | 5 | 17.50 | 16.000..37.859 | 0 |
| standard-ltr-on | 41 | 7 | 16.90 | 16.000..36.016 | 0 |
| standard-ltr-off | 43 | 7 | 16.80 | 15.977..36.000 | 0 |
| standard-rtl-on | 42 | 7 | 17.30 | 15.984..36.000 | 0 |
| standard-rtl-off | 41 | 7 | 17.60 | 16.000..36.023 | 0 |

Rapid reversal:6 real Space presses45ms apart, finaloff and6 callbacks; root/track and containment pass, nontruncated, maxgap18.70ms. Representative actual expressive center excursion14.141..37.859px is intended elastic motion inside track, not a defect; off-handle size can briefly undershoot16px consistently with allowed spatial spring. No global overshoot prohibition.

| Cross-engine representative motion | Frames | Intermediate centers | Max gap ms | Violations |
| --- | --- | --- | --- | --- |
| chromium, normal | 42 | 5 | 18.00 | 0 |
| chromium, reduced | 41 | 0 | 18.30 | 0 |
| firefox, normal | 80 | 11 | 11.00 | 0 |
| firefox, reduced | 81 | 0 | 11.00 | 0 |
| webkit, normal | 41 | 5 | 27.00 | 0 |
| webkit, reduced | 42 | 0 | 31.00 | 0 |

All coverage rows have actual geometry pairs/min3 samples and no truncation. Small-drag recordings52–106samples/maxgap11–38ms, no spatial violations. Normal has5–11actual intermediate centers; reduced has0 as expected. Native videos25fps were decoded into viewed contact sheets (Chromium native-video-contact-sheet.png; Firefox/WebKit cross-native-contact-sheet.png); navigation blank frames are explicit in the latter, not inferred animation states. Native images show slide/size/state-layer coupling. rAF/native25fps cannot establish subframe certainty or full coverage of unexecuted scenario combinations.

## Anomalies and investigation beyond assertions

- **SW-A01 → SW-FIND-01, confirmed defect:** visible fieldset proxy enabled despite input:disabled. Potential immediate setting side effects and invalid accessibility state. Initial actionability refusal was a competing explanation; native coordinate input, Space, actual Tab, FormData, input willValidate, first legend and bare-checkbox controls established product violation in all 3. raw/deep-results.json, viewed images/chromium-fieldset-pointer-mutated.png. FAIL.
- **SW-A02 → SW-FIND-02, confirmed defect:** hidden accepted attribute renders52x48 and receives actual Tab. Competing HTML/CSS override explanation resolved by no consumer display rule and native controls. Default component author CSS overrides hidden. All 3. raw/final-controls.json. FAIL.
- **SW-A03 → SW-FIND-03, confirmed defect:** onBlur clears drag then trusted mouseup/click toggles while focus is elsewhere. Initial12px control could legitimately commit, so4px below-midpoint normal/no-blur control was added. Normal remains off/0 events; Tab blur toggleson/1 event all 3. Both initial values, programmatic focus and release-outside controls retained. Native touchCancel works. Raw trusted event trace and3 viewed proof images support failure independently of geometry-green recordings. FAIL.
- **SW-A04, tooling artifact:** synthetic dispatched mouse pointercancel followed by native mouseup did not cancel native browser pointer sequence. Do not claim a pointercancel defect from raw/results.json. Native touchCancel instead passes; blur defect has separate trusted input reproduction. CLOSED as invalid simulation.
- **SW-A05, tooling artifact:** narrow-root y changed after locator automatic scroll. Original observation retained; all-engine scroll-controlled rerun gives identical root/label/neighbor geometry and scrollY. CLOSED, corrected layout scope PASS.
- **SW-A06, source-supported intended variation:** expressive center/size overshoot inside track, browser system-color palettes, macOS native button Tab policy and pointer-origin focus-visible variation. No generic no-overshoot/all-native-controls-identical oracle. Native form invalid feedback focuses the Switch proxy in all 3; screenshots/native validation show expected pointer-origin behavior. No new defect inferred.

No unconfirmed anomaly remains. Limits below remain UNVERIFIED; green axe/spatial results do not clear the3state/integration defects.

## Component checklist

| Category | Status | Invariant/evidence/scope |
| --- | --- | --- |
| Functional correctness | FAIL | SW-05 normal boolean/control/veto/forms pass; SW-08/09 confirmed inherited-disabled and hidden violations. |
| Behavioral correctness | FAIL | SW-07 blur-canceled drag commits a late change; SW-08 disabled-fieldset proxy commits changes. |
| Visual correctness | FAIL | SW-01 Material anatomy passes; SW-04/08 disabled-fieldset proxy still appears enabled, SW-09 hidden Switch remains visible. |
| Motion correctness | FAIL | SW-03 normal/reduced geometry passes; SW-07 blur cancellation fails. Native intermediate frame review and paired sample details below. |
| Layout stability | PASS | SW-02 fixed52x48 root and stable neighboring geometry in scroll-controlled all-engine repeated toggles; constrained/large-text images viewed. |
| Accessibility | FAIL | SW-06/08 disabled ancestor leaves focusable aria-enabled proxy; SW-09 hidden target receives Tab. Chromium axe0 violations does not cover these defects. |
| Keyboard interaction | FAIL | SW-06 fresh Space/Enter and exit work, explicit disabled skipped/readOnly retained; SW-08/09 undesired tab stops and SW-07 blur late toggle fail. |
| Touch interaction | PASS | SW-07 Chromium390 CSSpx emulation: tap, horizontal drag, native touchCancel, vertical scroll0→101 with 0 scroll-switch changes. Physical devices UNVERIFIED. |
| Responsive behavior | PASS | SW-02 viewport320/390/760/1280,80px available parent and200% consumer text preserve52px target;320 clientWidth=scrollWidth=320. Arbitrary impossible clips excluded. |
| Integration | FAIL | SW-08/09 form/hidden defects; SW-10 nested Dialog/Popover and resize interactions pass in Chromium. |
| Theme compatibility | PASS | SW-04 light/dark/standard/expressive/nested scopes, real forced-colors media true and viewed system-color images in all 3; representative finite variants, no Figma parity. |
| RTL | PASS | SW-01/07 mirrored endpoints and actual drag commit in all 3; SW-03 both schemes/directions geometry in Chromium; full cross-product motion outside executed scopes UNVERIFIED. |
| SSR and hydration | PASS | SW-11 production Next/switches JS-disabled styled initial states, hydrated click, /streaming checked switch; Chromium, no pageerrors. Other engine hydration UNVERIFIED. |
| RSC compatibility | PASS | SW-11 existing production server parent imports built public package and emits styled Switch client-boundary HTML and streamed control. No fresh full package-boundary/bundler suite claimed. |
| Browser compatibility | FAIL | SW-12 Chromium156.0.8078.4/Firefox157.0/WebKit27.2 all reproduce the3 defects; no console errors in core run. |

## Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/switch/images/chromium-core-light.png
- test-results/ui-review/2026-11-28/switch/images/chromium-hidden-control.png
- test-results/ui-review/2026-11-28/switch/images/chromium-320-large.png
- test-results/ui-review/2026-11-28/switch/images/video-native-032.png
- test-results/ui-review/2026-11-28/switch/images/states-contact-sheet.png
- test-results/ui-review/2026-11-28/switch/images/native-video-contact-sheet.png
- test-results/ui-review/2026-11-28/switch/images/integration-contact-sheet.png
- test-results/ui-review/2026-11-28/switch/images/cross-native-contact-sheet.png
- test-results/ui-review/2026-11-28/switch/images/chromium-required-submit-focus.png
- test-results/ui-review/2026-11-28/switch/images/chromium-fieldset-pointer-mutated.png
- test-results/ui-review/2026-11-28/switch/images/chromium-forced-colors.png
- test-results/ui-review/2026-11-28/switch/images/blur-proof-1-short-drag.png
- test-results/ui-review/2026-11-28/switch/images/blur-proof-2-canceled.png
- test-results/ui-review/2026-11-28/switch/images/blur-proof-3-release-toggle.png
- test-results/ui-review/2026-11-28/switch/images/components-switch--playground.png
- test-results/ui-review/2026-11-28/switch/images/components-switch--selected-icon.png
- test-results/ui-review/2026-11-28/switch/images/components-switch--both-icons.png
- test-results/ui-review/2026-11-28/switch/images/firefox-forced-colors-capability.png
- test-results/ui-review/2026-11-28/switch/images/webkit-forced-colors-capability.png

Contact sheets contain unaltered labelled source-image scaling/crops; directly viewed individual proof/hidden/form/system images supply readable detail. Screenshots merely captured but absent from this list are not individually visually signed off. Native frame sheets count as review of the displayed frames, not every retained video frame.

## Findings and handoff

1. **High/P1 SW-FIND-01 (SW-08/06/04):** disabled-fieldset proxy remains operable. Native effective disability/data omission and visible state disagree; all 3. Shared architectural consolidation candidate, independently evidenced for Switch only.
2. **Medium/P2 SW-FIND-02 (SW-09/06):** native hidden prop leaves visible focusable Switch; all 3. Shared default-style consolidation candidate.
3. **Medium/P2 SW-FIND-03 (SW-07/05/03):** drag canceled by blur still toggles on release; all 3. Switch-specific gesture lifecycle fix candidate.

Detailed English issue-ready descriptions, repro/expected/actual, source URLs, root cause, solution, acceptance and regression recommendations are in findings.json. No Issues were posted and no evidence uploaded by this component agent. Parent owns consolidation/GitHub publication. No fixes were made; post-fix independent re-verification is pending, against preserved v1 inventory and these reproduction controls.

### Existing tests / methodology gaps

- No Switch-specific registry IDs; localSW IDs preserve audit traceability. Existing Switch tests lack fieldset-effective-disability, hidden rendering/focus, and blur→release lifecycle scenarios.
- Playwright disabled-fieldset actionability can prevent the real input needed to expose proxy defects; real coordinate mouse controls are necessary.
- Synthetic pointercancel plus a later native mouseup can produce a new trusted click and is not a native cancellation oracle; native CDP touchCancel discriminated it.
- Before/after boundingClientRect comparisons must account for Playwright automatic scrolling; rerun with scroll controlled or document coordinates.
- Bundled ffmpeg lacks fps filter; individual native-frame seeks worked. PIL was unavailable; browser canvas composition produced unaltered labelled contact sheets.

Existing tests were inspected after discovery; they cover basic labels/state/forms/drag/touchCancel/styles/SSR/system colors but lack the3new independent defect oracles. Add regressions without weakening existing thresholds. A geometry-green suite would miss late state callbacks, and static axe does not detect this inherited native/proxy mismatch.

### Unverified scope and signoff

- Physical touch devices and screen-reader speech/physical switch devices.
- Figma kit was not accessed; Figma parity excluded.
- No new full package/build/lint/type/runtime graph/bundler suite or performance budget benchmark was executed.
- Hydration/streaming was tested in production Chromium only; Firefox/WebKit hydration remains UNVERIFIED.
- Nested-overlay integration was executed in Chromium only; other engines integration remains UNVERIFIED.
- Exhaustive theme/direction/variant/gesture cross-product is not claimed. Native videos25fps and rAF samples cannot establish subframe absence of defects.
- No fixes or post-fix independent re-verification; all 3 findings remain open. Baseline approval and human signoff UNVERIFIED.

No baseline candidate was generated or approved. Human image/diff review/signoff identity/reviewURL/head match: UNVERIFIED, no claim. No unavailable Figma parity or unexecuted full-engine combination PASS is asserted.


## Native uncontrolled reset follow-up — pre-observation contract

Mechanically recorded 2026-11-29T00:06:26.534Z. Parent exposed analogous Radio/Checkbox reset results after the original Switch audit. No Switch behavior inferred. Preserved original inventory; bounded SW-13 derivation, source conflict (explicit app remount policy), exceptions and decision criteria are in [native-form-reset-inventory.md](native-form-reset-inventory.md). Original SW-08 app reset/remount evidence does not establish native uncontrolled reset. Follow-up results pending.

## Native uncontrolled form-reset closure — 2026-11-29T00:08:56.547Z

Original-owner bounded follow-up only. Discovery addendum saved mechanically 2026-11-29T00:06:26.534Z, first fresh Switch UI check 2026-11-29T00:07:16.396Z, completed 2026-11-29T00:07:28.738Z. Initial inventory is unchanged. The analogous-family lead was exposed before the addendum and was not used as Switch evidence. This closes a separate scenario; original SW-08 app reset/remount evidence remains intact.

**SW-13: FAIL derived native/proxy state consistency.** Both native methods in all 3 engines restore native checkedness/FormData to defaults while Switch appearance/ARIA stay edited. **SW-FIND-04, medium/P2, confirmed missing native-reset integration capability** is added to findings.json. The public design doc explicitly requires remounting uncontrolled controls; this known limitation is acknowledged, not presented as a regression against an automatic-restoration promise. Controlled reset is consumer-owned and excluded. No new change callback is demanded: the Switch and bare controls correctly emit no extra change callback during reset.

Sources actually read for the addendum: docs/components/switch.md and SwitchProps at the audited HEAD; HTML Living Standard input/reset algorithms (updated 2026-11-27) and React 19.3 input defaultChecked docs, exact URLs in findings.json/native-form-reset-inventory.md. Native reset is a web integration criterion, not a new MD3 motion claim.

Method: immutable native-form-reset-v1.tsx (built public package), explicit false/true uncontrolled defaults, equivalent bare React checkbox controls, real pointer edit of every control, actual type=reset button and native HTMLFormElement.reset() on fresh pages; no checked prop, app reset state update or remount. onReset only logs the uncanceled event. Measure after 650ms + 2rAF. Accepted API, mechanical times, observations/callbacks/FormData/source classification are in [native-form-reset-control.json](native-form-reset-control.json); script is scripts/native-form-reset.mjs. No fieldset or broad rerun occurred.

| Browser | Reset method | False default after reset: native / ARIA / thumb center | True default after reset: native / ARIA / thumb center | Actual FormData | Switch callbacks before → after | SW-13 |
| --- | --- | --- | --- | --- | --- | --- |
| chromium 156.0.8078.4 | reset-button | false / true / 36px | true / false / 16px | switch-true + native-true | 2 → 2 | FAIL |
| chromium 156.0.8078.4 | form-reset-api | false / true / 36px | true / false / 16px | switch-true + native-true | 2 → 2 | FAIL |
| firefox 157.0 | reset-button | false / true / 36px | true / false / 16px | switch-true + native-true | 2 → 2 | FAIL |
| firefox 157.0 | form-reset-api | false / true / 36px | true / false / 16px | switch-true + native-true | 2 → 2 | FAIL |
| webkit 27.2 | reset-button | false / true / 36px | true / false / 16px | switch-true + native-true | 2 → 2 | FAIL |
| webkit 27.2 | form-reset-api | false / true / 36px | true / false / 16px | switch-true + native-true | 2 → 2 | FAIL |

Initially Switch and bare checkbox defaults agree. After edits both pairs invert and FormData contains switch-false/native-false. After native reset FormData reverts to switch-true/native-true and bare controls visibly revert, while Switch stays opposite: the false-default Switch is visually/ARIA on but omitted, true-default Switch visually/ARIA off but submitted. Exactly one uncanceled reset event and unchanged public callback totals occur per case. No page or execution errors. Competing fixture/default/native interpretation explanations are discriminated by explicit defaultChecked, both defaults, native comparators, actual native input/defaultChecked readings, both reset methods and unique version marker. Attribution is established independently for Switch.

Actually viewed follow-up images:

- test-results/ui-review/2026-11-28/switch/images/native-reset-chromium-reset-button-initial.png
- test-results/ui-review/2026-11-28/switch/images/native-reset-chromium-reset-button-toggled.png
- test-results/ui-review/2026-11-28/switch/images/native-reset-chromium-reset-button-after-reset.png
- test-results/ui-review/2026-11-28/switch/images/native-reset-firefox-reset-button-after-reset.png
- test-results/ui-review/2026-11-28/switch/images/native-reset-webkit-reset-button-after-reset.png

Anomaly disposition: confirmed documented missing capability, not an unresolved suspicion or automatic-reset regression claim. No changes or fixes were made; post-fix independent re-verification remains pending. No additional motion, fieldset, broader browser or baseline approval claim follows from this closure. Checklist functional/behavioral/visual/accessibility/integration/browser rows remain FAIL and now include SW-13; other previously scoped rows unchanged.

**Latest handoff total: 4 actionable findings — 3 original confirmed defects plus 1 confirmed documented native-reset capability gap (1 high, 3 medium).** Overall remains FAIL.
