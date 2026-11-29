# Menu root — independent UI QA report

Overall: **FAIL**. Eight findings: three confirmed root defects, two unresolved investigations and three optional capability proposals. The dated source-access closure below verifies the exact official articles and pinned references. No product source, tests, thresholds, baselines or implementation documentation changed. Child owners remain independent; composition here verifies root integration.

Original task: comprehensive independent catalog QA/backlog, recorded in orchestration/original-user-request.md. Worktree: /Users/abriginets/react-md3e, HEAD7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer: /root/qa_menu. Public built package used in every component harness; shared tooling imports are diagnostic only. Parent handles GitHub and artifact publication.

## UI Invariant Discovery — complete before testing

Immutable [initial-inventory.md](initial-inventory.md) saved at **2026-11-28T20:20:46Z** (file birth; header rounded to20:20). First component UI check **2026-11-28T20:24:28.727Z**. It records all six bases, the anatomy/state/input map, legitimate counterexamples, all seven applicable categories, MNU-01–16, predeclared tolerances/evidence adequacy and the finite scenario matrix.

Prior exposure: public design document necessarily exposed implementer motion/coverage prose before discovery; it was recorded and not treated as a result oracle. No implementation source, existing outcomes, screenshots or traces read before inventory. After saving, parent disclosed FabMenu late-ref portal and SplitButton focus-modality observations; direct Menu controls were still run independently. Later parent mentioned an unrelated native-video artifact; it was treated only as a candidate control rationale.

