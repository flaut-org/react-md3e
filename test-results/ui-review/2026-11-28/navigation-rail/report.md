# UI QA report — NavigationRail

Original task: comprehensive independent audit and backlog, under [the original request](../orchestration/original-user-request.md) and [execution brief](../orchestration/agent-brief.md). This reviewer owns only public NavigationRail and this directory. NavigationItem, NavigationBar and NavigationDrawer have separate owners; they were exercised only as necessary composition. No components, tests, baselines, shared services or implementation documentation were changed. No Issues or approvals were submitted.

Purpose/public contract: a named vertical primary-navigation landmark with controlled/uncontrolled current destination, standard expansion, baseline appearance, alignment and indicator options, header/footer slots, native nav props/ref, and modal focus/dismissal/swipe behavior. Components were imported from the built public package.

Worktree: 7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer: /root/qa_navigation_rail. Report finalized: 2026-11-29T21:26:14.551Z.

## UI Invariant Discovery — complete before testing

The immutable [initial inventory](initial-inventory.md), version 1, was saved mechanically at **2026-11-29T21:03:05.988Z**. First library UI check was **2026-11-29T21:05:36.316Z**, on built Storybook. Exact official MD3 rail pages were successfully consulted in Chromium before that check.

Independence limitation: the required navigation design document exposed historical implementation and verification prose, including NR-001. This was disclosed in the initial inventory. No library UI, existing screenshots/traces, test outcomes, or sibling reports were observed before discovery. The historical claims were not a correctness oracle.

| Discovery basis | Source and independently derived expectation |
| --- | --- |
| Official specification | Exact MD3 rail specs/guidelines/accessibility rendered in Chromium; four AndroidX token files at revision 0fb269260ea4c1e7b27b58500699ab07cefdca83, token version v0_11_0. Vertical leading-edge rail; collapsed/expanded and standard/modal variants; full-width targets distinct from content-width indicators; labels through 2x text. |
| Purpose | Identify and switch destinations; preserve current route/state through expansion and portal lifecycle. |
| Public contract | Public docs/types: controlled/uncontrolled selection, cancellation, no-op reselect, named native nav, keyboard paths, expansion and modal options. The official full-width target versus documented content-only target conflict was saved before testing. |
| Spatial relationships | Leading-edge attachment, coupled adjacent body, anchored icons, header/group/footer, wrapping labels, viewport portal and scrim. |
| Expected interactions | Pointer/keyboard/touch, disabled and canceled selection, controlled hold/null, rapid reversal, nested Escape, focus restoration and canceled swipe. |
| General quality | W3C navigation landmark guidance; readable labels/focus/current state, local scrolling, actual hit testing, forced colors, console and hydration checks. |

The initial inventory contains the complete anatomy/state/input map, nine falsifiable invariants, sources, counterexamples, predeclared tolerances, methods and finite scenarios. All seven categories apply: geometry (RAIL-01/07/08), layout (02/06/09), motion (06/08), visual (01/02/05/07), state (03/04/08/09), interaction (03/04/07/08), integration (02/06/08/09).

Form reset/fieldset participation is **NOT APPLICABLE**: NavigationRail is a nav landmark, and its defaultValue is destination state, not an input default. Root polymorphism is **NOT APPLICABLE**: its public API does not accept a component/render prop.

Pre-test spatial contract: standard leading edge stays attached to its parent; adjacent body gap remains 0±0.5px; icon start remains stable within 0.5px and glyph width remains 24px. Expressive overshoot of the free width edge is allowed. Modal logical-start may move outward during swipe but may not detach inward (0.1px measurement tolerance); travel stays between offscreen and rest, the free edge remains in the viewport, and settled scrim is at least 56px. Recorded geometry requires paired samples, monotonic timestamps, no truncation, and maximum rAF gap 100ms. Normal entry additionally needs genuine strict-interior poses and viewed native frames. Reduced motion does not require interpolation. No thresholds were changed after observation.

### Inventory amendments and supplementary controls

