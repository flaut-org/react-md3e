# IconButton independent UI QA report — 2026-11-28

Task: comprehensive independent catalog audit/backlog; IconButton only. Original task: `../orchestration/original-user-request.md`. Public native icon-action/toggle and built-package behavior are in scope. Worktree main `7d51532e4ab8785c9ccca063079a47de7272f435`; diagnostic edits only in this directory. Reviewer: `/root/qa_icon_button` independent session.

## UI Invariant Discovery — retained initial contract

Initial inventory: [initial-inventory.md](initial-inventory.md), immutable v1 saved before first UI observation. The written minute is approximate; final metadata records filesystem UTC time. First UI check: Chromium `2026-11-28T19:51:55.725Z`. No prior test outcome/image exposure; architecture/design-document promises were the declared public contract. All six bases, seven categories, anatomy/state/input map, counterexamples, 13 component-specific invariants, tolerances, planned scenarios and pre-test spatial envelope are preserved there.

## Inventory amendments

| Revision/time | IDs | Timing and trigger | Source/rationale | Affected checks |
| --- | --- | --- | --- | --- |
| v1.1, source fetched 2026-11-28 19:52:48 UTC | IB-01/03/07 | After initial browser runs: pinned source became accessible through direct official raw fetch after web-tool cache misses. | Saved `androidx-small-icon-button-tokens.kt` from revision `89d9aa6a5b9fc6e4847002be42f3c6891b091c9e`, token version14_1_0. Confirms public small geometry (40px height,24px icon,4/8/14px side spacing), round/square/pressed/selected shape roles. No criterion changed. | Existing raw size/shape evidence compared with source; broader size source fetch planned. |
| v1.2, recorded 2026-11-28 19:54:46 UTC | IB-14 visual/accessibility | Discovered after observing standard selected/unselected pair: only icon color appears different with unchanged child glyph; invisible shape does not communicate state. | New sources `https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html` (updated2025-09-16) and `https://developer.android.com/develop/ui/compose/components/icon-button` (updated2026-11-18), live accessed2026-11-28. Independently support a visible non-color state cue; Android example consumer supplies filled vs outlined icons. This does not create a new requirement to mutate arbitrary consumer icon children. | New targeted pair/control color/shape measurements and reviewed crop; document proposal if public docs omit consumer obligation. |

IB-14: For standard toggles with constant meaningful glyph and no external state text, selected/unselected state must have a non-color visual cue, or a qualifying ≥3:1 luminance difference. This is a derived WCAG UI rationale for the complete consumer composition, not an assertion that the library can infer alternate artwork. Allowed exception: consumer swaps outlined/filled icon or supplies equivalent visible state indication. Decision method: compare actual SVG paths, surface paint/borders, geometry and foreground luminance before/after, view unfocused/nonhovered states, and compare documented example with Android reference. Runtime attribution remains open until discrimination; docs/example improvement can be proposed without labeling all standard compositions defective.

## Execution and invariant results

Final execution results are appended below. Existing scripts: `audit.ts` and immutable `harness-v1.tsx`/`harness.html`; every browser confirmed data-harness-version=1. No harness edits or stale-fixture attempts. Browser launch requires authorized escalation because sandbox denies loopback. Firefox uses documented isolated CFFIXED_USER_HOME. No production source/tests/baselines changed.

## Anomalies and investigation beyond assertions