Accessible sources (accessed2026-11-28): [Android menu guidance](https://developer.android.com/develop/ui/compose/components/menu), [W3C menu button APG](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/), [W3C menu APG](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/), [WCAG2.2](https://www.w3.org/TR/WCAG22/), [Label in Name understanding](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html), [WAI-ARIA1.2 Menu](https://www.w3.org/TR/wai-aria-1.2/#menu), and post-test [Material desktop components guidance](https://m3.material.io/foundations/desktop/components) supporting the optional context-menu use case. Local public Menu docs/types and README at the audited HEAD supplied explicit web-adaptation contracts.

Material menu [overview](https://m3.material.io/components/menus/overview), [specs](https://m3.material.io/components/menus/specs), [guidelines](https://m3.material.io/components/menus/guidelines) and [accessibility](https://m3.material.io/components/menus/accessibility) exposed only JavaScript-required content in this tool. GitHub/raw access to the documented pinned AndroidX MenuTokens revision33b3d2d28722bf91670634ab0e707192330de497 failed. No Figma nodes inspected. These gaps preclude official pixel/token parity, not independently reasoned UI constraints.

## Inventory amendments

| Revision/time | Affected IDs | Trigger/timing | Rationale/change | Preserved evidence/rerun |
| --- | --- | --- | --- | --- |
| Exposure note, after initial discovery | MNU-13 | Parent shared FabMenu later-sibling host finding and SplitButton Firefox focus-modality investigation after inventory save, before own relevant scenario. | Direct Menu consumer + earlier/later host control required; no inherited verdict. SplitButton visual modality is outside owner scope unless independently reproduced/attributed. | Initial own harness results retained; control-v1.tsx/investigate.ts added. |
| Amendment A1, discovered after observing Chromium/Firefox native rectangles | MNU-08 | Original fixed popup-top rule reports approximately4px displacement; native heights do interpolate. | Public contract says unfold from positioning anchor. A legitimate anchor-unfold can scale the documented4px gap together with the surface. Keeping the surface's top fixed was an unnecessarily narrow derived oracle, not an explicit requirement. Revised central bottom-start envelope allows trigger-bottom→surface-top gap0–4×1.05px, retaining0.5px rounding tolerance, no meaningful trigger overlap, stable width/x, height<=1.05 final, viewport containment and glyph size. This permits the documented Expressive scale overshoot without accepting unbounded drift. | Original y-rule violations remain in *-spatial.json and audit-results.json. New motion-control.ts records fresh real-clock/native-video cases against revised contract; analyze original recordings separately. No component code or threshold changed. |


Post-test capability review: README lists missing context gestures, horizontal menus and Material3 baseline appearance. All three are recorded as distinct low-priority proposals MNU-P01–03, not runtime defects. Horizontal anatomy and baseline tokens require fresh source discovery before implementation; no MD2 alias, menubar substitution or PNG baseline update is implied.

## Execution and invariant results

Inventory used: version1 plus preserved A1 motion-envelope correction, appended before fresh affected recording. Environment: macOS arm64; Node26.13.1/Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0 (isolated CFFIXED_USER_HOME), WebKit27.2; built public package at7d51532e4ab8785c9ccca063079a47de7272f435; diagnostic Vite6206, Storybook6106, production Next3100.

Executed commands (all output isolated here):

- asdf exec node run-audit.ts:47 main cases; Chromium nested-tree keyboard attempt timed out waiting for invisible child; retained in audit-run.log/audit-results.json.
- asdf exec node investigate.ts: earlier/later container, paced native form/keyboard, false/prevent/default primitive cancellation and Tab controls. Locator-based modal outside-action attempt times out as the modal inert layer correctly intercepts; retained in investigation-run.log.
- asdf exec node motion-control.ts: fresh A1 native real-clock motion,0/30/60/150ms navigation, nested Dialog/Popover Escape and pointer submenu action. No CSS duration manipulation, animation pause/seek or fake clock.
- asdf exec node final-controls.ts: outside-only false/prevent veto, actual coordinate outside action, Tab-reason veto, documented context gap, RTL submenu and production streamed menu action.
- asdf exec node edge-checks.ts: remaining centered placements, all-disabled content, absolute positioning, finalFocus=false, names/refs, Arabic2x text at320px and surface grouping geometry.
- asdf exec node make-evidence.ts: bundled Playwright ffmpeg1013 decodes native VP9 videos without external installers, all67/79/73 frames retained in contact sheets.
- asdf exec node firefox-paint-control.ts:14 normal live PNGs,14 reduced PNGs and an independent browser decoder control. Report assembly via write-deliverables.ts, capability-notes.ts and write-report.ts.

Sandbox loopback initially refused; the authorized escalated command accessed the local service. Firefox uses per-agent CFFIXED_USER_HOME as the supplied macOS environment workaround. Immutable harness module names and explicit DOM version markers were checked; no module was edited and silently reused through Vite HMR. No global builds, formatters, test suites, package mutations, baseline generation or retries were run.

| Invariant / version | Status | Expected vs observed / executed scope | Evidence | Adequacy limits |
| --- | --- | --- | --- | --- |
| MNU-01 | PASS | Native and forwarded button open/name/expanded semantics; single button, form-safe type=button, retained trigger and popup refs, aria-label override. | audit-results.json; investigation-results.json; edge-checks.json | Context gestures are intentionally absent, tracked as proposal MNU-P01. |
| MNU-02 | FAIL | Controlled hold resists requests; external open prop commits synthesize no callbacks. Tab reason is focusOut, not tabKeyDown (MNU-F03). | audit-results.json; investigation-results.json; final-controls.json | No PASS for the whole event contract from successful state transitions. |
| MNU-03 | FAIL | False/newly-prevented open and close requests keep state. Outside false veto loses item focus/arrow navigation and repeats callback (MNU-F02). | investigation-results.json; final-controls.json | Escape works when independently permitted. |
| MNU-04 | PASS | keepMounted default retains unchecked→checked through reopen; false resets uncontrolled state. Closed a11y snapshots exclude menu, closed axe empty. Disabled trigger and all-disabled/empty content cannot activate; Escape recovers. | audit-results.json; edge-checks.json | All-disabled initial focus may be popup; no requirement that first disabled row initially receives focus. |
| MNU-05 | PASS | Default gap within0.5px; separate geometry anchor shifts popup while trigger retains name/ownership. All12 input placement values/four corners fit; top/left/end cases may collide and flip alignment/side as allowed. | audit-results.json; edge-checks.json | Endpoints/settled scope only; full placement×motion Cartesian product unexecuted. |
| MNU-06 | PASS | 40rows at320×240 expose internal scrolling; End brings row40 into hit region and real selection closes. Resizing open to280×200 remains contained. Default463px cap/192px width and long text280px width fit documented bounds. | audit-results.json; chromium-short-long.png; webkit-short-long.png | Offscreen scroll rows are permitted; some grouped examples intentionally scroll beyond480px cap. |
| MNU-07 | UNVERIFIED | Default portal escapes transformed overflow-hidden parent; neighbor geometry stable. English/Arabic2x text wraps without page overflow. Actual rectangles stable in motion. | audit-results.json; edge-checks.json; motion-controls.json | Firefox intermediate paint/capture anomaly remains unresolved despite geometry success (MNU-I01). |
| MNU-08 v1→A1 | UNVERIFIED | Original fixed-top rule failed; A1 gap0–4×1.05 plus0.5px tolerance passes fresh shared actual-rectangle analysis all3. Width/x/height/viewport and text-height constraints pass, with real intermediate poses. | *-spatial.json; *-motion-A1.json; motion-controls.json; native contact sheets | Chromium/WebKit central native unfolding reviewed; Firefox missing paint in video unresolved. No sub-frame certainty. |
| MNU-09 | PASS | All3 reduced contexts report0 finite popup animations and satisfy viewport spatial contracts; normal close/reopen interruption ends at current state and accepts a real action without ghost surface. | audit-results.json; *-reduced-motion.json; engine-visuals-contact.png | Root finite transitions only; child ripple/physical device behavior excluded. |
| MNU-10 | UNVERIFIED | Viewed normal/dark/vibrant/grouped/RTL/forced-color/large-text states. Default padding4/gap2/radius16; grouped surfaces align with2px separation, padding4 and16/8 corner hierarchy. | edge-checks.json; viewed images below | No accessible current Material token table/Figma parity; Firefox paint anomaly and child-name axe attribution unresolved. |
| MNU-11 | FAIL | Normal keyboard opening, disabled focus/inactivity, End/Home/typeahead, loop=false endpoint and Tab focus progression executed. Outside false veto breaks arrow navigation; Tab reason mismatch confirmed. | audit-results.json; investigation-results.json; final-controls.json; motion-controls.json | 1–5ms back-to-back keys sometimes omit intermediate targets;30/60/150ms controls pass. Extreme-cadence scope remains unconfirmed. |
| MNU-12 | FAIL | Modal wheel blocks page scroll; nonmodal scrolls400px. Coordinate-based outside click blocks action when modal and executes it nonmodal. Canceled outside false path loses focus (MNU-F02). | audit-results.json; final-controls.json | Original locator outside click timed out because expected modal inert layer intercepted it; corrected real-coordinate method retained/reran. |
| MNU-13 | FAIL | Nested Dialog/Popover first Escape closes Menu and preserves parent; second closes parent. Hover submenu selection closes root tree; finalFocus ref targets after control and false permits BODY. Custom later-ref host fails (MNU-F01). | motion-controls.json; final-controls.json; investigation-results.json | Parent/child public parts tested as composition; no recursive independent child audit claimed. |
| MNU-14 | PASS | RTL logical-start geometry, reversed submenu ArrowLeft opening, and enlarged Arabic320px content operated across all3. Viewed RTL/grouped and Arabic images. | edge-checks.json; final-controls.json; chromium-rtl-grouped.png; chromium-arabic-large.png | No physical RTL input device or full locale matrix. |
| MNU-15 | UNVERIFIED | Production /menus returns200 with server button and browser-mounted menu; /streaming server-authored menu opens/selects/closes without hydration errors. | next-ssr-summary.json; next-ssr-targeted.json; audit-results.json; final-controls.json | SSR/streamed runtime scope verified, full emitted react-server graph/package validation not independently rerun. |
| MNU-16 | FAIL | Actual Chromium156.0.8078.4, Firefox157.0, WebKit27.2 critical journeys executed; confirmed root defects affect all3. Chromium emulated coarse tap has48px item at density-3 and selects/dismisses. | audit-results.json; investigation-results.json; final-controls.json | Firefox paint unresolved; physical touch and other engines touch unexecuted. |

Shared spatial evidence, fresh A1:

| Browser | Paired surface samples | Max rAF gap(ms) | Truncated | Intermediate poses | Violations |
| --- | --- | --- | --- | --- | --- |
| chromium | 62 | 36.09999996423721 | false | 8 | 0 |
| firefox | 119 | 36 | false | 16 | 0 |
| webkit | 61 | 45 | false | 8 | 0 |

All use0.5px numerical tolerance, max50ms cadence, minimum3paired samples. Surface height envelope <=1.05 settled height, fixed width/x, viewport containment, trigger-bottom gap0–4.2px and glyph height within1px. No truncation/missing pairs occurred. Actual enter/exit intermediate sizes were present; native frames were viewed. Original stricter fixed-top failures remain in *-spatial.json; A1 did not relax pixel tolerance or erase failures. These are sampled claims, not proof of sub-frame continuity. Firefox paint remains UNVERIFIED despite successful geometry.

## Anomalies and investigation beyond assertions

**A-01 / MNU-13 — confirmed defect MNU-F01, medium/P2.** Stable later-ref callback logs found=false once; first open, reopening and parent rerender stay on fallback host/default color. Earlier-ref control resolves true and uses custom green scope. Competing explanations: fixture ref not attached, callback identity, user intentionally absent host, wrong theme. Existing target count, stable callback, early/later control and ancestry/color evidence discriminate these. MenuPopup omits the hook open-refresh dependency. See investigation-results.json and container-controls-contact.png. Root failure independently confirmed across3engines; parent may consolidate FabMenu evidence.

**A-02 / MNU-03/11/12 — confirmed defect MNU-F02, medium/P2.** After false outside veto, focus alpha→BODY and ArrowDown stays BODY while the menu remains expanded. One pointer click emits canceled pointerdown and mousedown requests. New preventDefault control retains navigation focus. Raw Base UI cancel reproduces the underlying mechanism; public return-false adaptation does not suppress native default. Visibility-only assertions would pass. **Correction preserved:** initial all-close-veto control also canceled Escape; it could not establish broken Escape. The outside-only veto control demonstrates Escape correctly closes in all3engines. Do not report an Escape defect. Raw evidence: investigation-results.json, final-controls.json; viewed return/prevent screenshots.

**A-03 / MNU-02/11 — confirmed API inconsistency MNU-F03, low/P3.** Forward and backward Tab reach the expected next/trigger focus destination but expose focusOut. Shift+Tab retains a keydown Tab event and still maps focusOut; forward focus-guard path reports focusin. tabKeyDown-specific veto is therefore skipped. This distinguishes working traversal from incorrect public reason semantics. Source mapping only checks Tab inside list-navigation. See both control result files; no runtime visual symptom invented.

**A-04 / MNU-08 — initial oracle failure, justified A1 correction.** Surface top moves across its4px offset as unfolding originates at trigger anchor. Fixed popup-top was derived too narrowly and is not demanded by accessible official guidance or public language. Allowing the gap to collapse/settle without meaningful anchor overlap is a legitimate independently reasoned anchored-unfold variation. Original violations retained; A1 pre-rerun envelope uses documented offset/scale and unchanged tolerance. Fresh all3 geometry passes; this does not resolve A-06 paint.

**A-05 / MNU-11 — unconfirmed extreme-cadence anomaly.** After600ms entry readiness with first item focused,1–5ms back-to-back End/ArrowDown/Home events sometimes omit expected intermediate focus targets. It reproduces in direct Menu and raw Base UI controls; full composition sometimes passes. At30/60/150ms cadence all tested paths work. This is not dismissed as a fixture-only artifact, and synchronization does not erase the initial miss. Root state updates/list scheduling vs unusual machine input cadence remain competing explanations; actual physical/AT-representative rapid input is the next discriminating check. The extreme scope remains UNVERIFIED; no ordinary-cadence defect is claimed.

**A-06 / MNU-08/10/16 — unconfirmed paint/capture anomaly MNU-I01, medium/P2.** Native screenshot-free Firefox frames023/025/028 show horizontal bands/bottom of surface missing while recorded actual rectangles remain intact. Native Chromium/WebKit reviewed without this symptom. Independent Chromium decoding of the original WebM reproduces missing region, excluding ffmpeg/contact-sheet-only artifact. A fresh14frame normal live screenshot series and14reduced control show intact paint, which may change paint cadence and cannot rule out transient/native recording effects. Original A1 entry is screenshot-free (real Enter,600ms wait; bbox after settlement). User-visible Firefox compositor defect vs screencast/encoder artifact remains unresolved. Retain FAIL only for confirmed invariants elsewhere; affected visual/motion claim is UNVERIFIED. A headed independent screen capture is the next check; do not infer a clean pass from the glyph/rectangle samples.

**A-07 / accessibility integration — unconfirmed child-name axe observation, routed to parent/child owner.** Unfiltered axe4.14 open results report label-content-name-mismatch on Beta with supporting description/trailing shortcut, plus best-practice region on the portal outside main. Closed scans have no violations. AX snapshot exposes primary Beta action and supporting text as description. Viewed text uses a separate secondary line and shortcut. W3C label guidance distinguishes descriptions/instructions and symbolic content from primary labels, but public primary-only naming alone is not a WCAG exception. No root WCAG defect is inferred from the assertion alone; no blanket axe PASS. MenuItem owner/AT judgment of this content remains the limit. Best-practice landmark finding is retained as host integration evidence, not mislabeled a normative WCAG failure.

**A-08 / method controls — fixture/input failures preserved.** Playwright locator click waited for an outside control that is deliberately blocked by the modal inert layer. Real coordinate click rerun proves modal blocks outside action and nonmodal executes it across3engines. Initial Chromium rapid child-entry timeout remains; explicit hover and paced RTL arrow tree controls subsequently reach/select child. This does not silently approve the unresolved0ms navigation scope. Firefox emits a generic scroll-linked-positioning warning during nonmodal page scroll; no corresponding geometry violation was established and native asynchronous-panning performance is unverified.

## Component checklist

| Category | Status | Evidence / scope / limitation |
| --- | --- | --- |
| Functional correctness | FAIL | audit-results.json, final-controls.json. MNU-F03 close reasons; controlled/retained/disabled/name/ref positive scopes executed. |
| Behavioral correctness | FAIL | final-controls.json, investigation-results.json. MNU-F02 outside veto loses navigation focus; nested/rapid lifecycle positive controls pass. |
| Visual correctness | UNVERIFIED | engine-visuals-contact.png, firefox-native-contact.png, firefox-paint-control.json. Viewed normal/static themes, RTL, large text and native frames; unresolved Firefox paint/capture anomaly; external Material/Figma parity unavailable. |
| Motion correctness | UNVERIFIED | motion-controls.json, chromium-native-contact.png, firefox-native-contact.png, webkit-native-contact.png. A1 real rectangles/interpolation pass all3; native Chromium/WebKit reviewed; Firefox paint attribution unresolved. |
| Layout stability | UNVERIFIED | audit-results.json, motion-controls.json, edge-checks.json. Widths/neighbor/viewport/scroll geometry pass tested cases, but Firefox intermediate paint clipping is unresolved. |
| Accessibility | FAIL | audit-results.json, final-controls.json. MNU-F02 keyboard focus usability; open axe unfiltered label-content-name-mismatch and region findings retained, primary-label/description attribution discussed in report; no AT certification. |
| Keyboard interaction | FAIL | final-controls.json, motion-controls.json, edge-checks.json. MNU-F02/F03. Normal30/60/150ms navigation, RTL submenu and Escape tree work.0ms rapid key scheduling unresolved. |
| Touch interaction | UNVERIFIED | audit-results.json, chromium-touch.png. PASS narrow Chromium emulated coarse tap/density48px/select/outside scope; physical touch and other engine touch not exercised. |
| Responsive behavior | PASS | audit-results.json, edge-checks.json, chromium-arabic-large.png. All3 tested320x240 long40rows, live280x200 resize,1000x850,4corners/all12 placements,320px Arabic2x text; no full zoom/OS font claim. |
| Integration | FAIL | investigation-results.json, motion-controls.json, final-controls.json. MNU-F01 custom host; default clipped-parent escape, nested Dialog/Popover and root-tree dismissal executed. |
| Theme compatibility | FAIL | container-controls-contact.png, audit-results.json. MNU-F01 custom-container theme inheritance fails; default light/dark/vibrant/forced-color samples viewed. |
| RTL | PASS | edge-checks.json, final-controls.json, chromium-rtl-grouped.png, chromium-arabic-large.png. Logical start geometry, Arabic2x wrapping and reverse submenu keyboard navigation executed all3. |
| SSR and hydration | PASS | next-ssr-summary.json, next-ssr-targeted.json, audit-results.json, final-controls.json. Narrow production Chromium /menus trigger/server composition and /streaming menu actual open/select/close, no relevant hydration error. |
| RSC compatibility | UNVERIFIED | final-controls.json. Server-authored and streamed composition works; independent full emitted react-server module graph/package validation not rerun. |
| Browser compatibility | FAIL | audit-results.json, investigation-results.json, final-controls.json. Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2;3confirmed defects across engines; Firefox motion paint/capture remains unverified. |

NOT APPLICABLE is not used to hide missing evidence: all15 categories have a meaningful root responsibility. Physical touch/AT/nativeOS integration, unexecuted graph/performance checks and inaccessible design parity stay UNVERIFIED where applicable. PASS rows name the exact finite scope executed, not all possible content/theme/browser combinations.

## Findings and handoff

| ID | Classification | Severity / priority | Finding |
| --- | --- | --- | --- |
| MNU-F01 | confirmed | medium / P2 | Menu ignores a custom portal container whose sibling ref attaches after its initial effect |
| MNU-F02 | confirmed | medium / P2 | Returning false to veto outside dismissal loses menu focus and repeats close callbacks |
| MNU-F03 | confirmed | low / P3 | Tab dismissal reports focusOut instead of the public tabKeyDown close reason |
| MNU-I01 | investigation | medium / P2 | Investigate Firefox native-video frames with missing popup surface bands during unfolding |
| MNU-I02 | investigation | low / P3 | Clarify pointer-open initial focus against Material Menu accessibility guidance |
| MNU-P01 | proposal | low / P3 | Consider a context-menu trigger API for pointer and keyboard contextual actions |
| MNU-P02 | proposal | low / P3 | Consider a horizontal command-menu layout with an explicit web interaction contract |
| MNU-P03 | proposal | low / P3 | Consider an explicit Material 3 baseline menu appearance for incremental migrations |

Complete steps, expected/actual, sources, root cause/uncertainty, artifact paths, suggested solution, acceptance criteria and regression recommendations are in [findings.json](findings.json). Summary/checklist is [summary.json](summary.json). Findings need implementation-session fixes, followed by independent re-verification against retained inventory/A1 and exploration beyond each fix. No fixes were requested/authorized for this audit, so post-fix checks are UNVERIFIED.

Existing test audit: current outside/Tab tests assert dismissal/focus destination but do not assert tabKeyDown or false-veto focus/default behavior. No late stable host test found. Existing motion test extends duration to5s, pauses/seeks native transition and inspects scale/visibility; useful targeted mechanism evidence, insufficient for default real-clock interpolation, spatial trajectory or paint. This audit found invalid-oracle and capture-adequacy gaps while preserving their original evidence. No test, threshold or requirement registry was edited.

Baseline candidates/human review: **UNVERIFIED**; no candidates generated, no baseline approved, no review command submitted. No claim of Figma parity, production tree-shaking/performance, full AT certification or physical-device conformance.

Images actually opened with vision tooling (contact sheets retain captions and all included native frames):

- chromium-storybook.png
- chromium-short-long.png
- chromium-dark-grouped.png
- chromium-large-text.png
- chromium-rtl-grouped.png
- chromium-motion-0.png
- chromium-forced-colors.png
- webkit-short-long.png
- chromium-native-contact.png
- firefox-native-contact.png
- webkit-native-contact.png
- native-frames-firefox/frame-023.png
- native-frames-firefox/frame-025.png
- native-frames-firefox/frame-028.png
- native-frames-webkit/frame-021.png
- firefox-paint-normal-contact.png
- firefox-paint-reduced-contact.png
- firefox-video-browser-0.92.png
- container-controls-contact.png
- engine-visuals-contact.png
- chromium-arabic-large.png
- firefox-cancel-close-return.png
- firefox-cancel-close-prevent.png

Final targeted SSR evidence (2026-11-28): next-ssr-targeted.json retains the actual server-rendered Server menu and Streamed menu button HTML from both200 responses; this strengthens the scoped SSR result without changing criteria.

## Bounded official-source-access closure — preparation

Mechanical start: 2026-11-28T23:50:18.840Z. Parent supplied evidence that the exact Material articles may render in Chromium, so the earlier text-tool JavaScript shell/cache misses cannot establish source unavailability. Initial inventory remains immutable (SHA256 00ddddd112175d09084125c79d6aaaa76e6d2294a789fe405b64662d2c5acefc). This is post-test source consultation, not blind derivation. Version1/A1 remains the contract; no new criterion or component rerun is introduced before reading the actual articles. Related DialogActions recording bands and pending MenuItem label analysis are exposure only, not disposition evidence.

Source-focus discriminator precheck 2026-11-28T23:55:11.910Z: MNU-SC01 is an open hypothesis, not a new confirmed invariant. The newly accessible MD3 initial-focus paragraph is not modality-qualified; original MNU-11 allowed a pointer-input exception. Before the two bounded fresh-entry checks, the criterion is to distinguish DOM focus, aria-activedescendant and actual AX focus and test first arrow reachability; literal conformance vs documented web-input rationale remains a source-interpretation question unless evidence resolves it. No broad matrix repeat.

## Bounded official-source-access closure — result (2026-11-28T23:58:42.862Z)

This dated appendix supersedes the earlier current-source-unavailability limitations while preserving the initial record. Initial inventory SHA256 is unchanged (00ddddd112175d09084125c79d6aaaa76e6d2294a789fe405b64662d2c5acefc). Chromium 156.0.8078.4 rendered all4 exact Menu articles with HTTPS200 and substantive article headings/body, and direct certificate-validated HTTPS fetched all4 documented pinned source files. Sanitized exact URLs, redirects/status/times, visible November2025 update, pinned revisions, factual comparisons, uncertainties and publication exclusions are in [source-access-control.json](source-access-control.json). HTTP Last-Modified1980 is not treated as a source revision.

The expanded Common table supports standard/vibrant roles, distinct primary/supporting/trailing anatomy,2dp gap,44dp visual row geometry,16dp insets and20dp icons. It also exposes Horizontal/Horizontal icon-only groups, so the earlier prose-only observation is not proof that official horizontal design material is absent. MNU-P01–03 remain optional low proposals; sources are strengthened, no new runtime mandate or confidence/severity change is imposed. Baseline availability and compact adaptation guidance likewise do not force a feature.

Two source-conformance questions remain explicit. **MNU-SC01:** the original MNU-11 exception mentioned mouse retaining trigger focus, not container focus. The closure precheck phrase trigger/container was too broad and is corrected, not accepted as a post-hoc exception. The prepared two-case DOM/AX check shows pointer entry focuses the menu composite in both DOM and AX, no aria-activedescendant; first ArrowDown reaches Alpha. Keyboard Enter focuses Alpha in both. Material first-item wording is not modality-qualified but gives keyboard/AT rationale. Virtual-first-item focus is ruled out in this Chromium control; literal pointer-first conformance versus a web-input adaptation remains **UNVERIFIED**, requiring source/maintainer modality clarification rather than a forced generic DOM rule. **MNU-SC02:** current Common group padding2dp differs from documented/retained measured4px. Version, definition and web-adaptation explanations are unresolved; the explicit public4px contract is preserved and exact token conformance remains **UNVERIFIED**. No redundant geometry rerun was needed.

The actual AX Beta node names its primary label and exposes supporting text separately as description. Official separate anatomy plus label guidance supports that distinction; it does not automatically dispose of the pending MenuItem owner's label-content-name/shortcut anomaly or establish WCAG conformance. No new root accessibility defect is inferred from that axe rule.

The pinned AndroidX Menu.kt verifies FastSpatial/FastEffects and an anchor-relative uniform0.8–1 scale; MenuTokens v0_210 remains a baseline mapping, not a replacement Expressive Common oracle. Neither these tokens nor unrelated DialogActions video bands explain Menu's native Firefox missing-paint frames. **MNU-I01 remains investigation/UNVERIFIED**, rendering versus capture unresolved. Original successful matrix was not replayed. No component, test, threshold, baseline or implementation-doc edit occurred. Overall audit remains **FAIL**, with3confirmed findings,1investigation and3proposals.

Source reference images were actually viewed locally. They and whole external texts/source/markup are enumerated under localOnlyDoNotPublish; parent should publish only sanitized source-access-control.json, exact source links and appropriate original library evidence. The first guideline PNG lacked main paint despite ready text; a later font/rAF/section capture was viewed. A duplicate-tooltip token-probe selector failure was corrected and retained as a source-recorder artifact, not a product failure.

Source-closure handoff amendment (2026-11-28T23:59:57.551Z): parent requested a structured actionable policy/source-reconciliation record for the concrete DOM/AX pointer-focus decision. Added **MNU-I02, investigation, low/P3**, with no confirmed functional or WCAG failure claim and affected conformance UNVERIFIED. Original MNU-11 trigger-only exception is preserved. The prior closure statement of unchanged counts is superseded by **8 total findings:3confirmed,2investigations,3proposals**; original confidence/severity is unchanged. The2dp/4px group-padding comparison is routed as a **deferred MenuGroup lead** with exact token path and retained geometry, not a new Menu numeric defect. Parent must let that owner save independent discovery before exposing the lead. No additional component UI checks were run.
