# UI QA report — SideSheet

Task: independent audit and backlog only. Original requirements are preserved in ../orchestration/original-user-request.md and agent-brief.md. Scope: public SideSheet (modal and standard), with bounded overlay integration. Reviewer: /root/qa_side_sheet. Worktree: /Users/abriginets/react-md3e at 7d51532e4ab8785c9ccca063079a47de7272f435. Only this diagnostic directory was written; no product, tests, documentation, baselines, shared builds or services were changed.

## UI Invariant Discovery — completed before testing

Immutable v1: [initial-inventory.md](initial-inventory.md), saved **2026-11-29T19:07:23.314Z**. First library-component UI check: **2026-11-29T19:09:46.728Z**. It records all six discovery bases, all seven invariant categories, anatomy/state/input map, counterexamples, source gaps, the finite ten-scenario matrix and the pre-test spatial envelope. Geometry tolerance was 0.5 CSS px; maximum rAF gap was 100ms; normal interpolation required actual intermediate poses as well as native-frame review.

Accessible references consulted before the UI: exact official MD3 SideSheet specs, guidelines and accessibility pages (HTTP 200 and loaded content in real Chromium); official Material Components Android SideSheetBehavior at version 1.13.0 (HTTPS 200); public package docs/types/exports at this HEAD; WAI APG modal pattern; repository workflow/template/utilities. [Source access metadata](source-access-control.json) is public-safe. Full external text/source downloads stay local in source-local. Figma was not supplied or accessed.

No component UI, test outcomes, screenshots, traces or implementation conclusions were examined before v1. Public documentation was read as a contract, not proof. Implementation and existing tests were inspected afterwards. The parent's cross-owner BottomSheet leads arrived after v1; each SideSheet finding has its own controls and evidence.

[Appended amendments](amendments.md), saved 2026-11-29T19:18:57.726Z, preserve the original inventory and failures:

- A1 / SS-N2: a stable callback to a later committed sibling host must resolve when opening. A real React sibling-ref control discriminates this from an unavailable callback.
- A2 / SS-R2: dynamic inherited direction is a separate boundary from static initial RTL. WHATWG directionality plus the package's logical-anchor contract supplies the expectation; a native HTML control supplies the comparison.
- A3 / SS-M1: v1 overconstrained harmless outward movement after the surface is wholly offscreen and clipped. No numerical allowance was invented. The original visible-surface envelope remains unchanged; [the affected rerun](amendment-controls.json) has zero visible-envelope violations. Inward gaps remain failures.
- A4 / SS-I1: zero-delay keyboard loops can sample documented portal focus guards before their redirect completes. Settled controls narrow the keyboard conclusion; they do not establish screen-reader correctness.

Affected checks were rerun at 2026-11-29T19:18:57.915Z–19:19:08.139Z. Native predictive back, snap points and swipe-to-open are outside this API. The standard complementary role and package surface-role adaptation are disclosed differences from literal MD3 guidance, not claimed parity.

## Execution and invariant results

Environment: macOS 27.2.1 (26B131), arm64; asdf Node 26.13.1/npm 11.20.0; Playwright 1.64.1; React 19.3.1; Base UI 1.9.0. Actual browsers: Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Firefox used its own CFFIXED_USER_HOME at /private/tmp/react-md3e-qa-firefox-side-sheet. Real profiles and HOME were untouched.

Executed: built Storybook; fresh v1–v4 diagnostic consumers importing the built public package; production Next /essentials and server-authored /streaming. Representative viewports were 1280×800, 320×568 and 844×320. The mobile meta tag was present and actual innerWidth/clientWidth were both 320. Normal/reduced motion, expressive/standard motion branches, material light, forest dark, logical start/end and explicit/inherited RTL were covered in the stated cases. No clock fixture paused or extended native animation.

Commands, all from this directory: run-core.mjs, run-motion.mjs, run-boundaries.mjs, run-focus-motion.mjs, run-final-controls.mjs, run-sibling-container.mjs, run-amendment-controls.mjs and collect-environment.mjs through asdf exec node. Their *-command.log and JSON artifacts retain outcomes. Cached Playwright ffmpeg extracted native frames. PIL was unavailable (retained in diagnostic-failures.log); browser canvas then composed labelled 50% contact thumbnails. Full native frames remain unchanged. No baseline/global-test/build command ran.

