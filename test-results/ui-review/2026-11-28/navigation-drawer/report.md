# NavigationDrawer independent UI QA report

Original requirements: orchestration/original-user-request.md and agent-brief.md. Public NavigationDrawer only.
Worktree HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; independent subagent, diagnostics-only ownership.

## UI Invariant Discovery

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), saved 2026-11-29T21:13:22.994Z.
First library UI check: 2026-11-29T21:16:43.312Z, mechanically recorded in audit-v1.json.
All six bases, seven categories, anatomy/state/input map, counterexamples, predeclared tolerances,
finite scenarios and transition envelopes are in the preserved initial inventory. Design document
implementation-claim exposure is disclosed there; no green tests/screenshots served as oracles.

## Inventory amendments and diagnostic corrections (append-only)

| Time / trigger | IDs | Before/after observation | Correction / source and rerun |
| --- | --- | --- | --- |
| 2026-11-29T21:19Z; broad run | NDQ-01 | After | harness-v1 constrained root used a 360px border-box with 2px border, leaving 358px content; 358/334px default dimension assertion failed for valid shrink-to-parent behavior. Preserve audit-v1 failures. Fresh harness-v2 uses outline so default content is 360px; rerun same 360/336/56 constraints. No threshold change. |
| 2026-11-29T21:19Z; broad run | NDQ-05 | After | Immediate post-Tab evaluation caught Base UI focus guard before asynchronous focus transfer (Firefox state changed by subsequent read). Rerun with settled-focus expectation and retained focus trace; no permission to leave focus on guard. |
| 2026-11-29T21:19Z; broad run | NDQ-02 | After | Page scroll assertion wrongly required absolute scrollY=0 after opener was scrolled into view. Correct oracle is pre/post arrow and wheel equality, protecting stationary page. Long label single-line bound must compare actual line-height at the chosen typography scale, not default 20px against doubled 40px line-height. Wrap observations 240px > 40px remain failures; rerun normal size too. |
| 2026-11-29T21:19Z; parent lead after inventory, before own UI + broad run | NDQ-08 | After initial inventory | Add NDQ-11: when stable public container callback resolves to an existing host at opening, modal should mount there; initially null host can fall back. API-derived expected outcome avoids wrong theme/stacking host. v1 early host was a later sibling whose ref had not attached before child layout effect; fresh v2 moves early host before drawer as discriminating control. Late host remains tested separately. Need host ready before real opening and ancestry/event evidence. |

Execution, anomaly dispositions, per-invariant results, 15-row checklist and findings follow after planned checks.


## Execution and invariant results

Final report saved mechanically: 2026-11-29T21:34:14.143Z. Environment: darwin 27.2.0 arm64, Node v26.13.1; chromium 156.0.8078.4, firefox 157.0, webkit 27.2. Firefox uses only its documented per-review CFFIXED_USER_HOME app-data directory. All own browser contexts and commands closed; shared services left running.

Inventory v1 remains unchanged. The initial correction table used approximate editing labels; mechanical file birthtimes are authoritative: report.md 2026-11-29T21:18:29.147Z, create-harness-v2.mjs 2026-11-29T21:18:29.126Z, create-harness-v3.mjs 2026-11-29T21:23:31.579Z. These corrections did not change tolerances or erase failures. The v3 mobile-flow amendment follows invalid actual-innerWidth=533px touch attempts: the diagnostic underlying page, rather than the drawer, overflowed. Fresh module v3 and actual 390px width gates precede every valid touch input.

No fixed clock, paused animations, extended timings, source aliases, baselines, component source or test edits were used. Main consumer imports the built public package; utility source imports are tooling only. Official reference consultation preceded library UI observation. Source access stayed HTTP 200 for exact live MD3 pages and pinned AndroidX; no Figma consultation or parity claim.

