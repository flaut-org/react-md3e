# UI QA report — Radio

Task / original requirements: comprehensive independent catalog audit and actionable backlog, original full request in ../orchestration/original-user-request.md. Public Radio only; RadioGroup has separate independent owner. No source/test/baseline changes, no Issues or approvals from this agent.
Component purpose / public contract: a group-owned real radio form control with explicit selection, restrictions, label/native form and 48px target contract. See immutable discovery.
Commit / worktree: 7d51532e4ab8785c9ccca063079a47de7272f435, /Users/abriginets/react-md3e. All diagnostics isolated here; no product edits.
Reviewer: /root/qa_radio, independent agent. Report completed 2026-11-28T23:46:10.622Z.

## UI Invariant Discovery — saved before testing

Initial inventory version: [initial-inventory.md](initial-inventory.md), v1 saved 2026-11-28T23:32:12.547Z; SHA256 4bc8ba0db559eb120133bb703a9f89f6e6c9c8a120dafd80eaa3f49446094f8b. First library check began mechanically 2026-11-28T23:35:16.158Z. Initial inventory preserved unchanged. Official reference consultation preceded library UI. The six discovery bases, anatomy/state/input map, counterexamples, exceptions, exact references/revisions/access, predeclared tolerances, all invariant fields and finite boundary matrix are retained in that file.

Prior exposure: public component design document incidentally includes implementer coverage prose; recorded before library checks, never treated as success evidence. No existing Radio test results/images/traces read before discovery. Parent supplied cross-owner leads after saved discovery; each hypothesis independently tested here.

| Invariant category | IDs (all applicable) |
| --- | --- |
| geometry | R01,R07 |
| layout | R01,R07,R08 |
| motion | R07,R07b |
| visual | R01,R06 |
| state | R02,R03,R04 |
| interaction | R03,R05,R11 |
| integration | R04,R08,R09,R10,R11 |

Initial sources actually accessed: official four exact MD3 Radio pages (overview/specs/guidelines/accessibility) rendered HTTP200 in Chromium, metadata sources/md3-access.json; pinned AndroidX 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e RadioButtonTokens.kt v0_117 HTTP200; Android Developer RadioButton guidance; W3C APG Radio and WCAG1.4.11; WHATWG native disabled/form and later exact hidden chapter; public Radio/RadioGroup types/docs, README/architecture/AGENTS/QA workflow/template/utilities/agent config. No Figma access/parity. See initial inventory exact URLs. Official measurements were additionally scrolled into view and actually viewed in sources/md3-measurements-viewed.png.

### Inventory amendments (initial retained)

| Timing / revision | IDs | Trigger / source / changes | Preserved evidence / rerun |
| --- | --- | --- | --- |
| After discovery, before library checks (recorded pre-execution-report-template-v1.md) | R07b | Newly consulted docs/motion.md explicitly disables finite transitions under reduce. Added Radio dot finite fade check; not a universal prohibition on opacity. Parent lead exposure recorded. | Normal/reduced real-clock sampling and actual native video performed. |
| After discovery, before hidden check | R11 | Accepted native span props and ordinary hidden semantics support meaningful equivalent bare span/input presentation controls. Parent lead was hypothesis only. | All three actual root boxes and selection; default styling only. Exact WHATWG hidden text later supports same unchanged oracle. |
| Source inspection after inventory | R07 | Dot is pseudo-element. Actual paired utility geometry covers root/ring/ripple-parent/neighbor, supplemented by per-rAF dot opacity and viewed native frames. Do not mislabel computed pseudo geometry as actual DOM rectangles. | No invented pseudo bounding samples; limits retained. |
| After motion observation; formal applicability correction saved 2026-11-28T23:46:33.319Z before v3 reanalysis | R07 ripple containment in reduced | Original analysis reports zero paired samples because optional ripple surface is display:none under reduce. No ripple is intended by public reduced/disable-ink policy. Requiring a rendered optional ripple is wrong; its containment rule is NOT APPLICABLE in reduce. Root/ring/neighbor rules unchanged. | Original raw/motion-analysis-v1.json inadequate absent-rule result retained; raw/reduced-spatial-v3.json reruns same recording with only absent optional rule omitted; same 0.5px/100ms/2-sample thresholds. Dot fade defect remains FAIL. |
| After keyboard observation | R05 WebKit destination | Native control confirms macOS WebKit skips ordinary buttons. Correct oracle is exit group with native-equivalent destination, not force after-button focus. ReadOnly reentry rule still checked-item and still FAIL. | Original two failed assertions retained in results-v1; native-control Tab outcome retained targeted-v1. |

