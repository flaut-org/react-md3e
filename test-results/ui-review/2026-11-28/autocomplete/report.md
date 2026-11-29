# UI QA report — Autocomplete

Task / original requirements: independent comprehensive catalog QA and backlog, one component owner; original-user-request.md and agent-brief.md read before discovery. No product/test/baseline edits, fixes, approvals or Issues.
Component purpose and public contract: editable selected-value combobox, independent input query, single/multiple selection through TextField; public built package only.
Commit/worktree: /Users/abriginets/react-md3e @7d51532e4ab8785c9ccca063079a47de7272f435. Existing parent-owned untracked Issue template noted; this agent changed only its diagnostic directory.
Reviewer / independent session: /root/qa_autocomplete. Completed 2026-11-29T00:27:18.013Z. Overall **FAIL**:4 confirmed findings (one shared TextField issue) and1 optional proposal.

## UI Invariant Discovery — complete before testing

Initial immutable inventory: [initial-inventory.md](initial-inventory.md), saved **2026-11-29T00:07:14.894Z**; SHA256 5a4261aa8dd5bc72736abe761901a53a77a9a8ad08c82297721d1a5ce6aca67b.
First library-component UI check: **2026-11-29T00:08:50.904Z** (raw/timeline.json, written before first Storybook navigation). Reference-source browser consultation preceded this and is separately timestamped.
Prior exposure: required design docs contained implementation/test descriptions and Menu motion measurements; disclosed in initial inventory. No tests, screenshots/traces or current outcomes were read before discovery. Parent native-control leads arrived after save and were independently checked; none substituted for component evidence.

The full initial anatomy/state/input map, fourteen constraints, tolerances, legitimate counterexamples and finite matrix are retained verbatim in initial-inventory.md. All six bases were consulted: rendered official MD3 menu/text-field specs, selection purpose, public docs/types, field/popup/chip spatial relationships, APG/Base UI expected interaction, WHATWG native form semantics and WCAG usability. Exact access URLs/revisions and gaps are in that inventory and raw/source-access.json. No category is inapplicable:

| Category | Invariants |
|---|---|
| geometry | ACQ-07/08 field width, viewport/anchor relationship |
| layout | ACQ-06/07 chips, text growth, clipping and scrolling |
| motion | ACQ-08 normal/reduced entry/exit/interruption; later ACQ-15 hypothesis |
| visual | ACQ-09 states/colors/typography; ACQ-15 early option text |
| state | ACQ-01/02/04 selection/query/open ownership and restrictions |
| interaction | ACQ-03/11/13 keyboard/pointer/touch, refs/semantics |
| integration | ACQ-05/10/12/14 forms, portals, themes, SSR/RSC and engines |

## Inventory amendments (initial preserved)

### Pre-rerun amendments (2026-11-29T00:15:24.514Z)

A1 (after observation): core attempt1/2 external-control locators were hidden from role lookup while popup open, then corrected locators were physically covered by the popup. This is fixture geometry, evidenced in retained pointer-interception logs, not a component defect. Immutable harness-v2 moves caller controls to a separate column; rerun controlled close/query only and extend finite boundary cases. Other core checks remain valid.

A2 (after observation): ACQ-08 anchor contract incorrectly treated the positioner top as the unfold origin. Official menu guidelines and public shared-surface design describe unfolding from the source anchor. A surface may occupy the initial source-to-settled gap while opening, without entering/occluding the input. Revised bounded relationship: gap(field bottom -> popup top) between 0 and settledGap*1.05, with same declared 0.5px tolerance, and popup height 0.001–1.05 of settled height. This permits only the independently justified collapsed-gap relationship and existing 5% expressive overshoot; initial top=positioner-top failures retained. Width, glyph-size, viewport and field/sentinel bounds unchanged. Reduced exit only requires paired endpoint/state samples (2) per initial no-interpolation policy; the script wrongfully required8 normal-motion samples. Motion entry rAF gap~60ms remains inadequate under50ms predeclared limit, prompting clean real-clock/native-video control with no relaxed threshold.