| Invariant / v1 plus recorded amendments | Status | Actual tested evidence / limits |
| --- | --- | --- |
| NDQ-01 | PASS | v2 default nav/indicator/item = 360/336/56px in all engines; 24px icons and 16px inward corners. Compact modal width = viewport−56px; RTL end corners reverse. v1 358/334px result was the documented parent-border control error. |
| NDQ-02 | FAIL | NDQ-F02: plain normal-font label is 40px high at 20px line-height in both variants/all engines. Full AX name remains complete once. End/wheel only scroll nav; short footer remains editable; compact modal escapes hidden parent. Corrected delta checks pass. |
| NDQ-03 | PASS | Uncontrolled select once/current reselect silence, controlled hold and return-false cancel pass; selection persists through kept and unmounted portal cycles. NavigationItem is composition evidence, not a separate ownership audit. |
| NDQ-04 | PASS | Trigger, Escape/backdrop reason, onClose false/prevent cancellation, disableEscape, open/complete logs, repeated/interrupted input and swipe opt-out pass in declared cases. Separate onOpenChange return-false branch not executed. |
| NDQ-05 | UNVERIFIED | Tested focus refs, first item, Tab cycles, outside blocking, restore opener, standard exit and nested Escape pass. Unfiltered WebKit AX/axe exposes two unnamed compatibility guards; real speech unresolved (NDQ-F03). |
| NDQ-06; ND-001/ND-002 edge/interruption correspondence | PASS | 52 shared recorder/constraint analyses; 0 violations, 0 truncated, min 5 paired samples/rule, max rAF gap 66.3ms against predeclared 100ms. Six normal entries have 12–27 distinct intermediate actual poses; reduced entries 0 intermediate poses as expected. Native entry/exit/interruption/touch frames actually viewed. No sub-frame or exact kinetic claim. |
| NDQ-07 | UNVERIFIED | Light/dark/forest focus/current/disabled states and color controls viewed across engines. NDQ-F02 is a known visual deviation. Chromium/Firefox native auto vs none controls demonstrate forced substitution; WebKit lacks the CSS capability despite media match. Full WebKit forced-color and real AT claims unresolved. |
| NDQ-08 | FAIL | Default inherited theme/RTL, constrained parent escape, resize anchoring and nested Popover focus pass. Accepted late custom host ignored (NDQ-11). |
| NDQ-09 | PASS | Native nav ref/data/id and hidden match bare native nav; keepMounted input retained, default unmount resets input and preserves destination selection. No form-reset/polymorphic-root API applies. |
| NDQ-10 | UNVERIFIED | SSR and RSC subclaims PASS: production no-JS standard drawer 360px visible; hydrated modal works with no pageerror; actual RSC content type and server nav/client boundary recorded. Package-wide extraction/runtime-rule scanner/bundler claims not executed. |
| NDQ-11 (amendment) | FAIL | Earlier-ref host honored; stable late-host callback returns a host before opening but fallback ancestry persists first/reopen in all engines. Controlled host-color discrimination green vs default proves lost inheritance. |

Spatial scope is the finite matrix in motion-v1.ts: per engine normal LTR expressive at 1200×800 and RTL standard at 390×700; reduced LTR standard compact and RTL expressive desktop, with entry/exit/interruption. touch-v2 adds short release/opt-out LTR/RTL normal/reduced at actual 390×844; touch-long-v3 records full drag/exit with the same envelope. Actual rectangles couple nav/panel in the same frames, backdrop coverage is checked in the main matrix, and ancestor scroll records show no translated-viewport focus distortion in these runs. This does not transfer another sheet's anomaly to this component. Normal exit has 8–16 distinct intermediate poses. Native recordings are 25fps; their exact phase alignment is approximate. Viewed full native Firefox RTL and Chromium exit frames confirm thin offscreen-bound poses hidden in reduced contact thumbnails.

Commands and outcomes: source-probe.mjs read reference pages and pinned source; curl read built Storybook index; audit-v1.ts executed built Storybook and all-engine broad scenarios; investigation-v2.ts resolved original oracle failures and reproduced label/portal findings; motion-v1.ts recorded 36 motion trajectories; touch-v1.ts retained invalid mobile viewport gates; touch-v2.ts reran valid emulated touch and 8 short trajectories; touch-long-v3.ts added 8 full drag trajectories; proof-v3.ts exercised fresh keyboard modal, native color controls and host theme discrimination. decode/compose scripts generated native frames/contacts from retained videos. A PIL import failed and was replaced by installed sharp; read-only missing-path/placeholder ffmpeg probes were corrected and do not establish product failures. No root build/test/cleaner/formatter command ran.

