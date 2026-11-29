# BottomSheet independent UI QA report

Task / original requirements: original2026-11-28 catalog audit; comprehensive independent BottomSheet audit and actionable backlog only. Scope includes public modal/standard variants, explicit web adaptations and composition. No component, test, docs, baseline, shared service or approval changes.
Component purpose / contract: supplementary bottom-anchored content, modal task blocking or standard inline coexistence; controlled/uncontrolled state, cancellable dismissal, focus, gestures, portals and retained body state.
Worktree: /Users/abriginets/react-md3e; HEAD7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer: /root/qa_bottom_sheet, independently assigned component owner. Other agents work concurrently; none of their component results defined this audit.

**Overall: FAIL. Seven confirmed defects (one high, three medium, three low), two documented capability proposals.** Findings are fully structured in [findings.json](findings.json); all15 checklist rows and exact artifact paths are in [summary.json](summary.json).

## UI Invariant Discovery — complete before testing

Initial inventory: [initial-inventory.md](initial-inventory.md), version1, saved mechanically 2026-11-29T18:55:27.892Z; SHA256 16675bcbc08bbd95eef6732f79e0a123671ada7ce83d097d5bde24251fb278f7.
First library-component UI observation: 2026-11-29T18:58:39.324Z (built Storybook). Source browsing occurred beforehand and is distinct from library UI testing.
Prior exposure: public docs/types, required architecture/workflow/config/utilities and environment notes only. No component implementation, existing tests/outcomes, component screenshots/traces or implementer conclusions read before inventory save. Component code inspected after save for selector/attribution support. Existing test source reviewed after own checks, never used as an oracle. Parent shared related portal/focus context only after discovery and own first observations; findings below use own controls.

| Discovery basis | Sources / access / expectations / gaps |
|---|---|
| Official specification | Exact MD3 overview/specs/guidelines rendered in Chromium with JavaScript, HTTP200 at2026-11-29T18:53:28.832Z–18:53:43.974Z. Live/unversioned; exact URLs in source-access-control.json and initial inventory. Bottom attachment, anatomy, variant semantics,640px default cap,28px top corners, optional handle/preset heights. No Figma parity or pinned AndroidX revision claimed; component doc cites none. |
| Component purpose | MD3 supplementary content; modal blocks main content while standard coexists; controls and long information must stay reachable. |
| Public contract | docs/components/bottom-sheet.md, BottomSheet/Sheet types, exports and README support row at audited HEAD. Explicit props, callbacks/veto, focus/portal/native div/keepMounted/gesture promises; no snap points/swipe-to-open in initial API. |
| Spatial relationships | Viewport-bottom coverage, compact/wide gutters/cap, coupled handle/header/body/actions, full scrim, standard following-sibling flow, modal escape from ordinary clipping ancestors. |
| Expected user interactions | WAI APG modal dialog, official Base UI Drawer docs and public library contract: real Enter/Space/Tab/Shift+Tab/Escape/pointer/touch, cancellation, focus, scroll, nested first Escape. |
| General UI quality | APG, official Android bottom-sheet guide (updated2026-11-10), repository UI workflow/motion docs. Readability, enlarged text, reachability, actual forced colors, theme inheritance and browser/SSR boundaries. |

All seven discovery categories are applicable: geometry BS-G1; layout BS-L1; motion BS-M1/M2; visual BS-V1; state BS-S1; interaction BS-I1/I2/I3; integration BS-X1. New explicit post-observation geometry/visual IDs BS-G2 and BS-V2 are separately amended, never retroactively added to version1.
Anatomy/state/input map, per-invariant sources/kinds/methods/exceptions and finite scenario matrix are fully preserved in the initial inventory. Legitimate counterexamples include optional slots, consumer width overrides, standard outside interaction, controlled consumers refusing updates, focus overrides, internal body scrolling and fully outward invisible overshoot. These exceptions do not permit a visible lower gap or clipped required actions.