- **A-01, IB-13:** initial combined Chromium stress log contains one dynamic keyboard click at the boundary of a Space/unmount sequence; Firefox/WebKit do not. Possible native event timing, React update race in diagnostic, or cancellation defect. Logs retained in chromium/results.json. Discriminating follow-up: isolate phases with document event trace, wait for actual node detachment before keyup, compare native button. Affected unmount cancellation claim UNVERIFIED pending follow-up.
- **A-02, IB-09:** initial Firefox focus tooltip text was empty after scripted focus; Chromium/WebKit populated. Could reflect programmatic focus-visible/input modality after prior pointer sequence. Follow-up real Tab and pointer hover controls needed. Parent Tooltip audit should receive any independently reproduced component issue.
- **A-03, IB-05/09:** axe reports no violations but one incomplete aria-valid-attr-value in all engines: closed Tooltip trigger retains aria-describedby referencing unmounted tooltip ID. This is Tooltip integration, not IconButton naming failure. Manual DOM/open-state control required; handoff relevant evidence to Tooltip reviewer/parent.
- **A-04, IB-06/14:** constant-child standard toggle pair appears color-only in ordinary themes. Source verification supports consumer-provided icon swap. Investigate exact paint and luminance; distinguish complete-composition accessibility from runtime component default responsibility. No confirmed runtime defect assigned from appearance alone.
- **A-05, IB-11:** XL wide visual is clipped in deliberately narrower scrolling parent. Initial contract explicitly permits scrolling when parent smaller than fixed specified geometry. Verify horizontal scroll/hit access rather than treat documented parent clipping as product defect.

## Component checklist

Final checklist appears below. No baseline candidates generated; human signoff not applicable to this audit; baseline approval remains UNVERIFIED and is not provided.

## Findings and handoff

No confirmed IconButton implementation defect in the executed scope. One low-priority documentation proposal; details below. No implementation fixes authorized; fixes and independent re-verification would be a subsequent stage.

## Final execution and invariant results

Inventory v1 plus v1.1/v1.2 amendments used. Accurate discovery save: 2026-11-28T19:48:29.602Z (initial narrative minute rounded); first UI check 2026-11-28T19:51:55.725Z.

Built Storybook6106, independent public-package Vite6206 and production Next3100 used. Node26.13.1/npm11.20.0 via asdf. macOS arm64. Chromium156.0.8078.4, Firefox157.0 (isolated CFFIXED_USER_HOME), WebKit27.2. Desktop1280×960; constrained320×800; resize1440×900; touch390×844@2x. Material light/dark, expressive dark, system light/dark, expressive/standard motion, normal/reduced and emulated forced colors.

Commands executed: asdf exec node audit.ts <engine>, investigate.ts <engine>, native-control.ts <engine>, touch.ts, official-sources.ts, supplement.ts, rest-state-evidence.ts and native frame/contact-sheet tooling; all diagnostic paths isolated here. Initial sandbox curl failed because loopback is restricted; authorized escalated browser/HTTP runs succeeded. Missing system ffmpeg and Python Pillow were environment probes only; bundled Playwright ffmpeg successfully decoded retained video. No global suite/build/formatter/baseline command was run. Existing test sources were audited only after discovery; their outcomes were not used as oracles.

Official MD3 source became accessible in real Chromium: specs HTTP200, text and screenshot saved. All five pinned AndroidX size token files and color token files retrieved, preserving copyright; attempted StandardIconButtonTokens filename returned404 and actual IconButtonTokens.kt succeeded. MD3 page confirms existing criteria, so no threshold changed. Figma unavailable and not claimed.