## Execution and invariant results

Browsers: Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2 on macOS arm64. Firefox used documented isolated CFFIXED_USER_HOME only for browser subprocess. Node 26.13.1 via asdf exec. Desktop 1000×900, compact 320×900 and resized 900×600, production 1100×900; emulated touch 320×740 with actual CSS viewport 320 verified. Light material/expressive and dark forest/standard plus forced-colors, RTL and 200% root text.

Commands / outcomes: read-sources.mjs and pinned source curl succeed. run-v1.mts completes 101 recorded checks across all three, preserving 17 initial failed rows (15 confirmed-violation rows +2 WebKit wrong-destination assertions; no blanket green-suite claim). targeted-v1.mts and final-controls-v1.mts complete bounded native reset/fieldset/tab/reduced opacity/actual submit controls. Motion geometry/videos saved by motion-integration-v1.mts; it then fails at axe because browser.newPage was used (retained raw/motion-integration-v1-failure.txt). integration-v2.mts fixes context and completes/saves remaining checks, then exits 1 only on shadowed console.log after the evidence write (retained raw/integration-v2-terminal-failure.txt). analyze-motion-v1.mts and reduced-spatial-v3.mts process actual recorder rectangles successfully. evidence-v1.mjs captures settled issue states. No global builds/test suites/formatters/baseline commands run.

| Invariant / version | Result | Expected versus observed, evidence and scope |
| --- | --- | --- |
| R01 / v1 | PASS | Root 48×48, ring 20×20, pseudo dot 10×10 and 4px-inset 40px state layer all three; near 1px target-edge clicks select correctly. Normal/theme/narrow actual geometry sampled. results-v1 + targeted-v1. No pixel/Figma parity. |
| R02 / v1 | FAIL | Uncontrolled ordinary/controlled frozen/cancelled/null/externally-updated states PASS in exercised input; native Event log and one selection verified. Reset desynchronizes UI/native/submitted value (RADIO003); fieldset model changes while native-disabled (RADIO001). |
| R03 / v1 | FAIL | Explicit per-radio/group disabled/readOnly preserve selection/callback prevention, touch readOnly PASS. Native fieldset effective restriction does not propagate to visible control (RADIO001); first legend/reenable controls PASS. |
| R04 / v1 | FAIL | Required group/per-radio, enabled one-value FormData, selected-disabled omission, external form, root/input refs, for-label actual activation PASS all three. Uncontrolled reset UI/native mismatch persists 350ms and actual submission a while UI b (RADIO003). Native reset a PASS. |
| R05 / v1 + WebKit oracle correction | FAIL | Fresh entry/pointer-first exit, arrow disabled skip/Space nonclearing, explicit RTL selection PASS exercised scope. ReadOnly-item reentry incorrectly returns unchecked ro(RADIO004); disabled fieldset Tab/keyboard leakage(RADIO001). WebKit ordinary-button skipping intended native behavior, original failures retained. |
| R06 / v1 | PASS | Viewed normal/error/disabled/readOnly/focus/inkless, light/dark/forced-colors cues. Enabled ring contrast 6.04–6.08 light and 7.20–11.36 dark vs surface. Disabled 0.38 documented source confirmed; raw canvas disabled contrast is not alpha-composited and explicitly not used (inactive exception). Error aria-invalid/help and inkless 3px focus / no ink verified. |
| R07 / v1 + applicability clarification | PASS | Normal 64 paired samples /1026.2ms, max gap 44ms; reduced 63 /1012.8ms, max gap 40.8ms; untruncated, all rendered-target rules 0 violations/adequate. Actual ring/root/neighbor rectangles stable; dot opacity native intermediate frames viewed; press/release, both selections and rapid reversal settle. No subframe guarantee or direct pseudo-element DOM bounding record. |
| R07b / pre-test amendment | FAIL | Reduce retains 150ms pseudo opacity transition and7/13/10 actual intermediate samples across Chromium/Firefox/WebKit. Native reduced frames 24–37 confirm fade/reversal. Geometry stability does not excuse policy failure (RADIO005). |
| R08 / v1 | PASS |180px hidden parent,320px viewport,200% typography and localized RTL wrap preserve 48px target/no horizontal document overflow all three; resize keeps b selected. Native hidden prop evaluated separately R11. Nested Dialog/Popover choices usable and retained after nested dismissal Chromium. |
| R09 / v1 | FAIL | Baseline axe 0 violations all three; explicit/wrapping/for/referenced labels and correct native hidden-input distinction observed; explicit ARIA prehydration names present. Reset exposed checked mismatches native form value and disabled fieldset surface wrongly available; physical screenreader UNVERIFIED. |
| R10 / v1 | UNVERIFIED | Narrow SSR/hydration scope PASS: production HTTP 200; noJS named selected server radio 48/ring 20; hydrated second-choice selects without hydration/pageerror. Built public Radio implementation retains use-client directive and static CSS. Full RSC streaming/package/server graph independent verification not executed. |
| R11 / before-check amendment | FAIL | All three hidden=true default root display:flex 48×48 still selectable/callback; bare hidden span/input no box. RADIO002. No claim hidden forms should omit values. |

