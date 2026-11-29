# Slider independent UI QA report

Task: audit/backlog only for public Slider. Reviewer: /root/qa_slider. Worktree HEAD 7d51532e4ab8785c9ccca063079a47de7272f435.

## UI Invariant Discovery

Initial v1 is preserved verbatim in [initial-inventory.md](initial-inventory.md), saved mechanically at 2026-11-28T23:10:47.654Z before the first library UI check (raw/discovery-timing.json). It records all six source bases, anatomy/state/input map, counterexamples, all seven invariant categories, 18 invariants and predeclared spatial tolerances/scenarios. Exact rendered official MD3 article sources and pinned AndroidX revision were accessible. Public documentation included verification/video claims; that exposure is disclosed and not used as test evidence.

## Inventory amendments

| Revision/time | IDs | Discovery timing / reason | Contract/source / reruns |
| --- | --- | --- | --- |
| v2 / 2026-11-28T23:20:39.653Z | SL-03, SL-18 | After observation: ordinary WebKit Tab skipped native bare range and all buttons; Alt+Tab visited both bare and Slider. | Apple Safari 27 keyboard article https://support.apple.com/en-ie/guide/safari/cpsh003/27.0/mac/27 supports Option-Tab to visit additional controls. Native-platform exception, no weakened value/key oracle. Preserve original failed rows; rerun WebKit actual Alt+Tab entry/exit/range handoff. |
| v2 / 2026-11-28T23:20:39.653Z | SL-19 geometry/visual/layout | Discovered after viewing touch/stress screenshots: pill can cover built-in visible label at low value. | New derived UI rationale: ordinary short built-in component label must remain readable while value label is shown; value pills must not paint over its text at min/low values. MD3 accessibility article requires corresponding adjacent text/accessible label; public API supports visible label + auto/on pill together. It does not prescribe implementation spacing, so protect readability rather than invent a fixed separation. Exception: persistent range-pills may overlap each other per public on contract; this does not permit obscuring built-in label. Actual text/pill DOM rectangles plus viewed images and built Storybook/production fixture comparison; confirm visible text occlusion to FAIL, overlapping empty boxes alone insufficient. Rerun min/20/50 in all3 and built Storybook/Next. |

SL-19 planned bounds: no painted text/pill intersection under standard short Volume label, default XS size, ordinary visible-overflow parent, auto on focus/press, min0 and low20. Tolerance0.5 CSSpx as v1; no exact vertical spacing mandated. It applies to Visual correctness, Layout stability, Responsive behavior and Accessibility visual-label usability.

Execution/results and anomaly dispositions will be appended after affected checks.

## Additional amendments and oracle decisions

- v3, 2026-11-28T23:28:41.603Z, after observation: SL-11 transient-exclusivity interpretation challenged. The public contract explicitly retains a closing pill until reverse animation completes; one active/open pill and active text legibility protect the selection task. Forward and reverse[75,80] controls in all3 show active75/80 painted above the departing pill. The original box overlap evidence and preliminary suspicion remain in raw/investigation-results.json and raw/final-controls.json; no defect is confirmed from overlap alone. No assertion threshold was changed.
- v3, 2026-11-28T23:28:41.603Z, after observation: SL-19 mandatory caption nonocclusion is retained as UNVERIFIED after the legitimate counterexample of a temporary feedback overlay retaining the native accessible name. Actual text occlusion is an observation and supports a low improvement proposal; it does not by itself prove a specification violation.
- v3, 2026-11-28T23:28:41.603Z, after observation: SL-20 interaction/state efficiency hypothesis added: avoiding duplicated consumer work for the same accepted emulated-touch value would be useful. No unique-per-move cardinality is explicitly promised. Raw pointermove/touchmove duplicates were reproduced with controlled and uncontrolled consumers; no current pass/fail requirement was invented.
- Apple Safari27 article was successfully read in real Chromium (HTTP200,6,515body characters, Option-Tab guidance,2026-11-28T23:21:54.833Z) after the web reader returned429. Exact URL and local article metadata are in raw/final-controls.json; web-tool failure is not source unavailability.

## Execution and invariant results

Inventory v1 plus preserved v2/v3 amendments used. First component UI check: **2026-11-28T23:12:53.134Z**. Browser versions: Chromium156.0.8078.4, Firefox157.0, WebKit27.2; macOS arm64, Playwright1.64.1, Node26.13.1. Firefox launches used the documented isolated CFFIXED_USER_HOME path; real user browser data was untouched. Parent-owned built services6106/6206/3100 were reused. No global build/test/formatter/baseline command ran. No product source/test/docs edits.