Predeclared tolerances: layout arithmetic±1CSSpx; shared spatial0.5px; max rAF gap100ms; min2 actual paired samples per rule plus≥3 true intermediate normal poses. Two-second settle budget is a diagnostic timeout, not a design duration. No universal no-overshoot rule. Entry may travel from hidden below to rest, but a visible opaque bottom sheet must cover viewport bottom; unchanged header/body offsets stay coupled; present scrim covers viewport. Reduced motion uses the same safety/state contract without requiring interpolation. Raw rectangles/ancestors/coverage/native frames are retained.

Inventory amendments: [amendments.md](amendments.md). Primary amendment recorded before discrimination; BS-G2 before 2026-11-29T19:05:32.845Z, BS-V2 before 2026-11-29T19:09:14.816Z. They preserve the original exit-range/standard/auto-scroll/focus failures and add source-based criteria before reruns. Fully offscreen exit overshoot was explicitly permitted by initial prose but incorrectly counted by the first instantiated y-range; corrected analysis excludes only fully outward invisible poses. No pixel/cadence thresholds were weakened. Capability labels BS-CAP1/CAP2 describe the initial documented exclusions and are proposals, not failed promised invariants.

## Execution and invariant results

Inventory used: version1 plus appended amendments. Main component execution 2026-11-29T18:58:39.191Z–2026-11-29T19:14:16.942Z; report saved 2026-11-29T19:17:39.944Z.
Actual browsers: Chromium156.0.8078.4, Firefox157.0, WebKit27.2, macOS arm64; Node26.13.1 / Playwright1.64.1. Firefox isolated CFFIXED_USER_HOME workaround used; actual tests executed. Main viewports1200×800,390×700,390×300 and900×600; light/dark/production forest; LTR/RTL; normal/reduced; desktop mouse/keyboard and Chromium emulated touch. Mobile context asserted innerWidth/clientWidth390, viewport meta and maxTouchPoints1. Physical devices/AT were not exercised.

Commands: source-browser.mjs, run.mts, investigate.mts, final-checks.mts and exit-checks.mts ran with asdf exec Node against parent-built Storybook6106, isolated Vite6206 and production Next3100. No global build/test/format/baseline commands. Native ffmpeg seeks and deterministic stdlib PNG contact composition used only owned artifacts. [raw/infrastructure-notes.json](raw/infrastructure-notes.json) retains unsuccessful rg/glob/Pillow/ffmpeg metadata operations and extraction limitations. All browser contexts/engines closed.

| Invariant / version | Status | Expected versus observed / evidence / limits |
|---|---|---|
| BS-G1 /v1 | FAIL | Compact390px fills width, bottom flush,28px modal corners,32×4 handle in48px region pass.1200px default panel1088px exceeds640px. Storybook and all3 browser controls; desktop-geometry.json, run.json. |
| BS-G2 /amended | FAIL | Standard top corners16px in all3 engines, versus explicit28px source/public promise. final-checks.json, standard-inline-open.png. Bottom corners not constrained by this amendment. |
| BS-L1 /v1 | FAIL | Long body scroll and natural inline following sibling work.390×300 enlarged-text header/body/footer composition clips action y332–372 below viewport300; wheel moves body only. Keyboard programmatically scrolls hidden panel and clips header. investigation.json / exit-checks.json; images/short-*.png. |
| BS-M1 /v1+visible-exit correction | FAIL | Default autofocus scroll cancels true entry motion in Blink/Gecko and yields a large WebKit inward excursion. focus=false proves true poses but independent6.3–6.5px spring gap remains. Scrim/coupled offsets and visible exit envelope pass narrow sampled scopes. Native Firefox blank frame leaves that paint claim UNVERIFIED. |
| BS-M2 /v1 | PASS (narrow) | Reduced transition:none and accepted state/focus endpoints in3 engines; Chromium entry interrupted while native animation was running ends closed. Touch partial settle/full dismissal have adequate spatial records. This does not override BS-M1 or establish unexamined rapid-retarget velocity preservation. |
| BS-V1 /v1 | FAIL | Viewed light/dark/forest/RTL and named close controls readable; modal shape and handle alignment correct. Enlarged short-viewport text/actions clip (BS-L1). No Figma/baseline parity claim. |
| BS-V2 /amended | FAIL | Actual Chromium forced colors sets both handle/panel fill to white; handle invisible. auto/none native controls prove real UA substitution. forced-handle.json / handle-active.png. No numeric WCAG violation asserted for decorative ink. |
| BS-S1 /v1 | PASS (narrow) | Default/uncontrolled/controlled updating and holding state, matching close/Escape/scrim/swipe reasons, four false/preventDefault veto forms, no rejected close completion, retained edits and focus refs pass. Programmatic prop updates are consumer-owned; not every declared reason is independently reachable in every variant. |
| BS-I1 /v1 | UNVERIFIED | Named modal/aria-modal, actual default/ref focus, settled loops, disabled Escape, restoration, scrim hit/scroll lock and axe0 pass. Rapid13ms synthetic key batch transiently reaches background and corrects by60ms; ordinary60ms loops pass. User/assistive macro impact remains unresolved. |
| BS-I2 /v1 | PASS (narrow) | Standard complementary/no scrim, outside button increments without close, no trap, natural following sibling below panel. Escape closes as allowed. Native hidden/ref/data forwarding and forwarding custom native trigger pass. Consumer overflow:hidden may intentionally clip inline standard content. No polymorphic panel API promised. |
| BS-I3 /v1 | PASS (gesture scope) | True emulated mobile tap,24px partial drag settle, full down-swipe reason, disableSwipe, swipe-ignore and scrolled-body down gesture300→179 without close pass. Physical touch/software keyboard remain unverified; BS-L1 footer issue separately applies to touch reachability. |
| BS-X1 /v1 | FAIL | Ordinary constrained ancestor escape, nested child sheets/Popover first Escape, theme direction and retained production edit pass. Stable early host works but sibling/late stable callbacks stay null-resolved/fallback on2 opens in controlled/uncontrolled modes. Direct server-authored RSC usage remains unverified. |