| Invariant / contract version | Status | Actual tested result / evidence |
|---|---|---|
| SS-G1 / v1 | PASS | Resting 360px width, viewport height, 16px inward corners, logical edges and narrow bounds: core-results.json, boundary-results.json. Intermediate claims are separate below. |
| SS-G2 / v1 | PASS | Standard sheet occupies separate flex space and independently scrolls in a 480×260 parent. A sole compact panel fits. Consumer fixed-gap overflow was isolated: environment-and-static.json. |
| SS-V1 / v1 | UNVERIFIED | Viewed light/dark/forest presentation and focus are readable; actual forced colors works Chromium/Firefox. Full contrast and native WebKit forced colors remain incomplete: boundary-results.json. |
| SS-S1 / v1 | PASS | Executed close/Escape/outside reasons and counts; onClose false/preventDefault and onOpenChange false/preventDefault veto; controlled hold/update; disabled Escape; completion and interruption state: core-results.json, motion-results.json. This does not cover every synthetic reason. |
| SS-S2 / v1 | PASS | Edited input retention with keepMounted, hidden state, ref/id/data/onClick forwarding and custom focus restoration: core-results.json. Other native attributes are not generalized. |
| SS-I1 / v1+A4 | UNVERIFIED | Normal settled keyboard paths pass; zero-delay guard/outside transients and their broader interaction/AT impact remain limited: final-controls.json. |
| SS-I2 / v1 | FAIL | Real emulated touch open/close, dismissal reason, ignore/disable and reverse state pass; reversed return detaches inward ≈3.16px: final-controls.json, touch-reverse-motion.json. |
| SS-M1 / v1+A3 | FAIL | Paired actual rectangles and viewed native frames violate edge coverage. Disabling focus still leaves ≈5.4px spring gaps: motion-results.json, focus-motion-controls.json, native-motion-contact.png. |
| SS-M2 / v1 | FAIL | Default right entry lacks ordinary actual interpolation; no-focus controls restore it. Interrupted state settles. Representative reduced entry/exit has no running animation and zero spatial violations in all engines: same artifacts. |
| SS-N1 / v1 | PASS | Child Popover/Autocomplete/SideSheet takes first Escape; parent takes second. Content scroll, body lock/cleanup and default portal escape from a hidden/transformed parent pass: boundary-results.json. |
| SS-N2 / A1 | FAIL | Stable later sibling callback host exists but remains empty on two controlled/uncontrolled opens, all engines: sibling-container.json, amendment-controls.json. Early-host control passes. |
| SS-R2 / A2 | FAIL | After ancestor dir changes, native control is rtl but panel stays ltr/right, all engines. Initial inherited RTL works: amendment-controls.json. |
| SS-R1 / v1 | PASS | Actual Next server markup, hydration, streamed child and text/x-component client reference; preserved emitted use client; native Node CSS-free import; static CSS with zero style tags before/after: final-controls.json, environment-and-static.json. This is an intended interactive client boundary. rsc-verification.json preserves a correction to an initial text probe that searched a sentence absent from the fixture; the actual server-authored literal is present. |

Spatial adequacy: all nine baseline entry/exit recordings are untruncated, with paired coverage for all ten rules and monotonic timestamps. Entry maximum rAF gaps range 35–93.10ms; exit gaps are ≤29ms, within the predeclared 100ms limit. Focus controls have maximum gaps 32–54.70ms. Cadence alone did not earn interpolation PASS: default right entry has zero ordinary poses between x=920.5 and 1279.5 in all three engines, while no-focus controls have 12/25/14 poses.

Chromium left entry peaks at x=+5.4128 at 755.3ms, with violating samples from 721.8–921.7ms. Chromium right exposes ≈5.4128px at 790ms, violating from 756.6–956.4ms. WebKit default has ≈365.248px inward error at 919ms alongside viewport scrollLeft=360; repeated controls reproduce it. It settles correctly at x=920, so no permanent displacement is claimed. Native frames show the gap and correction. Reduced representatives pass the sampled envelope in all engines. No sub-frame certainty is claimed.

## Anomalies and investigation beyond assertions

**SS-F1 — confirmed, medium/P2:** default automatic focus scrolls the positioning viewport. Competing explanations were recorder/clock behavior, intentional spring motion and focus scrolling. Clean real-clock native video, ancestor scrollLeft and initialFocus=false discriminate them: scrollLeft changes from 360 to zero and intermediate entry poses return. The engine-specific visual result is a snap in Chromium/Firefox and a temporary inward sweep in WebKit. [Focus controls](focus-motion-controls.json), [WebKit native frame](native-webkit-focus-115.png).

**SS-F2 — confirmed, medium/P2:** the fixed-width surface translates inward beyond its resting endpoint and leaves an edge gap. No-focus and opposite-edge controls isolate it from SS-F1. Native frames and actual rectangles establish the violation; the presence of a spring token does not justify it. A standard-scheme sample barely exceeds 0.5px (≈0.514); that raw failure remains, but the clearly larger default expressive branch substantiates this finding. A3 permits only wholly offscreen outward travel; its rerun has 31 visible samples per rule, maximum gap 24.4ms and zero violations. [Native contact](native-motion-contact.png), [motion results](motion-results.json).