Spatial evidence: actual paired root, ring, ripple-parent and neighbor rectangles were recorded through real-clock motion. Initial anchors use the predeclared 0.5px tolerance, at least two samples per rule, and 100ms maximum rAF gap. Normal motion has 64 samples per rule (1026.2ms), maximum gap 44ms. Reduced motion has 63 samples per rendered rule (1012.8ms), maximum gap 40.8ms. Both recordings are untruncated with no sampled spatial violations. The original reduced report retains zero coverage for its absent optional ripple; amendment-v3.json was saved before the formal v3 affected reanalysis, which marks that rule NOT APPLICABLE and keeps the eight rendered-target constraints unchanged.

Native 25fps videos were decoded without cadence synthesis into 70 normal and 64 reduced frames. Both contact sheets were actually viewed, including normal frames 29–40 and reduced frames 26–39 showing real intermediate opacity and reversal. Recorder rAF and native paint were examined; no clock fixture was used. Dot containment uses viewed masks and the fixed 10px pseudo-element presentation within the recorded 20px ring; no direct pseudo-element DOM bounding record is claimed. Native frames and rAF samples cannot establish subframe continuity. Reduced-motion geometry stability does not excuse the finite dot-fade violation.

## Anomalies and investigation beyond assertions

- A01 / R03,R04,R05,R09: Native disabled fieldset selection conflicts with input/ARIA state. Competing explanations included label forwarding, the legitimate first-legend exception, and reading input.disabled rather than effective :disabled. All three engines reproduced pointer and keyboard callbacks, native :disabled and FormData omission, and actual Tab entry. Bare descendants stay inert, first-legend controls and reenabled fieldsets work. Confirmed RADIO-001; FAIL.
- A02 / R11: The hidden attribute forwards but the root stays visible. There is no consumer root display override or autonomous visibility contract. Equivalent bare span/input controls have no boxes. Actual icon hit and selection reproduce in all three engines. Confirmed RADIO-002; FAIL. The fixture deliberately leaves explanatory label text visible; the finding concerns the rendered icon and direct hit target.
- A03 / R02,R04,R09: The initial reset observation could have been asynchronous batching. After 350ms, native Alpha is checked while UI/ARIA still shows Bravo; native reset controls succeed. A real submit sends Alpha in all three engines. Reset need not fire input/change callbacks. Confirmed RADIO-003; FAIL.
- A04 / R05: Read-only items may legitimately be focusable. That exception does not change the documented checked-item entry rule after leaving a nonempty group. Actual Tab/Shift+Tab reentry returns the unchecked read-only item in all three engines. Confirmed RADIO-004; FAIL. No common mechanism with List is inferred.
- A05 / R07b: Computed transition duration alone might not establish animation. Actual intermediate pseudo opacity in all three engines and native reduced-motion video confirm the fade. The exact project policy disables finite transitions. Confirmed RADIO-005; FAIL; no universal WCAG ban on opacity is asserted.
- A06 / R05: WebKit skips the after-group native button. A native radio comparison also skips the button for a following textbox. This is intended platform behavior under the current keyboard setting. The two original wrong-destination failures remain preserved; the corrected scope verifies leaving the group. Read-only reentry still fails.
- A07 / R07: The reduced-motion ripple containment rule had zero paired samples because the optional ripple surface is display:none. Requiring its existence is an invalid applicability assumption. Original inadequate result retained; formal amendment-v3.json was saved before affected v3 reanalysis with unchanged thresholds and rendered root/ring/neighbor constraints. The dot fade failure remains independent.
- A08 / diagnostic artifacts: axe required an explicit browser context, so the remaining integration tail reran with one. The integration tail later failed only its final console logging after all evidence had been saved. Both failures remain recorded. Bundled ffmpeg lacked fps/tile filters; extraction retained native frames without synthetic cadence and sharp composed the contact sheets. These are tool artifacts, not product failures or a green test run.
- A09 / R10: The production 404 is the deliberate /missing-avatar.png fixture request. URL-tagged CSP errors belong to the later official m3.material.io consultation. No Radio exception or hydration error was observed.
- Initial blank/font-loaded/title-settling native video frames precede the armed motion contract. No global page-load stability PASS is claimed. Normal selection can show two partially faded dots while ARIA has one checked choice; that is the permitted normal opacity transition. The production hydrated screenshot captures that transition, while state verification uses the actual checked channels.

