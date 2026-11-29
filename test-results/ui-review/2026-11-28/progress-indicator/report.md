# UI QA report — ProgressIndicator

Task: independent public ProgressIndicator audit and backlog under the original catalog request. No fixes, source/test/documentation/baseline edits, Issues or uploads. Reviewer: independent component QA subagent. Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. All diagnostics are isolated in this directory.

## UI Invariant Discovery — completed before testing

Initial inventory: [initial-inventory.md](initial-inventory.md), immutable version 1, saved 2026-11-29T19:30:07.184Z. First library UI observation: 2026-11-29T19:31:35.918Z. SHA256: 28789618a23099af88cfda6907c89b3bc836fb12a07dbcb1e79aae4e9baef438. Required design documents disclosed implementation descriptions and claimed Chromium coverage; that exposure is recorded. Existing component implementation, tests/results and library images were consulted after saving the inventory. Source-site visits were reference consultation, distinct from library UI checks.

The initial inventory contains all six discovery bases, seven invariant categories, anatomy/state/input map, counterexamples, explicit/derived/open criteria, tolerances and finite scenario plan. Public purpose is truthful passive progress, with separate determinate, linear unknown and circular unknown contracts. The public span contract and native semantics protect keyboard passivity, names/ARIA values and DOM forwarding. Spatial contracts permit clipped offscreen linear passes and expressive circular winding recoil while preserving allocated root geometry and neighbors. There is no global prohibition on spring overshoot.

Accessible sources: exact official MD3 overview, specs, guidelines and accessibility pages loaded with JavaScript in Chromium (HTTP 200; no exposed revision); AndroidX revision 009564af4f3f92df06e213711cb5327ceabc4e47 ProgressIndicator/WavyProgressIndicator and token v0_7_0 files fetched over HTTPS; WAI-ARIA 1.2 progressbar and native hidden semantics. The exact official startup-dot illustration was loaded and viewed. Figma access/parity is not claimed. Exact URLs/access metadata are in source-access-control.json and the initial inventory. Full downloaded references/media stay under source-local/ and MUST NOT be published.

Amendments: [amendments.md](amendments.md). PI-13 was derived from the public diameter/CSS-width contract after a cross-owner lead, before executing this component's size control. PI-14 was added after observed WebKit paint differences. Recorder/oracle corrections preserve the original inventory, failures, source/rationale and affected evidence.

## Execution and invariant results

Actual environment: macOS 27.2.1 (26B131), arm64; Node 26.13.1, npm 11.20.0, Playwright 1.64.1. Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Firefox used the authorized isolated CFFIXED_USER_HOME control. Authorized browser/loopback escalation was used; shared services were not changed.

Built Storybook 6106, diagnostic Vite 6206 and production Next 3100 were used. Consumers import the built public package. Immutable harness-v1/v2/targeted-v1 module filenames and actual version markers avoid the documented Vite watcher cache issue. Mobile includes a viewport meta tag and actual 375px inner/client width was asserted.

Commands use asdf exec node on the scripts retained here: source-probe/source-accessibility, first-ui, cross-browser, server-check, motion-check, complete-check, targeted, motion reanalysis/repair, final-controls, mask-controls-v2, last-controls, compact-results and native-frames. Reference figure diagnostics and direct native Node --conditions=react-server public subpath checks are also retained/documented. No global build, test suite or baseline update ran.

