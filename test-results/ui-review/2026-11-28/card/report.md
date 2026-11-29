# UI QA report — Card root

Task / original requirements: independent full-catalog QA, audit/backlog only. Card root assigned; each public part has a separate auditor. Original request: [original-user-request.md](../orchestration/original-user-request.md). No component, tests, thresholds or baselines changed; no Issues or approvals submitted.
Component purpose and contract: passive container for one subject, composed on Surface; three Material variants, native structural roots/ref/props, theme corners and controlled dragged appearance. Direct enabled CardActionArea surface-state integration is included; part internals are outside this independent owner audit.
Commit/worktree: /Users/abriginets/react-md3e at7d51532e4ab8785c9ccca063079a47de7272f435. Concurrent orchestrator Issue-template changes were present; only card diagnostics were written here. Reviewer: /root/qa_card independent session.

## UI Invariant Discovery — complete before testing

Initial inventory v1: [initial-inventory.md](initial-inventory.md), saved **2026-11-29T00:15:08.899Z**. First library UI check: **2026-11-29T00:19:08.503Z**. All six bases, seven categories, anatomy/state/input map, legitimate counterexamples, twelve falsifiable invariants, tolerances, finite scenarios and spatial envelopes were saved before observation. The initial is preserved unchanged. Template was copied before first UI check.

Prior exposure: required public/design docs contain implementation/verification descriptions; these were treated as proposed promises, never proof. No Card tests/source/results/images/traces were read before the inventory. After discovery and before checks, parent disclosed a related Surface native-hidden defect; CAR-03 already existed. Own Card native comparisons establish current evidence. Parent's related Fab press finding arrived after own pointer-first Card reproduction. No blind claim beyond the preserved discovery ordering.

