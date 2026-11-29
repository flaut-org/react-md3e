# ChipSet independent QA report

Task: comprehensive independent catalog audit, ChipSet only. Original requirements: ../orchestration/original-user-request.md. Worktree /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer /root/qa_chip_set. No product, test or baseline edits.

## UI Invariant Discovery

Immutable v1: [initial-inventory.md](initial-inventory.md), saved 2026-11-29T21:38:11.191Z. Six bases, anatomy, seven categories, per-invariant decisions, exceptions, tolerances, spatial envelopes and finite scenarios are retained there. Public design document historical verification claims were exposed during contract reading; no test outcomes/images/sibling reports were read before discovery.

## Inventory amendments

| Revision / time | IDs | Timing and trigger | New criterion / source | Rerun |
|---|---|---|---|---|
| v1.1 / 2026-11-29T21:42:33.005Z | CS-03 | After initial discovery; parent supplied a lead that another owner had live inherited-direction caching. No ChipSet outcome disclosed. Before live direction observations. | Existing public promise of inherited RTL should continue to reflect a live ancestor dir change; visual ordering and arrow focus must agree. Derived UI rationale: locale/direction toggles must preserve operability without remount. Real direction toggle compared LTR→RTL→LTR, fresh static inherited and explicit controls, native CSS visual direction. No new numeric tolerance. | Targeted fresh harness-v2 live toggle controls in all three engines. |

## Execution and invariant results

Completed; results below.


First library UI check: 2026-11-29T21:42:07.982Z; discovery saved 2026-11-29T21:38:11.191Z. Actual execution date2026-11-29, within the2026-11-28 catalog review directory. Inventory v1 and v1.1 retained unchanged; post-observation source checks corroborated findings without redefining criteria.

Environment: Node26.13.1, Playwright1.64.1, macOS arm64; Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox isolated CFFIXED_USER_HOME set only for spawned browser. Real clocks; no clock fixtures. Desktop1000×780/DPR1; actual320×740 emulated touch viewport confirmed;700×360 short/resized overlay. Built Storybook6106, own Vite6206 harnesses import built public package, production Next3100. Fresh immutable harness-v1/v2/v3 markers and no-Vite-overlay checks retained. No package source aliases.

Commands: asdf exec node source-probe.mjs, run-v1.ts, run-v2.ts, final-controls-v3.ts, cross-motion-v4.ts, focus-anomaly-control-v5.mjs, compose-native-evidence-v6.mjs, extract-final-native-v7.mjs, settled-focus-control-v8.mjs, native extraction utilities. Shell/HTTP/browser execution used authorized escalation. No global tests/builds, formatters, baseline changes, Issues, uploads or fixes. All own browsers closed. A Pillow contact-sheet attempt failed because PIL was absent; browser composition produced the reviewed sheet. Alternate ffmpeg1011 control failed with noVP9 decoder (exit234), not a product failure; the initial follow-up also failed to hash its nonexistent output. Both limits are retained here and in native-paint-anomaly-control.json.

### Per-invariant results