## Anomalies and investigation beyond assertions

- **NDQ-A01 / NDQ-02 — confirmed specification deviation (NDQ-F02), low.** Normal-font 360px controls independently separate baseline behavior from enlargement. The normal row stays 56px but its string label uses two lines. MD3's exact live label guideline says “Don’t wrap label text” and recommends truncation for overlong labels. A caller's arbitrary ReactNode was not used as a universal oracle: the reproduction is ordinary plain text and the enlarged control is reported separately. Full accessible name and destination reachability pass. The drawer-specific wrapping CSS explains the result; no independently justified default web exception was found.
- **NDQ-A02 / NDQ-08/11 — confirmed defect (NDQ-F01), medium.** v1 early host after the child was an invalid early-ref control. v2 preceding host passes, late host fails first/reopen in all engines. v3 host-scoped color proves user-visible theme loss, so this is not only an ancestry expectation. NavigationPanel omits open from the resolver call; the resolver effect depends on container/open. The positive late-host discrimination probe in proof-v3.json means reproduction succeeded, not that the component behavior passed. Return to parent for consolidation with independently evidenced shared callers.
- **NDQ-A03 / NDQ-05/07 — unconfirmed AT anomaly (NDQ-F03), medium investigation.** Unfiltered WebKit axe and body AX show two unnamed buttons. Installed Base UI FocusGuard.mjs explains intentional VoiceOver cursor trapping through role-button guards; this source supports the mechanism, not a claim that speech is harmless. No real VoiceOver test or upstream minimal comparison was executed. Keep accessibility UNVERIFIED; do not blindly hide guards or use the existing axe exclusion as signoff.
- **NDQ-A04 — recorder/fixture/oracle artifacts, closed with controls.** Border-box shrink, immediate focus guard sampling, absolute page-scroll oracle and later-sibling early-host assumptions are retained in audit-v1.json and corrected narrowly in investigation-v2.json. Actual mobile width 533px attempts remain in touch-v1.json; immutable v3 gives actual 390px and touch-v2/long-v3 pass. No thresholds were relaxed.
- **NDQ-A05 — platform limitation.** WebKit forced-colors media matches, but CSS.supports returns false and equivalent native auto/none controls preserve the same red/blue author colors. Chromium/Firefox substitute their system colors. This closes a possible component attribution and leaves real WebKit forced-color compatibility UNVERIFIED.

Additional observations reviewed: selected/current state and complete AX names, same-current callback count, disabled targets, focus traces, hit-testing through overlay input, nested overlay ownership, no pageerrors/console warnings in broad runs, panel/content ancestor scrolling, surface color inheritance and native frames. The duplicated DOM textContent copies are decorative/ARIA-hidden presentation: AX exposes each destination label once; no duplicate spoken-name defect is inferred. Official guidance's always-current recommendation and this API's explicit nullable/empty current value are a documented route-policy adaptation, not an automatic selection bug.

## Component checklist