| Invariant | Status | Expected vs observed and evidence adequacy |
| --- | --- | --- |
| IB-01 | PASS |180 cells across3 engines exactly match public size/width/icon dimensions and centering±0.5px; targets≥48px. matrix-validation.json has0 violations. Pinned AndroidX sizes independently read. |
| IB-02 | PASS |Adjacent XS narrow48px targets are disjoint and both inner edge hit clicks activate only their owner. Primary motion paired boxes never move outside±0.5px. |
| IB-03 | PASS |Ordinary omits aria-pressed; frozen false survives11 clicks; round false→true settles12px, square false→true20px in small default theme; stable names. Native-controlled consumer owns state. |
| IB-04 | PASS for executed input |Enter and Space each activate once; Tab skips disabled; drag-out/blur cancellation controls produce0 callbacks in3 engines. Original combined sequence ambiguity retained under IB-13. |
| IB-05 | UNVERIFIED overall |Own names/labelledby, decorative aria-hidden children, native ref, empty-name TypeErrors and keyboard focus pass. Axe0 violations in3 engines but1 Tooltip-related incomplete IDREF each; no AT session. |
| IB-06 | PASS for tested presentation |Actual themes/forced-color/focus images viewed. Minimum enabled icon contrast5.526:1 across36 theme-state cells per engine; system focus6.055:1 light/11.300:1 dark. Disabled contrast exempt; docs proposal IB-14 qualified. |
| IB-07 | PASS representative motion |Primary stable bounding boxes and actual intermediate radii; subsequent screenshot-free expressive/standard forward/reverse/rapid retarget controls nontruncated with adequate cadence and native visible interpolation. No blanket no-overshoot oracle. |
| IB-08 | PASS executed scope |Ink masked to visual surface, no leftover after release/stress; disableRipple/reduced/forced-color suppression retains focus. Touch starts after150ms, scroll pointercancel leaves no ink or click. |
| IB-09 | UNVERIFIED |Tooltip real Tab/hover and modal actions/ref/focus return work in3 engines. Closed Tooltip IDREF relation remains delegated anomaly A-03; other composition surfaces not independently approved. |
| IB-10 | PASS |Default button never submits; explicit submit once includes intent=save; disabled submit never submits in3 engines. Controlled selection not represented as automatic hidden form value. |
| IB-11 | UNVERIFIED beyond tested limits |320px/RTL/200% inherited font scale and resize preserve state. XL wider than its parent scrolls and clicks correctly. Actual browser UI zoom and active-press resize unexecuted. |
| IB-12 | PASS scoped fixtures |Root and direct subpath consumers load geometry/CSS without aggregate import. Style tag count3→3 after interaction. Native Node SSR rejects empty names and renders native button. Production Next server markup and hydrated count/toggle behavior work without console/hydration errors. |
| IB-13 | UNVERIFIED original sequence |Disable press, repeated clicks, blur/drag cancellation, reenabling and synchronized real unmount all clean in3 engines. Original Chromium dynamic click attribution remains uncertain; preserved rather than silently removed. |
| IB-14 | Proposal / consumer composition limitation |Constant-child standard toggle is color-only at rest with low state luminance ratios, confirmed against transparent paint/no focus/hover/layer. Alternate consumer outline/filled icon fixes composition without runtime API changes. Documentation proposal, not confirmed implementation violation. |

Spatial evidence: primary recordings: chromium 70 paired samples, max gap25.8ms, 34 distinct radii; firefox 127 paired samples, max gap16.0ms, 65 distinct radii; webkit 72 paired samples, max gap34.0ms, 37 distinct radii. No geometry violations/truncation/missing pairs. Reduced recordings16/24/17 frames; gaps18.1/11/31ms. Screenshot-free controls:

| Engine | Scheme | Paired frames | Max gap(ms) | Distinct corner poses |
| --- | --- | --- | --- | --- |
| chromium | expressive | 174 | 54.8 | 89 |
| chromium | standard | 172 | 27.9 | 81 |
| firefox | expressive | 331 | 23.0 | 193 |
| firefox | standard | 331 | 20.0 | 175 |
| webkit | expressive | 181 | 25.0 | 95 |
| webkit | standard | 181 | 32.0 | 95 |

All control spatial analyses have0 violations and adequate nontruncated sampling; native25fps contact sheets actually viewed. Computed radius may overshoot full rounding (e.g.29.31px vs28px) while the browser physically clamps rounded geometry and boxes remain fixed; this is permitted expressive motion, not a defect. Native frames cannot prove sub-frame behavior. Initial screenshot-interleaved video has capture artifacts and is not the final motion oracle.

## Final anomaly dispositions

