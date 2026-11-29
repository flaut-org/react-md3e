# UI QA report — Snackbar

**Overall: FAIL.** Five confirmed findings (one high,four medium) and one low-priority proposal. No changes or approvals made.

Task/original requirements: independent catalog audit/backlog from [original request](../orchestration/original-user-request.md) and [execution brief](../orchestration/agent-brief.md). Public Snackbar only; Button/Dialog/footer are integration controls, not re-audits.

Worktree: /Users/abriginets/react-md3e; HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Reviewer independent /root/qa_snackbar. Initial unrelated untracked Issue-template/checkpoint files were not edited. Only this diagnostic directory written. Completed 2026-11-29T19:27:59.825Z.

## UI Invariant Discovery — before testing

Immutable [initial-inventory.md](initial-inventory.md) saved **2026-11-29T19:12:17.015Z**, SHA256 551414757ccf786dacd2b0a8c94f2ddeb5ac7542c47de1e08a70989c12415c7b. First library UI observation **2026-11-29T19:14:35.544Z**, built Storybook. Initial source-browser reading was official reference consultation, not library UI observation. Public docs contained generic verification claims; exposure was recorded and those claims were not used as oracles.

The initial file contains the complete six-base consultation, anatomy/state/input map,counterexamples,11 stable invariants,all seven categories,finite scenarios,tolerances and predeclared detached-surface motion envelope. No seed registry ID existed for Snackbar. ## Appended discovery amendment A1 — 2026-11-29T19:19:00.497Z

Discovered after observation (initial inventory preserved). SB-07's source already records AndroidX SupportingTextFont=BodyMedium; core Chromium observation found native h2 21px/700 plus margins while root/theme bodyMedium is14px/400. Add **SB-12 visual/layout**: for default plain-string message, supporting text must use the active theme's bodyMedium font size, weight and line-height and avoid UA heading margins; legitimate custom ReactNode inline formatting remains consumer-owned. This follows pinned official SnackbarTokens.kt BodyMedium and the public theme adaptation, not current root styling. Method: compare message used values to active theme typography, inspect ordinary built Storybook, pristine consumer and production Next; no numeric tolerance for weight,0.5px size tolerance; capture actual title DOM/styles. This is a new exact typography criterion after observation; initial SB07 remains as originally written. The ongoing investigation contains exploratory title measurements; dedicated post-amendment confirmation will establish the finding.

Anomaly investigation plan retained: long action(SB05/06), duration changes while paused(SB02), native hidden(SB11), dismissal focus(SB03), assertive aria-hidden(SB04). Fake-clock rect-presence after timeout does not prove a dismissal failure because retained exit DOM and native animations may disagree with the clock fixture. Timer callback evidence is separate; use real-clock post-exit observations. No thresholds changed.


### Amendment A2 — 2026-11-29T19:27:59.825Z, after observation

The assertive-priority axe result is retained. W3C ACT6cfa84 assumes interaction does not change aria-hidden; here F6/Tab entry removes it and reveals actions in the accessibility tree. Thus a static axe failure alone is an inadequate oracle for this dynamic pattern. Polite scan has zero violations; all3 keyboard controls confirm assertive exposure on entry. Actual screen-reader/virtual-cursor and pointer-focus behavior remain UNVERIFIED. This correction does not relax layout,timer or native-hidden criteria. Source: https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/ (access2026-11-29); official Base UI Toast documents F6. Initial failure remains in core-results.json/investigation-results.json.

## Execution and invariant results

Actual environment: macOS27.2.1 (26B131),darwin arm64,Node26.13.1/npm11.20.0,Playwright1.64.1; Chromium156.0.8078.4,Firefox157.0,WebKit27.2. Firefox isolated app-data workaround CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-snackbar; no real user profile altered. Local browsers/HTTP ran under authorized escalation. Built Storybook6106,diagnostic Vite6206 with public package imports,production Next3100. Harness v1→v2→v3 immutable module names plus checked DOM version markers; no stale-module evidence accepted. Touch contexts contained viewport meta and actual390/320 CSS widths were verified. No global builds/tests/formatters/services launched.