| Invariant | Status | Outcome and evidence scope |
|---|---|---|
| PI-01 | PASS | Ordinary inference/explicit modes, finite clamps, custom ranges and nine invalid cases. Browser/SSR results agree. The exploratory arithmetic-overflow range is rejected as a nonfinite-span numerical guard; its diagnostic bucket label is not a correctness oracle. |
| PI-02 | FAIL | Nominal 16-mode dimensions/anatomy, zero/full and stop handling pass. Startup dot PI-F02 and WebKit wave PI-F04 fail. |
| PI-03 | FAIL | Compact/landscape, text growth, grid, scroll and root stability pass in tested layouts. PI-F03 percentage allocation fails. |
| PI-04 | UNVERIFIED | Light/dark and ink contrast inspected; actual overrides take effect. WebKit UA forced-color substitution cannot be verified on this host. |
| PI-05 | PASS | Axe zero violations across three engines; names, labelledby/valueText, determinate range, unknown absence of now and decorative snapshot checked. Actual AT speech unverified. |
| PI-06 | FAIL | Native hidden fails PI-F01. Ref, id/class/title/style, callback count, Tab skip and passive value ownership pass. Native click blur clarified with a bare span. |
| PI-07 | PASS | Real finite increases, decreases, completion and rapid retarget/reset produce final correct values and stable paired bounds. Actual intermediate widths recorded and native frames viewed. |
| PI-08 | FAIL | Logical segment trajectories and offscreen resets pass for actual sampled geometry; WebKit wave texture fails PI-14. Transparent gaps viewed at representative native phases, without exhaustive pixel claims. |
| PI-09 | PASS | More than one full inner winding cycle in each engine/scheme; clockwise carrier, changing arc poses and stable circle center. Local spring recoil is permitted. WebKit documented circular flat fallback is intended. |
| PI-10 | PASS | Dynamic reduced motion freezes all activity visibly, normal resumes, and known 80 renders 256/320px with zero running animations. |
| PI-11 | PASS | Normal/reduced nested Dialog/Popover progress and real update/hit controls work for this child scope. No immediate-unmount/full overlay lifecycle claim. |
| PI-12 | PASS | Production Next JS-disabled HTML, controlled hydration, streaming and real RSC response evidence. |
| PI-13 | FAIL | Percentage diameter: 150 × 60px in a 300 × 120px parent versus 150 × 150px in square/px controls, both appearances/all engines. |
| PI-14 | FAIL | WebKit ignores identical CSS masking on a native SVG rect; HTML CSS masking and SVG-native alpha masking form waves. Product failure repeats in native video. |

Spatial evidence: motion-reanalysis-v2.json applies the shared analyzer to recordMotion actual paired rectangles. The predeclared 0.5 CSS px tolerance and 50ms maximum gap remain unchanged. Six normal runs span 6302–6306ms, contain 379–759 frames, have 14–33.5ms maximum gaps, no truncation, complete paired rule coverage and zero envelope violations. Each includes a full 5332ms inner circular cycle and three 2100ms linear cycles. Each pass resets three times, with no visible backward pairs after correcting the discrete reset oracle. Carriers advance about 1446–1448 degrees per run; circle centers vary less than 0.012px.

Finite records contain 119–214 frames and 46–86 distinct widths, with 11–27ms maximum gaps and no bounds violations/truncation. Reduced records contain 63–122 samples with 11–26ms gaps; animation counts become zero and resume under normal preference. Native screenshot-free motion and finite contact sheets from all engines were actually viewed. Rectangles do not establish painted-mask coverage at every instant; no sub-frame certainty or exact native physics/pixel parity is claimed.

## Anomalies and investigation beyond assertions