- A-01: **unconfirmed original timing anomaly**. Synchronized detached-node, blur, drag-out and disabled-keyboard controls produce0 unexpected callbacks in all3. Original combined stress log lacks phase timestamps to attribute its one Chromium callback, so historical sequence remains UNVERIFIED. A future exact-sequence reproduction should capture event phase/React detach timestamp and compare native button. No confirmed product defect or speculative issue requested.
- A-02: **focus-path limitation**. Real Tab creates focus-visible and shows the Tooltip in all3; pointer hover also works. Initial Firefox programmatic-focus-only sample did not establish keyboard behavior. No IconButton defect; raw observations retained for Tooltip owner.
- A-03: **unconfirmed integration relation, handed off**. Closed Tooltip trigger keeps aria-describedby for an absent node; opening through real Tab/hover mounts the node and correct text. Axe records this as incomplete, not a violation. IconButton's own accessible name stays correct. Tooltip owner must resolve intended lifecycle/AT consequences; affected integration claim remains UNVERIFIED.
- A-04: **documentation improvement proposal IB-P01**. Official MD3 explicitly makes standard resting container invisible; Android example swaps consumer glyph. Thus the component color/shape mechanism is intended; consumer unchanged-glyph composition needs guidance, not arbitrary icon rewriting. Rest-state evidence verifies opacity0, no hover/focus, identical paths and transparent backgrounds/borders.
- A-05: **intended constrained-parent behavior**. A fixed184×136px visual in120px content width cannot fit; initial exception permits horizontal scrolling. Scroll/access control activates exactly once in all3 and reveals hidden content; no shrink/bounds defect.
- A-06, discovered during native review: **confirmed recorder artifact**. First Chromium video contains a gray padded tile near4.42s. Full native frame shows the locator screenshot copied at the top of a gray padded recording canvas, rather than the rendered page viewport. Screenshot-free native controls have uniform frames only before the page first renders (3/11/19 initial frames in Chromium/Firefox/WebKit), then no uniform loss during motion. Actual rAF boxes/poses remain continuous. Original frame and both controls retained; motion signoff uses clean controls.
- A-07, discovered during documentation evidence review: **diagnostic state artifact**. Initial standard-guidance-light/dark screenshots taken immediately after blur retain fading focus layers and are not resting-state evidence. A new rest-state-evidence.ts run waits for stable state, measures pseudo-layer opacity0 and preserves earlier images. Use standard-guidance-rest-* images for proposal.

## Final component checklist