## Component checklist

| Category | Status | Invariant/anomaly IDs / evidence / limits |
| --- | --- | --- |
| Functional correctness | FAIL | R02/R03/R04: ordinary controlled/cancelled/null/required/native submission PASS; reset and fieldset FAIL. Evidence: raw/results-v1.json, raw/targeted-v1.json, raw/final-controls-v1.json |
| Behavioral correctness | FAIL | R03/R05: restrictions/rapid input checked; native fieldset interaction and readOnly reentry violate contract. Evidence: raw/results-v1.json, raw/targeted-v1.json |
| Visual correctness | FAIL | R01/R06 normal sampled anatomy and theme state cues PASS; hidden remains visible and reset shows wrong choice. Figma parity UNVERIFIED. Evidence: images/baseline-light.png, images/baseline-dark-forest-standard.png, images/hidden-native-comparison.png, images/reset-submits-alpha.png |
| Motion correctness | FAIL | R07 normal native intermediate fade/spatial envelope PASS; reduced finite dot fade FAIL(R07b). Cross-engine detailed native video not executed. Evidence: raw/motion-analysis-v1.json, raw/reduced-spatial-v3.json, raw/targeted-v1.json, images/native-normal-contact.png, images/native-reduced-contact.png |
| Layout stability | PASS | R01/R07/R08: actual root/ring/neighbor paired rectangles stable with 0.5px tolerance, no violations, normal 64/reduced 63 frames. Absent reduced ink rule N/A. No subframe certainty. Evidence: raw/motion-analysis-v1.json, raw/reduced-spatial-v3.json, images/layout-rtl-320-200pct-settled-dark.png |
| Accessibility | FAIL | R06/R09 names/role/error/focus/solid enabled contrast/manual forced-colors plus axe PASS in exercised baseline; reset ARIA/native mismatch and disabled-fieldset semantics FAIL. Physical AT UNVERIFIED. Evidence: raw/axe-chromium.json, raw/axe-firefox.json, raw/axe-webkit.json, raw/targeted-v1.json, images/forced-colors-focus-settled.png |
| Keyboard interaction | FAIL | R05: fresh pointer/keyboard entry, arrows/Space, RTL exercised all three. ReadOnly reentry and fieldset traversal FAIL. WebKit native button-skipping two original assertions invalid (preserved). Evidence: raw/results-v1.json, raw/targeted-v1.json, raw/final-controls-v1.json |
| Touch interaction | PASS | Chromium emulated touch 320px actual innerWidth/clientWidth: enabled b selects once, readOnly remains unchecked. Physical devices and extended native-fieldset touch combinations UNVERIFIED. Evidence: raw/integration-v2.json, images/touch-320.png |
| Responsive behavior | PASS | R08 finite 320/900px viewport,180px parent,200% font, localized wrapping and resize preserve 48px target/value all three. No general arbitrary consumer layout claim. Evidence: raw/results-v1.json, images/layout-rtl-320-200pct-settled-dark.png |
| Integration | FAIL | R04/R08 constrained/hidden parent and nested Dialog/Popover actual selection/dismissal PASS; native fieldset/reset/hidden-root integration FAIL. Evidence: raw/results-v1.json, raw/final-controls-v1.json, raw/integration-v2.json, images/nested-dialog-popover.png |
| Theme compatibility | PASS | R06: light material/expressive, dark forest/standard and forced-colors state/focus visually examined. Enabled solid ring contrast>=6.04 light,>=7.20 dark. Disabled contrast deliberately not judged (inactive exception). Evidence: images/baseline-light.png, images/baseline-dark-forest-standard.png, raw/final-controls-v1.json, images/forced-colors-focus-settled.png |
| RTL | PASS | Explicit RTL row ArrowRight selects/focuses b all three, localized constrained text has stable 48px target; label content authored in fixture. Evidence: raw/final-controls-v1.json, raw/results-v1.json, images/layout-rtl-320-200pct-settled-dark.png |
| SSR and hydration | PASS | R10: production HTTP200/no-JS explicit named selected server radio 48px/ring 20px and hydrated second-choice interaction; no hydration/pageerror. Avatar404 separately attributed. This is route-specific. Evidence: raw/selection-controls-server.html, raw/integration-v2.json, images/production-nojs.png, images/production-hydrated.png |
| RSC compatibility | UNVERIFIED | Production server-page→client Radio composition and preserved built use-client entry inspected. Independent streaming and complete package/server graph validation not rerun in this owner scope; no claim Radio is passive server component. Evidence: raw/selection-controls-server.html, raw/integration-v2.json |
| Browser compatibility | FAIL | All three actual installed engines completed finite core/form/keyboard/layout matrix. Five confirmed findings reproduce all three. Detailed motion/native-video, touch, forced-colors and production SSR visual checks Chromium only; no physical Safari/iOS claim. Evidence: raw/results-v1.json, raw/targeted-v1.json, raw/final-controls-v1.json |