| ID / version | Status | Expected vs observed / method / raw evidence / limits |
|---|---|---|
| CS-01 / v1 | FAIL | Named toolbar, labelledby/root/subpath/id/data/ref passed; native hidden violates rendering and accessibility: all3 engines display:flex, height48px, exposed/focusable action versus bare hidden div none. results-v1/2.json; viewed chromium-hidden.png. Exhaustive class/style/native-prop permutations unexecuted. CS-F01. |
| CS-02 / v1 | PASS | Fresh keyboard-first and pointer-first pages independently pass entry, actual Tab/Shift+Tab exits, disabled skip, Home/End, looping/clamping. Navigation does not select; mouse/Enter/Space produce exactly3 Delta actions total. Empty/passive-only sets skip in ordinary tab sequence. results-v1.json and results-v3.json. |
| CS-03 / v1,v1.1 | FAIL | Static explicit/inherited RTL and vertical controls pass. Live ancestor flips both directions visually reorder chips/native flex controls while arrow navigation retains mount-time direction; Alpha goes Delta instead of Gamma, all3 engines. Explicit-dir controls remain stable. results-v2.json; viewed live RTL image. CS-F02. |
| CS-04 / v1 | PASS | All set children disabled, ordinary Tab skips set, disabled point click produces no action/selection. Reenable restores independent multiple selection, without exclusive set state. results-v1.json. Set itself has no form/default/reset API. |
| CS-05 / v1 | PASS | Synchronous deletion skips disabled neighbor, next/previous/empty/disabled-only focus fallbacks pass; veto retains membership/focus and produces no primary event. Actual click/Delete used, independent action counts preserved. results-v1.json, results-v3.json. Async consumer removal excluded by contract. |
| CS-06 / v1 | PASS | Actual32px surfaces,8px top/bottom reserve,8px inline spacing,16px between wrapped rows. Hit tests±7px beyond visual surfaces hit their own row controls. Actual emulated taps each activate once; intended320px viewport confirmed. results-v1.json, mobile screenshot. Deliberate scrolling clips some points until scrolled; bottom action succeeds after local scroll92px with page scroll0. |
| CS-07 / v1 | PASS |260px parent,320px mobile, long Arabic/Ukrainian labels with explicit190px cap, enlarged28px text and700×360 resize reflow with no accidental document horizontal overflow. Complete label text remains in native buttons while visible ellipsis is intended. Viewed light/dark/large/mobile images. Authored font stress is not full browser zoom. |
| CS-08 / v1 | UNVERIFIED | Sampled spatial and geometry scope PASS in corrected normal/reduced records all3; roomy set stays600×48 at x25/y127.265625, chip height32,8px gap; rapid retarget preserves label size. Normal radius has actual intermediate values12.3709…16.2735, reduced only12/16; native Chromium intermediate frames viewed. Full painted continuity remains limited by CS-A06 Firefox video artifact; no global motion approval. |
| CS-09 / v1 | UNVERIFIED | Light/material and dark/forest visual controls viewed across engines; manual names/state and axe0 violations each. Native forced-color auto/none controls show WebKit forced-color-adjust unsupported despite media match; no real high-contrast UA claim. Actual focus ring viewed. No Figma parity or baseline acceptance. |
| CS-10 / v1 | UNVERIFIED | Scroll/constrained set, nested Dialog→Popover action, resize700×360 and normal/reduced paired containment pass; actions keep popup open. Escape eventually restores opener after native exit; earlier400ms observation was premature. Rapid protocol focus observations unresolved, settled native-only200ms/Tab+final1000ms control contains focus. CS-A05/06 prevent blanket integration-motion/focus PASS. |
| CS-11 / v1 | PASS | All3 production /chips sets render named/style48px without JS and hydrated Nonstop action works, console empty. Real RSC response200 text/x-component length6470 includes ChipSet client reference and server children; emitted use client retained. /chips/server contains no ChipSet and is only a passive-family control. Native Node react-server is not used as RSC oracle; global package graph checks unexecuted. |

### Spatial evidence and actual native motion

Tolerance0.5CSSpx, predeclared50ms max gap/min8 paired samples. Each corrected record has no sampled spatial violations and no truncation. Normal popup widths contain actual intermediate poses and permitted small overshoot (~320.60px around320px settled); children remain contained/coupled. This is a free popup, so no viewport edge-cover condition is invented. Constant group/child geometry applies only to the roomy fixed parent; wrap/removal reflow is permitted. Reduced motion does not require interpolation. No sub-frame certainty.

| Engine | Mode | Child frames / max gap | Parent popup frames / max gap | Spatial result |
|---|---|---|---|---|
| Chromium | normal | 48 / 41.0ms | 39 / 18.3ms | 0 / adequate, nontruncated |
| Chromium | reduced | 48 / 42.8ms | 38 / 17.9ms | 0 / adequate, nontruncated |
| firefox | normal | 85 / 11.0ms | 75 / 26.0ms | 0 / adequate, nontruncated |
| firefox | reduced | 83 / 16.0ms | 73 / 17.0ms | 0 / adequate, nontruncated |
| webkit | normal | 46 / 26.0ms | 40 / 26.0ms | 0 / adequate, nontruncated |
| webkit | reduced | 45 / 22.0ms | 41 / 31.0ms | 0 / adequate, nontruncated |

