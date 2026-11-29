# ButtonSegment UI QA report

Overall: **FAIL**. One confirmed medium-severity / P2 defect: **BS-001**, native hidden is ignored for presentation and navigation. No fixes, baseline updates, Issues, or uploads were made by this reviewer.

Task: independent audit of public ButtonSegment, with representative SegmentedButton integration. The owning root has a separate auditor. Original requirements: ../orchestration/original-user-request.md; execution controls: ../orchestration/agent-brief.md.

Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer: independent subagent /root/qa_button_segment. Product source, tests, implementation documents, baselines, and shared services were not modified. Other auditors' work was left intact.

## UI Invariant Discovery — completed before testing

The immutable [initial inventory](initial-inventory.md) was saved mechanically at **2026-11-29T18:48:35.923Z**. File creation and modification both remain 18:48:35.925Z. SHA-256: 3f6382f019f510a6fe7ef24894f9b7b85da37086e0d4e55deadd72e0cb9697e8. First library UI observation: **2026-11-29T18:52:29.429Z**, recorded before navigating to built Storybook. Inventory revisions were recorded after observation, without changing that file.

Prior exposure: public design/API documentation, types/exports, the server-authored Next route, and shared testing utilities. Documentation's statement that tests cover the contract was seen but not used as an oracle. No library component UI, implementation or test bodies, result images, traces, or test outcomes were examined before discovery.

| Discovery basis | Independent contract and accessible sources |
|---|---|
| Official specification | Exact MD3 overview, specs, guidelines and accessibility URLs rendered successfully in Chromium before discovery. Baseline dimensions, anatomy, icon replacement, keyboard semantics and contrast informed the inventory. Pinned AndroidX revision 009564af4f3f92df06e213711cb5327ceabc4e47 was retrieved over HTTPS. URLs, statuses and access timestamps are in source-access-control.json. |
| Component purpose | Each segment identifies and selects one option in a compact set. Labels, non-color selection cues, hit regions and keyboard activation must remain understandable. |
| Public contract | Native button attributes and refs belong to ButtonSegment, with explicit omissions for selection/form/type ownership. Value, icons, disableRipple, disabled and click cancellation are supported. SegmentedButton owns selection, roving navigation, readOnly and form reset. |
| Spatial relationships | Equal cells share dividers; visual surfaces sit inside 48px hit targets; content remains within its own cell while outer geometry stays fixed. Focus outlines may extend. An undersized parent need not force unsupported wrapping. |
| User interactions | Fresh pointer-first and keyboard-first entry, arrows/Home/End, Tab/Shift+Tab exit, Enter/Space, click veto, disabled fieldsets and first-legend exceptions, native hidden behavior, actual form/reset events, interruption and emulated touch. |
| General UI quality | WCAG 2.2 text/non-text contrast and target size, readable short labels, perceivable focus/selection, native HTML hidden and disabled behavior, responsive composition and browser consistency. |

Anatomy/state/input map, counterexamples, per-invariant decision methods, exceptions and finite scenarios are preserved in initial-inventory.md. All seven categories apply: geometry BS-G1; layout BS-L1; motion BS-M1; visual BS-V1; state BS-S1; interaction BS-I1/BS-I2; integration BS-N1/BS-N2/BS-N3.

Design scope: the official May 2025 Expressive update recommends connected button groups. The library explicitly supplies baseline outlined segmented selection; its separate ButtonGroup supplies the Expressive alternative. Android dp values are adapted to CSS px. Figma nodes were not accessed, and no Figma parity is claimed.

### Inventory amendments and oracle corrections

| Revision / recorded timing | IDs | Observation, independent rationale and affected rerun |
|---|---|---|
| A1/A2 — 2026-11-29T18:53:57.952Z, after observation | BS-V1, BS-L1, BS-M1, BS-N2 | Preserved broad axe failures, initial mobile width mismatch, motion cadence failure, and WebKit final focus on BODY. Declared targeted native/AX, minimal viewport, real-clock/video and focused-opener controls. No thresholds were relaxed. |
| A3 — 2026-11-29T19:04:37.960Z, after observation | BS-V1 | WCAG 1.4.3 exempts inactive controls. Actual fieldset descendants match :disabled and expose disabled radio semantics; first-legend controls remain enabled. Deliberate red/green forced-color controls are diagnostic controls. Explicit active component roots yield zero axe violations in all engines. Broad and intermediate failures remain retained. |
| A4 — same recorded time, after observation | BS-N2 | WebKit's mouse opener never held focus. A focused keyboard opener restores correctly after nested dismissal. The initial unconditional opener expectation was corrected using actual focus logs and native mouse-focus behavior. |
| A5 — same recorded time, after observation | BS-L1 | Original Chromium mobile context had clientWidth 320 and innerWidth 327. Authored fieldset minimum content and enlarged content-box padding overflowed. A fresh minimal consumer has all viewport widths exactly 320 and actual taps work. |
| A6 — same recorded time, after observation | BS-L1 | Deliberately long labels in 240px truncate to ambiguous ellipses. Official guidance requires short labels and suggests an icon fallback. The initial inventory already marked arbitrary-long presentation as a hypothesis; broad readability remains UNVERIFIED, rather than fitting a new acceptance rule. |