## Findings and handoff

### RADIO-001: Radio remains interactive inside a native disabled fieldset

Severity high; priority P1; bug; confirmed. Invariants R-03, R-04, R-05, R-09.

A disabled native fieldset disables Radio hidden inputs and excludes their values from FormData, but its visible Radio spans remain focusable and accept pointer/keyboard selection. Selecting Bravo changes aria-checked and calls the group callback, while equivalent native descendants remain inert. First-legend exceptions and reenabled fieldsets behave normally.

Reproduction: Open harness-v2.html?case=fieldset; both fieldsets initially disabled. Click ordinary descendant fieldset Bravo or Tab into the library descendant group and use ArrowDown/Space. Compare checked state/callbacks and native :disabled/FormData with bare native radios; activate the first-legend group as exception control.

Expected: Ordinary descendant Radio controls inherit effective native disabled behavior: no selection/callback/Tab stop, while the first legend remains usable. Form exclusion and visible interaction agree.

Actual: All three engines select disabled-fieldset Bravo, emit one native click Event callback, and expose aria-checked=true. Hidden inputs match :disabled and remain omitted from FormData; bare native descendant Bravo stays unchecked. Actual Tab traversal reaches fieldset-a.

Root cause: Exact repair point unknown. Effective native disabled state reaches the hidden input but not the visible custom activation/focus surface.

Evidence: images/fieldset-disabled-settled.png, images/fieldset-disabled-pointer.png, raw/results-v1.json, raw/targeted-v1.json, harness-v2.tsx.

Fix/re-verification: not performed; audit-only. Suggested acceptance/regressions are in findings.json.

### RADIO-002: Radio ignores the accepted native hidden prop and stays selectable

Severity medium; priority P2; API inconsistency; confirmed. Invariants R-11, R-08, R-09.

RadioProps accepts native span hidden. With no consumer display override, the forwarded hidden root still renders48×48 and accepts selection. Equivalent bare hidden span and input have no bounding box.