| Category | Status | Evidence / limits |
| --- | --- | --- |
| Functional correctness | PASS | All 180 documented size/width/variant cells, default/toggle/frozen state, refs and native form controls checked; no claim about arbitrary consumer overrides. (matrix-validation.json, server-render-controls.json, chromium/results.json, firefox/results.json, webkit/results.json) |
| Behavioral correctness | UNVERIFIED | Synchronized cancel/disabled/unmount controls and event counts pass; initial combined Chromium click attribution remains A-01. (chromium/results.json, chromium/investigation.json, firefox/investigation.json, webkit/investigation.json) |
| Visual correctness | PASS | Viewed actual size/theme/focus/motion/RTL images and compared accessible MD3 anatomy/roles/corners; standard unchanged-glyph composition motivates a docs proposal. No Figma parity. (chromium/consumer-size-matrix.png, chromium/consumer-themes.png, chromium/standard-guidance-rest-light.png, official-md3-browser.txt) |
| Motion correctness | PASS | Representative medium press/release, forward/reverse and rapid retargeting in expressive/standard, plus reduced motion. Paired recordings nontruncated; all max gaps below declared100ms; actual radii and native frames inspected. No universal size-combination or sub-frame claim. (chromium/normal-motion.json, firefox/normal-motion.json, webkit/normal-motion.json, chromium/native-control/results.json, firefox/native-control/results.json, webkit/native-control/results.json, native-control-frame-scan.json) |
| Layout stability | PASS | Target, visual and icon boxes stable within0.5px in primary motion; disjoint adjacent XS targets and paired containment checked. (matrix-validation.json, chromium/normal-motion.json, firefox/normal-motion.json, webkit/normal-motion.json) |
| Accessibility | UNVERIFIED | Zero axe violations in all3 engines; names, decorative children, ref/native roles, stable aria-pressed and visible focus verified. Closed Tooltip IDREF incomplete A-03 and consumer non-color cue guidance remain qualified; AT not exercised. (chromium/axe.json, firefox/axe.json, webkit/axe.json, supplement-results.json, server-render-controls.json, rest-state-evidence.json) |
| Keyboard interaction | PASS | Enter/Space once, Tab order/disabled skipping, frozen state, ref focus, blur cancellation, real-Tab tooltip and modal focus return checked in all3. (chromium/results.json, firefox/results.json, webkit/results.json, chromium/investigation.json) |
| Touch interaction | PASS | Chromium real emulated touch quick tap, delayed hold, native scroll pointercancel, disabled/reduced/RTL adjacent taps. Physical devices and other engines touch remain untested. (touch/results.json, touch/touch-motion.json, touch/long-press.png) |
| Responsive behavior | UNVERIFIED | 320px/RTL/200% inherited text and resize to1440px pass; constrained XL scroll hit works. Actual browser UI zoom and active-press resize unexecuted. (chromium/rtl-320-controls.png, chromium/rtl-320-constrained.png, chromium/investigation.json) |
| Integration | UNVERIFIED | Nested tooltip+dialog action and focus return, nearest theme and native forms pass. A-03 closed-tooltip relation deferred to its independent owner. (chromium/nested-overlay.png, chromium/investigation.json, firefox/investigation.json, webkit/investigation.json) |
| Theme compatibility | PASS | Material light/dark, nested expressive dark, system light/dark and emulated forced colors covered; enabled icon contrast minimum5.526 and system focus6.055/11.300. (chromium/consumer-themes.png, webkit/consumer-themes.png, supplement-results.json, chromium/forced-colors-focus.png) |
| RTL | PASS | Logical target/icon alignment, long localized accessible name and independent adjacent actions preserved at320px; consumer artwork direction remains caller-owned. (chromium/results.json, firefox/results.json, webkit/results.json, touch/results.json) |
| SSR and hydration | PASS | Native Node SSR public subpath and production Next server HTML render named buttons; after hydration keyboard/pointer count2 and selected state work without console/hydration errors. (server-render-controls.json, chromium/next-response.html, chromium/results.json, firefox/results.json, webkit/results.json) |
| RSC compatibility | PASS | Production server route imports public IconButton composition and emits named markup; intentional interactive client boundary retained. No claim about all bundlers/framework versions. (chromium/next-response.html, server-render-controls.json) |
| Browser compatibility | PASS | Actual Chromium156.0.8078.4, Firefox157.0, WebKit27.2 desktop workflows checked; Firefox isolated CFFIXED_USER_HOME workaround. Other versions/devices unverified. (chromium/results.json, firefox/results.json, webkit/results.json, supplement-results.json) |

## Findings and handoff

**0 confirmed IconButton implementation defects. 1 low/P3 improvement proposal: IB-P01, Document non-color state feedback for standard IconButton toggles.** See findings.json for English issue-ready fields, actual reproduction, sources, relative image/raw paths and acceptance criteria. Tooltip relation is a handoff observation and not counted as IconButton finding. No fixes or baseline approvals performed; no QA re-verification of a fix is claimed.

Oracle/test gaps:

- IconButton has colocated behavior/type tests but no entries in docs/testing/ui-requirements.json; catalog-level specification coverage cannot report its contract completeness.
- Existing IconButton motion checks assert final radii/opt-outs, not intermediate paired rectangles, reverse transitions, cadence, native poses or rapid retargeting.
- Locator screenshots can temporarily feed cropped images into Chromium screencast video, causing gray padded native frames; isolate screenshots from a separate native-motion video control.
- Programmatic focus after pointer input is not equivalent to keyboard focus-visible; compare real Tab and hover before diagnosing tooltip integration.
- Zero axe violations does not mean every relationship is verified: the closed Tooltip IDREF is an incomplete finding requiring manual attribution.
- Diagnostic screenshots immediately after blur can retain fading focus layers; record actual pseudo-element opacity and settle state before judging resting presentation.