| Timestamp | IDs | Discovery timing and reason | Retained evidence/rerun |
| --- | --- | --- | --- |
| 2026-11-29T21:06:45.273Z | All harness cases | After Storybook observation: v1 fixture had a missing JSX brace, causing Vite 500. Contract unchanged. | Invalid v1 retained. All harness cases reran with immutable v2/v3 modules, explicit version markers and zero-error-overlay checks. |
| 2026-11-29T21:12:26.361Z | RAIL-03/05/06 | After initial three-engine observation: add actual preventDefault cancellation, native forced-color auto/none controls and long intrinsic width to distinguish feature detection from actual poses. | [Follow-up amendment](followup-amendment.json), original WebKit failure and follow-up results retained. |
| 2026-11-29T21:16:06.798Z | RAIL-06/08 | After asymmetric WebKit entry/exit and Firefox paint-band observation: one native min-bound/numeric/keyword control with computed bounds, plus fresh screenshot-free Firefox modal recording. | Original criteria retained; [bounds control](bounds-control-v1-results.json) and both native recordings retained. |
| 2026-11-29T21:23:31.552Z | RAIL-05/08 | Logged after viewing: earlier Firefox bands survive sequential decoding but do not recur in one clean repeat. | No exception added; visual attribution remains UNVERIFIED. |

## Execution and invariant results

Actual environment: macOS arm64, pinned Node 26.13.1, installed Playwright; Chromium **156.0.8078.4**, Firefox **157.0**, WebKit **27.2**. Firefox used isolated app data at /private/tmp/react-md3e-qa-firefox-navigation-rail through CFFIXED_USER_HOME. Real user profiles were untouched.

Commands executed with asdf: source-read-v1.mjs; invalid probe-v1.ts; valid probe-v2.ts; deep-v1.ts; followup-v1.ts; bounds-control-v1.ts; target-proof-v1.mjs; additional-analysis-v1.ts. Browser/local HTTP commands used authorized escalation. No global build, test suite, formatter, cleaner, baseline update or service lifecycle operation ran.

Native extraction failure is preserved in native-extract-console.txt: ffmpeg 1011 lacks the VP9 decoder used by these videos. Installed ffmpeg 1013 successfully extracted native frames; sharp composed labeled contact sheets. Pillow was unavailable and was not installed. Continuous decoding of the original Firefox clip and a fresh clip supplied the bounded anomaly control. All own browser contexts and browsers were closed.

| Invariant / version | Status | Expected versus observed / evidence / limits |
| --- | --- | --- |
| RAIL-01 / v1 | PASS | All engines: collapsed 96px, baseline 80px, default expanded 220px; explicit 360px override; 64/56px row minima. Rest geometry and viewed images agree in the tested scope. See probe-v2-results.json and deep-v1-results.json. |
| RAIL-02 / v1 | PASS | 220px rail, 28px text at 2x, Arabic RTL labels and 240px parent wrap without shrinking/ellipsis. Rows grow to 200px; End reveals the final item using rail scrollTop 884 while outer scroll remains 0. See boundary geometry/images in probe-v2-results.json. Scrolling naturally hides offscreen rows until revealed. |
| RAIL-03 / v1 | PASS | Real input verifies uncontrolled selection, exact repeat suppression, false/new preventDefault cancellation, controlled hold/null, expansion and portal-reopen persistence. See deep-v1-results.json and followup-v1-results.json. |
| RAIL-04 / v1 | PASS | Fresh pointer-first and keyboard-first entry, enabled Tab stops, disabled skip, Up/Down/Home/End/wrap without selection, native activation, local reveal and modal focus behavior. Native controls and Option+Tab distinguish WebKit host preferences. |
| RAIL-05 / v1 | UNVERIFIED | Rail and modal axe scans find 0 violations per engine; names/current/focus are correct in reviewed states. Earlier Firefox native paint bands remain unattributed. WebKit actual forced-color substitution is unsupported. No Figma or baseline conformance claim. |
| RAIL-06 / v1 | FAIL | Paired leading-edge/body/icon constraints pass, including allowed expressive overshoot. Chromium/Firefox have strict entry poses. WebKit's first 96→220px opening has none; later collapse poses do not repair it. Same-bound native controls and computed values discriminate the limitation. DOM identity under every external focus update was not explicitly asserted. |
| RAIL-07 / v1 | FAIL | Content-indicator trailing row hits are inert in all three pointer engines and Chromium touch; fullWidth/native full-row controls activate. This violates official full-width target guidance while matching the documented local adaptation. See target-proof-v1 images/results. |
| RAIL-08 / v1 | UNVERIFIED | Modal portal, spatial envelope, focus/dismissal, nesting, keepMounted, resize and canceled swipe pass their measured scope. The WebKit opening limitation is separately FAIL under RAIL-06; earlier Firefox paint uncertainty prevents complete visual-motion signoff. Optional modal prop combinations were not exhaustively tested. |
| RAIL-09 / v1 | UNVERIFIED | Hidden matches bare nav; ref resolves NAV; built imports load CSS. Actual production Next HTML/RSC, JS-disabled content and hydration work. Rail-specific streamed children and package-wide graph checks were not run. The route's streamed bar child is not rail streaming evidence. |