Raw: artifacts/child-motion-v2-{normal,reduced}.json; artifacts/overlay-motion-v2-{normal,reduced}.json; corresponding v4-{firefox,webkit}-{normal,reduced}.json; results-v2/4.json contain summaries. Videos retained in artifacts/videos-v2 and videos-v4. Native frames actually opened include Chromium normal/reduced0.70/2.70, FF/WebKit endpoint/timed samples and native-motion-contact-sheet.png. Some chosen FF/WebKit2.80 frames precede popup mount; they are not claimed as intermediate-popup evidence. DOM paired rectangles establish interpolation, but native Firefox3.0 frame has a white band requiring follow-up, so painted-motion continuity stays UNVERIFIED despite green spatial rules.

## Anomalies and investigation beyond assertions

**CS-A01 / CS-01 — confirmed defect, medium/P2 (CS-F01).** Actual hidden prop and bare native control compared in all3 engines; default set remains painted and accessible/click-focusable. No caller display override. Competing explanations (attribute not forwarded, consumer CSS, browser limitation) rejected by hidden=true DOM, native display:none, consistent3-engine result and component display:flex source. Native hidden is an accepted div prop; WHATWG warns authors to preserve its presentation. Expected/actual/reproduction and artifact paths are in findings.json. No fix applied; independent re-verification is pending.

**CS-A02 / CS-03 — confirmed defect, medium/P2 (CS-F02).** Parent lead exposure was recorded before v1.1 testing, not claimed blind. Fresh/static inherited, explicit-dir, native CSS-order, both live flip directions and return controls distinguish visual inheritance from cached focus direction. Exact positions/event keys and active chips retained in results-v2.json. Source useInheritedDirection mount-only effect corroborates the mechanism; no catalog-wide affected-component claim is made from this audit alone. Parent may consolidate independently evidenced siblings.

**CS-A03 / CS-08/10 — recorder evidence failure.** Original v1 child max gaps51.3/51.7ms exceed the unchanged50ms bound; no initial motion PASS. Original popup selector [data-md3-popover-surface] did not match the actual public consumer surface, producing zero paired samples for that rule. Inadequate samples were not discarded. Correct selector [data-md3-popover] and a new diagnostic run yielded the adequate corrected recordings above with unchanged thresholds. v1 native samples around0.70/0.74 were viewed through the contact sheet; these do not repair its sampling gap. This resolves the selector/cadence evidence artifact for the corrected sampled scope only.

**CS-A04 / CS-09 — platform limitation, not a component defect.** WebKit matches forced-colors media but CSS.supports('forced-color-adjust','auto') is false; native auto/none controls retained their platform differences. Chromium/Firefox comparisons execute. WebKit actual UA color substitution remains UNVERIFIED. The viewed WebKit screenshot is an emulation observation, not a high-contrast conformance claim.

**CS-A05 / CS-10 — unconfirmed rapid focus anomaly; no durable escape confirmed.** v4/v5 immediate-after-key protocol traces reached BODY/background #before/#after with a mounted modal, including a native-button-only popup control. Parent was first notified as a provisional integration violation, then classification corrected before final handoff because per-key settling was absent and final viewed screenshots show focus back on Open filters. No source-supported durable defect is inferred. Parent requested one bounded native-only Chromium control: v8 actual10Tabs with200ms after EACH key and final1000ms. It passes settled containment: native-first→native-last→Done→Open filters, then every later settled key stays on Open filters. Dialog remains data-open, aria-modal=true, opacity1, visible283.71875×117, no close callback. Popup closes on focus-out as allowed. Exact phase timestamps/geometry/attrs in settled-focus-control-v8.json; final image actually viewed. Earlier400ms second-Escape focus observation resolves after1300ms to #open-dialog in results-v4.json. Protocol-speed/physical-repeat transient focus semantics remain UNVERIFIED; no duplicate ChipSet or overlay finding added. Parent received both traces and correction; no broad overlay audit performed.