**SS-F3 — confirmed, medium/P2:** stable callback placement fails after a later sibling ref commits. The host exists before opening but the sheet uses its fallback on repeated controlled/uncontrolled opens in all engines. Early-host and newly evaluated callbacks work. Fresh v4 markers rule out module cache. The Sheet call omits the resolver's open refresh dependency. [Sibling-ref data](sibling-container.json), [amendment rerun](amendment-controls.json).

**SS-F4 — confirmed, low/P3:** inherited direction is cached after mount. The initial v1 passive-effect mutation was not a valid static-inheritance oracle; its failures remain. A pre-render RTL control passes. A later explicit direction mutation plus plain HTML control confirms that a live locale change leaves the sheet on the old physical edge and old text direction in all engines. [Direction control](amendment-controls.json), [viewed image](chromium-dynamic-rtl-control.png).

**Focus guards — timing artifact plus unresolved AT:** zero-delay samples can reach guards, body and outside controls before redirect. Fresh contexts at 80ms between Tabs remain inside, and a 250ms settled control returns inside after the fast loop. This does not establish a persistent focus escape, nor prove that a screen reader handles empty WebKit role=button guards correctly. Panel-scoped axe excludes those guards and cannot settle that question. Keep the affected accessibility/keyboard claims UNVERIFIED.

**Compact standard composition — isolated consumer layout:** the initial 320px fixture combines a zero-width primary region, a fixed 16px gap and a panel that fills the parent's content width; document width becomes 321px. Its collection-step PASS label is not a layout verdict. Removing the consumer primary/gap yields document width 320 and panel right 305 inside parent right 306. A bounded 480×260 composition independently scrolls and keeps actions reachable. No automatic variant-switching promise was imposed.

**Forced colors — environment limitation:** Chromium/Firefox native auto/none controls demonstrate actual UA substitution. WebKit matches the media query but CSS.supports is false and both controls retain authored colors. Its component CSS branch is visible; native system-color behavior remains UNVERIFIED.

## Component checklist

| Category | Status | Evidence / limitation |
|---|---|---|
| Functional correctness | FAIL | SS-S1/S2 accepted open/close/veto/controlled/retention paths PASS; SS-N2 custom container contract FAIL. |
| Behavioral correctness | FAIL | SS-F1 default focus corrupts entry path; interruption settles and callback sequence stays coherent. |
| Visual correctness | FAIL | Viewed native frames confirm edge gaps/detachment. Resting light/dark/forest and default geometry are readable. No baseline/Figma signoff. |
| Motion correctness | FAIL | SS-M1/M2 FAIL with adequate paired sampling. Reduced representative entry/exit constraints PASS all3; extra wholly offscreen outward travel corrected byA3. |
| Layout stability | FAIL | Resting dimensions and bounded standard scroll PASS; modal intermediate edge coverage FAIL. |
| Accessibility | UNVERIFIED | Panel-scoped axe has0violations/23passes in all3; color-contrast incomplete. Names/roles/focus observed. Actual screen-reader interpretation of portal guards untested. |
| Keyboard interaction | UNVERIFIED | Normal 80ms keyboard cycles, entry, Enter, Escape, veto, restoration, custom focus and standard-sheet exit passed. Zero-delay guard/outside focus transients return inside after 250ms, but their broader interaction and assistive-technology impact remains unverified. |
| Touch interaction | FAIL | Chromium320×568 actual emulated touch: open/close, swipe dismiss(reason), ignore/disable, reversed gesture state PASS; reverse spring return violates edge coverage. Physical touch and other-engine gestures unverified. |
| Responsive behavior | FAIL | Resting320×568/844×320,32px text, long content and open resize PASS; touch/intermediate coverage FAIL. Standard compact fixture with primary+fixedgap needs consumer layout adaptation, separately controlled. |
| Integration | FAIL | Nested childEscape (Popover/Autocomplete/SideSheet), theme, overflowhidden/transformed ancestor, scroll lock/cleanup PASS; stable container callback FAIL. |
| Theme compatibility | UNVERIFIED | Viewed material light and forest dark/RTL inheritance passed in all three engines. Actual forced-color substitution passed Chromium/Firefox; WebKit native substitution is unsupported on this host. Full contrast certification remains incomplete. |
| RTL | FAIL | Static explicit and initial inherited RTL/start/end PASS; live inherited update FAIL. |
| SSR and hydration | PASS | ProductionNext streamed trigger in serverHTML, portal body absent there, hydrated streamed child visible, ref forwarding and no hydration/page errors; staticCSS0style tags before/after open. |
| RSC compatibility | PASS | Actual server-authored streaming route and text/x-component reference toSideSheet; emitted useclient preserved. Interactiveclient boundary is intended; no claim of a pure servercomponent. |
| Browser compatibility | FAIL | Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2 executed. Common motion/container/RTL defects; ordinary behavior passes in stated scopes. |