### Motion and spatial evidence

The shared recordMotion and analyzeSpatialConstraints utilities operated on actual paired bounding rectangles. Stable icon x was separately checked at source-derived 36px LTR / 740px RTL in an 800px parent. No transform-only or endpoint-only substitute was used. All sampled envelopes below have adequate cadence and zero violations; that alone does not prove interpolation or pixel painting.

| Recording | Frames | Paired samples by rule | Maximum rAF gap ms | Truncated | Spatial violations |
| --- | ---: | --- | ---: | --- | ---: |
| chromium-standard-expressive-ltr-no-preference | 130 | 130/130/130 | 45.5 | false | 0 |
| chromium-standard-standard-rtl-reduce | 131 | 131/131/131 | 47.1 | false | 0 |
| chromium-modal-expressive-ltr-no-preference | 108 | 85/85/85 | 65.5 | false | 0 |
| chromium-modal-standard-rtl-reduce | 109 | 56/56/56 | 58.0 | false | 0 |
| chromium-standard-standard-rtl-no-preference | 131 | 131/131/131 | 48.3 | false | 0 |
| firefox-standard-expressive-ltr-no-preference | 264 | 264/264/264 | 13.0 | false | 0 |
| firefox-standard-standard-rtl-reduce | 262 | 262/262/262 | 12.0 | false | 0 |
| firefox-modal-expressive-ltr-no-preference | 210 | 165/165/165 | 19.0 | false | 0 |
| firefox-modal-standard-rtl-reduce | 211 | 107/107/107 | 22.0 | false | 0 |
| webkit-standard-expressive-ltr-no-preference | 140 | 140/140/140 | 32.0 | false | 0 |
| webkit-standard-standard-rtl-reduce | 139 | 139/139/139 | 23.0 | false | 0 |
| webkit-modal-expressive-ltr-no-preference | 112 | 86/86/86 | 32.0 | false | 0 |
| webkit-modal-standard-rtl-reduce | 110 | 56/56/56 | 37.0 | false | 0 |

Canceled touch returns: LTR normal, RTL normal and RTL reduced each displaced the actual surface **16px before release**; 64 paired samples per return, maximum gaps 27.3/27.4/28ms, no truncation and no anchor/travel violations. Final x is 0 LTR / 170 RTL in the verified 390px CSS viewport. See deep-v1-results.json and the viewed native touch sheet. No sub-frame certainty is claimed.

Chromium's isolated entry samples include 96→101.484→114.469→130.766…218.438→220.141px. Firefox includes 96→110.75→111.317…218.45→219.483→220.15px. An expressive peak around 221.86px is permitted on the free edge; the body gap and icon anchor remain correct.

WebKit isolated short entry contains only 96 and 220px. Its deep run has collapse poses, which were not counted as entry evidence. Longer content starts 96→220→258.047…346.859px. In the same-bound control, WebKit has **0 rail, 30 numeric-width, 0 keyword-width** strict interior poses. Its computed rail minimum changes directly to min(220px,100%). Chromium control counts are 11/28/28; Firefox 26/59/0. Firefox's actual rail interpolation prevents feature detection alone from becoming a false failure oracle. Exact CSS intrinsic/minimum/spring interaction is not fully isolated.

## Anomalies and investigation beyond assertions