Commands: asdf exec node scripts/read-sources.mjs, first-look.mjs, audit-core.mjs, audit-motion.mjs, audit-rest.mjs, investigate.mjs, final-controls.mjs, api-controls.mjs, cross-motion.mjs, native-video-frames{,-cross}.mjs and last-evidence.mjs (all paths in this directory). Browser outputs and retained failures live in raw/*-command.log. Diagnostic harness-v3.tsx typechecked against the actual built public API with no casts; generated themes.ts uses satisfies Theme. No browser/page console errors were recorded in core or production hydration scopes.

Retained diagnostic failures: v1 standalone typecheck rejected CSS declarations and JSON-widened Theme typing; fixed in immutable v2 with local CSS declaration and generated satisfies Theme module, then v3 bare-native control. This was diagnostic typing, not a product defect. Immutable markers slider-v1/v2/v3 and actual props were checked on fresh module URLs. The initial WebKit ordinary-Tab failures in raw/core-results.json remain; bare native controls were also skipped, Apple source explains native Option-Tab, and corrected entry/exit/range keys in raw/last-evidence.json pass. A guessed dist/components/slider/index.js path did not exist; actual dist/slider.js and node/slider.js were inspected instead. A Storybook URL arg attempt did not show a pill (image preserved); it does not establish caption occlusion. The production and minimal-consumer controls do.

| Invariant / inventory | Status | Observed scope and adequacy |
| --- | --- | --- |
| SL-01 | PASS | Defaults0/midpoint/[0,100], bounds, decimals, range ordering/separation and finite invalid config rejection; core/API controls. |
| SL-02 | PASS | Updating/frozen controlled values, uncontrolled persistence and false/preventDefault veto retained expected accepted values; canceled changes produced no commits. Native-fieldset proposal wrongly accepted is separately SL-06 FAIL; raw callbacks preserve detail. |
| SL-03 | PASS | Actual entry/exit and step/shift/Page/Home/End, range separation; WebKit Option-Tab amendment matches native control. |
| SL-04 | PASS | Real mouse jump/drag closest position; Chromium emulated touch direct70→20 and no incidental page scroll. No claim for physical devices. |
| SL-05 | PASS | Explicit disabled prop blocks pointer changes/events, native input disabled and form omitted; effective fieldset path is SL-06 FAIL. |
| SL-06 | FAIL | Outside disabled-fieldset first legend, native :disabled=true and FormData omission coexist with pointer30→80+change/commit; all3. Dynamic disabling also fails. First-legend/explicit-disabled/bare controls support attribution. |
| SL-07 | PASS | All five resting size/target dimensions matched official table all3; viewed images and size measurements. Focus/pressed2px shape observed. |
| SL-08 | UNVERIFIED | Sampled horizontal active/inactive gaps stayed≥6px during normal/reduced drag/label motion, centered/range fills viewed. Endpoint/corner exhaustive per-size/axis matrix was not independently completed. |
| SL-09 | UNVERIFIED | 120px/320px controls remain reachable and values survived resize. Long formatter/mark overflow is explicit stress/consumer constraint; caption overlay policy unresolved (SL-19). |
| SL-10 | PASS | Viewed light/dark/forced-colors/focus/disabled; native forced system colors and outlines recorded, end anchor and pill text contrast exceed3 and4.5 respectively for sampled scheme. No disabled contrast or Figma claim. |
| SL-11 | PASS | Off/on/auto lifecycle, focused values and single settled active range pill checked. Forward/reverse handoff temporarily retains outgoing pill; active text is visibly on top/readable, so boxes overlapping did not prove a defect. See A03 qualification. |
| SL-12 | UNVERIFIED | Horizontal XS real-clock open/close/interruption normal/reduced and live preference toggle passed tested scopes; vertical/multi-size/full theme matrix not executed. |
| SL-13 | UNVERIFIED | All sampled horizontal paired target/root/center/gap/scale/track envelope constraints passed without truncation or cadence breach; native frames viewed. Initial vertical-side hypothesis remains unresolved/unexecuted. |
| SL-14 | PASS | Native accessible names/value/orientation, external aria-labelledby and refs checked; static axe0 all3; root hidden matches bare hidden div. Polymorphic render tests N/A because API rejects composition. |
| SL-15 | PASS | Five sizes and M/XL inset placement viewed, sparse marks33 deduplicated and do not alter10-step snapping;1001 mark bound and over-limit rejection SSR tested. Other allowed icon sizes not separately drawn. |
| SL-16 | PASS | Input in nested Dialog remained usable on resize320; transformed scrolling control selected80; inherited RTL and scoped generated themes exercised. Dialog own focus restoration not signed off. |
| SL-17 | PASS | Production server HTML/native25 and hydration40→41 without console errors; streamed35; client directive preserved with server-compatible wrappers. Full global pack/bundler checks not run. |
| SL-18 | FAIL | Three actual browser engines exercised; same fieldset defect affects all. Native WebKit keyboard policy was isolated and rerun successfully. |
| SL-19 v2 | UNVERIFIED | Actual production/minimal caption occlusion confirmed; mandatory nonocclusion intention is not independently established after legitimate temporary-overlay counterexample. Low improvement proposal, no visual-defect assertion. |
| SL-20 v3 | UNVERIFIED | After-observation efficiency hypothesis: one notification per accepted touch value is desirable. Duplicate raw events reproduced controlled/uncontrolled, but unique cardinality is not explicitly promised. Low proposal only. |

### Motion and spatial evidence

Real-clock recordings arm before actual pointer input; shared recordMotion and analyzeSpatialConstraints run on paired actual bounding rectangles. Centers are computed from those measured rectangles, not from transforms.0.5px tolerance, minimum8 paired samples, max50ms rAF gap were predeclared. No normal-motion position interpolation is required for direct pointer values; label and handle feedback did provide actual intermediate geometry. Label center coupling,6–12px handle-facing gap, bounded0–48×44pill, target/root containment and≥6px track clearance passed all sampled tested horizontal frames. Reduced motion settled immediately, and toggling preference mid-open produced scale1/no native animation, then hid on release. No subframe certainty or full all-size/vertical claim.

| Run | Frames | Distinct intermediate label poses | Max rAF gap | Violations | Truncated | Spatial sampling adequate |
| --- | --- | --- | --- | --- | --- | --- |
| expressive-no-preference | 118 | 10 | 43.7ms | 0 | false | true |
| expressive-reduce | 117 | 0 | 46.0ms | 0 | false | true |
| standard-no-preference | 117 | 15 | 41.8ms | 0 | false | true |
| standard-reduce | 118 | 0 | 41.4ms | 0 | false | true |
| firefox-no-preference | 152 | 19 | 14.0ms | 0 | false | true |
| firefox-reduce | 151 | 0 | 11.0ms | 0 | false | true |
| webkit-no-preference | 75 | 10 | 25.0ms | 0 | false | true |
| webkit-reduce | 76 | 0 | 26.0ms | 0 | false | true |

Native WebM videos are retained in raw/videos. Decoded frame metadata: raw/native-video-frame-metadata{,-cross}.json. Actually viewed native contact sheets show growth, closing, re-opening and direct track movement; videos sample native paints at their recorded cadence and do not capture every display frame. The sampled records had no gap above the declared50ms limit. Rounded-fill/occlusion were also checked in actual screenshots, including current-label stacking, rather than inferred from rectangles.

## Anomalies and investigation beyond assertions

**A01 / SL-06: confirmed defect, FAIL (SLIDER-F01, high/P1).** Disabled-fieldset track click changes30→80 while native input matches :disabled and the bare range stays30; change+commit callbacks run. Dynamic60→20 reproduction all3. Competing explanations were first-legend exemption, explicit disabled-only API scope, fixture/native distinction and pointer interaction bypass. First-legend and explicit-disabled positives, bare control and native FormData/Tab exclusion resolve attribution: native fieldset is genuinely disabled but the visible pointer path bypasses it. Image: images/fieldset-pointer-proof.png; raw/core-results.json, final-controls.json, last-evidence.json. Exact mechanism beyond effective-disabled omission is not established. No fix/re-verification performed.

**A02 / SL-03: intended platform behavior, not Slider defect.** Plain Tab in WebKit selected BODY for bare range/buttons and Slider alike; focused native and Slider arrow input worked. Actual Alt+Tab traverses bare range→before→Slider→after; Alt+Shift+Tab exits correctly. Apple Safari27 guidance supports native Option-Tab variation. Initial failed rows retained, corrected checks executed.

**A03 / SL-11: intended finite outgoing retention in tested handoff, active-value legibility PASS.** Forward and reverse near-range handoffs temporarily show both geometries. This initially looked like a one-label contract violation. Crucial discriminator: reverse from80→75 and inspect native paint, not BCR alone. Active75 remains fully readable above the outgoing80 in Chromium/Firefox/WebKit; forward active80 likewise. At settle only the active pill remains; reduced motion immediately hides the old pill. Public reverse-close lifecycle supports outgoing presence; no source requires instant removal of departing pixels while the active value is clear. Raw/final-controls.json and viewed images/*-active-lower-value-occluded.png (filename records initial suspicion, not final verdict) and settled control preserve evidence. No active-text occlusion defect is established.

**A04 / SL-19: unconfirmed mandatory nonocclusion intention, UNVERIFIED; low proposal SLIDER-P01.** Auto pill at0 partially paints over built-in Volume caption; production Next and minimal consumer corroborate. A temporary popup may legitimately cover descriptive text while preserving the native name/current value. Source does not decide this placement policy. Expected readability rationale and actual occlusion are retained, but no visual-defect FAIL is forced. Suggested design review: preserve caption without weakening feedback.

**A05 / SL-09: documented consumer-content boundary, tested controls usable.** Long custom formatter and crowded long mark text create horizontal overflow: scrollWidth374 at320 and622 at600; narrow label wraps, and pill may overlap it. Custom marks are decorative and docs warn against crowding. Existing public API does not promise automatic collision avoidance or a portal from a clipping parent. Values/inputs remained accessible and unchanged by resizing. No separate defect assigned from deliberate long-content/overflow-hidden stress. Ordinary caption policy remains A04. Actual browser text-only enlargement was not tested; CSS zoom2 preserved tested layout without x-overflow at1000.

**A06 / SL-20: efficiency/API proposal, UNVERIFIED cardinality contract (SLIDER-P02, low/P3).** Each actual Chromium emulated touch move invokes pointermove and touchmove change callbacks for the same accepted value. Reproduced controlled/uncontrolled; final values and one release commit correct. Competing explanation is intended native-event notification versus redundant accepted-value work. No explicit cardinality guarantee was found, so this is a proposal, not a confirmed functional defect. Retain raw/rest-results.json and investigation-results.json; physical touch not claimed.

**A07: diagnostic artifact disposition.** v1 typing, guessed build path and ineffective Storybook arg attempt are preserved above; they were not used to infer product failure or pass. No stale-harness attempt was observed.

**A08 / SL-16 integration limitation.** Nested Dialog value30→71 and resize320 were usable. A focus sample450ms after pressing Close still named dialog-close; entry/exit completion and Dialog restoration contract were not independently audited here. It cannot establish a Slider focus defect or a Dialog PASS. Integration input claim is limited accordingly.

## Component checklist

| Category | Status | Evidence / invariant scope / limitations |
| --- | --- | --- |
| Functional correctness | FAIL | [raw/core-results.json](raw/core-results.json), [raw/api-boundaries.json](raw/api-boundaries.json), [raw/last-evidence.json](raw/last-evidence.json); SL-06 disabled-fieldset pointer defect. Defaults, clamping/sorting, step/separation, controlled/veto/prevent, native form ownership and bounded marks passed tested cases. |
| Behavioral correctness | FAIL | [raw/core-results.json](raw/core-results.json), [raw/final-controls.json](raw/final-controls.json), [raw/investigation-results.json](raw/investigation-results.json); SL-06 pointer bypass; normal focus, cancellation, repeats and active-value stacking exercised. Touch cardinality is an open proposal. |
| Visual correctness | UNVERIFIED | [images/chromium-visuals-light.png](images/chromium-visuals-light.png), [images/chromium-visuals-dark.png](images/chromium-visuals-dark.png), [images/next-minimum-label-occlusion.png](images/next-minimum-label-occlusion.png); Five-size/scalar/range/icon/centered/disabled references actually viewed all3. SL-19 temporary caption overlap policy unresolved; no Figma or baseline parity claim. |
| Motion correctness | UNVERIFIED | [raw/motion-summary.json](raw/motion-summary.json), [raw/cross-motion-summary.json](raw/cross-motion-summary.json), [images/native-motion-contact.png](images/native-motion-contact.png), [images/native-motion-contact-cross.png](images/native-motion-contact-cross.png); Horizontal XS normal/reduced geometry and actual poses passed all3; standard scheme also Chromium. Vertical/per-size normal trajectories and standard scheme Firefox/WebKit not exhaustively run. |
| Layout stability | UNVERIFIED | [raw/motion-summary.json](raw/motion-summary.json), [raw/cross-motion-summary.json](raw/cross-motion-summary.json), [raw/rest-results.json](raw/rest-results.json); Paired target/root/sibling/gap relationships passed sampled horizontal motion; resizing retained values. Caption-overlap intent unresolved; custom-long content overflow recorded. |
| Accessibility | FAIL | [raw/chromium-axe.json](raw/chromium-axe.json), [raw/firefox-axe.json](raw/firefox-axe.json), [raw/webkit-axe.json](raw/webkit-axe.json), [raw/final-controls.json](raw/final-controls.json); Static axe0 violations and manual native names/values/orientation/field disabled traversal passed. Pointer changes despite native disabled semantics violate SL-06. No screen reader or physical touch AT. |
| Keyboard interaction | PASS | [raw/core-results.json](raw/core-results.json), [raw/rest-results.json](raw/rest-results.json), [raw/final-controls.json](raw/final-controls.json), [raw/last-evidence.json](raw/last-evidence.json); Tested scalar/range step/large/Home/End/separation, entry/exit, fresh pointer-first and keyboard-first, RTL/vertical. WebKit uses sourced native Option-Tab policy; original ordinary-Tab failures retained. |
| Touch interaction | PASS | [raw/rest-results.json](raw/rest-results.json), [raw/investigation-results.json](raw/investigation-results.json), [images/touch-390.png](images/touch-390.png); Chromium emulated touch tap/drag70→20, no page scroll, one release commit; physical devices/AT and other-engine touch drags unexecuted. Duplicate notifications retained as proposal. |
| Responsive behavior | UNVERIFIED | [raw/rest-results.json](raw/rest-results.json), [images/stress-320.png](images/stress-320.png), [images/css-zoom-200.png](images/css-zoom-200.png), [images/dialog-320.png](images/dialog-320.png); 320/600/1000px,120px parent and open dialog resize exercised. Long formatter/mark text overflows as recorded; actual browser text-only enlargement unverified (CSS zoom200% control only). |
| Integration | FAIL | [raw/core-results.json](raw/core-results.json), [raw/rest-results.json](raw/rest-results.json), [raw/last-evidence.json](raw/last-evidence.json); Native fieldset defect. External forms/range entries, transformed scrolling parent, nested Dialog input and scoped direction/theme exercised; no independent Dialog signoff. |
| Theme compatibility | PASS | [images/chromium-visuals-light.png](images/chromium-visuals-light.png), [images/chromium-visuals-dark.png](images/chromium-visuals-dark.png), [images/chromium-visuals-forced-colors.png](images/chromium-visuals-forced-colors.png), [raw/rest-results.json](raw/rest-results.json), [raw/core-results.json](raw/core-results.json); Tested generated6750a4 light/dark and actual forced-colors system palette/outline; standard/expressive scoped themes. No arbitrary brand-palette or real OS high-contrast claim. |
| RTL | PASS | [raw/core-results.json](raw/core-results.json), [images/rtl-vertical.png](images/rtl-vertical.png); Inherited horizontal RTL pointer/key reversal all3 and viewed logical layout; vertical RTL pictured. Vertical RTL intermediate label-side contract remains outside this narrow PASS. |
| SSR and hydration | PASS | [raw/next-sliders-server.html](raw/next-sliders-server.html), [raw/rest-results.json](raw/rest-results.json), [images/next-nojs.png](images/next-nojs.png); Production /sliders server HTML with JS disabled has named native25/geometry; hydrated Volume changes40→41 without console errors (Chromium). |
| RSC compatibility | PASS | [raw/api-boundaries.json](raw/api-boundaries.json), [raw/last-evidence.json](raw/last-evidence.json); Production server composition and /streaming35 worked; distributed Slider preserves use client while node/root/theme wrappers do not promote client boundary. Narrow built-artifact evidence, no complete global package rebuild. |
| Browser compatibility | FAIL | [raw/core-results.json](raw/core-results.json), [raw/cross-motion-summary.json](raw/cross-motion-summary.json), [raw/last-evidence.json](raw/last-evidence.json); Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2 on macOS arm64; native fieldset violation reproduced all3. Engine/device/version coverage limited to these actual runs. |

## Findings and handoff

Overall **FAIL** due SLIDER-F01: native disabled-fieldset pointer changes. Two explicitly proposed low improvements are recorded separately. findings.json has complete English reproduction, expected/actual, source, evidence, severity/priority, acceptance and regression fields. No issue/upload was posted by this subagent; parent consolidates and publishes evidence. No baseline candidate generated or approved; human baseline signoff is NOT APPLICABLE to this audit (no changed baseline), not an agent approval. No fixes were made; independent post-fix rerun must retain this inventory and repeat fieldset positives/negatives plus affected pointer/touch/form/visual states.

Methodology/test gaps:

- Existing Slider browser tests check disabled prop but do not compare fieldset-effective disabled pointer behavior with bare native controls/dynamic toggling/first-legend exception.
- Existing keyboard tests usually start from input.focus(), which misses actual Tab entry and platform-native keyboard policy; independent ordinary WebKit Tab failures required bare-native and Option-Tab controls.
- Existing motion tests pause/finish native animations and sample known playheads; they lack the independent real-clock paired-rectangle cadence/native-frame trajectory checks used here.
- Slider has no seed registry IDs in docs/testing/ui-requirements.json; new reusable regressions need local SL IDs promoted by implementation owner.
- Axe and green final-value checks do not resolve caption/value-pill paint readability or duplicate consumer work. Do not turn overlapping boxes alone into visual defects.

Remaining UNVERIFIED:

- SL-19 caption-overlay intention; proposed readability improvement, not confirmed defect.
- SL-20 desired callback cardinality for overlapping native pointer/touch streams; proposal only.
- Vertical and all-size intermediate label/handle trajectories, standard-motion Firefox/WebKit and all themes/sizes/axes cross-product.
- Physical touch/keyboard devices, screen readers/touch AT, real Safari/iOS and Linux baseline equality.
- Actual browser text-only200% enlargement; CSS zoom200% is only a layout control.
- Figma node inspection/pixel parity, exhaustive locales/custom JSX/CSS and performance benchmarking.
- Independent post-fix re-verification: no implementation was changed and no fix exists in this audit.

## Images actually viewed and accessible references

All listed images were opened with tools.view_image; native contact sheets were generated by seeking retained actual WebM, not by reconstructing CSS poses.

- [storybook-playground.png](images/storybook-playground.png)
- [harness-basic-initial.png](images/harness-basic-initial.png)
- [chromium-visuals-light.png](images/chromium-visuals-light.png)
- [chromium-visuals-dark.png](images/chromium-visuals-dark.png)
- [chromium-visuals-forced-colors.png](images/chromium-visuals-forced-colors.png)
- [chromium-fieldset-disabled.png](images/chromium-fieldset-disabled.png)
- [motion-expressive-no-preference-opening.png](images/motion-expressive-no-preference-opening.png)
- [motion-expressive-no-preference-closing.png](images/motion-expressive-no-preference-closing.png)
- [motion-standard-no-preference-opening.png](images/motion-standard-no-preference-opening.png)
- [range-focus-switch-30ms.png](images/range-focus-switch-30ms.png)
- [firefox-visuals-light.png](images/firefox-visuals-light.png)
- [webkit-visuals-light.png](images/webkit-visuals-light.png)
- [native-motion-contact.png](images/native-motion-contact.png)
- [chromium-auto-range-overlap.png](images/chromium-auto-range-overlap.png)
- [stress-320.png](images/stress-320.png)
- [dialog-320.png](images/dialog-320.png)
- [touch-390.png](images/touch-390.png)
- [next-nojs.png](images/next-nojs.png)
- [css-zoom-200.png](images/css-zoom-200.png)
- [chromium-active-lower-value-occluded.png](images/chromium-active-lower-value-occluded.png)
- [chromium-active-lower-settled.png](images/chromium-active-lower-settled.png)
- [firefox-active-lower-value-occluded.png](images/firefox-active-lower-value-occluded.png)
- [webkit-active-lower-value-occluded.png](images/webkit-active-lower-value-occluded.png)
- [storybook-minimum-label-occlusion.png](images/storybook-minimum-label-occlusion.png)
- [next-minimum-label-occlusion.png](images/next-minimum-label-occlusion.png)
- [native-motion-contact-cross.png](images/native-motion-contact-cross.png)
- [firefox-motion-no-preference-opening.png](images/firefox-motion-no-preference-opening.png)
- [webkit-motion-no-preference-opening.png](images/webkit-motion-no-preference-opening.png)
- [fieldset-pointer-proof.png](images/fieldset-pointer-proof.png)
- [rtl-vertical.png](images/rtl-vertical.png)
- [motion-expressive-reduce-opening.png](images/motion-expressive-reduce-opening.png)
- [motion-expressive-reduce-closing.png](images/motion-expressive-reduce-closing.png)
- [motion-standard-reduce-opening.png](images/motion-standard-reduce-opening.png)
- [motion-standard-reduce-closing.png](images/motion-standard-reduce-closing.png)
- [firefox-motion-reduce-opening.png](images/firefox-motion-reduce-opening.png)
- [webkit-motion-reduce-opening.png](images/webkit-motion-reduce-opening.png)

Accessible sources: official MD3 rendered Slider overview/specs/guidelines/accessibility,2026-11-28 (living May2025 Expressive update); pinned AndroidX SliderTokens v2_3_5 and Slider.kt at009564af4f3f92df06e213711cb5327ceabc4e47 via HTTPS200; public docs/types at audit HEAD; W3C APG Slider and HTML native-disabled standard via web; Apple Safari27 keyboard article via actual Chromium HTTP200. Exact URLs/access metadata in initial-inventory.md and raw/source-access.json/final-controls.json. No Figma parity claimed.

Report mechanically finalized: 2026-11-28T23:28:41.603Z.

Additional images actually viewed after report generation: images/firefox-fieldset-disabled.png and images/webkit-fieldset-disabled.png. Total38images.

## Bounded original-owner follow-up discovery v4 — 2026-11-29T00:11:20.594Z

Exposure before testing: parent reported native reset issues in Radio/RadioGroup/Checkbox and a documented remount workaround in Switch. These are leads only; no Slider reset outcome is inferred. Parent also requested a root/inherited-font200% control to narrow the prior CSSzoom-only limitation. No new Slider UI observation has been made for this follow-up. Initial inventory remains immutable.

**SL-21 / integration + state + interaction / native uncontrolled form reset.** Preconditions: built public Slider scalar defaultValue30 and range[20,80], supported name, native form; equivalent bare input[type=range] controls; no controlled Slider expectation or application-owned reset state mutation. Public Slider docs at HEAD7d51532, docs/components/slider.md lines99–101 explicitly require remounting uncontrolled Sliders to restore defaultValue and add no internal reset policy. HTML native form reset defines the bare-input comparator; it does not silently expand the component promise. Plan: three real engines, initial→real pointer/keyboard edits→actual reset-button click→settled snapshot→edit→native form.reset()→settled snapshot→documented remount. Record native value/defaultValue/value attribute, ARIA, value pill, handle/track geometry, FormData, reset/input/change/callback logs. Expected explicit contract: no fabricated onChange/commit or native input/change from reset; bare controls restore defaults; Slider reset restoration is a documented unsupported capability, not automatically a regression. Any native/UI/ARIA disagreement is recorded and classified against this exclusion, rather than claimed from another component. No default-restoration PASS unless actually observed or the remount workaround executed. Numeric value tolerance1e-8; settled geometry0.5px.

**SL-22 / layout + visual + integration / root and inherited font enlargement control.** Small fresh consumer with default ThemeProvider and a public Slider short caption/value pill at50, equivalent inherited plain label plus native range, inherited ordinary text and a default UA button. Baseline root font100%, then html font-size200% while preserving component CSS, then root100% and parent inherited font200%. Measure actual html/parent/caption/value/mark/plain/native-label/default-button font-size and line-height; text bounds, pill/handle/track/root and adjacent-control geometry, page overflow and live keyboard operability. Derived acceptance: a root-rem consumer whose normal computed font is the expected baseline should grow root-relative text by2 within0.5CSSpx, without truncating the current value or making the control unusable; inherited-only font growth may legitimately leave rem-relative MD typography unchanged, just as px-native UA controls may not follow inherited sizing. Supported fixed physical track/handle sizes need not double. No assumption that CSS font manipulation equals a real browser text-only setting. Actual method named in evidence; true browser text-only preference remains UNVERIFIED. Caption-overlay intent remains SL-19 proposal; overlap or font inheritance differences alone do not create a defect. View resulting images before visual conclusions.

Sources: public Slider API/design docs at audit HEAD; static typography helper uses rem fallback/token contract (consulted as public-style implementation context, not observed correctness oracle); HTML standard resetting form section https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form; WCAG22 resize-text rationale https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html. Font control complements the existing actual CSSzoom2 run.

## Bounded follow-up results v4 — 2026-11-29T00:15:39.694Z

Discovery saved **2026-11-29T00:11:20.594Z**, first follow-up library UI observation **2026-11-29T00:13:05.070Z**; see raw/followup-discovery.json. Original inventory, prior observations, open caption-overlay proposal and existing disabled-fieldset FAIL are unchanged. Commands: scripts/followup-controls.mjs through asdf exec with real local browser escalation; followup-v1.tsx typechecked against built public API with no casts. Three-engine bounded matrix only; no product/test/baseline/global build edits.

### SL-21 native uncontrolled form reset

**PASS for state consistency, no fabricated reset input/change/Slider callbacks, native comparator and documented remount workaround. Automatic restoration is NOT APPLICABLE to the current explicit contract, and is recorded as a low documented missing-feature proposal SLIDER-P03.** Public docs lines99–101 explicitly require remount for uncontrolled restoration; controlled values remain consumer-owned. This differs materially from the parent leads: no native/UI/ARIA disagreement reproduced in Slider.

All3 engines: initial scalar30/range[20,80]; real pointer edits80/[35,90]; native reset button leaves native value/defaultValue, ARIA, pill, handle/track and FormData at80/[35,90]. Second edits65/[30,75]; actual native form.reset() again leaves65/[30,75]. Bare ranges restore30/[20,80] under both methods. Input defaultValue and value attribute follow the Slider selection, e.g30→80, while bare scalar defaultValue stays30. Native reset therefore does not restore the original Slider prop, consistent with the documented exclusion. Remount returns scalar30/range[20,80] across every state/geometry/form representation. Per reset, logs add exactly one native reset event and no native input/change or Slider change/commit callbacks. No controlled-value reset requirement was imposed.

Native pointer percent-to-value mapping varies: the bare upper control reached95 in Firefox/WebKit during the first edit, and WebKit bare upper remained80 during the second75%-coordinate click. Those actual values are preserved; they are not equivalent-track-coordinate oracles. Changed scalar/lower bare controls and the first changed upper control all restored the same defaults, so the native-reset comparison remains adequate. No native Slider stale-state defect is inferred. Actual data and per-phase consistency/event analysis: [native-form-reset-control.json](raw/native-form-reset-control.json). Viewed all3 reset images.

### SL-22 measured text enlargement

**PASS for the measured CSS root/inherited-font controls in Chromium156.0.8078.4, Firefox157.0 and WebKit27.2. Actual browser text-only resize setting remains UNVERIFIED.** The method changes html font-size from100% to200%, then returns root100% and sets only the parent font-size200%; it does not claim to activate a browser text-only preference. No component typography override is applied.

| Browser | Baseline caption/value/marks | CSS root200% caption/value/marks | Parent-only200% caption/value/marks | Inherited bare native caption | Default UA button baseline→root200% | Root200% real key |
| --- | --- | --- | --- | --- | --- | --- |
| chromium 156.0.8078.4 | 14px/14px/12px | 28px/28px/24px | 14px/14px/12px | 16px→32px | 13.3333px→13.3333px | 50→55 |
| firefox 157.0 | 14px/14px/12px | 28px/28px/24px | 14px/14px/12px | 16px→32px | 13.3281px→13.3281px | 50→55 |
| webkit 27.2 | 14px/14px/12px | 28px/28px/24px | 14px/14px/12px | 16px→32px | 11px→11px | 50→55 |

Root font16→32px caused actual Slider caption/value14→28px and marks12→24px. The visible value pill grew to fit its enlarged text, track/handle physical sizes remained usable, no tested page x-overflow or value-text clipping was observed, and ArrowRight changed native/ARIA/pill50→55. Parent-only font16→32px enlarged inherited ordinary text and bare native captions, while root-relative Slider type stayed14/12px and default UA button text remained its platform-defined13.33px (Chromium/Firefox) or11px (WebKit). That expected unit/inheritance difference is not a defect. Viewed baseline/root200/parent200 Chromium images and root200/parent200 Firefox/WebKit images. The prior caption-overlay question is unaffected and remains only a proposal. Actual computed font/line-height/text rectangles, control bounds, overflow and keyboard evidence: [text-enlargement-control.json](raw/text-enlargement-control.json).

### Follow-up checklist delta and anomaly disposition

- Functional/behavior/integration overall FAIL still comes from the existing disabled-fieldset pointer defect, not from reset. Native reset/default restoration is a documented missing feature; consistency and documented workaround checks PASS in their executed scopes.
- Visual/layout/responsive rows remain UNVERIFIED for their earlier broader limits. Their enlargement evidence is now stronger than the prior CSSzoom-only control; actual browser text-only setting is still explicitly UNVERIFIED.
- No new confirmed defect. Existing confirmed count1, proposal count3, total findings4. Low SLIDER-P03 may be consolidated by the parent with other explicitly documented uncontrolled-reset capability gaps; it must not be described as native/UI stale state.
- Reset/source competing explanations were native default restoration, application-owned state, no internal reset policy and stale native/UI state. Actual phase snapshots reject stale-state attribution and demonstrate the explicit exclusion. Font competing explanations were rem scaling versus inherited-font scaling versus browser setting; computed sizes distinguish them. No assertion was weakened and no baseline was approved.

Additional images actually viewed:

- [chromium-native-reset-button.png](images/chromium-native-reset-button.png)
- [chromium-font-baseline.png](images/chromium-font-baseline.png)
- [chromium-font-root200.png](images/chromium-font-root200.png)
- [chromium-font-parent200.png](images/chromium-font-parent200.png)
- [firefox-native-reset-button.png](images/firefox-native-reset-button.png)
- [webkit-native-reset-button.png](images/webkit-native-reset-button.png)
- [firefox-font-root200.png](images/firefox-font-root200.png)
- [webkit-font-root200.png](images/webkit-font-root200.png)
- [firefox-font-parent200.png](images/firefox-font-parent200.png)
- [webkit-font-parent200.png](images/webkit-font-parent200.png)

Accessible supplementary references: HTML Living Standard form reset section (last updated2026-11-27) and W3C WCAG22 Understanding1.4.4 resize-text article, read on follow-up. The W3C rationale supports enlargement without loss of function but this bounded CSS method is not asserted as a complete WCAG conformance test. Initial inventory remains immutable.