Reproduction: Open harness-v2.html?case=hidden. Inspect the hidden Radio root and bare hidden span/input. Click the visible hidden Radio icon and observe its selected state and callback.

Expected: A Radio with hidden=true follows ordinary native hidden presentation: no rendered control or pointer/keyboard target until revealed. This does not require excluding any already selected native hidden value from form submission.

Actual: All three engines retain hidden=true on a displayed flex root48×48; direct pointer activation selects it and emits callback. Bare span and bare input bounding boxes are null.

Root cause: The library selection-control display rule overrides the browser hidden display rule. The attribute itself is forwarded.

Evidence: images/hidden-native-comparison.png, raw/results-v1.json, harness-v1.tsx.

Fix/re-verification: not performed; audit-only. Suggested acceptance/regressions are in findings.json.

### RADIO-003: Uncontrolled Radio form reset leaves the displayed choice different from the submitted value

Severity high; priority P1; bug; confirmed. Invariants R-02, R-04, R-09.

After selecting Bravo and resetting an uncontrolled RadioGroup form, native hidden inputs reset to Alpha but Radio still exposes and displays Bravo selected. The discrepancy persists 350ms and a real submit sends Alpha. A bare native radio reset control restores Alpha correctly.

Reproduction: Open harness-v2.html?case=forms; form-choice defaults to Alpha. Select form-choice Bravo and Required Bravo. Activate Reset; wait350ms. Select Required Bravo to satisfy validation, then Submit.

Expected: Uncontrolled reset restores default choice Alpha consistently across visible dot, aria-checked, hidden native checked state and submitted value. Controlled reset remains consumer-owned. No fabricated change callback is required by native reset semantics.

Actual: All three engines retain form-choice Bravo aria-checked=true and Alpha=false, while native Alpha checked=true. Real submitted entry is ["form-choice","a"]. Native reset comparison passes.

Root cause: Unknown exact repair point. Native form reset changes hidden inputs while group-owned checked presentation retains its prior value.

Evidence: images/reset-submits-alpha.png, raw/targeted-v1.json, raw/final-controls-v1.json, harness-v2.tsx.

Fix/re-verification: not performed; audit-only. Suggested acceptance/regressions are in findings.json.

### RADIO-004: Radio keyboard reentry focuses an unselected read-only choice instead of the checked choice

Severity medium; priority P2; accessibility; confirmed. Invariants R-05.

In a group with checked Bravo and an unselected readOnly option after it, ArrowDown focuses the readOnly option without changing checked state as intended. After Tab out and Shift+Tab back in, the unselected readOnly option remains the group entry rather than checked Bravo. This contradicts the documented selected-item entry rule.

Reproduction: Open harness-v2.html?case=baseline. Click Primary Bravo, then ArrowDown (skips disabled and focuses read-only choice). Press Tab to exit and Shift+Tab to reenter.

Expected: Read-only choice does not change selection; reentering a nonempty radio group via Tab/Shift+Tab focuses its checked item Bravo, as documented. Allow readOnly to be focusable within the group without changing this entry rule.

Actual: All three engines reenter primary-ro (unchecked) while primary-b remains checked. Chromium/Firefox exit to the after button; WebKit exits to the next group under its native button-skipping setting, then returns to the same unchecked readOnly item.

Root cause: Unknown. The last focused unselected readOnly radio remains the roving entry after focus leaves the group.

Evidence: images/readonly-keyboard-reentry-settled.png, raw/targeted-v1.json, harness-v2.tsx.

Fix/re-verification: not performed; audit-only. Suggested acceptance/regressions are in findings.json.

### RADIO-005: Radio selected-dot fade remains animated under prefers-reduced-motion

Severity low; priority P3; specification deviation; confirmed. Invariants R-07b, R-07.

With reduced motion active, the Radio selected-dot ::after still has a150ms opacity transition and observed intermediate opacity in Chromium, Firefox and WebKit. The project motion contract explicitly disables finite transitions. This finding concerns that stated adaptation, not a universal accessibility prohibition on opacity.

Reproduction: Emulate prefers-reduced-motion: reduce before loading harness-v2.html?case=baseline. Select Primary Bravo. Observe per-rAF dot opacity and compare normal/reduced native frames.