Additional exposure after inventory: parent reported other components native-reset/fieldset/hidden leads and named shared TextField label/error palette findings. No prior findings were assumed for Autocomplete; own native reset differs and own fieldset passes. No sibling images/results were read.


### A3 — after observation, 2026-11-29T00:27:18.013Z

ACQ-03 source clarification: APG keyboard-interface disabled-control guidance explicitly permits focusable disabled listbox options for discoverability; installed Base UI1.9.0 ComboboxItem uses focusableWhenDisabled:true. The original public skip promise still fails. This is F03 documentation/API inconsistency, not a WCAG violation or a retroactive change to passing navigation criteria.

ACQ-15 (visual/motion, open hypothesis): early popup labels should remain perceptually separable when made readable. Native frame0.60s shows overlapping labels; recorder confirms20px glyph-body height with compressed rows. General readability rationale supports improvement review, but official sources do not resolve a numeric readable-opacity cutoff or whether this brief effect is intended. No numeric threshold invented; UNVERIFIED/proposal P01, not a confirmed defect. No affected assertions were weakened.

A4 recorder/oracle clarification: extra short-viewport check sent36 arrows for35 options, legitimately returning highlight to input; null hit was not clipping. Preserved original failure;35-arrow targeted control highlights Destination35 at y243..291 inside popup y176..295.22, hit-tests correctly and Enter selects it (raw/investigation.json). The hidden-native extra wrapper only returned contractMismatch data and labeled execution PASS; final semantic status remains FAIL from raw evidence and all-engine core failures.

## Execution and invariant results

Browsers: Chromium156.0.8078.4, Firefox157.0, WebKit27.2; macOS arm64; pinned Node26.13.1/Playwright1.64.1. Firefox isolated CFFIXED_USER_HOME per brief used; no launch failure encountered. All local HTTP/browser runs used authorized network escalation. Normal real clocks; no clock fixtures, animation duration modifications or animation.finish calls in own checks.