**RAIL-A01 / RAIL-07 — confirmed MD3 specification gap, intentional local behavior.** Centerline hits 28px inside the rail edge return a DIV and leave Home current. The point works for the fullWidth control, and the equivalent native full-row button activates; the content pill itself also activates. Touch at x192,y208 in a 220px modal is likewise inert. These checks exclude rounded-corner and outer-20px-gutter explanations. Official specs, guidelines and accessibility independently require full-width targets; local docs/tests intentionally encode content-only behavior. No source-supported exception was established. F01 describes the conformance gap without presenting it as an undocumented selection regression.

**RAIL-A02 / RAIL-06/08 — demonstrated WebKit opening limitation; fallback proposal.** Clean real-clock/native recordings show instantaneous initial minimum width while numeric controls animate. Collapse and later long-content growth interpolate, so aggregate pose counts would hide the failure. Chromium/Firefox strict interior sequences refute a general all-engine min-bound hypothesis. The public document acknowledges intrinsic interpolation as a platform requirement. F02 therefore requests a fallback/support contract, qualified as an improvement rather than a broad Safari or Firefox regression. Free-edge overshoot remains permitted.

**RAIL-A03 / RAIL-QA01 — unconfirmed Firefox paint/capture anomaly.** The earlier native modal frame at requested video time 0.542s shows modal/scrim pixels only above approximately y272, although paired rectangles retain height 600. That motion context did not take screenshots. Continuous decoding retains the bands (original sequential frames 15 and 21/22), excluding an individual seek artifact as the sole explanation. A fresh isolated v3 context, zero Vite overlay and screenshot-free repeat produced 36 sequential frames without bands. Competing explanations include Firefox painting, capture/compositor timing, video pipeline or a component rendering interaction. Geometry and the clean repeat do not erase the original observation. Disposition: **UNVERIFIED visual attribution**, not a confirmed component defect or asserted common cause. The next discriminating check is synchronized headed/manual observation with an alternate capture backend; it was not executed. Evidence: the original Firefox modal JSON/video, full problem PNG, ff-continuous-v1/contact.png, ff-clean-decode-v1/contact.png and clean-modal JSON.

**RAIL-A04 — resolved fixture/decoder artifacts.** Invalid v1 JSX caused Vite 500 and selector timeouts, so those harness attempts provide no product outcome. Fresh immutable modules and explicit marker/overlay checks support the reruns. The ffmpeg 1011 VP9 failure was resolved by the already installed 1013 decoder. Original failures are retained. Initial Storybook captures remained valid and were actually viewed.

**RAIL-A05/A06 — controlled platform limitations.** WebKit's ordinary Tab skips bare native buttons under the host preference, while Option+Tab includes them. The equivalent native control distinguishes this from rail behavior. WebKit forced-colors matches the media query but reports unsupported adjustment and retains identical authored auto/none control colors; actual UA substitution remains unverified. Chromium/Firefox control colors differ and their reviewed focus states remain clear. Next textContent includes the documented aria-hidden visual copy; accessible snapshots announce each label once.

## Component checklist