| Category | Status | Evidence / rationale / limits |
| --- | --- | --- |
| Functional correctness | FAIL | NDQ-03 PASS; NDQ-09 PASS; NDQ-11 FAIL; Selection/state scopes pass; accepted late custom container is ignored. Native form/reset and polymorphic root contracts are NOT APPLICABLE: root is a native nav, not a form control. |
| Behavioral correctness | PASS | NDQ-04; scoped focus parts of NDQ-05; NDQ-09; Real opening, dismissal, onClose false/prevent cancellation, Escape opt-out, focus refs, nested Escape, repeated/interrupted input, mounted/unmounted child state. onOpenChange-specific return-false cancellation was not separately exercised. |
| Visual correctness | FAIL | NDQ-02, NDQ-11; viewed images below; Baseline label-source deviation and late-host color loss. No Figma/pixel parity or baseline approval claim. |
| Motion correctness | PASS | NDQ-06, ND-001/ND-002 matching edge/interruption scopes; Finite declared matrix: 52 actual paired recordings, zero sampled violations, min 5 paired samples, max gap 66.3ms, no truncation. Normal entries 12–27 distinct intermediate poses; native 25fps frames viewed. No sub-frame/exact-reference kinetics or velocity-preserving retargeting claim. |
| Layout stability | FAIL | NDQ-01 PASS; NDQ-02 FAIL; Drawer/page independent scrolling, resize and anchoring pass. Baseline single-line layout contract fails; arbitrary consumer standard overflow remains permitted. |
| Accessibility | UNVERIFIED | NDQ-05, NDQ-07; NDQ-F03; Named dialog/nav/full destination names and tested focus work; Chromium/Firefox unfiltered axe zero. WebKit unnamed guards require real VoiceOver. WebKit forced-color emulation does not substitute native colors. |
| Keyboard interaction | PASS | NDQ-03/04; keyboard subset of NDQ-05; Fresh keyboard/pointer entry, Tab/ShiftTab, arrows/Home/End, Enter, Escape, restoration and opt-out. WebKit exit/containment probes use Option+Tab; ordinary Tab fresh standard entry was also executed. Actual speech is separate. |
| Touch interaction | PASS | NDQ-03/04/06; Three-engine emulated taps at actual 390px CSS width; Chromium native CDP short/long swipes and opt-out in LTR/RTL normal/reduced. Physical devices and native platform gestures remain UNVERIFIED. |
| Responsive behavior | FAIL | NDQ-01/02/08; Compact/short fit, ≥56px scrim, long-content reachability and open resize pass; label single-line contract fails in normal/enlarged/compact examples. Automatic breakpoint replacement is application policy, not an absent feature. |
| Integration | FAIL | NDQ-08/11; Constrained overflow parent escape, nested Popover/focus and production Next pass; late custom host fails. |
| Theme compatibility | FAIL | NDQ-07/08/11; Material light, forest dark and inherited RTL viewed across engines. Late host loses expected theme. Real WebKit forced-color substitution UNVERIFIED by native auto/none control. |
| RTL | PASS | NDQ-06/08; Inherited logical-start anchoring, right-edge entry/exit, corners, visual ordering and swipe direction exercised; same late-host defect is direction-independent. |
| SSR and hydration | PASS | SSR/hydration subset of NDQ-10; Production /navigation standard drawer visible at 360px without JS; hydrated modal opens/closes/restores focus with no pageerror. No blanket catalog/streaming-payload claim. |
| RSC compatibility | PASS | RSC subset of NDQ-10; Actual Next text/x-component response contains server-authored native nav with server-drawer and NavigationSelection client reference; emitted passive wrapper/client directive read. No standalone react-server Node oracle or package-wide bundler validation claim. |
| Browser compatibility | FAIL | chromium 156.0.8078.4; All three engines executed component interactions; both confirmed findings reproduce in each. Keyboard platform and WebKit AX/forced-color limits recorded. Emulation is not real iOS. |

All seven discovery categories apply (NDQ-01/06 geometry, NDQ-02 layout, NDQ-06 motion, NDQ-07 visual, NDQ-03/04/09 state, NDQ-04/05 interaction, NDQ-08/10/11 integration). Native form/fieldset/reset and polymorphic-root activation are NOT APPLICABLE because NavigationDrawer is an ordinary named nav plus optional modal lifecycle, not a form control and has no root component/render API. Parent-owned Item/Bar/Rail behavior is not independently signed off here.

## Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/navigation-drawer/artifacts-v1/chromium-compact-long-large.png
- test-results/ui-review/2026-11-28/navigation-drawer/artifacts-v1/chromium-compact-end.png
- test-results/ui-review/2026-11-28/navigation-drawer/artifacts-v1/chromium-modal-focus.png
- test-results/ui-review/2026-11-28/navigation-drawer/artifacts-v1/chromium-rtl-dark-forest.png
- test-results/ui-review/2026-11-28/navigation-drawer/investigation-v2/chromium-long.png
- test-results/ui-review/2026-11-28/navigation-drawer/investigation-v2/chromium-variant-standard-long.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-frames-v1/chromium-ltr-expressive-normal-1200-0.74.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-frames-v1/chromium-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-frames-v1/firefox-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-frames-v1/webkit-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-frames-v2/chromium-entry-exit-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-frames-v2/firefox-entry-exit-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-frames-v2/webkit-entry-exit-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/proof-v3/portal-host-comparison.png
- test-results/ui-review/2026-11-28/navigation-drawer/proof-v3/browser-theme-focus.png
- test-results/ui-review/2026-11-28/navigation-drawer/proof-v3/forced-colors-controls.png
- test-results/ui-review/2026-11-28/navigation-drawer/investigation-v2/next-server-drawer-nojs.png
- test-results/ui-review/2026-11-28/navigation-drawer/investigation-v2/next-modal-hydrated.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-detail/normal-exit-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-detail/interruption-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-detail/touch-return-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-detail/normal-exit-firefox-rtl-standard-normal-390-2.02.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-frames-v2/firefox-rtl-standard-normal-390-exit-mid.png
- test-results/ui-review/2026-11-28/navigation-drawer/native-detail/normal-exit-chromium-ltr-expressive-normal-1200-1.86.png
- test-results/ui-review/2026-11-28/navigation-drawer/artifacts-v1/storybook-standard.png
- test-results/ui-review/2026-11-28/navigation-drawer/artifacts-v1/storybook-modal.png

## Findings and handoff

Overall **FAIL**: NDQ-F01 medium portal placement/theme defect; NDQ-F02 low baseline label specification deviation. NDQ-F03 remains a medium-priority AT investigation and is not a confirmed user speech defect. Exact reproduction, expected/actual, evidence, sources and regression/acceptance requirements are in findings.json. No fixes were made; independent re-verification must reuse initial-inventory.md and the stated amendments after parent-provided fixes.

Existing-test audit: drawer browser/quality tests cover fixed default labels, modal focus and sampled edge/interruption constraints, but lack the ordinary-font long-label source requirement and early/late stable callback container control. Existing drawer axe excludes data-base-ui-focus-guard; it cannot resolve the unfiltered WebKit/VoiceOver observation. Keep source-supported additions separate from baseline equality or transform-only tests.

Source metadata: source-access-control.json is public-safe. Exact accessible MD3 specs/guidelines/accessibility and WAI APG URLs are in initial-inventory.md/findings.json. Pinned AndroidX revision 0fb269260ea4c1e7b27b58500699ab07cefdca83, NavigationDrawerTokens v0_210 was read directly. The wholesale external text/images in source-local/ are **localOnlyDoNotPublish**. No Figma nodes or unavailable design assets were compared.

Baseline candidates/human image review: UNVERIFIED; no candidates generated or approved, no /approve-ui-baselines submitted. Remaining limits: Real VoiceOver/screen-reader behavior around WebKit focus guards (NDQ-F03). Native forced-color substitution in WebKit on this host; media match true but CSS support false and native auto/none remain identical. Physical touch devices, real iOS/Safari and native OS navigation gestures. Figma node parity, pixel baseline parity, human baseline review, exact reference kinetics, sub-frame certainty and velocity preservation. Separate onOpenChange return-false cancellation branch and the entire public-prop Cartesian product. Package-wide CSS extraction/runtime-rule/bundler validation and UI CI suites were not run; NDQ-10 CSS subclaim stays UNVERIFIED.


## Canonical Linux follow-up — 2026-11-29T23:03:22.798Z

**Linux canonical motion UNVERIFIED; original ND-001/ND-002 cadence assertions remain FAIL.** Original 253ms/251ms gaps span first mount; shared spatial reanalysis finds no sampled edge/travel violation, but missing intervals cannot earn PASS. This is inadequate recording with unresolved cold-mount/instrumentation/clock/emulation attribution, not a confirmed new component geometry defect. Original host motion PASS stays scoped to its 52 recordings.

Full bounded triage, source identity, actual native/trace image review, unexecuted Linux loop scopes and causal limits: [canonical-followup/report.md](canonical-followup/report.md), [classification.json](canonical-followup/classification.json). Discovery amendment: [canonical-followup-scope.md](canonical-followup-scope.md), saved before retained artifact review. No rerun, source/test/threshold/baseline change or new Issue.
