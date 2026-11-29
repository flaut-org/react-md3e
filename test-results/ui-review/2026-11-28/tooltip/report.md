# UI QA report — Tooltip

Task: comprehensive independent component audit/backlog only. Original scope in ../orchestration/original-user-request.md. Worktree main@7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer /root/qa_tooltip. Component: plain contextual descriptions and rich nonmodal explanation/actions.

## UI Invariant Discovery — completed before testing

Immutable inventory: [initial-inventory.md](initial-inventory.md), saved 2026-11-28T20:06:29Z. Six bases, seven categories, TT-01–TT-20, matrix, counterexamples, tolerances and motion envelopes are retained there. First UI execution recorded in first-ui-check.json.

Prior exposure: public component documentation included implementer claims in its last paragraph; not used as authority. After inventory, parent relayed IconButton's closed Tooltip describedby and Dialog's WebKit focus-guard observations; exposure recorded before targeted investigation. No external screenshots/results were read.

## Inventory amendments and diagnostic corrections

| Revision / time | IDs | Timing / trigger | Correction / independent rationale | Preserved failure / rerun |
|---|---|---|---|---|
| Diagnostic v2 / 2026-11-28T20:12Z | TT-09, TT-11 | After observing microscopic text in boundary image | v1 font2 diagnostic incorrectly converted rem numbers into px. Preserve original units while doubling CSS type token sizes; exact computed size will be verified. Product unchanged. | Original boundary screenshots/results retained; rerun240x180 and320x640 against immutable v2 consumer. |
| Investigation / 2026-11-28T20:12Z | TT-05, TT-11, TT-18 | Rich-action screenshot appeared empty and axe logged low contrast during entry | Keyboard assertions ran faster than native opacity interpolation; they do not prove settled visual contrast. Compare real-clock timing, native video and settled pose. No invariant change. | Initial screenshot+axe-rich.json retained; rerun settled screenshot/axe. |
| Diagnostic readiness / 2026-11-28T20:12Z | TT-03, TT-05 | Storybook rich Tab sent before lazy story button ready | Require story trigger ready before keyboard input. Browser navigation readiness is not story readiness. | Storybook failure1 artifacts retained, rerun readiness control. |


Further post-observation amendments:

| Revision /time | IDs | Timing /trigger | Source /rationale | Retained evidence /decision |
|---|---|---|---|---|
| Post-observation addition /2026-11-28T20:24Z | TT-21 | Parent report then independent closed/open/dismissed controls | Open hypothesis: dangling closed aria-describedby may affect AT. Valid prior description and prompt focus-open behavior prevent inferring information loss. Source WAI-ARIA1.2 aria-describedby, accessed2026-11-28. | Investigation/results and closed axe retained; proposal TT-F03, AT impact UNVERIFIED. |
| Post-observation addition /2026-11-28T20:24Z | TT-22 | Settled WebKit axe/guard inspection | Open hypothesis: unnamed role-button guards could affect VoiceOver. Installed Base UI1.9.0 FocusGuard intentionally uses them for VoiceOver/WebKit; intention alone does not establish accessibility correctness. Source WAI-ARIA button naming + installed primary source. | Compare Chromium/Firefox and real Tab actions; VoiceOver check unavailable, TT-F02 investigation. |
| Post-observation investigation /2026-11-28T20:24Z | TT-15,TT-20 | Original WebKit pageerror had empty stack | Exact1024×768 repeats captured full message and reproduced5/5. CSSWG ResizeObserver draft explains the error mechanism; cause/impact remain open. | webkit-error-control.json plus clean320×640 repeats; TT-F04 investigation. |


Further post-observation amendments:

| Revision /time | IDs | Timing /trigger | Source /rationale | Retained evidence /decision |
|---|---|---|---|---|
| Post-observation addition /2026-11-28T20:24Z | TT-21 | Parent report then independent closed/open/dismissed controls | Open hypothesis: dangling closed aria-describedby may affect AT. Valid prior description and prompt focus-open behavior prevent inferring information loss. Source WAI-ARIA1.2 aria-describedby, accessed2026-11-28. | Investigation/results and closed axe retained; proposal TT-F03, AT impact UNVERIFIED. |
| Post-observation addition /2026-11-28T20:24Z | TT-22 | Settled WebKit axe/guard inspection | Open hypothesis: unnamed role-button guards could affect VoiceOver. Installed Base UI1.9.0 FocusGuard intentionally uses them for VoiceOver/WebKit; intention alone does not establish accessibility correctness. Source WAI-ARIA button naming + installed primary source. | Compare Chromium/Firefox and real Tab actions; VoiceOver check unavailable, TT-F02 investigation. |
| Post-observation investigation /2026-11-28T20:24Z | TT-15,TT-20 | Original WebKit pageerror had empty stack | Exact1024×768 repeats captured full message and reproduced5/5. CSSWG ResizeObserver draft explains the error mechanism; cause/impact remain open. | webkit-error-control.json plus clean320×640 repeats; TT-F04 investigation. |