| Category | Status | Evidence scope and limitations |
| --- | --- | --- |
| Functional correctness | FAIL | RAIL-03 selection, cancellation, controlled hold and null passed tested paths. RAIL-07 fails the official full-row target contract; intentional local documentation is distinguished. |
| Behavioral correctness | PASS | Tested focus restoration, nested Escape, keepMounted, close cancellation, backdrop, repetition/interruption and selection persistence. Optional callback/focus-target permutations were not exhausted. |
| Visual correctness | UNVERIFIED | 33 images/contact sheets actually viewed. Earlier Firefox paint bands remain unattributed despite a clean repeat; no Figma or baseline parity claim. |
| Motion correctness | FAIL | WebKit normal entry lacks strict interior width poses before 220px. Its documented platform requirement makes a fallback an improvement proposal. Firefox earlier native-paint uncertainty remains. Spatial envelopes passed sampled geometry. |
| Layout stability | FAIL | Leading-edge attachment, body gap and icon stability passed. WebKit normal opening moves the coupled body 124px in one step rather than the planned width reveal; this is not a detachment or overshoot defect. |
| Accessibility | FAIL | Axe rail and modal scans found 0 violations in each engine; names, current state, focus and disabled checks passed. Official expanded-target guidance fails. This is not asserted as a WCAG minimum-target violation. Assistive technology was not tested. |
| Keyboard interaction | PASS | Fresh pointer-first and keyboard-first entry, Tab/Shift+Tab, arrows/Home/End/wrap/skip, Enter/Space, modal containment/restoration. WebKit native Tab preference was controlled with an equivalent native button and Option+Tab. |
| Touch interaction | FAIL | Chromium emulated touch selection and 16px canceled-swipe return passed LTR/RTL normal/reduced scope. Trailing-row tap fails the official target contract. Physical devices were not tested. |
| Responsive behavior | PASS | Short 240px parent, expanded 2x labels with own scrolling, and modal 390/320 resize to 334/264px preserve a 56px scrim. Automatic rail/bar replacement is application policy. No full viewport Cartesian claim. |
| Integration | UNVERIFIED | Constrained transformed/hidden parent portal, nested Popover, header/footer/alignment, hidden versus bare nav, refs, selection and child-state persistence passed functional scope. Modal native-paint uncertainty remains; other components are separately owned. |
| Theme compatibility | UNVERIFIED | Material light and forest dark/RTL/2x plus both motion schemes exercised. Chromium/Firefox native forced-color controls differ and viewed focus survives. WebKit emulated match lacks actual UA adjustment, leaving that scope unverified. |
| RTL | PASS | Leading-edge reversal, Arabic label/2x wrapping, local scroll reveal, paired RTL normal/reduced geometry and canceled-swipe return tested. No native predictive-back claim. |
| SSR and hydration | PASS | Production Next HTML 200; JS-disabled server rail 96px/current; hydrated selection, expansion and modal interaction produced no console errors. Chromium consumer scope. |
| RSC compatibility | UNVERIFIED | Actual text/x-component contains server-authored intrinsic nav/server rail; emitted NavigationRail has no client directive. Rail-specific streamed children and package-wide graph validation were not executed. The shared route streams a bar child, which is not rail streaming proof. |
| Browser compatibility | FAIL | Actual three-engine behavior/rest geometry checked. WebKit normal-entry limitation and Firefox native-paint uncertainty remain. Playwright WebKit was tested, not native Safari/iOS. |

Raw evidence for those rows is linked precisely in summary.json.checklist; no row inherits PASS from an unrelated assertion.

## Findings and handoff

- **RAIL-F01 — medium / P2, confirmed specification deviation:** restore full-row hit targets for expanded content indicators. Reproduced with three pointer engines and emulated touch, with hit testing, event/current-state logs, fullWidth/native controls and annotated images. Intentional local documentation is expressly qualified.
- **RAIL-F02 — medium / P2, improvement proposal:** provide smooth WebKit opening or an explicit supported-feature fallback contract. Native frames, strict per-direction poses, computed bounds and controls demonstrate the current limitation; its exact mechanism is not overstated.

[findings.json](findings.json) contains the full issue-ready fields, exact source URLs, repository-relative evidence, acceptance criteria and regression recommendations. Numeric finding count: **2**. No fixes were made; independent fix re-verification is not applicable until an implementation is supplied.

Existing test audit: the rail browser spec explicitly expects pill-sized expanded targets and inert unused space, contrary to current official target guidance. Its manually synchronized animation playheads establish chosen poses, not native cadence. NR-001 covers canceled swipe geometry but does not establish every opening path. No existing test outcome was used as an oracle, and no tests/thresholds were changed. Follow-up regressions should check full-width hit regions and segment native entry, exit and interruption before counting interior poses.