- **A01 / PI-06 — confirmed defect, PI-F01.** The hidden root stays visible and reserves a 910 × 4px box; the bare hidden span is 0 × 0. Reproduced across engines and viewed. Author display styling overrides the native hidden rule. FAIL.
- **A02 / PI-02 — confirmed specification deviation, PI-F02.** At 0.1% and 40px width, active width is below 0.067px, producing a sliver rather than the source-prescribed dot. Circular/dot controls and the official illustration discriminate shape from value semantics. FAIL.
- **A03 / PI-13 — confirmed defect, PI-F03.** Percentage axes resolve from different parent dimensions. The SVG fits the smaller 60px axis; square and pixel controls pass. The parent's analogous LoadingIndicator lead was exposure, not a ProgressIndicator oracle. FAIL.
- **A04 / PI-14 — confirmed compatibility defect, PI-F04.** WebKit wavy linear artwork is a solid slab in static, reduced and native normal frames. Same-source native controls isolate SVG-target CSS masking. The first SVG-native control was incorrectly luminance-masked from a black image and blank in both engines; the retained corrected alpha-mask control works in both. Circular CSS-d fallback is separately documented/intended.
- **A05 / PI-06 — native behavior, corrected oracle.** Clicking a bare nonfocusable span and ProgressIndicator both blur an input to BODY; neither focuses the progress root or mutates its value. Original broad focus wording was corrected with retained controls.
- **A06 / PI-08/09 — recorder/oracle artifacts, resolved.** A postprocessing shadow-variable ReferenceError occurred after all normal files/videos were written. Original logs remain. An auxiliary recorder also ran during JSON teardown; only poses within the primary interval support cadence. The original reset check incorrectly required the next frame to still be offscreen; a pass may reset and advance before that frame. Correct interval analysis retains the spatial contract and finds zero backward violations.
- **A07 / PI-04 — platform limit, UNVERIFIED.** WebKit forced-colors media matches but native UA adjustment is unsupported in the control. Chromium/Firefox native auto/none controls show substitution. Default measured active contrast is 6.05–12.09:1.
- **A08 / PI-11 — scope limit.** Immediate DOM counts after cancel differ because overlay content can be retained while exiting. No ProgressIndicator immediate-unmount requirement or unrelated overlay defect is inferred.
- **Diagnostic failures retained:** initial mobile tap was blocked by a diagnostic matrix's oversized-circle overlap, corrected in a fresh minimal fixture; original desktop results and fixture-corrections.json remain. Official startup media was initially a lazy blank placeholder, then directly loaded and viewed. Its metadata writer threw after the PNG was already saved. None of these failures establishes product success.

## Component checklist

| Category | Status | Evidence / limitation |
|---|---|---|
| Functional correctness | FAIL | PI-01 values, inference, clamps and invalid input checks pass in tested ranges. PI-06 hidden and PI-13 percentage diameter fail. |
| Behavioral correctness | PASS | PI-06/07/10: passive ownership, repeated and rapid updates, mode switches and dynamic media checks. Native pointer blur matches a bare span. |
| Visual correctness | FAIL | PI-02 startup dot, PI-13 sizing and PI-14 WebKit wave failures; actual images and native frames viewed. |
| Motion correctness | FAIL | PI-14 WebKit has no painted wave phase. PI-07/08/09 bounds and trajectories pass for sampled scope; PI-10 reduced activity freezes/resumes. |
| Layout stability | FAIL | PI-13 percentage allocation and PI-06 hidden space fail. Sampled finite/continuous root and neighbor geometry otherwise stays within 0.5px. |
| Accessibility | FAIL | PI-02 source-prescribed visible startup cue fails. Axe has zero violations in all three engines; names and ARIA values pass. Real AT speech and WebKit forced-color substitution remain unverified. |
| Keyboard interaction | PASS | Default Tab skips the passive display between text-input sentinels in all three engines. No internal navigation API; native click blur is permitted. |
| Touch interaction | PASS | Chromium emulated touch at an actual 375px CSS viewport: one consumer click callback, display remains 40, and real consumer control updates it to 80. Physical and other-engine touch unverified. |
| Responsive behavior | FAIL | PI-13 fails across engines. Compact/landscape resize, 200% neighboring text, 40/80px widths, grid and scrolling/hidden/transformed ancestry were exercised. |
| Integration | FAIL | Rectangular parent sizing fails PI-13. Nested Dialog/Popover progress, hit-tested update/cancel controls and reduced motion pass for the child scope; full overlay lifecycle is outside this owner. |
| Theme compatibility | UNVERIFIED | Light/dark/forest, nested ink and actual CSS overrides inspected. Default active contrast is 6.05–12.09:1. Chromium/Firefox native forced-color controls substitute; WebKit lacks UA adjustment in this emulation. |
| RTL | PASS | Mirrored linear geometry and direction changes verified, including real-clock RTL recordings at 80px. Circular clockwise orientation preserved. |
| SSR and hydration | PASS | All three engines: production Next styled HTML with JS disabled; hydrated 40 → 100 → unknown; streamed progress 65 at 10px height. No console/hydration errors in completed fixtures. |
| RSC compatibility | PASS | Actual Next text/x-component response has 14 server-authored progress markers; streaming response has 2 including the awaited progress. Public Node react-server subpath returns a span. |
| Browser compatibility | FAIL | Chromium 156.0.8078.4, Firefox 157.0 and WebKit 27.2 on macOS 27.2.1. Cross-engine hidden/size/dot defects and WebKit masking defect. Other platforms unverified. |