## Execution and invariant results

Overall **FAIL**: TT-F01 is a confirmed responsive layout/hit-target defect. Separate investigation/proposal items do not imply confirmed user harm. No fixes, test/source/threshold changes or visual baseline updates were made.

Inventory used: immutable initial v1 plus the explicitly post-observation hypotheses above. First UI check: 2026-11-28T20:11:02.822Z. Environment: macOS27.2.1 arm64, Node26.13.1/npm11.20.0, Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox used the isolated CFFIXED_USER_HOME per-agent workaround from the brief; no user browser profile was changed.

Commands executed (all diagnostics isolated here; prefix `asdf exec node` unless specified): audit.mts, investigate.mts, motion.mts, motion-control.mts, touch.mts, boundary-control.mts, boundary-proof.mts, supplement.mts, webkit-error-control.mts, interruption.mts, package-boundary.mjs, compose-evidence.mjs, analyze-results.mjs. Parent-built Storybook6106, diagnostic Vite6206 and production Next3100 used; no global builds/suites/cleaners. Loopback/browser commands required the authorized sandbox escalation. Initial sandbox curl failure and Vite root404 were service-access/readiness probes, not product failures. Python/Pillow frame-composition attempt failed (module unavailable); retained script, then used installed sharp/Playwright ffmpeg.

Core run:14 case collectors per engine. Initial Storybook rich keyboard collector failed in all engines because input preceded lazy story readiness; the ready-button control passes all3. No assertion failure was hidden. Boundary and axe collectors may be labeled PASS because their collection assertions succeeded; they are not conformance oracles. The slot geometry, viewed images and axe nodes were independently investigated below.