Remaining UNVERIFIED:

- A-01 original combined Chromium Space/unmount sequence has one unattributed dynamic click; synchronized detached-node controls pass in all engines, but original event attribution cannot be recovered from its limited log.
- A-03 Tooltip retains a closed aria-describedby target that is absent from DOM; independent Tooltip owner must assess intended lifecycle, AT impact and ownership. No IconButton runtime defect assigned.
- Real browser UI zoom, resize during an active press, transformed ancestor stress and oversized/non-SVG child-content boundary scenarios were not executed.
- Physical touch devices, screen readers, hardware high-contrast settings and browsers outside the three installed engines were not tested.
- Normal detailed motion sampling uses representative medium geometry; not every size/width/shape/theme combination has full intermediate coverage.
- Figma parity was not requested or accessed; no Figma comparison or baseline approval is claimed.
- Formal performance budget, packed-package bundler matrices and all RSC environments beyond production Next fixture/native SSR are outside this focused UI execution.

Accessible references: official MD3 specs page rendered in Chromium (official-md3-browser.txt/png); Android Developers icon-button page updated2026-11-18; Base UI button live1.9.0; pinned AndroidX revision89d9aa6a5b9fc6e4847002be42f3c6891b091c9e token files stored here; W3C APG Button; WCAG2.2 Understanding1.4.1/1.4.11/2.5.8; public docs/types at auditHEAD. Full Figma parity and human baseline review are NOT APPLICABLE to this audit, and no baseline approval is supplied.

Images actually opened with vision tooling (44):