Native form/reset/fieldset and polymorphic-renderer checks are NOT APPLICABLE: this is a passive span without form state or a render API. Internal composite navigation/dismissal is also NOT APPLICABLE; default Tab/passivity was exercised. Physical touch and assistive-technology speech remain UNVERIFIED.

Images actually opened with vision tooling are listed below. Native contact sheets include extracted video frames; the individual underlying PNGs were not separately opened. The initial blank official placeholder is an artifact, not visual source signoff.

- test-results/ui-review/2026-11-28/progress-indicator/storybook-playground.png
- test-results/ui-review/2026-11-28/progress-indicator/matrix-first.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-targeted.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-hidden-and-range.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-native-motion-sheet.png
- test-results/ui-review/2026-11-28/progress-indicator/firefox-native-motion-sheet.png
- test-results/ui-review/2026-11-28/progress-indicator/webkit-native-motion-sheet.png
- test-results/ui-review/2026-11-28/progress-indicator/webkit-matrix.png
- test-results/ui-review/2026-11-28/progress-indicator/firefox-matrix.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-dark-rtl.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-motion-reduced.png
- test-results/ui-review/2026-11-28/progress-indicator/webkit-motion-reduced.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-native-finite-sheet.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-nested-overlay.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-compact-layout.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-mask-controls.png
- test-results/ui-review/2026-11-28/progress-indicator/webkit-mask-controls.png
- test-results/ui-review/2026-11-28/progress-indicator/firefox-native-finite-sheet.png
- test-results/ui-review/2026-11-28/progress-indicator/webkit-native-finite-sheet.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-next-nojs.png
- test-results/ui-review/2026-11-28/progress-indicator/chromium-mask-controls-v2.png
- test-results/ui-review/2026-11-28/progress-indicator/webkit-mask-controls-v2.png
- test-results/ui-review/2026-11-28/progress-indicator/forced-colors-contact.png
- test-results/ui-review/2026-11-28/progress-indicator/source-local/md3-startup-figure.png
- test-results/ui-review/2026-11-28/progress-indicator/source-local/md3-startup-reference.png

## Findings and handoff

Overall **FAIL**. [findings.json](findings.json) contains four confirmed actionable findings: three medium and one low. Each includes severity, invariant IDs, reproduction, expected/actual, environment, exact sources, relative evidence, root cause, suggested solution and regression criteria. Parent may consolidate the percentage-sizing policy with independently evidenced LoadingIndicator behavior; this report claims only ProgressIndicator evidence.

Existing owner tests cover useful server/value/dimension/reduced/RTL/MUI timeline cases but primarily Chromium and paused playheads. Missing regressions include native hidden, percentage square sizing, tiny startup cap and actual painted WebKit masking. Computed RGB/mask values and running-animation counts alone do not prove appearance or UA substitution. Add owner regressions and requirement registry IDs in the fix session; this QA did not change tests or thresholds.

Remaining limits: Figma parity and exact native Android physics/pixel/video parity not requested or claimed. Physical touch/keyboards,real assistive-technology announcements,actual deviceSafari and LinuxCI not executed. WebKit UA forced-colors substitution unsupported in this emulation control; no forced-colors accessibility signoff there. No proof of pixel-perfect transparent track gaps at every sub-frame/phase or arbitrary custom consumer CSS. Representative native masks/frames inspected. No human baseline approval,baseline comparison/update,fix implementation or independent post-fix re-verification. Nested overlay retained DOM immediately after closing is not a ProgressIndicator immediate-unmount contract; full overlay focus/lifecycle belongs other owners. No fix or independent post-fix rerun occurred. No baseline candidate, human approval or agent signoff was produced. Full references/media remain local-only as declared in summary.json. All owned browser contexts are closed; shared services remain untouched.