## Images actually opened with vision tooling

- [storybook-default.png](storybook-default.png)
- [chromium-default-focus.png](chromium-default-focus.png)
- [chromium-standard.png](chromium-standard.png)
- [chromium-rtl-dark.png](chromium-rtl-dark.png)
- [native-webkit-entry-085.png](native-webkit-entry-085.png)
- [native-motion-contact.png](native-motion-contact.png)
- [boundary-320x568-large-text.png](boundary-320x568-large-text.png)
- [boundary-844x320-large-text.png](boundary-844x320-large-text.png)
- [chromium-forced-colors.png](chromium-forced-colors.png)
- [webkit-forced-colors.png](webkit-forced-colors.png)
- [native-chromium-focus-075.png](native-chromium-focus-075.png)
- [native-webkit-focus-115.png](native-webkit-focus-115.png)
- [native-webkit-nofocus-075.png](native-webkit-nofocus-075.png)
- [firefox-rtl-dark.png](firefox-rtl-dark.png)
- [webkit-rtl-dark.png](webkit-rtl-dark.png)
- [next-streamed-sheet.png](next-streamed-sheet.png)
- [chromium-dynamic-rtl-control.png](chromium-dynamic-rtl-control.png)
- [standard-bounded-height.png](standard-bounded-height.png)
- [touch-reverse.png](touch-reverse.png)

The contact contains actual native frames at video 0.55/0.75/0.95/1.15s for default/no-focus Chromium/WebKit and Chromium left entry, at 50% scale with labels. It does not claim video-time/rAF-time equality. native-frame-manifest.json lists full source frames. The individual native frames above were also opened at full size. Existence alone was never treated as visual signoff.

## Findings and handoff

Overall **FAIL**: three medium/P2 confirmed defects and one low/P3 confirmed defect. [findings.json](findings.json) contains reproduction, expected/actual behavior, sources, root causes, evidence and acceptance/regression criteria. [summary.json](summary.json) contains all 15 checklist rows, timestamps, actual versions, viewed images and publication limits. No implementation fixes were made; independent re-verification against retained v1 plus amendments is required after fixes.

SS-F1/F2/F3 use the shared Sheet family and should be deduplicated with independently evidenced BottomSheet findings. SS-F4 uses a shared direction hook; affected components must be added only with their own evidence. This reviewer independently verified SideSheet only.

Existing SideSheet browser tests were audited after discovery. They cover five Next scenarios around ref/Autocomplete Escape, static RTL/theme and standard layout/keyboard/compact bounds. They do not cover intermediate actual motion, cadence/poses, cancellation, stable later host callbacks, dynamic direction, retention or reversed touch return. The implementation owner should promote local invariant IDs and add regressions. No test, registry or baseline was edited by QA.

Remaining limits: physical devices/software keyboards; VoiceOver/TalkBack and focus-guard AT behavior; native WebKit forced colors; non-Chromium touch gestures; Linux pixel parity; full automated contrast (axe reports color-contrast incomplete, with zero scoped violations and 23 passes per engine); every prop/theme combination; every native div attribute; programmatic/focusOut reason synthesis; arbitrary custom-container clipping. The touch-return gap has paired rectangle evidence but no dedicated touch video; normal native clips independently show the same spring mechanism. Snap points, native predictive back and swipe-to-open are outside the initial API.

Accessible official references: [MD3 specs](https://m3.material.io/components/side-sheets/specs), [guidelines](https://m3.material.io/components/side-sheets/guidelines), [accessibility](https://m3.material.io/components/side-sheets/accessibility), [Base UI Drawer](https://base-ui.com/react/components/drawer), [WAI APG modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [HTML directionality](https://html.spec.whatwg.org/multipage/dom.html#the-dir-attribute), [Material Android 1.13.0](https://raw.githubusercontent.com/material-components/material-components-android/1.13.0/lib/java/com/google/android/material/sidesheet/SideSheetBehavior.java). Exact public package files/revisions are linked per finding. No Figma parity is claimed.

Baseline candidates and human approval: **UNVERIFIED**; none generated or approved. No Issues, uploads or approvals were performed. All owned browser contexts were closed. Completed 2026-11-29T19:26:14.898Z.