- test-results/ui-review/2026-11-28/icon-button/chromium/consumer-controls.png
- test-results/ui-review/2026-11-28/icon-button/chromium/consumer-size-matrix.png
- test-results/ui-review/2026-11-28/icon-button/chromium/consumer-themes.png
- test-results/ui-review/2026-11-28/icon-button/chromium/keyboard-focus.png
- test-results/ui-review/2026-11-28/icon-button/chromium/motion-press-native.png
- test-results/ui-review/2026-11-28/icon-button/chromium/motion-release-native.png
- test-results/ui-review/2026-11-28/icon-button/chromium/reduced-no-ripple-focus.png
- test-results/ui-review/2026-11-28/icon-button/chromium/forced-colors-focus.png
- test-results/ui-review/2026-11-28/icon-button/chromium/rtl-320-controls.png
- test-results/ui-review/2026-11-28/icon-button/chromium/rtl-320-constrained.png
- test-results/ui-review/2026-11-28/icon-button/chromium/nested-overlay.png
- test-results/ui-review/2026-11-28/icon-button/firefox/consumer-size-matrix.png
- test-results/ui-review/2026-11-28/icon-button/firefox/keyboard-focus.png
- test-results/ui-review/2026-11-28/icon-button/firefox/motion-press-native.png
- test-results/ui-review/2026-11-28/icon-button/firefox/motion-release-native.png
- test-results/ui-review/2026-11-28/icon-button/webkit/consumer-themes.png
- test-results/ui-review/2026-11-28/icon-button/webkit/motion-press-native.png
- test-results/ui-review/2026-11-28/icon-button/webkit/motion-release-native.png
- test-results/ui-review/2026-11-28/icon-button/webkit/next-icon-integration.png
- test-results/ui-review/2026-11-28/icon-button/chromium/storybook-variants.png
- test-results/ui-review/2026-11-28/icon-button/chromium/storybook-sizes.png
- test-results/ui-review/2026-11-28/icon-button/touch/long-press.png
- test-results/ui-review/2026-11-28/icon-button/touch/reduced-touch.png
- test-results/ui-review/2026-11-28/icon-button/touch/rtl-touch-targets.png
- test-results/ui-review/2026-11-28/icon-button/firefox/investigation-tooltip-keyboard.png
- test-results/ui-review/2026-11-28/icon-button/chromium/constrained-scrolled-control.png
- test-results/ui-review/2026-11-28/icon-button/official-md3-browser.png
- test-results/ui-review/2026-11-28/icon-button/chromium/native-frame-01.png
- test-results/ui-review/2026-11-28/icon-button/chromium/native-motion-contact-sheet.png
- test-results/ui-review/2026-11-28/icon-button/firefox/native-motion-contact-sheet.png
- test-results/ui-review/2026-11-28/icon-button/webkit/native-motion-contact-sheet.png
- test-results/ui-review/2026-11-28/icon-button/chromium/gray-native-full-frame.png
- test-results/ui-review/2026-11-28/icon-button/chromium/native-control/native-contact-sheet.png
- test-results/ui-review/2026-11-28/icon-button/firefox/native-control/native-contact-sheet.png
- test-results/ui-review/2026-11-28/icon-button/webkit/native-control/native-contact-sheet.png
- test-results/ui-review/2026-11-28/icon-button/chromium/standard-guidance-light.png
- test-results/ui-review/2026-11-28/icon-button/chromium/standard-guidance-dark.png
- test-results/ui-review/2026-11-28/icon-button/firefox/standard-guidance-light.png
- test-results/ui-review/2026-11-28/icon-button/webkit/standard-guidance-dark.png
- test-results/ui-review/2026-11-28/icon-button/chromium/standard-toggle-state-comparison.png
- test-results/ui-review/2026-11-28/icon-button/chromium/standard-guidance-rest-light.png
- test-results/ui-review/2026-11-28/icon-button/chromium/standard-guidance-rest-dark.png
- test-results/ui-review/2026-11-28/icon-button/firefox/standard-guidance-rest-light.png
- test-results/ui-review/2026-11-28/icon-button/webkit/standard-guidance-rest-dark.png

Overall: **UNVERIFIED** for unrestricted catalog approval because the qualified original timing observation, Tooltip integration relation and declared boundary/hardware checks remain unresolved/unexecuted. Narrow PASS scopes above are current evidence, not generalized approval.

## Focused source/native-contract supplement — 2026-11-28T22:11:02.669Z

Pre-control exposure/applicability and IB-15/16 criteria saved in native-contract-discovery.md before new component checks. Initial inventory and completed run remain preserved.

### Official source reconciliation amendment — 2026-11-28T22:17:14.658Z

Actual linked Guidelines/Accessibility article content is now independently read. This adds source support to IB-14: the official guideline explicitly asks consumer toggle artwork to switch outlined/unselected to filled/selected, or increase selected icon weight where fill is unavailable; it applies to toggle compositions across variants. Existing public children ownership remains unchanged, so the existing documentation proposal is strengthened rather than misclassified as automatic icon substitution defect.

IB-17 / integration + accessibility (documentation proposal, discovered after original UI observation): official web guidance expects an action tooltip. Public IconButton owns native action semantics and accepts caller icon/labels, while public Tooltip supplies supported composition. A component-specific docs example/link should explain this consumer responsibility. This criterion concerns guidance completeness and does not invent a previously promised automatic Tooltip runtime API. Existing original tooltip integration evidence can demonstrate composition capability; no repeated successful matrix or new runtime defect is inferred from this source. Docs review decision: whether IconButton guidance mentions/link Tooltip composition; current document has0 Tooltip mentions.

Source reads initially sampled181-character application shells after1.8s. They were retained as inadequate loading samples, not access failures. New article-ready waits reached full Guidelines7023/Accessibility2963-character text, HTTP200, with0 request failures. Source screenshots were viewed. Full source bodies remain local official-* references and are removed from direct finding evidence.