Source access: [sanitized metadata](source-access-control.json). Exact MD3 [specs](https://m3.material.io/components/navigation-rail/specs), [guidelines](https://m3.material.io/components/navigation-rail/guidelines), and [accessibility](https://m3.material.io/components/navigation-rail/accessibility) were HTTP 200 and loaded guideline content in real Chromium. The pinned AndroidX token URLs/revision and access times are in the metadata. The [W3C navigation landmark example](https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html) was also consulted. Full third-party payloads remain only in source-local/, declared localOnlyDoNotPublish. Figma was not accessed, and parity was not claimed.

Remaining limits: original Firefox paint anomaly; WebKit actual forced-color substitution; rail-specific streamed RSC children/package-wide validation; optional modal prop combinations; physical devices, AT, native Safari/iOS, predictive back and sub-frame kinetics. Baseline candidates, human image review and signoff are **UNVERIFIED**; none were generated or approved. This audit is not implementation or baseline approval.

### Images actually viewed

Exactly **33** image files/contact sheets were opened with vision tooling. Contact sheets contain retained, labeled native frames; existence of unviewed originals is not counted as inspection.

- [artifacts/storybook-collapsed.png](artifacts/storybook-collapsed.png)
- [artifacts/storybook-expanded.png](artifacts/storybook-expanded.png)
- [artifacts/v2/chromium-expanded.png](artifacts/v2/chromium-expanded.png)
- [artifacts/v2/firefox-expanded.png](artifacts/v2/firefox-expanded.png)
- [artifacts/v2/webkit-expanded.png](artifacts/v2/webkit-expanded.png)
- [artifacts/v2/chromium-boundary-rtl-2x.png](artifacts/v2/chromium-boundary-rtl-2x.png)
- [artifacts/v2/chromium-boundary-end.png](artifacts/v2/chromium-boundary-end.png)
- [artifacts/v2/webkit-boundary-end.png](artifacts/v2/webkit-boundary-end.png)
- [artifacts/v2/chromium-modal.png](artifacts/v2/chromium-modal.png)
- [artifacts/v2/firefox-modal.png](artifacts/v2/firefox-modal.png)
- [artifacts/v2/webkit-modal.png](artifacts/v2/webkit-modal.png)
- [artifacts/native-v1/sheet-standard-normal-chromium.png](artifacts/native-v1/sheet-standard-normal-chromium.png)
- [artifacts/native-v1/sheet-standard-normal-firefox.png](artifacts/native-v1/sheet-standard-normal-firefox.png)
- [artifacts/native-v1/sheet-standard-normal-webkit.png](artifacts/native-v1/sheet-standard-normal-webkit.png)
- [artifacts/native-v1/sheet-modal-normal-chromium.png](artifacts/native-v1/sheet-modal-normal-chromium.png)
- [artifacts/native-v1/sheet-modal-normal-firefox.png](artifacts/native-v1/sheet-modal-normal-firefox.png)
- [artifacts/native-v1/sheet-modal-normal-webkit.png](artifacts/native-v1/sheet-modal-normal-webkit.png)
- [artifacts/native-v1/sheet-reduced.png](artifacts/native-v1/sheet-reduced.png)
- [artifacts/native-v1/sheet-touch.png](artifacts/native-v1/sheet-touch.png)
- [artifacts/native-v1/sheet-intrinsic.png](artifacts/native-v1/sheet-intrinsic.png)
- [artifacts/native-v1/firefox-modal-expressive-ltr-no-preference-6.png](artifacts/native-v1/firefox-modal-expressive-ltr-no-preference-6.png)
- [artifacts/ff-continuous-v1/contact.png](artifacts/ff-continuous-v1/contact.png)
- [artifacts/ff-clean-decode-v1/contact.png](artifacts/ff-clean-decode-v1/contact.png)
- [artifacts/deep-v1/chromium-target-control.png](artifacts/deep-v1/chromium-target-control.png)
- [artifacts/deep-v1/webkit-forced-focus.png](artifacts/deep-v1/webkit-forced-focus.png)
- [artifacts/deep-v1/chromium-modal-resize320.png](artifacts/deep-v1/chromium-modal-resize320.png)
- [artifacts/deep-v1/next-hydrated-rail.png](artifacts/deep-v1/next-hydrated-rail.png)
- [artifacts/deep-v1/next-server-nojs.png](artifacts/deep-v1/next-server-nojs.png)
- [artifacts/target-proof-v1/pointer.png](artifacts/target-proof-v1/pointer.png)
- [artifacts/target-proof-v1/touch.png](artifacts/target-proof-v1/touch.png)
- [artifacts/deep-v1/chromium-forced-focus.png](artifacts/deep-v1/chromium-forced-focus.png)
- [artifacts/deep-v1/firefox-forced-focus.png](artifacts/deep-v1/firefox-forced-focus.png)
- [artifacts/followup-v1/webkit-forced-control.png](artifacts/followup-v1/webkit-forced-control.png)