Spatial adequacy: all main/corrective records nontruncated with paired actual rectangles; clean default entry max rAF gaps66.5/22/46ms (Chromium/Firefox/WebKit). Focus-disabled controls93.6/93/46ms; min bottom693.69/693.68/693.50 in700px viewport,12/16/13 real intermediate poses. Default entry0 true inward intermediate poses. Default WebKit minimum y−170.32, height432, bottom261.68 with viewport ancestor scrollTop432. Default compact Chromium/Firefox spring minimum bottoms693.69/693.68; original desktop peak gap6.55px. Exact violating sample times/counts/intervals remain in raw/*entry*.json and analyses; rAF does not establish sub-frame duration.
Normal corrected exit analysis:12/24/12 distinct intermediate poses, zero visible-envelope violations,60/118/61 frames, max gaps20.2/16/30ms; reduced exits0 required poses,61/118/61 frames, max gaps17.7/13/22ms and two visible paired samples. Accurate native exit frames show withdrawal and reduced immediate endpoints; fully hidden outward overshoot is an allowed exception. Touch partial/full max gaps17.7/19ms, no violations; see raw/final-checks.json.

## Anomalies and investigation beyond assertions

- **A1 /BS-M1 — confirmed defects BS-F02/F03.** Surprising lack of intermediate entry poses and visible bottom gap despite healthy cadence. Competing causes: recorder/timing, intended spring, autofocus scroll, missing opaque extension. Fresh real-clock/no-screenshot contexts in3 engines, actual ancestor scroll, pseudo-element:none and initialFocus=false controls discriminate the two mechanisms. Native WebKit frame demonstrates large exposed lower strip; explicit bottom-coverage invariant violated. Unknown upstream focus-call attribution does not erase the proven behavior.
- **A2 /BS-X1 — confirmed BS-F05.** Combined custom-trigger/container failure separated. Forwarded trigger/native props/ref operate correctly; early host succeeds; stable sibling/late hosts fail twice in controlled and uncontrolled controls with one null callback evaluation. Own mechanism matches omitted open refresh; no inferred catalog-wide affected scope.
- **A3 /BS-L1 — confirmed BS-F04; first oracle inadequate.** First locator click reached Last option by programmatically scrolling hidden ancestors; this did not prove ordinary pointer reachability. Real wheel shows body scroll while footer remains beyond viewport; keyboard later scrolls hidden panel96px and clips header. Original PASS is retained with its narrow event-only scope, not promoted to layout PASS.
- **A4 /BS-I2 — corrected oracle, intended behavior.** First standard check clicked outside, then pressed Escape, then required continued open. Trace shows outside activation succeeded and Escape closed with the correct reason. Public promise prohibits outside dismissal, not Escape. Split rerun retains panel after outside click, allows ordinary Tab exit and confirms normal following-sibling flow. Original FAIL retained.
- **A5 /BS-I1 — unconfirmed rapid focus anomaly.** Initial fast Tab/Shift+Tab reached guards/background. Ordinary60ms-paced fresh and after-nested loops stay inside in3 engines. Exact original-like13ms batch in raw/rapid-focus-control.json briefly reaches After sentinel/opener/final/programmatic/outside controls, then returns to Confirm passenger by60ms without more input. No activation harm captured; ordinary APG paths pass, rapid macro containment remains UNVERIFIED. Next discriminating check: realistic hardware/AT repeat cadences and attempted activation during pending guard redirection, with native controls; do not conflate transient guards with the separate unnamed-guard AT investigation.
- **A6 /native extraction — demonstrated tooling artifact.** Input-side fast seek gave stale Firefox exit1.8s. Output-side full decode gives a closed frame; SHA256-equal source PNG controls retained. Some browser-composed contacts also displayed a stale tile inconsistent with its underlying PNG. Deterministic filesystem composition yields the correct frame order. Original contacts/seeks preserved; final pose evidence uses raster contacts plus full PNGs. This correction changes extraction, not component criteria.
- **A7 /BS-M1 native paint — unconfirmed.** One clean Firefox default-entry video frame at1.1s is wholly blank even with accurate output seeking, while sampled geometry is coherent and the later frame is open. A focus-disabled recording has normal intermediate poses; no screenshots ran concurrently. Recorder/codec versus real paint cause remains unresolved. Do not claim a confirmed user-visible Firefox disappearance; native-paint continuity remains UNVERIFIED. Next control: independent headed/OS video capture against the same real-clock interaction.
- **A8 /BS-G2 and BS-V2 — confirmed BS-F06/F07 after explicit amendment.** Standard16px top shape and invisible forced-color handle were independently source-checked, amended, then tested against the new explicit criteria. Optional handle omission and inline bottom-corner adaptation remain valid exceptions.

Console/event/hit/focus audit: main Chromium warnings/errors/pageerrors0; no Firefox/WebKit pageerror; production hydration pageerrors0. Close callbacks/reasons and completion logs retained. Outside click did not increment outside count while modal; page scroll unchanged; real content edit/actions operated. These observations do not imply whole-catalog or assistive-technology signoff.

## Component checklist

| Category | Status | Evidence / rationale / limits |
|---|---|---|
| Functional correctness | FAIL | BS-S1 passes owned/controlled state, four veto forms and retained edits; BS-X1/BS-L1 fail requested host/action reachability. raw/run.json, raw/investigation.json. |
| Behavioral correctness | FAIL | Ordinary focus/dismissal/nested/cancellation pass; default entry focus-scroll breaks physical surface behavior (BS-F02). Rapid synthetic Tab anomaly remains limited/unverified. |
| Visual correctness | FAIL | Viewed default width, standard corners, bottom gaps, large-text clipping and forced-color handle violations: BS-F01/F03/F04/F06/F07. |
| Motion correctness | FAIL | BS-M1 confirmed default focus-scroll and independent spring coverage failures; real-clock controls/native frames used. Reduced motion and visible exit bounds pass tested scopes. Firefox blank native frame unresolved. |
| Layout stability | FAIL | Actual paired rectangles show bottom detachment/default WebKit excursion; short large-text footer is clipped. No truncation and adequate sampled cadence in retained runs. |
| Accessibility | FAIL | Named dialog/complementary semantics, ordinary focus and axe0 in all3 engines pass. Enlarged-text footer inaccessible to ordinary pointer/touch (BS-L1); AT/physical devices unverified. |
| Keyboard interaction | UNVERIFIED | Fresh Enter/Space, settled Tab/Shift+Tab, Escape/ref/restoration/child-first Escape pass in tested scopes/all3 engines. A13ms synthetic key sequence temporarily reaches background then restores by60ms; rapid macro behavior/user impact unresolved. |
| Touch interaction | FAIL | Real Chromium emulated-touch tap/partial settle/full dismiss/disableSwipe/swipe-ignore/scrolled body handoff pass; short enlarged-text footer remains pointer/touch-inaccessible (BS-F04). Physical devices/software keyboards unverified. |
| Responsive behavior | FAIL | Compact/constrained escape, resize, natural standard flow pass; wide default cap and short enlarged-text footer fail all3 engines. |
| Integration | FAIL | Nested BottomSheet/Popover first Escape, standard coexistence, native hidden/ref/props, theme inheritance pass; stable sibling/late host callback fails (BS-F05). |
| Theme compatibility | FAIL | Light/dark and production forest render/readable controls pass viewed scopes; actual Chromium forced colors removes the visible drag affordance (BS-F07). Other-engine actual forced colors unverified. |
| RTL | PASS | Dark RTL panel/close/action alignment, portal direction and readable text viewed in all3 engines; a vertical sheet has no directional arrow-navigation contract. |
| SSR and hydration | PASS | Production /essentials HTTP200 server trigger/panel absent, hydrated open/edit/close/reopen retains edit, no page errors; raw production HTML/RSC response retained. |
| RSC compatibility | UNVERIFIED | Actual Next text/x-component EssentialsDemo client reference and preserved use-client/native CSS-free Node import verified; direct server-authored BottomSheet fixture is absent, so no direct RSC boundary/parity claim. |
| Browser compatibility | FAIL | Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2 on macOS arm64 executed. Shared wide/shape/short/motion failures plus major default WebKit excursion. No physical iOS, Linux/Windows or native AT claims. |

## Findings and handoff

### BS-F01 — Cap the default wide BottomSheet at the MD3 maximum width

MEDIUM /P2; specification deviation; confirmed. IDs: BS-G1.

Default modal sheets grow to viewport width minus112px with no640px cap. At1200×800 the public Storybook and consumer sheet are1088px wide, contrary to the accessible MD3 default width specification. No consumer width override is present.

Reproduction: Open built Storybook components-bottomsheet--playground at1200×800. Activate Open passengers and wait for motion to settle. Measure the panel width; repeat in the isolated public consumer on Firefox/WebKit.

Expected: Default width ≤640 CSSpx, centered with at least56px side margins above the compact breakpoint; explicit consumer width overrides remain possible.

Actual: All three engines produce1088px at1200px viewport width (x56); compact390px width works.

Evidence: [images/storybook-desktop.png](images/storybook-desktop.png), [images/desktop-open.png](images/desktop-open.png), [raw/desktop-geometry.json](raw/desktop-geometry.json), [raw/run.json](raw/run.json). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

### BS-F02 — Prevent initial focus from scrolling the BottomSheet viewport during entry

HIGH /P1; bug; confirmed. IDs: BS-M1, BS-M2, BS-I1, BS-X1.

Opening a normal-motion sheet with default initial focus scrolls its overflow:hidden Drawer viewport while the panel is translated below the screen. The viewport scroll compensates the transform, so Chromium and Firefox jump directly to the resting position with zero intermediate entry poses. In WebKit the420–432px scroll persists through the transition and pulls the surface far above its target, exposing a large lower strip. Clean native recordings and paired rectangles reproduce it; initialFocus=false is a discriminating control with zero ancestor scroll and12/16/13 true intermediate poses.

Reproduction: Open harness.html at390×700 with default props and normal motion. Activate Open audit sheet from a closed state. Record actual panel/ancestor rectangles before the action and inspect native frames. Compare with ?focus=false in a fresh context.

Expected: Focus may move inside, but opening must preserve the declared bottom-anchored physical trajectory and show genuine intermediate entry poses. Viewport scroll must not cancel or multiply the panel translation.

Actual: Default entry has zero genuine inward intermediate poses in all3 engines. WebKit panel bottom reaches261.68px in a700px viewport (panel y−170.32, height432; viewport scrollTop432), then returns to its resting y268. Chromium/Firefox viewport scrolling similarly cancels the positive part of entry. Native accurate frames show the jump and large WebKit lower gap.

Evidence: [images/raster-native-contact.png](images/raster-native-contact.png), [images/raster-focus-control-contact.png](images/raster-focus-control-contact.png), [images/native/webkit-1p1.png](images/native/webkit-1p1.png), [raw/investigation.json](raw/investigation.json), [raw/webkit-clean-entry.json](raw/webkit-clean-entry.json), [raw/chromium-clean-entry.json](raw/chromium-clean-entry.json), [raw/firefox-clean-entry.json](raw/firefox-clean-entry.json), [raw/final-checks.json](raw/final-checks.json). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

### BS-F03 — Keep the BottomSheet surface covering the bottom edge during spring overshoot

LOW /P3; visual defect; confirmed. IDs: BS-M1.

Even with initialFocus=false and no ancestor scrolling, the finite spring is applied directly to panel translation. It overshoots upward and exposes a6.3–6.5px strip below the sheet. The shared panel has no opaque pseudo-element continuation. This is independent of the default autofocus jump.

Reproduction: Open harness.html?focus=false at390×700 with normal motion. Activate Open audit sheet and inspect the peak upward spring pose. Repeat in Chromium, Firefox and WebKit; compare reduced motion.

Expected: Expressive motion may overshoot where geometry permits, but a visible bottom-anchored opaque surface must cover the viewport bottom throughout entry (BS-M1). An opaque continuation or bounded reveal is acceptable.

Actual: With zero ancestor scroll, minimum panel bottom is693.69px (Chromium),693.68px (Firefox),693.50px (WebKit) in a700px viewport. Native frames expose the lower scrim strip; reduced motion does not show it.

Evidence: [images/raster-focus-control-contact.png](images/raster-focus-control-contact.png), [images/native/chromium-0p9.png](images/native/chromium-0p9.png), [raw/final-checks.json](raw/final-checks.json), [raw/chromium-focus-false-entry.json](raw/chromium-focus-false-entry.json), [raw/firefox-focus-false-entry.json](raw/firefox-focus-false-entry.json), [raw/webkit-focus-false-entry.json](raw/webkit-focus-false-entry.json). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

### BS-F04 — Keep footer actions reachable in short viewports with enlarged sheet text

MEDIUM /P2; bug; confirmed. IDs: BS-L1.

A390×300 viewport with32px body text and a wrapped44px header leaves the fixed header, padded minimum body and footer taller than the228px capped panel. The confirm action is entirely below the clipped viewport. Wheel scrolling moves only the body; it cannot reveal the footer. Keyboard/Playwright focus can programmatically scroll the overflow:hidden panel, which hid this defect in the first auto-scroll click check.

Reproduction: Open harness.html?long=1&font=2 at390×300. Activate Open audit sheet; use ordinary wheel/touch body scrolling without focusing footer controls. Inspect the footer action position and compare keyboard Tab focus scrolling.

Expected: Supported header/actions composition and enlarged text must leave actions reachable through intended visible scrolling or responsive reflow; body padding/header must not force a required footer below the clipped surface.

Actual: All3 engines put the action at y332–372 while the viewport ends at300 and panel ends at300. Body scrolling changes content scrollTop but not footer position. Keyboard later scrolls the hidden panel96px and clips the top header, rather than maintaining the intended fixed composition.

Evidence: [images/short-large-text.png](images/short-large-text.png), [images/short-after-wheel.png](images/short-after-wheel.png), [images/short-after-keyboard.png](images/short-after-keyboard.png), [raw/investigation.json](raw/investigation.json), [raw/exit-checks.json](raw/exit-checks.json). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

### BS-F05 — Refresh stable BottomSheet portal-container callbacks when opening

MEDIUM /P2; bug; confirmed. IDs: BS-X1.

A stable container callback resolving a sibling or later-mounted element is evaluated once while the ref is null. The sheet falls back to the theme scope and never re-evaluates on first open or reopen, even in controlled mode. An already-existing host works. This breaks the accepted element-returning callback contract and can bypass the intended portal stacking/scope.

Reproduction: Open portal.html?host=sibling or ?host=late, using the supplied stable useCallback container. For late host, press Mount late host before opening. Open and close Portal sheet twice. Compare ?host=early, including controlled=1 controls.

Expected: When the callback returns a valid host before an opening request, the panel should mount in that host; reopening should resolve the current host.

Actual: Early host succeeds twice. Sibling and later-mounted hosts stay outside#late-host on both opens; callback log contains only its mount-time null result for controlled and uncontrolled cases.

Evidence: [raw/investigation.json](raw/investigation.json), [portal-v1.tsx](portal-v1.tsx), [portal.html](portal.html). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

### BS-F06 — Use the specified 28px top corners for standard BottomSheet

LOW /P3; specification deviation; confirmed. IDs: BS-G2.

Natural standard BottomSheet uses16px top corner radii. The accessible MD3 specifications give standard and modal the same specifications, and the public BottomSheet document promises28px top corners without a standard exception. The documented inline layout adaptation does not describe a corner-scale change.

Reproduction: Open harness.html?standard=1&default=1 without geometry style overrides. Measure both top corner radii in Chromium, Firefox and WebKit.

Expected: Top-start and top-end radii28±1 CSSpx for the default standard sheet; bottom-corner treatment may follow a separately documented inline adaptation.

Actual: Both top corner radii are16px in all3 engines.

Evidence: [images/standard-inline-open.png](images/standard-inline-open.png), [raw/final-checks.json](raw/final-checks.json). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

### BS-F07 — Preserve the BottomSheet drag-handle affordance in forced colors

LOW /P3; visual defect; confirmed. IDs: BS-V2.

Under actual Chromium forced-color substitution the handle fill becomes Canvas white, identical to the white panel. Its0.4 opacity and lack of border leave it invisible. The close button and text remain legible, so the forced-color media branch is active but does not retain this visual drag affordance. This is a derived discoverability issue, not an asserted WCAG ratio failure for a decorative span.

Reproduction: Open harness.html at390×700 with the default visible handle. Enable forcedColors:active in Chromium. Compare the visible handle and panel fills with native auto/none controls.

Expected: When showDragHandle is true, the affordance remains distinguishable from the sheet surface under supported forced colors; explicitly omitting the handle remains allowed.

Actual: Computed handle and panel backgrounds are both rgb(255,255,255), no ink border/outline is painted; the viewed forced-color screenshot has no visible handle. Native auto color becomes black while forcedColorAdjust:none retains red, confirming actual UA adjustment.

Evidence: [images/handle-active.png](images/handle-active.png), [images/forced-colors.png](images/forced-colors.png), [raw/forced-handle.json](raw/forced-handle.json). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

### BS-P01 — Support sheet snap heights with an accessible non-dragging handle action

MEDIUM /P2; missing feature; proposal. IDs: BS-CAP1.

The public API intentionally exposes only open/closed state and a decorative handle. It cannot express collapsed/expanded preset heights or select the handle to cycle heights. Official guidelines describe these behaviors, including a non-dragging alternative. README already marks snap points absent; this is a documented capability backlog item, not an undocumented regression.

Reproduction: Inspect the public BottomSheet/Sheet props and README support row. Open a long-content sheet; there is no public snap-point or selected-height control.

Expected: An optional public contract for preset heights, controlled/uncontrolled selected height and an accessible single-pointer/keyboard alternative can support the official expanded/collapsed journeys.

Actual: No snapPoints/snapPoint/height-change callback or interactive handle API exists; showDragHandle is presentation only.

Evidence: [initial-inventory.md](initial-inventory.md), [images/compact-constrained.png](images/compact-constrained.png). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

### BS-P02 — Offer an opt-in swipe-to-open region for BottomSheet

LOW /P3; missing feature; proposal. IDs: BS-CAP2.

README and component documentation explicitly omit swipe-to-open regions. Consumers needing edge/reveal gestures can only build separate application gesture logic and control open. This is a known optional capability gap rather than a failure of the current trigger contract.

Reproduction: Inspect the public API and support row; only trigger/defaultOpen/open can request initial opening.

Expected: If adopted, an optional opening region should have a documented gesture envelope, conflicts/opt-outs and ordinary accessible trigger alternative.

Actual: There is no public swipe-to-open region API; downward swipe dismissal is implemented and passed real emulated-touch checks.

Evidence: [initial-inventory.md](initial-inventory.md), [raw/final-checks.json](raw/final-checks.json). Fix identity: none; audit-only. Independent post-fix re-verification: not performed, findings remain open. Suggested acceptance/regression details and exact source URLs are in findings.json.

Oracle/discovery gaps in existing tests: tests cover settled focus, retained state, two reasons, one nested escape, backdrop veto, one custom container, compact width, handle32px, reduced duration and mouse swipe. They omit wide cap, standard shape, actual paired intermediate geometry/ancestor scroll, short enlarged slots, stable late/sibling callback hosts, emulated touch partial settle/ignore/scroll handoff and actual forced-color handle. Existing test outcomes were not read/run and do not provide PASS here. Component-local registry has no matching BottomSheet IDs; new regressions are recommended, not edited in this audit. Native form/reset cancellation rules are NOT APPLICABLE to the overlay itself: it owns open state, not native form value/default/reset; child inputs remain their own controls. No new form-reset promise invented.

Baseline candidates/human review: UNVERIFIED. No candidates generated, no approval/signoff submitted. Full Figma parity not required and not claimed. Physical touch, virtual keyboard, native AT, additional OS/CI platforms, direct server-authored RSC and unresolved native-paint/rapid-keyboard cases remain unverified. No performance budget measurement or velocity-preserving spring claim. All source-local wholesale reference text is local-only, not for publication.

Images actually opened with vision tooling (contacts contain scaled native poses; full images support precise appearance/coverage):

- [images/storybook-desktop.png](images/storybook-desktop.png)
- [images/desktop-open.png](images/desktop-open.png)
- [images/compact-constrained.png](images/compact-constrained.png)
- [images/short-large-text.png](images/short-large-text.png)
- [images/standard-constrained.png](images/standard-constrained.png)
- [images/dark-rtl.png](images/dark-rtl.png)
- [images/forced-colors.png](images/forced-colors.png)
- [images/native-contact.png](images/native-contact.png)
- [images/short-after-wheel.png](images/short-after-wheel.png)
- [images/short-after-keyboard.png](images/short-after-keyboard.png)
- [images/standard-inline-open.png](images/standard-inline-open.png)
- [images/production-essentials.png](images/production-essentials.png)
- [images/native/webkit-1p1.png](images/native/webkit-1p1.png)
- [images/native/chromium-0p9.png](images/native/chromium-0p9.png)
- [images/native/firefox-1p1.png](images/native/firefox-1p1.png)
- [images/focus-control-contact.png](images/focus-control-contact.png)
- [images/exit-contact.png](images/exit-contact.png)
- [images/handle-active.png](images/handle-active.png)
- [images/firefox-dark-rtl.png](images/firefox-dark-rtl.png)
- [images/webkit-dark-rtl.png](images/webkit-dark-rtl.png)
- [images/native/firefox-entry-accurate.png](images/native/firefox-entry-accurate.png)
- [images/native/firefox-exit-accurate.png](images/native/firefox-exit-accurate.png)
- [images/native-contact-accurate.png](images/native-contact-accurate.png)
- [images/focus-control-contact-accurate.png](images/focus-control-contact-accurate.png)
- [images/exit-contact-accurate.png](images/exit-contact-accurate.png)
- [images/native/accurate-exit-firefox-3.png](images/native/accurate-exit-firefox-3.png)
- [images/raster-native-contact.png](images/raster-native-contact.png)
- [images/raster-focus-control-contact.png](images/raster-focus-control-contact.png)
- [images/raster-exit-contact.png](images/raster-exit-contact.png)

Accessible references: [MD3 overview](https://m3.material.io/components/bottom-sheets/overview), [MD3 specs](https://m3.material.io/components/bottom-sheets/specs), [MD3 guidelines](https://m3.material.io/components/bottom-sheets/guidelines), [Base UI Drawer](https://base-ui.com/react/components/drawer), [WAI APG modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [Android bottom sheets](https://developer.android.com/develop/ui/compose/components/bottom-sheets). Exact access metadata: [source-access-control.json](source-access-control.json). Local repository source revisions are pinned in findings.json URLs.