Expected: Reduced-motion Radio dot selection changes immediately with finite transition disabled, while normal motion retains the intended effect and checked/focus behavior.

Actual: All three retain opacity0.15s CSS transition with actual opacity strictly between0 and1 after selection. Independent samples count7/13/10 intermediate frames respectively; native reduced contact sheet also shows the fade. Root/ring geometry remains stable.

Root cause: SelectionIndicator [data-indicator=radio]::after transition has higher selector specificity than the generic reduced-motion ::after override.

Evidence: raw/targeted-v1.json, images/native-reduced-contact.png, images/native-normal-contact.png, videos/motion-reduce.webm, raw/motion-reduce.json.

Fix/re-verification: not performed; audit-only. Suggested acceptance/regressions are in findings.json.


## Images actually opened with vision tooling

- sources/md3-specs.png
- sources/md3-measurements-viewed.png
- images/baseline-light.png
- images/baseline-dark-forest-standard.png
- images/layout-rtl-320-200pct.png
- images/fieldset-disabled-pointer.png
- images/hidden-native-comparison.png
- images/native-normal-contact.png
- images/native-reduced-contact.png
- images/nested-dialog-popover.png
- images/forced-colors-focus.png
- images/reset-submits-alpha.png
- images/storybook-playground.png
- images/production-nojs.png
- images/forced-colors-focus-settled.png
- images/layout-rtl-320-200pct-settled-dark.png
- images/touch-320.png
- images/production-hydrated.png
- images/disable-ripple-focus.png
- images/readonly-keyboard-reentry.png

Additional settled finding images were actually viewed at 2026-11-28T23:47:44.072Z:

- images/fieldset-disabled-settled.png
- images/readonly-keyboard-reentry-settled.png

No other captured images are implied viewed. Native contact-sheet review covers all composed frames in order; individual decoded frame files were not all opened separately.

## Existing-test audit / methodology gaps

- Public Radio behavior tests cover two happy-path/restriction cases but omit native uncontrolled reset state-versus-FormData, native fieldset inheritance/first-legend controls, native hidden presentation, readOnly actual exit/reentry, and pseudo-element reduced-motion interpolation.
- A shared recorder cannot directly sample pseudo-element bounding rectangles; ring/root actual rectangles plus native frames and per-rAF pseudo opacity are needed; computed transform alone is insufficient.
- Spatial utility coverage must distinguish intentionally absent optional ink from missing required geometry. Original reduced report is inadequate for its absent-ink rule; documented applicability correction reanalyzes only rendered targets with unchanged thresholds.
- macOS WebKit native sequential keyboard policy skips ordinary buttons; compare equivalent native controls and assert leaving the group, not a platform-invariant after-button destination.
- Diagnostic tooling failures are retained: axe requires explicit browser.newContext; final logging variable shadowed console after evidence was saved; bundled Playwright ffmpeg lacks fps/tile filters, so native extraction plus sharp contact composition used. No product failures inferred from these.

## Unverified scope and signoff

- Figma parity: no Figma nodes accessed.
- Physical touch devices, real assistive technology and physical Safari/iOS.
- Detailed Firefox/WebKit native motion video and screenshots; their core geometry/behavior/forms plus reduced pseudo samples were executed.
- Full independent RSC streaming/package graph validation and root build/lint/type/test suites, which were prohibited for concurrent owner audit.
- Cross-product performance/tree shaking: development Vite root import is not an oracle. No performance defect or PASS claimed.
- Fixes and post-fix independent re-verification; audit-only task makes no component changes.
- New/changed visual baselines and human signoff: no candidate generated or approval given.

Unsupported APIs are NOT APPLICABLE: standalone Radio checked/defaultChecked/onChange, polymorphic render/as/nativeButton, autonomous overlay lifecycle, and carrier animations. Public types do not promise these APIs; no missing-feature issue was invented.

Baseline candidates: NOT APPLICABLE (none generated). Human image/baseline signoff: UNVERIFIED; no agent approval was given.

Overall FAIL due to five confirmed findings. The parent consolidates shared fieldset, hidden, and SelectionIndicator reduced-motion problems and the RadioGroup state/focus overlap using the independent owners. Evidence does not imply catalog-wide affected components. No fixes or post-fix re-verification were performed because the user requested audit and backlog only.