## Execution and invariant results

Actual environment: macOS / darwin arm64; Node 26.13.1, npm 11.20.0, Playwright 1.64.1, React 19.3.1, Base UI 1.9.0. Chromium **156.0.8078.4**, Firefox **157.0**, WebKit **27.2**. Firefox used an isolated CFFIXED_USER_HOME under /private/tmp. Browser/loopback operations used authorized escalation. Shared built Storybook 6106, diagnostic Vite 6206, and production Next 3100 were consumed without restarting them.

Diagnostic consumers import the built public package, with immutable v1/v2/v3 module names and explicit version markers. The mobile consumers include viewport metadata and verify actual CSS viewport dimensions. Primary native video recordings had no concurrent screenshot calls.

Commands: asdf exec node reference-probe.mjs; write-inventory.mjs; generate-themes.mjs; audit.mjs; investigate.mjs; final-controls.mjs; hidden-keyboard.mjs; form-control.mjs. Paths are relative to this directory. Frame extraction used the installed Playwright ffmpeg, individual native seeks/crops, and compose-contacts.mjs. Global builds, global suites and baseline updates were not run.

| Invariant / version | Status | Expected versus observed / evidence / limits |
|---|---|---|
| BS-G1 / v1 | PASS | All engines show 40px default visual surfaces, 48px targets, equal cells and 1px outlines. Real clicks at y+1 and bottom−1 activate the owning segment. Actual padding is 12px, gap 8px and icons 18px. Evidence: raw/*-baseline-geometry.json, raw/hidden-keyboard.json, viewed focus/target image. |
| BS-L1 / v1 + A5/A6 | UNVERIFIED | Short labels stay readable and on one row through resize, RTL and a verified 320px consumer. 200% type grows to a 68px target / 60px surface. Long labels in 240px become ambiguous ellipses; that broad usability contract remains unresolved. Evidence: raw/*-stress.json, raw/*-resize.json and mobile controls; images/chromium-stress.png. |
| BS-V1 / v1 + A3 | UNVERIFIED | Light/dark/forest enabled text contrast is 6.05–15.40:1 and outline contrast 4.04–4.19:1. Viewed selection, icon replacement, icon-only identity, focus, selected-disabled state and forced-color images. Actual WebKit forced-color UA substitution is unsupported in the native calibration control. No Figma or baseline parity. |
| BS-S1 / v1 | PASS | Real pointer/Enter/Space inputs respect selection ownership and child preventDefault cancellation. A fixed controlled owner stays unchanged; an updating owner changes. ReadOnly and disabled controls reject changes; per-child disableRipple suppresses ink. Multiple-selection integration toggles independently. Evidence: raw/*-ownership.json and audit-results.json. |
| BS-I1 / v1 | PASS | Fresh pointer-first and keyboard-first contexts have one composite tab stop, exit to sentinels, wrap arrows, skip disabled items and support Home/End. Arrows move focus without selecting; Enter/Space commit. All three engines tested. Native hidden behavior is separately FAIL under BS-I2. |
| BS-I2 / v1 | FAIL | Native type=button, ref/title/data forwarding, disabled fieldsets and first-legend exceptions work. However hidden=true leaves a rendered, hit-testable, accessible and keyboard-selectable segment in all three engines. Evidence: raw/*-hidden-minimal.json, raw/hidden-keyboard.json, images/hidden-contact.png. Finding BS-001. |
| BS-M1 / v1 | UNVERIFIED | Adequate sampled runs keep outer cells fixed, signed neighbor gap zero and labels/checks inside the owning cell. Expressive endpoint overshoot is permitted within that envelope. Initial Chromium select recordings exceed the unchanged 50ms cadence limit (55.2ms and 54ms), so those intervals remain unverified. Warmed select and other runs pass the same contract with actual intermediate poses. Native Chromium frames were viewed; Firefox/WebKit native paint video was not reviewed. |
| BS-N1 / v1 | PASS | Child activation does not submit. Actual FormData and trusted cancelled/normal resets match native radio controls; normal reset restores uncontrolled defaults without onChange. External ownership works. A selected disabled child is excluded from actual submission in all engines. Controlled selection stays application-owned on associated native reset. Evidence: raw/*-forms.json and raw/selected-disabled-controlled-reset.json; selected-disabled image viewed. Full root matrix remains separately owned. |
| BS-N2 / v1 + A4 | PASS | Selection works within Popover inside Dialog, including a reduced-motion run with 0s transitions. Focus returns to an actually focused opener. Inherited RTL mirrors corners and navigation; hidden ancestors and transformed/scroll parents were exercised. No independent overlay audit claimed. Evidence: raw/webkit-nested-focus-control.json, final-controls.json, stress data and viewed nested images. |
| BS-N3 / v1 | PASS | Production Next renders three styled native segments with Week selected before JavaScript in all engines. Hydration allows Day activation without captured page errors. Actual text/x-component response includes ButtonSegment/SegmentedButton client references from a server-authored route. Evidence: raw/*-ssr.json, production-response.html, production-rsc.txt and rsc-metadata.json. |

Spatial contract: actual paired DOMRects were recorded by shared recordMotion and passed through analyzeSpatialConstraints/expectSpatialConstraints. Numerical tolerance was 0.5 CSS px; max rAF gap 50ms; at least 12 paired normal samples and 2 reduced samples. These limits were not changed after failure. No sampled spatial violations or truncated records were found. Normal check widths have 21 distinct poses, or 12 in the standard-motion sample; reduced runs have two endpoint poses. Outer geometry remains fixed while icon/content motion may overshoot within its own cell.

The original normal select has 43 frames and a 55.2ms maximum gap; a fresh small control has 40 frames and a 54ms gap. Both remain inadequate for their unsampled intervals. Normal deselection/reversal have 44/56 frames with 17.5/17.6ms gaps. The warmed control has a 17.8ms gap and 21 actual intermediate poses. Firefox normal/reduced have 79/80 frames with 10/11ms gaps; WebKit 43/43 frames with 22/18ms gaps. Native 25fps Chromium frames establish visible interpolation, not unseen-frame or velocity-preserving guarantees. Metadata: raw/native-frame-metadata.json and raw/native-variant-frame-metadata.json.

### Images actually viewed

- images/chromium-content-native.png
- images/chromium-stress.png
- images/chromium-focus-target.png
- images/chromium-themes.png
- images/original-motion-1.15.png
- images/hidden-contact.png
- images/native-motion-contact.png
- images/cross-browser-contact.png
- images/mobile-contact.png
- images/native-variants-contact.png
- images/selected-disabled-form-control.png

Final compact contact sheets were opened after composition. Their labelled screenshot/frame contents were inspected; separately opened images are listed individually. Contact composition retains captured pixels; native frames use recorded video seeks/crops. Screenshot existence alone was not used as approval.

## Anomalies and investigation beyond assertions

| ID / affected invariant | Observation / user impact | Competing explanations and executed control | Disposition |
|---|---|---|---|
| AN-1 / BS-I2 | Hidden option remains visible, in focus/AX navigation and selectable. | Consumer CSS, stale fixture, UA behavior or component presentation. New minimal v2 module has no segment CSS, verifies its marker, compares a bare hidden button, and reproduces pointer/ArrowRight/Enter behavior in all engines. | Confirmed defect BS-001. Default author display overrides the UA hidden presentation. All affected claims FAIL. |
| AN-2 / BS-V1 | Broad axe reports contrast failures on inactive fieldset labels and deliberate red/green native calibration buttons. | Product contrast defect versus inactive-control exemption and diagnostic fixture. Actual disabled state and AX snapshots confirm the exemption; scoped active controls have zero axe violations. An ancestor exclude did not remove separately included roots, so an explicit root set was used. | Oracle/fixture artifact, with all original and intermediate failures retained. No rules or thresholds weakened. |
| AN-3 / BS-M1 | First Chromium motion collections have 54–55.2ms gaps despite actual intermediate poses. | Recorder timing, browser scheduling or component performance. Real-clock warmed control, paired rectangles and native frame review show interpolation; the first-gap cause is not established. | Recording adequacy anomaly, not a proven performance defect. Original intervals remain UNVERIFIED. Next discriminating check: native profiling correlated with actual input timestamps. |
| AN-4 / BS-N2 | WebKit mouse-opened dialog restores BODY. | Product focus loss versus native mouse-focus policy. The mouse opener never held focus; a focused keyboard opener returns correctly after nested dismissal. | Platform/input exception, evidenced by raw/webkit-nested-focus-control.json. No speculative ButtonSegment finding. |
| AN-5 / BS-L1 | Chromium innerWidth 327 despite a 320px configured viewport and metadata. | Component overflow versus diagnostic layout. Actual overflow rectangles identify authored fieldset/padding; minimal bounded v2 consumer measures exactly 320 in every viewport field and accepts taps. | Fixture artifact. Original failed attempt retained. |
| AN-6 / BS-L1 | Long localized labels are visually ambiguous when truncated into 240px. | Component readability defect versus violating the official short-label recommendation. Source recommends concise labels or icon fallback; no universal arbitrary-long disclosure API is promised. | Broad long-label readability remains UNVERIFIED; no confirmed defect or invented numeric exception. |

Other inspected observations: native button.value is empty although the required custom value is a selection identity. The public type deliberately replaces native value semantics; successful hidden-input FormData supplies those selection values. No independent DOM button.value promise was inferred. Selected-disabled fill/check remain visible while content and border use disabled styling. Primary desktop harness runs captured zero console warnings/errors/page errors. Focus, hit testing, event counts, reset event order/defaultPrevented, native state, FormData, AX state, geometry and colors were examined beyond assertions.

## Component checklist

PASS claims are limited to the executed scope described in each row. Confirmed hidden violations remain FAIL even where other checks pass.

| Category | Status | Invariants / evidence scope / limitations |
|---|---|---|
| Functional correctness | FAIL | BS-S1, BS-I2, BS-N1. Native hidden contract fails; representative owner selection/form outcomes pass. Full root matrix belongs to SegmentedButton audit. |
| Behavioral correctness | FAIL | BS-I2, BS-S1. Hidden segment accepts pointer/arrow/Enter activation in all engines. Child veto and disabled/readOnly behavior pass tested paths. |
| Visual correctness | FAIL | BS-I2, BS-V1. Hidden element visibly rendered. Baseline geometry, focus, icons and colors viewed; no Figma/pixelbaseline parity claim. |
| Motion correctness | UNVERIFIED | BS-M1. Original Chromium select gap55.2ms and first small control54ms exceed unchanged50ms contract; those intervals remain unverified. Warmed select17.8ms and other normal/reduced samples satisfy contract with intermediate poses. Native paint frames viewed in Chromium; Firefox/WebKit have paired rect evidence,not native video review. |
| Layout stability | FAIL | BS-G1, BS-L1, BS-M1, BS-I2. Hidden segment retains a layout cell. Tested adequate motion samples keep outer cells fixed. Oversized arbitrary label readability remains open. |
| Accessibility | FAIL | BS-I2, BS-I1, BS-V1. Hidden option remains in accessible radio list and focus order. Component-scoped active controls axe0 violations in all engines; inactive fieldset contrast failures retained/explained. No screen-reader device session. |
| Keyboard interaction | FAIL | BS-I1, BS-I2. Default pointer-first/keyboard-first entry,Tab/ShiftTab exit,arrows,Home/End,Enter/Space pass all engines. Hidden segment is erroneously keyboard reachable/selectable. |
| Touch interaction | PASS | BS-S1, BS-G1. Narrow claim: actual emulated touch tap changes enabled second segment in Chromium/WebKit at verified320CSSpx viewport. No physical devices; Firefox mobile emulation unsupported; hidden-specific tap not separately claimed. |
| Responsive behavior | UNVERIFIED | BS-L1. Short text,200%type,no-wrap/resize and320px controls exercised. Deliberately long localized text truncates to ambiguous ellipses in240px; official source recommends short labels/icon fallback,so broad long-label usability is unresolved,not confirmed defect. Original mobile327px attempt was fixture overflow. |
| Integration | FAIL | BS-I2, BS-N1, BS-N2. Accepted native hidden integration fails. Native reset/cancellation/external form,disabledfieldset/legend,nested Dialog+Popover and reduced integration otherwise pass tested scopes. No full root audit duplication. |
| Theme compatibility | UNVERIFIED | BS-V1, BS-N2. Light/dark/forest selected and unselected enabled contrast pass all engines;Chromium/Firefox forcedcolors native controls distinguish auto/none. WebKit CSS.supports forced-color-adjust=false and auto/none native colors unchanged;real UA substitution unverified. |
| RTL | PASS | BS-I1, BS-N2. Inherited RTL arrows,disabled skipping,logical outer corners and icon/check ordering checked in all engines. Direction supplied by consumer;no entire localization catalog claim. |
| SSR and hydration | PASS | BS-N3. Production Next route has3styled native segments and selected Week before JS in all engines;hydrated Day click works without captured pageerrors. Narrow assigned component contract. |
| RSC compatibility | PASS | BS-N3. Actual production server-authored route returns text/x-component with SegmentedButton and ButtonSegment client reference records. Interactive child legitimately has use client. No bareNode react-server oracle or server-purity claim. |
| Browser compatibility | FAIL | BS-I2, BS-G1, BS-I1. Chromium156.0.8078.4,Firefox157.0,WebKit27.2 on macOSarm64 actually tested;hidden defect reproduced in all. Not real iOS/Android/Windows/Linux rendering. |

Full artifact mappings for every row are in summary.json. NOT APPLICABLE subscopes: independent child defaultChecked/defaultValue/reset ownership; polymorphic render/as/component paths; child submit/reset type and child form/name props (all intentionally omitted). Owner form integration was tested. ButtonSegment owns no portal, open/close surface or continuous carrier animation. Connected Expressive button geometry belongs to the separate ButtonGroup.

## Findings and handoff

**BS-001 — medium / P2 / confirmed bug: ButtonSegment ignores the native hidden attribute and keeps hidden options visible and selectable.**

Reproduction: render the three-segment minimal consumer in controls.html, with hidden on the middle child. It remains drawn and receives pointer clicks. Focus the first segment, press ArrowRight then Enter: hidden-b receives focus and becomes checked. The accessible radio list includes Hidden. A bare hidden button alongside it has display:none and no box.

Expected: the accepted native hidden attribute removes the segment from rendering, layout, hit testing and keyboard/AX navigation. Actual: all three engines keep a nonzero 48px target and active option. Root cause: author display:inline-flex (blockified to flex in the grid) overrides the normal UA hidden rule without a preserving hidden style. Full issue-ready description, source URLs, acceptance criteria and regression recommendations are in findings.json. Primary visual evidence: images/hidden-contact.png. Raw evidence: raw/*-hidden-minimal.json and raw/hidden-keyboard.json.

No fix identity exists in this audit; independent re-verification is pending a future implementation change. Do not infer resolution from this report or the green scoped axe scans.

Existing-test audit: segmented-button.browser.spec.ts covers endpoint dimensions/styles, selection, keyboard paths, veto, form reset, theme/ripple and a Storybook flow. It lacks native hidden versus a bare control, disabled-fieldset first-legend comparison, fresh pointer-before-keyboard exit, shared intermediate spatial/cadence checks and this three-engine execution evidence. Endpoint CSS checks cannot establish trajectories. Add requirement IDs and meaningful regressions in the implementation phase; the audit did not alter tests or the specification registry.

Accessible reference details are in source-access-control.json. The WHATWG hidden/button/fieldset living standard (updated 27 November 2026) and WCAG 2.2 contrast/target-size explanations were also consulted through web tools. Full downloaded source bodies under source-local/ are **local only; do not publish**. Exact reference URLs and sanitized metadata may be published. Figma parity and canonical Linux pixelbaseline comparison are outside claims.

Baseline candidates: none generated. Human image/diff signoff: UNVERIFIED / not performed. No agent baseline approval was submitted. Remaining limits include the initial motion cadence intervals, Firefox/WebKit native paint video review, WebKit forced-color substitution, arbitrary-long label disclosure, physical devices/AT and untested operating systems. All own browsers/contexts were closed; shared services remain untouched. Final report written at 2026-11-29T19:07:48.875Z.

Exact additional accessible standard references (web content read on 2026-11-29):

- [Native button type and disabled semantics; living standard updated 27 November 2026.](https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element)
- [Disabled fieldset and first-legend exception; living standard updated 27 November 2026.](https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element)
- [Native hidden presentation; living standard updated 27 November 2026.](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [WCAG 2.2 minimum target size rationale and exceptions.](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [WCAG 1.4.3 contrast and inactive-control exemption.](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