**CS-A06 / CS-08/09/10 — unconfirmed Firefox native paint/recording anomaly.** Native screenshot-free v4 Firefox video has a white horizontal painted band at3.0s near the dialog/popup region (artifacts/native-frames/firefox-normal-3.0.png); adjacent2.9s is pre-popup and3.2s is the intact popup. Other native FF frames include small capture/paint artifacts in labels. Actual intermediate geometry is paired, continuous and adequate; green spatial rules do not explain the pixels. Competing explanations: actual transient paint defect, screencapture/encode artifact or decoder output. v4 contains no concurrent locator screenshots. Alternate pinned ffmpeg1011 decoder control fails because VP9 decoding is unavailable (exit234); it cannot discriminate. Extraction using the current ffmpeg1013 succeeded. Component attribution is unresolved; no confirmed product defect or independent backlog item is manufactured. Next check: independent native playback/decoder and a single clean same-consumer paint control; painted-motion/visual claims affected remain UNVERIFIED. Parent handoff retains the raw video/frame and limit.

Other observations examined: every engine console/pageerror log empty; axe violations empty; complete native button label text/pressed/disabled states; actual focus/event counts; root/child rectangles; local scroll92px/page0; hover/selected/focus appearance in retained images; clip-parent missing hit points disappear when deliberately out of view and restore after scroll. No Figma comparison made. No global runtime/performance regression claim inferred from the diagnostic Vite root import.

## Component checklist

| Category | Status | Invariants / evidence / rationale / limitation |
|---|---|---|
| Functional correctness | FAIL | CS-01/04/05; disabled, independent selection and sync removal pass, but native hidden fails. No set-level form/default/reset API; individual Chip form audit excluded. |
| Behavioral correctness | FAIL | CS-02/03/05; fresh pointer/keyboard entry, loops and removal pass; live direction fails. CS-A05 protocol-speed nested focus samples remain UNVERIFIED; settled native control passes. |
| Visual correctness | FAIL | CS-01/07/09; hidden content is visibly painted; viewed light/dark/RTL/mobile/large-text/overlay images. No Figma or baseline parity; CS-A06 Firefox native video paint artifact unresolved. |
| Motion correctness | UNVERIFIED | CS-08/10 actual paired rectangles pass normal/reduced in all3 engines; Chromium intermediate native frame viewed. CS-A06 unexplained Firefox native-frame paint band prevents cross-browser painted-motion signoff; standard scheme terminal control only. |
| Layout stability | PASS | CS-06/07/08:32px surfaces,8px inline gap,16px row gap,8px reserves; actual roomy set stays600x48 at fixed x/y; spatial records pass. Intentional wrapping/removal reflow allowed; bounded scenarios, no sub-frame guarantee. |
| Accessibility | FAIL | CS-01/02/03/09: axe0 violations in each engine and manual toolbar names/pressed/disabled pass; hidden exposure and live RTL fail. No physical screen reader; WebKit forced-color-adjust unsupported; rapid overlay focus unresolved. |
| Keyboard interaction | FAIL | CS-02/03/05: actual Tab/Shift+Tab exits, arrows/Home/End, Enter/Space and deletion tested in all3; inherited-direction change fails. Settled nested native control contained focus; protocol-speed transient samples retained. |
| Touch interaction | PASS | CS-06: Chromium320x740 actual viewport verified; taps7px above/below32px visual surface each activate intended token exactly once. Emulated touch only; no physical iOS/Android. |
| Responsive behavior | PASS | CS-06/07/10:260px parent,320px mobile,700x360 resize while nested popup open; localized max190px labels reflow and remain operable. 28px/40px authored text stress is not a claim of full browser-zoom conformance. |
| Integration | FAIL | CS-01/03 fail native hidden and live ancestor direction; CS-10 scrolling, nested action, resize and paired containment pass. CS-A05 rapid focus timing remains UNVERIFIED; native settled control excludes durable escape. |
| Theme compatibility | UNVERIFIED | CS-09: light/material and dark/forest viewed in all3; expressive/standard terminal controls; native forced-colors comparison. WebKit forced-color-adjust unsupported on host; full real high-contrast environment unverified. |
| RTL | FAIL | CS-03: static explicit/inherited RTL and vertical controls pass; live ancestor direction fails both ways in all3. Full localization/text script matrix excluded. |
| SSR and hydration | PASS | CS-11: production /chips JavaScript-disabled named toolbar styled48px; real hydrated filter action passes all3, no console errors. /chips/server has passive Chip examples but no ChipSet; not falsely claimed as an additional ChipSet route. |
| RSC compatibility | PASS | CS-11: actual Next text/x-component response200 contains ChipSet client reference and server-authored children; emitted module retains use client. ChipSet intentionally interactive; no claim of client-free output or complete package graph validation. |
| Browser compatibility | FAIL | Chromium156.0.8078.4, Firefox157.0, WebKit27.2 actual behavior/layout/AX/theming/RTL and production checks; both confirmed defects reproduce all3. macOS arm64; untested physical platforms, Firefox paint-video limit and WebKit UA color limitation retained. |