### Focused closure results — 2026-11-28T22:17:14.777Z

This additive supplement supersedes the earlier unrestricted verdict while preserving the completed original evidence/inventory. Prior metadata snapshots are summary.before-source-native-closure.json, findings.before-source-native-closure.json and report.before-source-native-closure.md.

**Current overall verdict: FAIL.** IB-D01 is a newly confirmed medium/P2 native-contract defect. Ordinary hidden=true is accepted, but direct and ref/DOM-forwarded IconButton render48×48 with1 client rectangle and display:inline-flex in Chromium156.0.8078.4, Firefox157.0 and WebKit27.2. They enter Tab/role exposure and each receives3 callbacks from real Enter, Space and mouse. Equivalent bare/function-forwarded native controls have display:none,0 rectangles/geometry and0 callbacks. Disabled control remains inactive; visible IconButton remains a working native button. Caller styles contain no display override. Source root display rule explains the failure; no implementation fix was applied.

Criteria saved mechanically 2026-11-28T22:11:02.669Z; first new component UI 2026-11-28T22:12:25.481Z. Immutable fixture marker native-contract-1 verified in every engine. Diagnostic typecheck exits0: hidden accepted; render/component rejected. **Polymorphic function rendering div: NOT APPLICABLE**. Ref-forwarded wrappers in the accepted native-button contract return BUTTON correctly. No any-cast or unsupported runtime replacement tested.

| Added invariant | Current status | Evidence / decision |
| --- | --- | --- |
| IB-15 ordinary hidden | FAIL | All3 engines direct/wrapped hidden IconButton violate exact0-box/focus/input contract; bare equivalents pass. Native-contract-control.json/raw.json and3 viewed images. |
| IB-16 native forwarding / replacement scope | PASS native forwarding; NOT APPLICABLE polymorphic div | BUTTON refs/DOM props preserved; hidden styling fails separately. Rejected replacement API type controls pass. |
| IB-14 source reconciliation | Low proposal strengthened | Direct Guidelines explicitly support consumer outlined/filled or heavier selected glyph. No arbitrary child mutation requirement introduced. |
| IB-17 Tooltip composition documentation | Low proposal | Official web Hover guidance +0 Tooltip mentions in component docs; existing supported real-Tab/hover wrapper evidence reused. No automatic runtime-tooltip failure claimed. |

Sanitized source metadata is source-access-control.json: exact Specs source reused from successful original browser read; actual linked Guidelines/Accessibility both HTTP200 with article content, independently read. First181-character app-shell samples are retained as inadequate loading attempts, resolved by explicit article-ready waits. New source facts confirm existing dimensions/colors/corners,≥3:1 icon contrast, native keyboard controls and48px nested targets; no successful matrix repeated or old threshold changed. Full source payloads remain local official-* references and are not direct finding evidence. Source images viewed: official-guidelines-wait-control.png, official-accessibility-wait-control.png.

Updated checklist rows Functional, Behavioral, Visual, Layout stability, Accessibility, Keyboard, Integration and Browser compatibility are **FAIL** for IB-15. Prior narrow PASS/UNVERIFIED outcomes are retained in the original report and statusBeforeNativeContract fields. Motion, theme, RTL, touch, SSR/RSC and responsive results retain their earlier scoped evidence/limits; no new unexecuted scenario is credited. Three new library images actually viewed: native-contract/{chromium,firefox,webkit}/hidden-native-comparison.png.

Findings now:1 confirmed defect (IB-D01 medium/P2),2 low/P3 documentation proposals (IB-P01 artwork; IB-P02 Tooltip composition). Shared consolidation should only include other components independently confirmed by their owners; this audit establishes IconButton only. Existing A-01 timing and A-03 Tooltip lifecycle limits remain unresolved and are not reclassified. No source/tests/baselines/GitHub/global build changes.