| Invariant | Status | Expected vs observed / tested scope | Evidence / limitations |
|---|---|---|---|
| TT-01 | PASS | Zero, JSX, recursive empty states and disabled child action controls behave as promised. | core-results title-boundary cases; custom React context in supplement. Arbitrary consumer component output is intentionally not inspected. |
| TT-02 | PASS | Controlled hold/cancel-open/cancel-close/new preventDefault controls preserve prop ownership; child action remains operable. | core-results cancellation events for plain/rich,3 engines. |
| TT-03 | PASS | Plain native Tab retains trigger focus, describes it and Escape dismisses. Hover absent at300ms, present after700ms broad control. | core-results and viewed plain-focused; no exact timer precision claim. |
| TT-04 | PASS | Slow traversal into default popup remains open; abandoning both closes. Opt-out removes pointer events and closes on departure. | core-results hoverability + investigation opt-out,3 engines. |
| TT-05 | PASS | Rich Tab/Shift+Tab/actions/Tab-out/Escape and hover-to-action preserve correct focus; action executes once. | core-results, settled rich images. The short-viewport mouse interception is separately FAIL TT-09. |
| TT-06 | PASS | Persistent rich ignores hover/focus, click/tap opens, mouseout preserves, outside dismisses. | core+touch all3. |
| TT-07 | UNVERIFIED | Chromium native emulated long press opens after threshold, suppresses click, plain release closes, rich remains for action; movement/cancellation/notouch controls pass. Native quick taps/persistent actions pass all3. | touch/results. Firefox/WebKit long press and physical devices unexecuted. |
| TT-08 | PASS |72 measured placement/direction cases satisfy4±1px gap and logical alignment; viewport corner and max-size controls pass. Zero plain min40×24 checked separately. | placement-analysis, core, interruption/*-zero-size. Outer bounds do not cover inner-slot correctness (TT-09 FAIL). |
| TT-09 | FAIL | Default hidden-parent escape and normal long-body scroll work; short viewport collapses even one-line body to0px, chrome spills and intercepts trigger. | TT-F01, boundary-proof and supplement raw geometry/native input; all3. |
| TT-10 | PASS | Four arrow sides visually attach toward trigger; caret rotates with appropriate side and gap. | investigation arrows geometry/images; left/right images actually viewed. Clamped corner caret geometry not independently pixel-certified. |
| TT-11 | FAIL | Normal typography/padding/colors/shape/elevation and settled contrast are consistent with public contract. Body/action clipping in TT-F01 violates visual readability/containment. | themes/contrast, settled rich, boundary images. AndroidX/Figma parity UNVERIFIED. |
| TT-12 | UNVERIFIED | Plain description preserves name/prior description; named nonmodal rich semantics and native focus paths pass. WebKit intentional focus-guard button path triggers axe and lacks real AT verification. | TT-F02; settled axe files and FocusGuard primary source. Closed-reference cleanup TT-F03 is a proposal. |
| TT-13 | UNVERIFIED | No sampled popup-gutter/gap/containment/trigger-stability violation in24 lanes. Actual native poses and paired rectangles recorded.19 lanes satisfy50ms cadence,5 Chromium lanes do not. | motion results/native sheets; no-video controls retain same gap failure, no threshold relaxation. |
| TT-14 | PASS | Reduced motion produces zero finite animation samples; normal recorded entry/exit has actual interpolation; rapid/actual native entry interruption settles without focus theft/orphan popup. | motion poses/native sheets, interruption results. Spatial claims across gaps remain TT-13 UNVERIFIED. |
| TT-15 | UNVERIFIED | Scroll-anchor tracking and asynchronous growth retain focus/content and usable normal bounds; resizing/reanchoring exercised. WebKit1024×768 dynamic growth causes reproducible unresolved ResizeObserver errors. | TT-F04; core/dynamic controls; short-space accessibility also FAIL TT-09. |
| TT-16 | PASS | Material/forest/expressive light/dark and scoped portal colors match; static inherited/explicit RTL and localized layout checked. | contrast/theme contact sheet, supplement dark/context/custom-host and placement analysis. Runtime independent dir switching unexecuted. |
| TT-17 | PASS | Hidden parent portal and nested Dialog/Popover stay operable; first Escape closes tooltip while parent remains; actual actions hit correctly. | core integration cases3 engines; three Chromium integration images viewed. |
| TT-18 | PASS | Settled rich body contrast5.48–7.63:1 across six themes/3 engines; plain/normal rich settled axe checks, focused states and forced-color system borders/text inspected. | contrast.json, axe files, forced-color plain/rich images. No AT/OS-specific forced-color parity claim. |
| TT-19 | UNVERIFIED | Production HTML trigger and hydration/portal interaction pass all3; native Node SSR and preserved client/static CSS boundary checked. | core production HTTP, package-boundary. Full streaming/consumer package/bundler verification unexecuted by this reviewer. |
| TT-20 | UNVERIFIED | Essential mouse/keyboard/state flows pass3 engines; shared short-space defect FAIL TT-09, WebKit ResizeObserver/AT issues remain investigations. | core console/events, exact error controls and TT-F02/04. No universal no-error/performance signoff. |

Spatial/motion detail:24 real-clock variant×scheme×reduced×browser lanes, max360 recorder frames; all nontruncated, each popup rule67–172 paired samples in full recordings. Native normal entry/exit has8–18 intermediate-opacity samples in each direction and multiple actual widths; reduced has0 running/intermediate samples. Recorded trigger maximum displacement0px. Zero sampled spatial excess. Chromium original mount gaps54.8,50.1,71.8,56.8,57ms exceed fixed50ms bound; same-contract no-video controls64.7,59.5,68.6,62.3,67.9ms also fail. This disproves video-only overhead as a complete explanation. Native sheets show interpolation and no visible excursion, but cannot supply missing paired geometry; affected spatial claims remain UNVERIFIED. Firefox/WebKit and three Chromium lanes meet the fixed cadence. Native videos decoded without artificial clock/CSS changes;24 actual native-frame contact sheets viewed. No sub-frame certainty claimed.

## Anomalies and investigation beyond assertions

- **A01 /TT-09,TT-11 /confirmed defect, FAIL:** Outer-bounds and collection assertions passed, yet short-viewport screenshots showed absent body/spilled actions. Reproduced with one-line body, default14px type, native hover at320×180 in all engines. Compared no-actions and320×640 controls; real wheel400 did not expose body. Hit test and native click inside visible trigger execute Review (Clicks0; Actions1). Root is Tooltip-owned grid cap/rows; not the shared Dialog implementation. Full finding TT-F01. No fix authorized; independent rerun still required.
- **A02 /TT-11,TT-18 /measurement artifact resolved:** rich-action-focused.png captured an opacity0/early-entry pose; initial axe measured intermediate blended contrast2.55. Correct native settle control waits1000ms/opacity1 and produces visible content, Chromium/Firefox axe clean, valid rich body contrast5.48–7.63. Original screenshot/axe retained. This does not suppress the distinct WebKit guard finding.
- **A03 /TT-03,TT-05 /fixture readiness artifact resolved:** Storybook lazy story module had not rendered its trigger before Tab. Requiring trigger readiness makes native Tab open the correct rich dialog in all engines; viewed ready Storybook image retained. Initial timeout/failure screenshots remain.
- **A04 /TT-09,TT-11 /diagnostic artifact resolved:** v1 font2 converted rem values to px and shrank text; independent v2 immutable module preserves units and confirms28px rich body. Original tiny-text screenshot is invalid enlarged-text evidence, retained. v2 also exposes the real short-space defect. No stale HMR module was reused.
- **A05 /TT-12,TT-22 /unconfirmed AT anomaly, UNVERIFIED:** WebKit's six unnamed role-button guards trigger axe; Chromium/Firefox guards hidden. Installed Base UI source explicitly chooses this path to support VoiceOver virtual cursor focus. Native keyboard behavior passes, but intention and a green functional suite cannot establish AT correctness. Real VoiceOver is the discriminating next check. TT-F02 consolidates with same mechanism evidenced by other owner reviewers.
- **A06 /TT-12,TT-21 /observed semantics, proposal:** Closed/dismissed trigger points to absent popup ID in all engines, while prior description stays valid and real Tab promptly resolves the new hint. Axe incomplete, not a demonstrated information-loss defect. TT-F03 proposes a deliberate description lifecycle; AT impact unverified.
- **A07 /TT-13 /sampling anomaly, UNVERIFIED:** Five Chromium rAF mount gaps exceed fixed50ms; no sampled violations, actual interpolation/native frames exist. Same-input no-video controls still exceed50ms. Cause could be mounting/layout/engine/recorder scheduling; not proven product jank and no performance issue filed. Need profiling/paired-frame evidence to strengthen those claims; no threshold relaxation or implicit PASS.
- **A08 /TT-15,TT-20 /unconfirmed attribution/impact, UNVERIFIED:** Original WebKit dynamic pageerror stack was blank. Five exact1024×768 repeats with full error-message capture show ResizeObserver loop completed with undelivered notifications each time; five320×640 controls are clean. Content settles/action focus retained. Browser deferral vs Base UI/Floating UI resize feedback vs owner intrinsic sizing remains unresolved; TT-F04 investigation. No confirmed performance harm.
- **A09 /TT-20 /intended warning within tested scope:** Firefox warns about scroll-linked positioning for the scroll-parent fixture. Anchor-relative movement was independently verified using actual rectangles and actions worked; native asynchronous panning/physical-device behavior remains unverified. No demonstrated defect attributed solely to the warning.
- **A10 /TT-15 /intended hover departure:** Resizing the proof fixture moves the trigger away from the pointer, dismissing transient hover content. The resized-control screenshot without a tooltip is not used to claim restored content. Separate re-opened320×640 and no-actions controls provide the valid recovery comparison.

## Component checklist

| Category | Status | Evidence / rationale / limits |
|---|---|---|
| Functional correctness | FAIL | TT-01/02 passed state/content controls; TT-F01 demonstrates wrong action from a visible-trigger point. `core-results.json; supplement/results.json` |
| Behavioral correctness | FAIL | Regular focus/cancellation/persistence paths pass; TT-F01 action hit region intercepts the primary trigger in short space. Interruption controls are separately retained. `core-results.json; supplement/results.json; interruption/results.json` |
| Visual correctness | FAIL | TT-F01 body loss/chrome overflow viewed in all engines. Settled colors/shape/type were checked; no Figma/pixel parity or baseline approval. `boundary-comparison.png; themes-contact-sheet.png; investigation/results.json` |
| Motion correctness | UNVERIFIED | 19/24 spatial lanes meet predeclared50ms cadence; five Chromium lanes and no-video controls exceed it. Actual native/intermediate poses exist and no sampled spatial violations were found. `motion/results.json; motion-control/results.json; native-frames-manifest.json` |
| Layout stability | FAIL | Central recorded trigger stays fixed0px; TT-F01 loses body and overflows chrome at short viewport. `motion/results.json; boundary-proof/results.json` |
| Accessibility | UNVERIFIED | Plain and settled Chromium/Firefox rich axe/semantics pass. WebKit role-button guards have unresolved VoiceOver impact; real screen readers unavailable. `investigation/*-axe-rich-settled.json; findings.json TT-F02/03` |
| Keyboard interaction | PASS | Tested plain Tab/Escape; rich Tab/Shift+Tab/actions/Tab-out/Escape restoration, no focus trap, and persistent activation. Narrow body readability remains TT-F01. `core-results.json; investigation/results.json` |
| Touch interaction | UNVERIFIED | Native emulated taps/persistent actions in all3 engines. Chromium CDP real-clock long-press/touch move/cancel/suppression/release behavior passes; Firefox/WebKit long-press and physical touch unexecuted. `touch/results.json` |
| Responsive behavior | FAIL | All placements/corners/resize/long/unbroken/enlarged text exercised; short-space body/action failure TT-F01. `placement-analysis.json; investigation/results.json; boundary-proof/results.json` |
| Integration | FAIL | Hidden/scroll parent escape and nested Dialog/Popover actions/Escape pass, custom host/context work; short viewport TT-F01 fails and WebKit dynamic resizing TT-F04 remains unresolved. `core-results.json; supplement/results.json; webkit-error-control.json` |
| Theme compatibility | FAIL | Color/type roles, three brands/light-dark, scoped dark plain/rich and forced colors pass their tested normal-space scopes (rich body contrast5.48–7.63:1). Overall TT-11 readability fails in short space; no defective theme-color claim. Unclaimed arbitrary custom themes remain outside tested scope. `contrast.json; themes-contact-sheet.png; supplement/results.json` |
| RTL | PASS | 12 placements in each direction; logical alignment compared from actual rectangles; localized Arabic/Hebrew + explicit dir viewed. Independently changing dir at runtime unexecuted. `placement-analysis.json; investigation/chromium-rtl-localized.png` |
| SSR and hydration | PASS | Production Next/tooltips server trigger HTML and hydrated interaction work in all3 engines, no production hydration error. Native Node export SSR renders trigger and omits portal. `*/production-http.html; core-results.json; package-boundary.json; native-node-ssr.html` |
| RSC compatibility | UNVERIFIED | Built client directive, CSS-free Node export and extracted CSS evidence verified. Full package validator/streaming graph/bundler matrix were parent-owned and not executed by this component reviewer. `package-boundary.json; apps/next-fixture/app/tooltips/page.tsx` |
| Browser compatibility | FAIL | Chromium156.0.8078.4, Firefox157.0, WebKit27.2 actually tested on macOS27.2.1 arm64; TT-F01 reproduces in all3. Other-browser/OS/device claims excluded. `core-results.json; boundary-proof/results.json` |

## Findings and handoff

One confirmed medium/P2 defect (TT-F01), one medium/P2 shared AT investigation (TT-F02), one low/P3 semantics cleanup proposal (TT-F03), one low/P3 resize investigation (TT-F04). Detailed English issue-ready fields, reproductions, acceptance criteria, exact evidence and regression recommendations are in findings.json. Parent owns deduplication/Issues/permanent GitHub evidence; this reviewer posted nothing externally.

Oracle/discovery gaps in existing tests: Tooltip behavior tests are extensive for normal content/state/touch/semantics, but viewport checks only bound the outer popup; no actual body/action containment/recovery/trigger hit-test contract protects the discovered failure. Screenshot existence/computed CSS checks do not provide whole-tooltip visual signoff. No Tooltip requirements were found in the seed registry. Add explicit requirements and meaningful regressions during the eventual fix; no tests were edited in this audit.

Accessible references actually consulted: public Tooltip docs/types at HEAD; W3C APG Tooltip draft; WCAG Content on Hover or Focus; WAI-ARIA1.2; Android Compose Tooltip guide(updated2026-11-10); official Base UI Tooltip/Popover docs plus installed1.9.0 FocusGuard source; CSSWG ResizeObserver draft. MD3 specs are a JS shell, AndroidX pinned links fetch failed, Figma unavailable. These gaps prevent official numerical/pixel/Figma parity claims.

Images actually viewed with tools.view_image (including diagnostic failures, not merely generated):

- test-results/ui-review/2026-11-28/tooltip/chromium/failure-1.png
- test-results/ui-review/2026-11-28/tooltip/chromium/plain-focused.png
- test-results/ui-review/2026-11-28/tooltip/chromium/rich-action-focused.png
- test-results/ui-review/2026-11-28/tooltip/chromium/boundary-240x180-large-text.png
- test-results/ui-review/2026-11-28/tooltip/chromium/integration-dialog.png
- test-results/ui-review/2026-11-28/tooltip/chromium/theme-expressive-dark.png
- test-results/ui-review/2026-11-28/tooltip/chromium/dynamic-content.png
- test-results/ui-review/2026-11-28/tooltip/investigation/chromium-boundary-320x640-font2-shortactions.png
- test-results/ui-review/2026-11-28/tooltip/investigation/chromium-boundary-240x180-normal-shortactions.png
- test-results/ui-review/2026-11-28/tooltip/investigation/chromium-boundary-240x180-font2-longactions.png
- test-results/ui-review/2026-11-28/tooltip/investigation/chromium-rich-focused-settled.png
- test-results/ui-review/2026-11-28/tooltip/boundary-control/chromium-short.png
- test-results/ui-review/2026-11-28/tooltip/boundary-control/firefox-short.png
- test-results/ui-review/2026-11-28/tooltip/boundary-control/webkit-short.png
- test-results/ui-review/2026-11-28/tooltip/boundary-control/chromium-noactions.png
- test-results/ui-review/2026-11-28/tooltip/boundary-proof/chromium-hover-open.png
- test-results/ui-review/2026-11-28/tooltip/boundary-proof/chromium-after-wheel.png
- test-results/ui-review/2026-11-28/tooltip/boundary-proof/chromium-resized-control.png
- test-results/ui-review/2026-11-28/tooltip/boundary-proof/firefox-hover-open.png
- test-results/ui-review/2026-11-28/tooltip/boundary-proof/webkit-hover-open.png
- test-results/ui-review/2026-11-28/tooltip/investigation/webkit-rich-focused-settled.png
- test-results/ui-review/2026-11-28/tooltip/chromium/forced-colors.png
- test-results/ui-review/2026-11-28/tooltip/touch/chromium-longpress-rich.png
- test-results/ui-review/2026-11-28/tooltip/boundary-control/chromium-adequate-height.png
- test-results/ui-review/2026-11-28/tooltip/chromium/integration-hidden.png
- test-results/ui-review/2026-11-28/tooltip/chromium/integration-popover.png
- test-results/ui-review/2026-11-28/tooltip/investigation/chromium-rtl-localized.png
- test-results/ui-review/2026-11-28/tooltip/touch/webkit-persistent.png
- test-results/ui-review/2026-11-28/tooltip/boundary-comparison.png
- test-results/ui-review/2026-11-28/tooltip/themes-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/supplement/chromium-overlap-click.png
- test-results/ui-review/2026-11-28/tooltip/supplement/chromium-rich-forced-colors.png
- test-results/ui-review/2026-11-28/tooltip/supplement/firefox-dark-plain.png
- test-results/ui-review/2026-11-28/tooltip/investigation/chromium-arrow-left.png
- test-results/ui-review/2026-11-28/tooltip/investigation/chromium-arrow-right.png
- test-results/ui-review/2026-11-28/tooltip/chromium/storybook-plain.png
- test-results/ui-review/2026-11-28/tooltip/investigation/chromium-storybook-rich-ready.png
- test-results/ui-review/2026-11-28/tooltip/supplement/webkit-dark-rich.png
- test-results/ui-review/2026-11-28/tooltip/motion/chromium-plain-expressive-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/chromium-plain-expressive-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/chromium-plain-standard-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/chromium-plain-standard-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/chromium-rich-expressive-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/chromium-rich-expressive-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/chromium-rich-standard-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/chromium-rich-standard-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/firefox-plain-expressive-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/firefox-plain-expressive-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/firefox-plain-standard-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/firefox-plain-standard-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/firefox-rich-expressive-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/firefox-rich-expressive-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/firefox-rich-standard-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/firefox-rich-standard-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/webkit-plain-expressive-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/webkit-plain-expressive-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/webkit-plain-standard-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/webkit-plain-standard-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/webkit-rich-expressive-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/webkit-rich-expressive-reduced/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/webkit-rich-standard-normal/native-contact-sheet.png
- test-results/ui-review/2026-11-28/tooltip/motion/webkit-rich-standard-reduced/native-contact-sheet.png

Methodology gaps and limits:

- Existing Tooltip browser tests check outer viewport bounds/computed styles but not body/actions under insufficient available height or native trigger hit interception; no Tooltip entries were found in the seed ui-requirements registry.
- A case collector returning PASS is not invariant signoff: boundary diagnostic collection succeeded while visual/slot geometry confirmed a defect; raw statuses were retained and interpreted explicitly.
- Screenshots/axe during native entry can observe opacity0/intermediate contrast. Retain those attempts and verify a settled native pose before judging text contrast.
- Stack-only pageerror logging loses WebKit ResizeObserver error messages. Full message capture changed a one-off blank anomaly into a reproducible scoped investigation.
- Shared motion sampling50ms bound rejected five Chromium mount gaps even with video disabled. Native video inspection supports interpolation but cannot fill missing paired rectangles; keep affected claims UNVERIFIED.
- No Pillow installed; failed contact-sheet script retained. Installed sharp plus Playwright ffmpeg successfully decoded actual native video frames. No product/dependency changes.
- Diagnostic font scaling must preserve CSS rem/px units; v1 shrinking-text attempt retained and only immutable v2 reruns used as enlarged-type evidence.
- Full official MD3 numerical/Figma parity: m3 specs JS shell, AndroidX versioned URLs cache misses, no Figma access.
- Five Chromium motion spatial lanes fail evidence cadence50ms, including same-contract no-video controls; no sub-frame or whole-transition spatial guarantee for those gaps.
- Real Safari/VoiceOver/NVDA/JAWS, physical touch and Firefox/WebKit native long press; shared focus-guard AT impact remains investigation.
- WebKit dynamic-content ResizeObserver cause and functional/performance impact remain investigation.
- Closed plain describedby AT impact unproven; semantic cleanup is a proposal.
- Independent changing dir, custom transformed/clipping portal hosts beyond documented caveats, velocity-preserving motion and arbitrary consumer-authored styling not claimed.
- Full package validation, streaming/bundler matrix, Linux CI baselines, other browsers/OSs; baseline comparison and human signoff not performed.
- No fix was authorized or applied; independent post-fix rerun remains required.

Baseline candidates/human image review: UNVERIFIED; no candidate generated and no signoff requested or submitted. Fix identity/re-verification: none; this task authorizes audit/backlog only. Confirmed defect remains FAIL until a fix is independently verified against the retained inventory, including native wheel/point-click controls and exploration beyond the known scenario.


## Official-source access closure — pre-rerun amendment 2026-11-28T23:44:06.621Z

This post-observation source consultation preserves the initial inventory. Exact MD3 specs/guidelines/accessibility articles and documented AndroidX009564af4f3f92df06e213711cb5327ceabc4e47 references are accessible (metadata in source-access-control.json). The prior web-shell/cache-miss limitation describes the original retrieval method, not actual source availability.

New TT-23 is declared before its sole bounded consumer check: two uncontrolled plain tooltips under pointer-only input must not remain simultaneously active after switching hover to the second. Outgoing exit painting is allowed; controlled open and persistent/focused-rich conflicts are excluded. Supported first leaveDelay1500ms/second enterDelay0ms expose coordination without imposing a new delay default. Source is official guidelines, site revision unknown. Compare active state/events and images at100/650ms; no broad matrix repeats. Mechanical declaration: source-access-criteria-amendment.json.


### Official-source access closure result — 2026-11-28T23:48:07.983Z

The preceding audit is retained as historical execution evidence. Its statements that the Material article/pinned AndroidX content were unavailable are superseded here: the text reader returned a shell/cache miss, while actual Chromium and authorized direct HTTPS succeeded. Metadata is sanitized in source-access-control.json. Initial inventory remains byte-identical (b4be74b17322846303800e93c414a008a296b3d836e61f144c4b83886036d023); original source exposure and first component-UI times are not retroactively changed. This consultation began 2026-11-28T23:42:19.016Z; the only added library UI check began 2026-11-28T23:44:06.751Z, after TT-23 was written 2026-11-28T23:44:06.621Z.

| Exact source | Actual access | Relevant comparison |
|---|---|---|
| https://m3.material.io/components/tooltips/specs | HTTP200; ARTICLE1831 characters, ready2026-11-28T23:42:23.207Z; revision unknown | Plain/rich roles, outer padding, configurations; full-resolution measurement/color figures viewed locally. |
| https://m3.material.io/components/tooltips/guidelines | HTTP200; ARTICLE4096 characters, ready2026-11-28T23:42:27.389Z; revision unknown | Pointer/hold/persistent behavior,4/8dp placement, parent coverage and single active tooltip. |
| https://m3.material.io/components/tooltips/accessibility | HTTP200; ARTICLE1731 characters, ready2026-11-28T23:42:30.880Z; revision unknown | Context/task availability and linear rich focus navigation; no requirement to replace the documented web dialog adaptation. |
| PlainTooltipTokens.kt /RichTooltipTokens.kt /Tooltip.kt at009564af4f3f92df06e213711cb5327ceabc4e47 | All direct raw HTTPS200; exact URLs/hash/time in controlJSON | Token families,40×24 minimum,200/320 maximum,16×8 caret,4×8 plain padding,4 anchor gap,fast spatial/effects0.8→1 support original public-contract oracles. |

**TT-23 PASS in the bounded Chromium pointer scenario.** The first root accepted close about1.1ms after the second accepted open. At100ms the first is ending, which is permitted outgoing painting; at650ms only the second is active and mounted. BODY retains focus. Actual own consumer screenshots100/650ms were viewed. No controlled, persistent-rich or focused-action coordination claim is inferred. No original broad matrix was repeated.

**Source conflict/limit retained:** the official rich measurement figure labels a12dp supporting-text/action spacing region, while the pinned AndroidX baseline-aware text padding is16dp and this repository explicitly documents a16px browser CSS gap. These are distinct layout coordinate systems; the original documented web adaptation is retained and exact figure-to-browser spacing parity remains UNVERIFIED. Plain multi-line and rich action-stacking cautions are content recommendations, not evidence that clipping user-supplied content is acceptable. Original24/40/200/320/4/8/caret/token measurements remain adequate for their previously tested scope; no numeric tolerance was changed.

**Finding delta:** no added/removed/reclassified/reprioritized findings. TT-F01 remains the confirmed responsive/hit-target defect and now has direct official parent-coverage/task-operability references. TT-F02 and TT-F04 remain Tooltip-scoped investigations: official reading establishes neither real AT harm nor resize-loop attribution/performance/common cause. Any prior cross-owner wording is not a new common-cause conclusion; consolidation needs separate evidence. TT-F03 remains a cleanup proposal. Overall remains FAIL; other original UNVERIFIED limits and baseline nonapproval remain.

**Reference publication control:** six reference images were actually viewed (three rendered article pages and three full-resolution official figures), all listed under imagesActuallyViewed.localReferenceImagesDoNotPublish in controlJSON. Whole article text/data, pinned source files, official images and raw lazy-image selector diagnostics are LOCAL ONLY: do not upload/attach source-access-local/**. The initial image selector matched blurred/full-resolution twins; the failed diagnostic is retained locally and a bounded .last() full-resolution control succeeded. This is not source unavailability. Only sanitized metadata/exact URLs and own source-access-coordination100/650ms screenshots are publication candidates. No Figma file/node was accessed; full Figma parity is not claimed.

Mechanical timing correction recorded2026-11-28T23:49:05.515Z: the preserved inventory header's20:06:29Z was a sampled pre-write clock value, not its actual save timestamp. Filesystem birthtime2026-11-28T20:07:46.740Z/mtime2026-11-28T20:07:46.743Z provide the mechanically observed write time; current summary.discoverySavedAt is corrected to2026-11-28T20:07:46.743Z. This still precedes original first library UI check2026-11-28T20:11:02.822Z. The inventory bytes/header are unchanged, and no blind-discovery or independence claim is added.