Commands: source-probe.mjs; first-ui.mjs; core.mjs (interrupted after preserving invalid locators); core-v2.mjs; motion.mjs; motion-v2.mjs; extra.mjs; investigate.mjs; error-control.mjs; finite-controls.mjs; extract-native.mjs and sharp contact composition. Run with asdf exec node from repo root. Raw outputs remain in raw/**. Source scripts/harness versions remain immutable inputs per version; actual data-harness-version markers checked. Module caches were not used as product evidence.

- core-attempt1-preserved.json retains original failures: disabled-option promise, hidden root, stale coordinate during unfolding, role queries hidden by popup and covered external controls. core-v2 retained all3 native reset/hidden/docs-policy failures and physically covered-control failures. Corrected immutable v3 moves external controls away from popup; controlled authoritative query checks then pass all3. Stable disabled pointer test passes all3; first early coordinate hit chose another moving option and is not claimed as a wrong-label product activation.
- extra-results.json retains the36-arrow invalid short-layout assertion; investigate.mjs proves the intended last-item path. Its observer-only hidden PASS is not accepted as correctness.
- Initial motion positioner-top rule failed; A2 source-anchor correction and reduced sample correction recorded before motion-v2. Neither source geometry nor thresholds were silently fitted. Whole entry cadence remains inadequate in both real-clock controls.
- Initial Pillow contact composer failed due missing module; extraction itself succeeded. Sharp composer succeeded. No dependency installed or baseline changed.
- globalErrors for all core engines are empty. Production hydration console has no errors.

| Invariant / version | Status | Expected vs observed / evidence / adequacy |
|---|---|---|
| ACQ-01 v1 | PASS | Finite single uncontrolled/default, pointer+keyboard commit/callback reasons and query reset; disabled highlight never commits. core-v2, duplicate identity extra. |
| ACQ-02 v1 | PASS | Controlled accepted/refused query/open, recreated identity, async empty/loading/new options and authoritative close query; corrected controlled checks all3. No network fetching/order promise. |
| ACQ-03 v1+A3 | FAIL | Docs promise disabled-option skip; all3 highlight disabled middle item, Enter blocked. Other keyboard paths pass; F03; fresh pointer Tab restores outside aria state. |
| ACQ-04 v1 | PASS | Explicit disabled/readOnly reject edits/open; readOnly stays focusable, multiple removal blocked; clearOnEscape/disableClearable controls pass. Native disabled fieldset plus first legend pass all3. |
| ACQ-05 v1 | FAIL | Required query not selection, repeated value entries, external form association, disabled omission/readOnly submission pass. Native reset leaves both selection and submitted data edited all3; F01. Actual external form submit control retained. |
| ACQ-06 v1 | PASS | Seven long chips wrap within220px in320px RTL at150% typography; floated label truncation preserves name; helper wraps; removal/filterSelected/Backspace exercised. Static visual/interaction scope; not every possible localization. |
| ACQ-07 v1+A4 | PASS |360px popup/field equality, viewport bounds, bottom flip, hidden transformed parent escape, short-open resize and last-item scroll/hit/selection proven. Finite scrolling-parent endpoint control separate. |
| ACQ-08 v1+A2 | UNVERIFIED | Native actual intermediate heights/20px bodies, width/source-gap/height1.05 envelope no sampled violations; field/sentinel position ranges0px. Entry whole-record gaps exceed50ms; no whole-motion PASS. Exit/interruption narrow scopes adequately sampled. |
| ACQ-09 v1 | FAIL | Default popup14/20 typography,48px rows,16px corners and viewed selected/focus/RTL/theme visuals match public adaptation. Focus-error labels/outlined boundary primary vs error; F04 Chromium. P01 transient legibility unresolved. |
| ACQ-10 v1 | PASS | Nested dark Dialog portals and Escape child-before-parent all3; explicit container usable; no shared-theme-provider JS required. Consumer overflow can clip its own floated label, not popup; not attributed to component. |
| ACQ-11 v1 | FAIL | Native hidden root still visible/focusable F02. Input/root refs and custom renderInput/renderOption controls work; function-section renderer control retained. Synthetic composing Enter does not commit; real IME UNVERIFIED. |
| ACQ-12 v1 | PASS | Production /fields noJS named default selected styled input56px; hydrated and /streaming selection successful; emitted component has use client, server route serializable options. Finite Chromium production scope. |
| ACQ-13 v1 | FAIL | Names/helper/active descendants and closed axe0/scoped open0 observed. Hidden root remains keyboard reachable F02. Whole-open axe findings retained; outside hiding has contract explanation and actual Tab restoration, but real AT remains UNVERIFIED. |
| ACQ-14 v1 | FAIL | All3 core same reset/hidden/docs failures. Other finite cross-engine state/selection/required/fieldset/RTL/nested controls pass. Touch is Chromium emulation with actual390 CSS viewport. |
| ACQ-15 A3 hypothesis | UNVERIFIED | Brief overlapping labels in native early unfolding; no authoritative numeric perception criterion. P01 is refinement proposal, not confirmed defect. |

### Spatial evidence

Shared recordMotion and analyzeSpatialConstraints ran against actual paired field/surface/positioner/option body/sentinel rectangles (not transforms alone). v2 normal entry49 paired samples/rule, exit24, interruption43; reduced49/3/44. Nontruncated monotonic recordings. Normal entry5 distinct nonendpoint heights, exit5; reduced no interpolation requirement. Surface full406px height, observed max426.30=1.05H; width360 constant; option body20px throughout. Field/sentinel x/y/width range0px. Amended rules have0 sampled violations. Normal max gaps entry76.5ms, exit20.3ms, interruption19.1ms; reduced entry80.5ms, exit17.6ms, interruption17.7ms. Whole entry remains UNVERIFIED under predeclared50ms, though large gaps occur before mounted popup samples; no subframe/no-paint claim.

Native25fps videos (video/**) decoded without screenshots during recordings. Viewed both contact sheets and native0.60/1.40s originals: real unfolding/fading, modest overshoot, natural glyph height and early crowding; reduced snap states. Native frames limit gaps but do not erase inadequate rAF evidence. No fixed-clock disagreement.

## Anomalies and investigation beyond assertions

- **AN1 / ACQ-05:** native reset F01 confirmed all3 and targeted Chromium native comparison; competing native-browser/controlled-fixture explanations rejected by bare controls and uncontrolled defaultValue consumer. Both UI and FormData remain edited, unlike the different Checkbox/Radio leads parent supplied. No fix; FAIL.
- **AN2 / ACQ-11/13:** hidden F02 confirmed all3 root geometry, Chromium Tab plus bare hidden control. Author inline-flex rule explains UA hidden override. No consumer style override. FAIL.
- **AN3 / ACQ-03:** disabled highlight supported by APG listbox discoverability/primitive implementation, but public skip promise false. F03 confirmed mismatch; no claim of WCAG violation. Disabled pointer/Enter cannot activate.
- **AN4 / ACQ-02:** external control lookup/interception was diagnostic positioning/accessibility lookup artifact; retained failures, moved control column in fresh module, all3 corrected authoritative-query checks pass. Native popup overlay properly intercepts covered controls.
- **AN5 / ACQ-08:** positioner-top assumption wrong; source-anchor unfolding legitimately collapses gap. Amended A2 source-gap envelope no violations; original failures preserved. Max entry gaps remain evidence limitation, not product freeze/performance finding.
- **AN6 / ACQ-07:**36th arrow wraps highlight away;35-arrow last result hit-tests/selects in short viewport. Wrong count oracle corrected with original failure retained.
- **AN7 / ACQ-09:** error=true focused label/boundary primary rather than error, confirmed Chromium data/CSS/images. Shared emitted TextField mechanism; F04 to consolidate with TextField:TF-F08. Other engines precise palette UNVERIFIED.
- **AN8 / ACQ-15:** native early text crowding P01 proposal; source timing/intention unresolved. Retained native image/paired geometry; do not promote to confirmed bug. Review content fade choreography against official sources before any style change.
- **AN9 / ACQ-13:** open full-page axe retains aria-hidden-focus, heading/region best-practice reports while Base UI hides outside tree; scoped popup0 and closed whole page0. Public source describes temporary hiding; actual Tab exits and restores outside input visibility. No all-AT claim and no suppression of raw results. Real AT impact UNVERIFIED.
- **AN10 / ACQ-09/14:** WebKit forced-color media matches but CSS.supports adjustment=false and native/system controls differ; platform support limit, not proof of component failure. Chromium/Firefox actual native/system colors visible; no unsupported WebKit parity.
- **AN11 / fixture geometry:** native before-control can sit over a floated label in v1 because harness did not reserve external spacing; v3 gives20px separation. Constrained overflow-hidden parent intentionally clips floated label above its own bound; popup itself escapes and remains usable. These parent presentation effects do not define product exceptions.

## Component checklist

| Category | Status | Evidence / scope / limitation |
|---|---|---|
| Functional correctness | FAIL | ACQ-01/02/04/05; selection/callbacks/required/external forms pass finite cases; native reset F01 fails all3. |
| Behavioral correctness | FAIL | ACQ-03/04/05/10; cancel/nested Escape/controlled close/disabled/readOnly pass; reset and hidden focus F01/F02 fail. |
| Visual correctness | FAIL | ACQ-06/09;20 actually viewed images/contact sheets; hidden F02 and focused error F04 fail; transient overlap P01 remains proposal/UNVERIFIED. No Figma/baseline parity. |
| Motion correctness | UNVERIFIED | ACQ-08; actual native poses and amended geometry pass sampled relationships; whole entry max rAF gaps76.5/80.5ms exceed50ms. Exit/interruption narrow sampling passes; early text relationship unresolved. |
| Layout stability | FAIL | ACQ-06/07/08/11; field/sentinel ranges0px during recorded transitions; hidden root incorrectly occupies layout F02. Entry sampling and unrecorded resize/scroll interpolation remain UNVERIFIED. |
| Accessibility | FAIL | ACQ-13/F02/F04; closed axe0; open scoped popup0; full open axe retained aria-hidden-focus plus best-practice results. Actual Tab restores outside accessibility; real AT and WebKit forced-color adjustment UNVERIFIED. |
| Keyboard interaction | FAIL | ACQ-03/F03 and F02; all3 real navigation/select/Escape/Tab paths, disabled activation blocked. Documented skip promise fails. Chromium fresh pointer Tab/ShiftTab passes. Trusted OS IME UNVERIFIED. |
| Touch interaction | PASS | ACQ-14; Chromium390x700 actual CSS viewport verified; RTL tap input/Rome/Clear values correct. Emulation only, physical devices UNVERIFIED. |
| Responsive behavior | PASS | ACQ-06/07/14; finite320/380/390/700/900/1280 viewports,220px parent,150% token typography, bottom flip, resize-open last-option hit/selection. Continuous resize interpolation not claimed. |
| Integration | FAIL | ACQ-05/10/11/12; themed nested Dialog/custom portal/hidden+transformed parent/forms/refs pass finite controls; reset F01 and shared TextField error F04 fail. |
| Theme compatibility | FAIL | ACQ-09/10; light/dark/nested and inherited production forest CSS demonstrated; focus-error F04 fails Chromium. Forced colors Chromium/Firefox usable; WebKit adjustment unsupported. Custom motion themes UNVERIFIED. |
| RTL | PASS | ACQ-06/10/14; all3 long narrow RTL static/core, Chromium touchRTL, logical trailing controls and selectable popup. Physical bidi-IME UNVERIFIED. |
| SSR and hydration | PASS | ACQ-12; production noJS styled named selected input,56px field, hydrated selection and streamed selection, no hydration errors. Chromium finite routes only. |
| RSC compatibility | PASS | ACQ-12; production server route instantiates serializable Autocomplete and streamed default; built client directive preserved. No independent packed/export-graph suite was run. |
| Browser compatibility | FAIL | ACQ-14; Chromium156.0.8078.4, Firefox157.0, WebKit27.2 core matrix+controlled query+external forms; F01/F02/F03 reproduced. Precise error palette/motion/touch scopes narrower. |

## Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/autocomplete/images/story-playground-open.png
- test-results/ui-review/2026-11-28/autocomplete/images/v2-chromium-native-reset.png
- test-results/ui-review/2026-11-28/autocomplete/images/v2-chromium-multiple-long-rtl.png
- test-results/ui-review/2026-11-28/autocomplete/images/v2-chromium-multiple-long-rtl-open.png
- test-results/ui-review/2026-11-28/autocomplete/images/short-resize-keyboard-scroll.png
- test-results/ui-review/2026-11-28/autocomplete/images/hidden-native-control.png
- test-results/ui-review/2026-11-28/autocomplete/images/filled-error-selected-open.png
- test-results/ui-review/2026-11-28/autocomplete/images/native-no-preference-contact.png
- test-results/ui-review/2026-11-28/autocomplete/images/native-reduce-contact.png
- test-results/ui-review/2026-11-28/autocomplete/images/native-no-preference-0.60.png
- test-results/ui-review/2026-11-28/autocomplete/images/native-no-preference-1.40.png
- test-results/ui-review/2026-11-28/autocomplete/images/native-reset-comparison.png
- test-results/ui-review/2026-11-28/autocomplete/images/disabled-option-highlight.png
- test-results/ui-review/2026-11-28/autocomplete/images/compatibility-contact.png
- test-results/ui-review/2026-11-28/autocomplete/images/production-nojs-fields.png
- test-results/ui-review/2026-11-28/autocomplete/images/error-outlined-focused.png
- test-results/ui-review/2026-11-28/autocomplete/images/error-filled-focused.png
- test-results/ui-review/2026-11-28/autocomplete/images/emulated-touch-rtl.png
- test-results/ui-review/2026-11-28/autocomplete/images/short-resize-last-option.png
- test-results/ui-review/2026-11-28/autocomplete/images/webkit-forced-colors.png

Contact-sheet viewing includes corresponding three-engine reset/dark portal/forced-color images and native motion sequences; originals listed only where opened directly. Touch image captures an allowed fade-out transient after successful Clear, not a settled visual baseline. No screenshot candidate approved.

## Findings and handoff

Machine-readable findings.json has5 items: F01 reset medium/P2; F02 hidden medium/P2; F03 public disabled navigation mismatch low/P3; F04 focused-error shared TextField medium/P2 (deduplicate with TF-F08); P01 optional early-text fade refinement low/P3. Sources, exact repro, expected/actual, evidence, root cause confidence, acceptance and regression recommendations are included. No Issues posted by this agent.

No changes or re-verification after fixes: audit/backlog only. Human baselines, Figma parity and release/merge signoff **UNVERIFIED**; no approval or maintainer command submitted.

Test/oracle gaps:
- Design documentation mixes public contract with implementation/test claims; exposure recorded before UI, no claim of blindness to prose.
- AC-001 checks flex CSS and a visible removal action, not actual long-label/chip geometry; seed inventory alone misses forms/reset/hidden/docs-policy conflicts.
- Existing disabled-option test verifies aria-disabled/style but does not assert the documented skip policy.
- Existing unfolding browser test stretches fast-spatial duration to5s and finishes animations; useful geometry sampling does not establish default native choreography/cadence/overlap.
- Diagnostic harness control positions and aria-hidden role queries caused invalid attempts; immutable versions and actual hit testing are necessary.
- The extra diagnostic wrapper labels observation-only hidden case PASS despite contractMismatch=true; report explicitly uses the raw mismatch and core failures as FAIL.
- A36th ArrowDown in35 options wrapped highlight to input; initial null-hit failure was wrong count, corrected35-arrow last-option hit/selection passes.
- Native video extraction succeeded; initial Pillow contact composition failed (module absent); sharp composition succeeded.

Remaining unverified:
- Whole-entry motion cadence under predeclared50ms limit; native25fps frames cannot establish subframe absence.
- Whether brief early label overlap is intended; no normative opacity threshold, P01 is proposal only.
- Trusted OS IME/composition, screen readers and physical touch/keyboard devices.
- WebKit forced-color-adjust unsupported on this host; media matching alone is not conformance.
- Figma parity, Linux canonical visual comparisons/human baselines, custom motion schemes, production bundle/performance and huge/virtualized lists.
- Rerun after product fixes has not occurred; audit/backlog scope prohibits fixes.

Accessible references are the exact MD3 URLs in initial-inventory/raw/source-access and findings.json, pinned AndroidX source revisions, APG combobox/keyboard-interface, Base UI1.9.0 and WHATWG/WCAG pages. MD3 text-tool JavaScript shell was successfully bypassed by rendering each exact page in Chromium. Full external reference files in source-local/** are local-only and must not be published as issue attachments. Only paraphrased source metadata, URLs and own component evidence are public-safe.


## Final bounded controls and pinned source register

- function-section-option-ref-forwarding: PASS (Chromium156 only; raw/finite-controls.json).
- scrolling-transformed-parent: PASS (Chromium156 only; raw/finite-controls.json).
- actual-native-form-submit: PASS (Chromium156 only; raw/finite-controls.json).

- https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt — curl -fsSL successful HTTPS retrieval; mechanically saved 2026-11-29T00:05:43.851Z. Pinned official AndroidX baseline token reference; not used to override living Expressive menu standard colors.
- https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/OutlinedTextFieldTokens.kt — curl -fsSL successful HTTPS retrieval; mechanically saved 2026-11-29T00:05:44.158Z. Pinned official AndroidX text-field reference; fetched before inventory.

Initial inventory remained unchanged; final SHA256 matches summary.json. Every structured finding attachment path exists. All15 checklist rows and20 actually opened image/contact paths are enumerated.