Commands: asdf exec node source-probe.cjs (official-only consultation); run-core.mjs (33 cases); run-timers.mjs (12 clock-controlled timer cases plus separate real control); run-motion.mjs (9 contexts×3 transitions); run-investigation.mjs (12 cases per engine plus real Chromium/WebKit emulated touch); check-server.mjs; final-controls.mjs; targeted-proofs.mjs; extract-native-v2.cjs and compose-native.mjs. Files live beside this report. [diagnostic-failures.json](diagnostic-failures.json) retains ffmpeg/PIL/logger/sandbox failures and corrections. check-server wrote all results and closed its browser before a final logger name-shadow error caused exit1; [server-results.json](server-results.json) contains actual observations, not inferred success.

| Invariant / contract | Status | Expected versus observed/tested scope | Evidence |
|---|---|---|---|
| SB-01 | PASS | Chromium default closed/defaultOpen,controlled-held,accepted close,all four veto modes and exact reason/callback order. No callback ownership inference from other engines. | core-results.json;timer-results.json |
| SB-02 | FAIL | Unchanged-duration null/zero/finite,hover+focus overlap,remaining-time,blur events/opt-out,reopen,message replacement pass event checks. Duration update under ongoing hover/focus times out in all3 real clocks. | timer-results.json;investigation-results.json;targeted-proofs.json |
| SB-03 | UNVERIFIED | F6 keyboard entry/exits,actions once per input,no trap/steal,focusedEscape and restoration to actual opener pass all3. Pointer-only close/Escape returnsBODY; preferred return target is unresolved. | core-results.json;investigation-results.json;final-controls.json |
| SB-04 | PASS | DOM/AX semantic scope: named localized polite region,assertive alert clone,group association,one message,live text mutation,keyboard action exposure. Actual speech remains outside this semantic PASS. | core-results.json;investigation-results.json;final-controls.json |
| SB-05 | FAIL | 4px corners,minimum48px,all6 LTR settled anchors and ordinary hit testing pass. Long action descendent bounds and short enlarged content overflow. RTL side semantics unresolved. | core-results.json;investigation-results.json;targeted-proofs.json |
| SB-06 | FAIL | Ordinary long prose/RTL and open resize executed; message collapses with long action. Short200% brief prose fixed content clips above screen; no scroll path. | core-results.json;investigation-results.json;targeted-proofs.json |
| SB-07 | FAIL | Inverse colors/themes/focus viewed; text typography fails official role (SB12). Actual forced colors pass Chromium/Firefox; WebKit adjustment unavailable. | core-results.json;investigation-results.json;viewed images |
| SB-08 | PASS | Representative normal standard/expressive entry/exit/interruption all3: actual paired bounds inside predeclared envelope,coupled children and page sentinel stable; native interpolation observed. | motion-results.json;motion/*entry/exit/interrupt.json;9native contacts |
| SB-09 | PASS | All3 reduced: no running entry/interruption animations or actual intermediate excursion; same geometry/state interactions complete. | motion-results.json;reduced native contacts |
| SB-10 | PASS | Narrow hidden ordinary parent escape,nested Dialog action/Escape scope,theme/RTL inheritance,custom host placement exercised. Footer overlap is resolved by accepted consumer style; transformed host is an explicitly chosen clipping containing block. | core-results.json;final-controls.json;transformed-host.png;footer-overlap.png |
| SB-11 | FAIL | id/title/ref/native event forwarding passes. hidden remains rendered/AX actionable against bare div control. Documented SSR/client boundary passes production check. | core-results.json;investigation-results.json;server-results.json |
| SB-12 (A1) | FAIL | Post-amendment plain message21px/700 with17.43px margins vs BodyMedium14px/400, including production Next and all3 engines. | final-controls.json;server-results.json;investigation-results.json |

### Spatial and motion evidence

Before motion, the initial contract permitted expressive overshoot within one own-height of the settled detached anchor,kept horizontal bounds inside viewport,and required stable dimensions/paired child offsets/page sentinel. No sheet-like edge-coverage rule was invented. All **27** analyses used actual intermediate rectangles via shared recordMotion and analyze/expectSpatialConstraints with0.75CSSpx tolerance,max50ms rAF gap,minimum4 paired samples. Zero violations,no truncation or insufficient paired coverage; max observed gap**28ms**. Normal entry has12–42 actual running intermediate samples,exit20–42,interruption18–52. Reduced has0 running intermediate samples,as expected. Both schemes and all three engines are represented. Native video-derived contacts for all9 contexts were actually opened; full frames/video retained. Sampling/contact frames do not establish sub-frame certainty or Figma velocity parity. The safe envelope is broad and component-specific; these results do not approve the separate content-overflow failures.

## Anomalies and investigation beyond assertions

| ID / invariants | Observation and competing explanations / discriminating control | Disposition |
|---|---|---|
| A01 SB05/06 | Long action message0px,close outside320px. Could be extreme content or consumer styling; default public text Button and ordinary sentence reproduce all3; actual emulated touch cannot reach close. | Confirmed SNACKBAR-001,FAIL. |
| A02 SB07/12 | Bold large message could be intentional heading; official SupportingTextFont=BodyMedium,actual active theme and production Next confirm UA h2 defaults. Plain message without controls still82.84px tall. | Confirmed SNACKBAR-002,FAIL. |
| A03 SB02/03 | Timer expires under focus/hover after duration change; potential clock artifact. Independent fake-clock event sequence and all3 real clocks show≈600ms callback/no leave/no blur,then removal. Source effect recreates empty pause set. | Confirmed SNACKBAR-003,FAIL. |
| A04 SB11 | hidden prop present but visible/actionable; could be forwarding-only API. Public native-div promise plus bare control and HTML hidden author-style responsibility support behavioral expectation; no documented exception. | Confirmed SNACKBAR-004,FAIL. |
| A05 SB05/06 | Short enlarged message clips above viewport; could solely be h2 defect. Diagnostic-only normalized inherited font/margin control reduces457.7px→268px but still y−28px and no scroll path. | Confirmed SNACKBAR-005,FAIL; independent available-height gap. |
| A06 SB04 | Assertive root aria-hidden while separate role alert announces text; axe serious aria-hidden-focus. Static oracle versus dynamic focus gating: F6/Tab removes hidden and restores accessible actions all3; ACT assumption changes. | Static assertion exception established; real AT/virtual-cursor/pointer-focus exposure UNVERIFIED,not a confirmed defect. |
| A07 SB03 | Pointer-only dismissal leavesBODY; keyboard F6 entry+Escape restores actual opener and nextTab continues logically all3. Official focus return is preferred; public contract gives no pointer target. | Unconfirmed UX expectation,UNVERIFIED pointer restoration. Next: specify return contract and compare real AT/pointer-to-keyboard continuation. |
| A08 SB05/10 | RTL horizontal:left places surface at physical right. Logical start/end adaptation versus literal left/right API ambiguity; same behavior all3. Arabic content itself mirrors and remains operable in ordinary case. | UNVERIFIED anchor semantics; needs explicit API source/maintainer decision,not called a confirmed defect. |
| A09 SB10 | Narrow transformed custom container clips part of surface. Default portal escapes ordinary overflow-hidden parent. Custom container establishes fixed-position containing block by CSS Transforms2 and explicitly opts into that host. | Intended native CSS boundary/consumer integration limit; choose an unclipped host for global notification. |
| A10 SB10 | Default bottom notice covers a deliberately co-located fixed footer target; source says avoid important navigation. Accepted consumer style marginBlockEnd64 moves it and actual hit testing becomes true. | Fixture layout responsibility resolved through public style prop; no automatic unknown-footer-avoidance promise inferred. |
| A11 SB02/08 | Fake-clock callback expiry still has root rect after500ms; native CSS exit timeline may be retained/frozen. Real-clock600ms expiry +1200ms wait emits once and removes notice. | Recorder/clock limitation; timer claims use event timing,not fake-clock geometry. |
| A12 tooling | Older ffmpeg lacks VP9 decoder,PIL missing,and final check-server logger shadows console. Installed ffmpeg1013+sharp extracts original videos; saved server observations/closed browser predate logger error. | Diagnostic artifacts preserved; no product inference. |

Native WebKit ordinary Tab skips the equivalent bare button under host preference; library Button remains Tab reachable and Option+Tab reaches the native control. This is a platform control,not a Snackbar keyboard defect. Forced-colors control verifies actual substitution Chromium/Firefox; WebKit matches media but CSS.supports=false and native auto/none both retain author red/yellow,so native high-contrast WebKit stays UNVERIFIED. No component console errors were observed in the exercised contexts.

## Component checklist

| Category | Status | Evidence / scope / limits |
|---|---|---|
| Functional correctness | FAIL | SB01 passes controlled/uncontrolled/callback/veto scope; SB02 timer reconfiguration and SB11 hidden fail. core-results.json, timer-results.json, investigation-results.json |
| Behavioral correctness | FAIL | SB02 dynamic duration discards active pauses. F6 keyboard restoration passes; pointer-only dismissal BODY remains a preferred-focus behavior question. investigation-results.json, targeted-proofs.json |
| Visual correctness | FAIL | SB12 UA heading typography; SB05/06 long-action/short-content clipping. Viewed images and exact official sources; no Figma or human baseline signoff. storybook-action.png, boundary-long-action.png, webkit-short-enlarged.png |
| Motion correctness | PASS | SB08/09 representative concise content: standard/expressive entry,exit,interruption and reduced across3 engines.27 analyses adequate,zero violations,maxgap28ms,native contacts viewed; no sub-frame/Figma/velocity claim. motion-results.json |
| Layout stability | FAIL | Surrounding sentinel stable and coupled motion pass; SB05/06 responsive content can overflow fixed notification. motion-results.json, investigation-results.json |
| Accessibility | FAIL | Long action/short enlarged text lose information or control access; timer can expire under focus. Polite semantic/live-update and keyboard paths verified. Assertive static axe warning has dynamic-ARIA assumption; physical speech unverified. investigation-results.json, targeted-proofs.json, final-controls.json |
| Keyboard interaction | PASS | Actual F6,Tab,Shift+Tab,Escape,Enter/Space; no trap and opener restoration in all3. Pointer-only focus restoration is separate. WebKit native Tab preference compared Option+Tab. investigation-results.json, final-controls.json |
| Touch interaction | FAIL | 390px short-action tap/close pass in Chromium/WebKit;320px long-action close is outside viewport and actual Chromium tap fails. Physical devices unverified. investigation-results.json, targeted-proofs.json |
| Responsive behavior | FAIL | 320px long action and320×256/200% typography fail; open resize sequence1280→320→640×256→1280 executed. core-results.json, investigation-results.json |
| Integration | FAIL | Native hidden contract fails. Ordinary clipped parent escape,nested Dialog close scope,theme inheritance and consumer footer offset pass. Explicit transformed narrow custom host clips by CSS containing-block semantics. core-results.json, final-controls.json, investigation-results.json |
| Theme compatibility | FAIL | Inverse light/dark/material/forest/expressive colors and focus viewed; typography fails body theme role. Chromium/Firefox actual forced-color substitution verified; WebKit media emulation unsupported for adjustment. core-results.json, investigation-results.json |
| RTL | UNVERIFIED | Arabic text/control direction rendered and hit-tested; anchorOrigin horizontal:left lands physical right in all3. Public left/right versus logical-start semantics are unresolved; no confirmed RTL defect inferred. core-results.json, investigation-results.json |
| SSR and hydration | PASS | Native SSR open/defaultOpen returns only documented hidden anchor; production Next opens/closes reason correctly without hydration/console errors. Browser evidence Chromium only. server-results.json |
| RSC compatibility | PASS | Actual Next /streaming RSC HTTP200 text/x-component includes Snackbar client reference and server-authored message; emitted use client directive retained. No bare react-server import oracle. server-results.json, streaming-rsc.txt |
| Browser compatibility | FAIL | Current confirmed defects reproduce across Chromium156.0.8078.4,Firefox157.0,WebKit27.2 on macOS arm64. Representative behavior,motion,geometry,theme/semantics executed,not exhaustive prop Cartesian coverage. investigation-results.json, motion-results.json |

Forms,reset,disabled widget state and polymorphic rendering are **NOT APPLICABLE** subchecks: public Snackbar has no form value/default/reset,disabled or render API; its application-owned buttons were exercised as buttons. Continuous animation is NOT APPLICABLE; this surface has finite transitions only. These reasons do not replace any of the15 checklist rows.

## Findings and handoff

- **SNACKBAR-001 — high/P1 confirmed: Long snackbar actions collapse the message and push dismissal outside the viewport.** bug; SB-05, SB-06.
- **SNACKBAR-002 — medium/P2 confirmed: Snackbar supporting text inherits browser heading size, weight, and margins.** specification deviation; SB-07, SB-12.
- **SNACKBAR-003 — medium/P2 confirmed: Changing autoHideDuration discards active hover and focus pauses.** bug; SB-02, SB-03.
- **SNACKBAR-004 — medium/P2 confirmed: Accepted native hidden prop leaves Snackbar visible and actionable.** API inconsistency; SB-11.
- **SNACKBAR-005 — medium/P2 confirmed: Short viewports clip enlarged Snackbar text above the screen without a recovery path.** accessibility; SB-05, SB-06.
- **SNACKBAR-006 — low/P3 proposal: Document the keyboard shortcut for reaching Snackbar actions.** improvement; SB-03, SB-04.

Full reproduction,expected/actual,environment,accessible references,root-cause evidence,acceptance criteria and regression recommendations are in [findings.json](findings.json). No fixes were requested/performed in this audit; independent re-verification against the retained initial contract+A1 is pending implementation. No Issues or evidence uploads were performed by this component reviewer.

### Images actually viewed

- storybook-action.png
- boundary-long-action.png
- boundary-enlarged.png
- nested-dialog.png
- theme-dark-material.png
- theme-light-forest.png
- chromium-keyboard-focus.png
- forced-colors.png
- webkit-short-enlarged.png
- native-hidden.png
- transformed-host.png
- footer-overlap.png
- timer-focused-before.png
- timer-focused-after.png
- short-height-normalized-title-control.png
- production-next.png
- typography-simple.png
- motion/native/chromium-standard-normal-contact.png
- motion/native/chromium-expressive-normal-contact.png
- motion/native/chromium-expressive-reduced-contact.png
- motion/native/firefox-standard-normal-contact.png
- motion/native/firefox-expressive-normal-contact.png
- motion/native/firefox-expressive-reduced-contact.png
- motion/native/webkit-standard-normal-contact.png
- motion/native/webkit-expressive-normal-contact.png
- motion/native/webkit-expressive-reduced-contact.png

Each native contact contains labelled,cropped original native frames with full unmodified decoded frames and original videos retained. Screenshots not listed here were captured but are not claimed as visually inspected.

Accessible references: exact MD3 overview/specs/guidelines/accessibility pages HTTP200 real Chromium; pinned AndroidX SnackbarTokens160825094a81825468a95b115bfb1b541e549856 v0_103 HTTP200; W3C WCAG Understanding status/reflow/timing,HTML hidden,WAI-ARIA1.2,ACT6cfa84,CSS Transforms; Base UI Toast official guidance. [source-access-control.json](source-access-control.json) is sanitized metadata. Full external bodies under source-local are local-only and must not be published. Figma was not accessed; no parity claim. MD3 prose64dp versus AndroidX68dp two-line height remains unresolved; no exact two-line conformance claim.

Existing three Snackbar browser tests omit actual message typography,real intermediate motion,multiengine coverage,narrow/short/enlarged/long-action layouts,native hidden,dynamic duration while paused and live replacement. These are follow-up regression gaps; existing outcomes were never used as correctness oracles.

Remaining UNVERIFIED: Physical touch devices and physical assistive-technology speech/virtual-cursor behavior (including assertive action exposure). Actual OS/window-tab blur scheduling; listener behavior verified with dispatched window blur/focus and separate real-clock timer controls. Pointer-only dismissal focus restoration: BODY observed, keyboard shortcut route restores opener; public contract does not prescribe a pointer return target. RTL horizontal:left/right physical versus logical semantics; current RTL rendering mirrors flex-start/end. Exact two-line height source conflict: MD3 prose64dp versus pinned AndroidX68dp; no exact two-line numeric failure claimed. Native forced-colors on WebKit: media matches but CSS.supports forced-color-adjust=false and UA auto/none controls receive no substitution. Figma parity, baseline candidate/human approval, CI/Linux baselines, exact native sub-frame motion or physical velocity continuity.

Baseline candidates/human image-diff review/signoff: **UNVERIFIED**. No candidate generated and no approval submitted. Overall FAIL reflects confirmed violations regardless of the passing narrow motion,keyboard and boundary-import scopes. All own browsers are closed.