Native form/fieldset/reset and polymorphic-render scenarios: NOT APPLICABLE to ChipSet's own contract (div toolbar; no value/default API or render API). Public child Chip form semantics have a separate auditor. This does not mark unrelated checklist rows N/A.

## Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/chip-set/artifacts/chromium-hidden.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/chromium-layout-dark-rtl.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/chromium-nested-overlay.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/chromium-layout-large.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/chromium-mobile-touch.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/webkit-forced-colors.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/cross-browser-contact-sheet.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/webkit-nested-resize.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/normal-0.70.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/normal-2.70.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/reduced-0.70.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/reduced-2.70.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/chromium-live-inherited-rtl.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-motion-contact-sheet.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/focus-control-chip-set.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/focus-control-native.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/settled-native-focus-control.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/firefox-normal-tail-0.50.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/firefox-reduced-tail-0.50.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/webkit-normal-tail-0.50.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/webkit-reduced-tail-0.50.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/firefox-normal-3.2.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/firefox-normal-3.3.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/webkit-normal-3.2.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/webkit-normal-3.3.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/firefox-normal-2.9.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/firefox-normal-3.0.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/webkit-normal-2.9.png
- test-results/ui-review/2026-11-28/chip-set/artifacts/native-frames/webkit-normal-3.0.png

The cross-browser contact sheet includes source screenshots of the three built Storybook cases and three static layout states; it is a reviewed composition, not approved baselines. Native-motion contact sheet includes v1 rejected-cadence control frames; those are explicitly not used to erase failures.

## Accessible references and publication curation

Exact official MD3 overview/specs/guidelines rendered Chromium HTTPS200 before discovery; Material Web revision875a8b6b8827de2efdd51fc0c387c90b9954404a and AndroidX revision4d63fdedaa182525b5db9d25976cfd638d2ec35b fetched HTTPS200. WAI APG toolbar and Base UI toolbar online docs accessed through web; WHATWG hidden Living Standard updated2026-11-27 accessed for the finding. Full exact URLs/access metadata in initial inventory and source-access-control.json. All wholesale downloaded third-party text remains in source-local/ and MUST NOT be published. Only sanitized metadata/exact URLs are public-safe. Google's Figma kit was not accessed; no parity claim.

## Findings and handoff

Two confirmed ChipSet findings: CS-F01 native hidden state ignored; CS-F02 stale inherited RTL keyboard direction. Both medium/P2, all3 engines, complete independent reproduction/expected/actual/sources/evidence/acceptance fields in findings.json. No fixes, baseline changes or independent post-fix runs exist; both remain FAIL pending implementation and independent re-verification against retained v1/v1.1. Post-fix rerun hidden initial/live reveal, direction both ways and fresh pointer/keyboard/disabled/removal controls beyond the known fix.

Existing tests inspected after discovery cover initial keyboard navigation, deletion and static RTL; they do not cover the two findings. Add requirement IDs and semantic/hit/focus regressions rather than just screenshots; audit should include fresh pointer-first isolation, live ancestor direction and native hidden controls. No tests altered by this audit.

Baseline candidates and human image/diff review: UNVERIFIED; none generated, no signoff requested/submitted. No agent baseline approval. All owned browsers/commands closed; shared services untouched. Final overall status FAIL; unresolved CS-A05/06 and listed unsupported environment checks remain explicit. Deliverables: initial-inventory.md (immutable SHA256 in summary), report.md, findings.json and summary.json; logs/harness versions/raw geometry/video/actually viewed evidence retained locally.

Final metadata validation passed:2 findings,15 checklist rows, all referenced evidence paths exist, initial inventory SHA256 preserved. A process-list corroboration command could not query the host (pgrep: sysmond service not found); this is a diagnostic environment limit, not a component result. Owned browser closes were awaited in completed script finally blocks.