Official specification: exact Card [specs](https://m3.material.io/components/cards/specs), [guidelines](https://m3.material.io/components/cards/guidelines), [accessibility](https://m3.material.io/components/cards/accessibility) rendered in Chromium with HTTP200; access times/headings/revisions in source-access.json. The text web tool returned a JavaScript shell, which was not treated as blocked access. Pinned Filled/Elevated v0_210 and Outlined v0_192 tokens at89d9aa6a5b9fc6e4847002be42f3c6891b091c9e were independently fetched HTTP200. Shape/role/elevation expectations are independent of current outputs. No Figma access or parity claim. Full reference text is local-only in source-local/ and must not be published.

Purpose/public/spatial/input/general bases and every invariant's criteria/exceptions/evidence mapping are in the preserved inventory. No default drag gesture, internal scroll area, selected state, automatic title, function-component render API or container-transform transition is promised. Static root translation is NOT APPLICABLE; finite surface-shadow transitions remain applicable. Card native onClick forwarding does not invent a keyboard button requirement.

### Inventory amendments

- **v1.1, 2026-11-29T00:21:11.096Z**, after observation; CAR-04, CAR-07, CAR-08, CAR-09, CAR-05: Preserve first run. Correct diagnostic JSON output overflow (418px document), set Card child text explicitly32px to exercise actual200% enlargement because Surface typography sets16px, use readable high-contrast native forced-color control, wait for overlay dismissal completion rather than immediate focus snapshot. Focus/press state failures require fresh real Tab and pointer-first checks; Shift alone was inadequate to establish focus-visible on Firefox/WebKit. No product criterion relaxed. 
- **v1.2, 2026-11-29T00:24:49.072Z**, after observation; CAR-10: Original no-JavaScript streaming visibility wait timed out on React hidden streamed boundary. React streaming requires inline script to reveal Suspense replacement; without hydration does not mean without JavaScript. Preserve timeout and discriminate shared native/server siblings against Card; static production /surfaces no-JS SSR already passes. Verify JS-enabled streaming, raw streamed HTML presence and pure Card graph instead. 
- **v1.3, 2026-11-29T00:28:12.131Z**, after image review; CAR-06: Native video clock zero is not precisely aligned with Date.now since newPage, especially Firefox. Preserve v1 contact and index; labels indicating offsets from hover were approximate and must not be interpreted as actual event timestamps. Revised native-frame contact labels use exact video seek time, include visible entry/exit intermediate poses, without changing the0.5px/100ms geometry contract. Real-clock rAF records remain separate paired evidence. No exact cross-stream event/frame timestamp correlation or subframe trajectory claim.
- **v1.4, 2026-11-29T00:30:19.752Z**, after v2 image review; CAR-06: FF fast input-seek (-ss before -i) extracted temporally inconsistent frames. Sequential output seeking (-i before -ss) yields stable chronological control; preserve v1/v2 contacts and source frames. v3 contact uses output-seek frames and video-time labels. Native-source and DOM-rectangle cadence criteria unchanged. Exact native frame/event correlation remains approximate; all geometry is separately real-clock paired rAF data.

All original failed attempts remain in raw-results.json, the runner scripts, native contacts/indexes v1/v2 and the notes below. No product threshold was relaxed;0.5 CSSpx/100ms cadence and state contract stayed unchanged.

## Execution and invariant results

Environment: macOS arm64; Node26.13.1/asdf; Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0 (isolated CFFIXED_USER_HOME), WebKit27.2; built public package at7d51532e4ab8785c9ccca063079a47de7272f435. Firefox uses only its own /private/tmp/react-md3e-qa-firefox-card app-data location. Built Storybook6106, diagnostic public-package Vite6206 and production Next3100; no global builds/checks/cleaners.
Commands: asdf exec node card/run-audit.mts; run-discrimination.mts; record-native.mts; record-native-drag.mts; final-controls.mts (prefix full diagnostic directory). Node public-subpath static SSR and direct pure module react-server import were executed separately. Actual results: initial112 checks/24 failures; discrimination42 checks/21 failures; final15 controls/3 failures. Failures are retained rather than merged into a misleading green percentage. Corrected product failures reduce to the two independently actionable findings below. One no-JS streaming timeout is an invalid Card oracle, not an additional product defect.

| Invariant / v1 with amendments | Status | Expected versus observed / actual evidence / limits |
| --- | --- | --- |
| CAR-01 | PASS | All3 resting roles/12px corner/outline/elevation, light/dark material/forest/expressive and23px override matched role swatches. Storybook and theme images viewed; shadow rasterization is web adaptation, no Figma comparison. raw-results.json. |
| CAR-02 | PASS | Default passive DIV and native ARTICLE/SECTION/SPAN; ref/data/ARIA/class/title/style forwarded. Native child pointer/Enter/Space bubbled exactly once per input, no root button role/tabstop/ripple. v3 computed native margin7px/ref ARTICLE. final-controls.json. |
| CAR-03 | FAIL | Hidden Card is rendered/focusable/hit-testable on3 engines; bare hidden div is absent. Actual sequential focus enters hidden-card-button. CARD-001; viewed three-engine hidden-v2 images. |
| CAR-04 | PASS | Corrected actual32px content at180px parent/320px viewport wraps and grows without root/document horizontal overflow in3 engines. v1 only parent font percentage and diagnostic JSON overflow were inadequate; retained. Viewed actual200-v2 images. |
| CAR-05 | FAIL | Rest/hover/disabled/plain/dragged and genuine keyboard focus/Space behave correctly. Pointer-first held press stays at hover level1/2 rather than rest0/1 in all variants/engines/motion preferences. CARD-002. |
| CAR-06 | PASS | Narrow scope: real-clock paired DOMRect hover/leave/press/drag/rapid-retarget geometry stays fixed within0.5px; full recordings nontruncated with cadence below100ms. Normal shadow values genuinely interpolate; reduced has two endpoint values/no finite transition. Native output-seek frames viewed. Exact video/event correlation unverified. Wrong pressed endpoint is separately CAR-05 and makes motion checklist FAIL. |
| CAR-07 | PASS | Clipped media corners/focus outline viewed; constrained/transformed/scrolling ancestor portal hits/activates option and completed Escape restores trigger across3 engines. Initial immediate focus snapshot was premature. Complete portal image viewed; part internals not independently certified. |
| CAR-08 | UNVERIFIED | Named theme/RTL/root system-color/boundary/shadow scopes pass; corrected axe0 violations on3 engines. WebKit forced-color media matches but CSS forced-color-adjust support is false and bare control remains authored colors, so full UA forced-color adjustment is unverified. |
| CAR-09 | PASS | Visible passive root skipped, native child order/Shift+Tab/Enter/Space and fresh keyboard-first paths work. WebKit ordinary Tab preference also skips bare native controls; Option+Tab control restores expected path. Valid touch CSS viewport390/390, native tap exactly once, no root ripple. Physical hardware not claimed. |
| CAR-10 | PASS | Public-subpath Node SSR; styled production /surfaces JS off/on; direct pure built Card import under react-server; Card/Surface graph no client/hook/style-insertion boundary. Next client manifests show no Card root client entry. Streamed Card normal script reveal works; noJS raw Card and sibling content share React hidden S:0 boundary, documented framework behavior. |
| CAR-11 | PASS | Consumer growth/keyed grid reorder preserves edited native input and pushes later content in flow. Width resize/narrow layouts checked3 engines; consumer owns grid animation. raw-results.json. |
| CAR-12 | FAIL | Three-engine usable portals/native roots/refs otherwise pass, but own cross-browser hidden and pointer-press violations remain. No inference to untested engines/OS. |

Spatial evidence: actual paired rectangles recorded by shared recordMotion/analyzeSpatialConstraints; fixed root x/y/width/height, child containment, root-parent relationships and14px fixture sibling gap predeclared. No geometry violations, no truncation. All hover/press/drag records use real clock. Native hover/leave recordings:

| Engine/motion | Paired samples | Max rAF gap | Unique actual shadow values | Violations / truncated |
| --- | --- | --- | --- | --- |
| chromium normal | 62 | 19.4ms | 21 | 0 / false |
| chromium reduced | 61 | 19.3ms | 2 | 0 / false |
| firefox normal | 115 | 11.0ms | 37 | 0 / false |
| firefox reduced | 117 | 13.0ms | 2 | 0 / false |
| webkit normal | 61 | 23.0ms | 20 | 0 / false |
| webkit reduced | 62 | 22.0ms | 2 | 0 / false |

Drag both directions: Chromium50–51 samples/max19.0ms, Firefox96–97/max11ms, WebKit55–56/max21ms; no violations/truncation. See final-controls.json. Dedicated native drag clips additionally record chromium normal 64paired/18.0ms-gap/20shadow-values; chromium reduced 63paired/18.7ms-gap/2shadow-values; firefox normal 121paired/14.0ms-gap/38shadow-values; firefox reduced 123paired/15.0ms-gap/2shadow-values; webkit normal 65paired/23.0ms-gap/20shadow-values; webkit reduced 67paired/25.0ms-gap/2shadow-values. All6 native drag records have no geometry violations or truncation; normal shadows interpolate and reduced uses two endpoint values. drag-native-motion-contact.png was actually viewed. Native videos and unaltered extracted full frames retained. Viewed native-motion-contact-v3.png uses output seeking and actual video timestamps; v1/v2 extraction/labels are retained diagnostic artifacts, not the final temporal oracle. Native intermediate poses plus independently sampled shadow values support interpolation; cadence alone was not treated as proof. No exact continuous duration/sub-frame absence claim.

## Anomalies and investigation beyond assertions

- **A-01 / CAR-03 — confirmed defect CARD-001.** Hidden Card visibly present, layout64px high, child accessible/focusable/hit-testable versus native hidden zero geometry. Reproduced three engines, hidden toggle control and real Tab/Option+Tab. Attribute forwarding works; shared Surface default display overrides UA hiding. Parent Surface exposure is acknowledged; own evidence confirms Card impact. FAIL.
- **A-02 / CAR-05 — confirmed defect CARD-002.** Initial Firefox/WebKit focus/press failures had mixed explanations. Shift alone did not establish focus-visible; fresh real Tab/Space correctly returns resting. Fresh pointer-first press independently confirms hover precedence in all3 engines/variants/motion preferences with active=true/hover=true/focus-visible=false. Card hover specificity(0,6,0) exceeds active(0,5,0); elevated adds the same attribute to each. Exact owner is card.styles.ts. Viewed exterior-shadow rest/hover/held comparison. FAIL; root geometry and input events otherwise remain usable.
- **A-03 / CAR-04/09 — fixture artifact closed by rerun.** v1 document width418px came from unbroken diagnostic JSON; parent200% font was reset to Card's16px typography. v2/v3 immutable modules wrap diagnostics, explicitly exercise32px copy and assert computed size and actual CSS viewport. Corrected boundary passes3 engines and touch390/390 with real input. Original failed320/390 checks retained; no default Card reflow defect attributed.
- **A-04 / CAR-07 — premature observation closed by rerun.** Immediate Escape focus snapshot showed overlay-action/generated internal target while dismissal was pending. Waiting for dialog hidden and settled focus returns opener3 engines; actual content hit/action succeeds. Portal screenshot initially cropped at section bounds, so full viewport evidence was later captured/viewed.
- **A-05 / CAR-08 — fixture artifact plus platform verification limit.** Axe found only intentionally red/green native forced-color control. Corrected readable yellow/black control gives0 violations3 engines. Chromium/Firefox native forced colors substitute colors; WebKit media-only emulation leaves native colors unchanged and reports no forced-color-adjust support. Card authored Canvas/CanvasText boundaries do resolve, but genuine WebKit UA adjustment stays UNVERIFIED. No unsupported product defect asserted.
- **A-06 / CAR-10 — invalid streaming oracle corrected.** run-discrimination timed out30s waiting visible streamed Card with all JS disabled. Both Card and independent pure Surface/Typography/Divider share hidden S:0. React streaming uses inline script to reveal suspended replacement; this differs from hydration. Normal production script path reveals all and has no page errors; static /surfaces Cards work with JS disabled. Source: React streaming API. Failure retained; no Card defect.
- **A-07 / CAR-06 — recorder extraction artifact corrected with limit.** Wall clock since newPage is not precise native-video zero. Input -ss seeking also produced nonchronological Firefox extraction. Sequential output seeking control and v3 contact yield consistent native poses; raw videos/v1/v2 contacts remain. Geometry/real-clock probes never violated. Exact event/frame cross-stream mapping remains UNVERIFIED; no product motion discontinuity asserted. PIL was unavailable; installed sharp composed unresampled diagnostic crops instead, without adding a dependency.

Outside assertions, actually examined: rounded corner media masking, variants' surface/outline/shadow distinction, focused CardActionArea inset outline, native root tags/attributes and hit regions, disabled-primary versus enabled sibling, consumer text/input state, root/child/sibling geometry, source-supported state tokens, console/page errors and native intermediate frames. No additional unexplained product deviation remained beyond the explicitly retained platform/timestamp limits. Static root is intentionally not interactive and supplies no drag gesture; these are source-supported scope decisions, not missing-feature findings.

## Component checklist

| Category | Status | Evidence / rationale / limits |
| --- | --- | --- |
| Functional correctness | FAIL | CAR-03: accepted hidden prop remains rendered; other variant/native/ref/event controls passed. raw-results.json, final-controls.json. |
| Behavioral correctness | FAIL | CAR-03 hidden descendants receive focus; CAR-05 pointer press retains hover elevation. Fresh keyboard controls, dynamic input preservation and completed portal dismissal passed. |
| Visual correctness | FAIL | CARD-001/CARD-002; viewed native hidden and exterior-shadow comparison. Variant/media/theme/focus/boundary images otherwise reviewed. No Figma or baseline parity claim. |
| Motion correctness | FAIL | CAR-05 pointer pressed endpoint wrong. CAR-06 hover/leave/drag/rapid-retarget geometry and actual normal shadow interpolation passed; native frames viewed. Precise native/video event alignment not claimed. |
| Layout stability | FAIL | CAR-03 hidden root occupies space. CAR-04/06/11 corrected narrow/dynamic/resize and paired fixed-state trajectories passed. |
| Accessibility | FAIL | CAR-03 hidden content remains focusable/exposed. Corrected axe runs0 violations in all3 engines; visible native structure and actual child focus paths passed. Physical AT unverified; WebKit UA forced-color adjustment unsupported. |
| Keyboard interaction | FAIL | CAR-03 actual Tab enters hidden child in all3 engines (Option+Tab for macOS WebKit). CAR-09 ordinary root skip, child order, Shift+Tab and native activation passed. |
| Touch interaction | PASS | CAR-09 actual emulated tap on passive region and native child; innerWidth=clientWidth=390 after fixture correction; events exactly2 root bubbles/1 child activation, no root ripple. Physical devices unverified. final-controls.json. |
| Responsive behavior | PASS | CAR-04/11: actual32px copy in180px parent at320px viewport; no document overflow in corrected fixture on3 engines. Reflow, width resize, dynamic growth/keyed reorder and native input preservation checked. |
| Integration | FAIL | CAR-03 native-prop semantics violated. CAR-07 portal escapes hidden/transformed/scrolling Card ancestor, content action hits and Escape completion restores opener on3 engines. Owner parts exercised only as integration. |
| Theme compatibility | UNVERIFIED | CAR-01 normal light/dark/material/forest/expressive and23px shape override passed; forced-color authored Canvas/CanvasText/no-shadow verified. WebKit reports forced-color-adjust unsupported and leaves native red/green control unchanged, so full UA forced-color behavior remains unverified. |
| RTL | PASS | CAR-08: inherited RTL, localized32px wrapping content and root alignment reviewed at320px. Root installs no directional keyboard navigation. |
| SSR and hydration | PASS | CAR-10: production /surfaces styled Card HTML works with JS disabled/enabled and no page errors; Node public-subpath SSR passes. Streamed Card renders after normal React script reveal; no-JS hidden-boundary control is framework behavior. |
| RSC compatibility | PASS | CAR-10: direct pure built Card imports under react-server; Card/Surface graph has no client directives/hooks/style insertion. Production Next server/streamed content and client-reference manifest inspected; root is absent from client references. |
| Browser compatibility | FAIL | Own Chromium156.0.8078.4, Firefox157.0 and WebKit27.2 matrix reproduces CARD-001/CARD-002. Other checked scopes passed with native platform controls. Actual Safari/iOS/Windows/Linux not tested. |

## Findings and handoff

1. **CARD-001 medium/P2 bug**, CAR-03: native hidden prop remains visible/focusable. Source-owned shared Surface CSS; consolidate with shared-native-hidden-styling. Reproduction/expected/actual/acceptance/evidence in findings.json.
2. **CARD-002 low/P3 visual defect**, CAR-05: pointer-first pressed Card remains hover elevated. Card-owned specificity issue; related Fab issue has a different style owner, so do not merge without evidence of shared mechanism.

No proposed improvement or unconfirmed investigation issue is manufactured from unexecuted scenarios. No fix was made; independent post-fix verification is UNVERIFIED and must reuse the retained inventory and both input-entry controls.

Oracle/test gaps: existing card.browser.spec.ts checks press after prior primary focus, which can mask pointer-first precedence; native hidden semantic comparison is missing. Existing suite focuses Chromium and lacks this independent three-engine/boundary/native-visibility matrix. Do not weaken assertions or rewrite snapshots. Add a regression for each confirmed defect and requirement IDs through the implementation owner, not in this audit.

Baseline candidates/human image diff approval: UNVERIFIED. No baseline was generated or approved. Signoff route/identity/review/head: none. Actual current worktree evidence is audit-only and does not grant release/merge approval.

Remaining unverified: Figma visual parity: no supplied/accessed node; not required by original task. Physical touch devices, screen readers and hardware keyboard preferences beyond installed browser controls. Real Safari/iOS and OS/browser combinations outside macOS Playwright Chromium/Firefox/WebKit. WebKit native forced-color UA adjustment: CSS.supports=false and equivalent native control is not substituted by emulation. Exact cross-stream event/native-video timestamp alignment and subframe trajectory; rAF and native evidence are separate. Linux visual baseline comparison, CI run and human baseline approval; none executed or approved. Fixes and independent post-fix re-verification: audit only, no fixes were made.

### Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/card/images/storybook-variants.png
- test-results/ui-review/2026-11-28/card/images/storybook-forest-dark-actions.png
- test-results/ui-review/2026-11-28/card/images/chromium-hidden-comparison.png
- test-results/ui-review/2026-11-28/card/images/chromium-narrow-enlarged.png
- test-results/ui-review/2026-11-28/card/images/chromium-focused-outlined.png
- test-results/ui-review/2026-11-28/card/images/native-motion-contact.png
- test-results/ui-review/2026-11-28/card/images/chromium-narrow-actual200-v2.png
- test-results/ui-review/2026-11-28/card/images/firefox-narrow-actual200-v2.png
- test-results/ui-review/2026-11-28/card/images/webkit-narrow-actual200-v2.png
- test-results/ui-review/2026-11-28/card/images/rtl-actual200-v2.png
- test-results/ui-review/2026-11-28/card/images/theme-brand-material-scheme-dark.png
- test-results/ui-review/2026-11-28/card/images/theme-brand-forest-scheme-light.png
- test-results/ui-review/2026-11-28/card/images/theme-brand-expressive-scheme-dark-shape-23.png
- test-results/ui-review/2026-11-28/card/images/pressed-state-comparison.png
- test-results/ui-review/2026-11-28/card/images/firefox-hidden-v2.png
- test-results/ui-review/2026-11-28/card/images/webkit-hidden-v2.png
- test-results/ui-review/2026-11-28/card/images/chromium-forced-colors.png
- test-results/ui-review/2026-11-28/card/images/firefox-forced-colors.png
- test-results/ui-review/2026-11-28/card/images/webkit-forced-colors.png
- test-results/ui-review/2026-11-28/card/images/chromium-nested-portal.png
- test-results/ui-review/2026-11-28/card/images/touch-v3.png
- test-results/ui-review/2026-11-28/card/images/next-surfaces-js-false.png
- test-results/ui-review/2026-11-28/card/images/streamed-card-normal.png
- test-results/ui-review/2026-11-28/card/images/native-motion-contact-v2.png
- test-results/ui-review/2026-11-28/card/images/chromium-hidden-v2.png
- test-results/ui-review/2026-11-28/card/images/nested-portal-complete-v3.png
- test-results/ui-review/2026-11-28/card/images/native-motion-contact-v3.png
- test-results/ui-review/2026-11-28/card/images/drag-native-motion-contact.png

Contact sheets were opened as images; individual native full frames are retained and inspected through unresampled crops in the sheets, not claimed individually opened. The initial native contacts were viewed to discover recorder anomalies; v3 is the final corrected temporal evidence.

### Accessible references

- [specs](https://m3.material.io/components/cards/specs)
- [guidelines](https://m3.material.io/components/cards/guidelines)
- [accessibility](https://m3.material.io/components/cards/accessibility)
- [hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute)
- [filled](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/FilledCardTokens.kt)
- [elevated](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ElevatedCardTokens.kt)
- [outlined](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/OutlinedCardTokens.kt)
- [react](https://react.dev/reference/react-dom/server/renderToPipeableStream#streaming-more-content-as-it-loads)
- [wcag](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)

All MD3/AndroidX exact accesses recorded in source-access.json. HTML/WCAG/React references browsed2026-11-29. Local-only wholesale downloads: source-local/. Public evidence should use paraphrases, exact URLs, our own screenshots and diagnostics only.
