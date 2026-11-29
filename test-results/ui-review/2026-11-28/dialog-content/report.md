# DialogContent independent UI QA report

**Overall: FAIL — one confirmed high/P1 accessibility defect (DC-F01).** Default overflowing pure-text content has no keyboard scrolling route inside Dialog. Public `tabIndex={0}` is a demonstrated consumer workaround, not a product fix or approval.

Task / original requirements: comprehensive independent catalog audit and actionable backlog, audit only. Dedicated component scope: public DialogContent native body wrapper; parent Dialog, title, text and actions have separate owners. Original request and execution brief are under `../orchestration/`.

Commit/worktree: `/Users/abriginets/react-md3e`, `7d51532e4ab8785c9ccca063079a47de7272f435`. Reviewer `/root/qa_dialog_content`. Only this directory was changed; no product source, tests, implementation docs, thresholds, baselines, global builds or GitHub state were modified.

## UI Invariant Discovery — complete before testing

Immutable v1: [initial-inventory.md](initial-inventory.md), saved **2026-11-28T22:47:38.440Z**. First library UI check **2026-11-28T22:50:49.010Z**; machine chronology in `raw/chronology.json`. Public design/architecture documents included incidental author coverage claims, disclosed in v1; no existing implementation, tests/outcomes, images or traces were inspected before v1. Exact official-page browser consultation preceded component observation.

The initial inventory preserves the full six-base derivation, anatomy/state/input map, seven categories, counterexamples, individual scenario/source/exception/method fields, finite matrix, predeclared tolerances, and parent-motion envelope. It is the pre-test contract, not a summary retrofitted to results.

| Discovery basis | Consulted authority / resulting contract |
|---|---|
| Official specification | Exact MD3 [specs](https://m3.material.io/components/dialogs/specs), [guidelines](https://m3.material.io/components/dialogs/guidelines), [accessibility](https://m3.material.io/components/dialogs/accessibility) rendered in real Chromium, HTTP200; access times/status/body counts in `raw/reference-access.json`. Pinned [AndroidX DialogTokens v0_210](https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DialogTokens.kt) HTTP200. Native-platform dimensions interpreted through the library's stated CSS adaptation. Figma not accessed. |
| Component purpose | Read a dialog body and operate contained controls before making the decision; additional content must stay reachable. |
| Public contract | `DialogContentProps` accepts native div props/ref plus optional `dividers`. Parent paper/fullScreen scrolls body internally; body mode scrolls portal viewport. Content remains static/server-compatible. No polymorphic/render API. |
| Spatial relationships | Body lies between title/actions and remains contained in the actual popup. Paper scroll preserves sibling positions; body mode intentionally allows them offscreen. |
| Expected interactions | Actual scroll, child focus/activation, form submission, nested fullScreen confirmation, resize/repetition, native hidden comparison. Default pure-prose keyboard path was a discovery gap added as DC-13. |
| General UI quality | WCAG [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html); enlarged text/readability, native semantics, RTL and theme inheritance. Post-observation DC-13 adds [keyboard operation](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html), updated 2026-10-04. |

Intrinsic motion is **NOT APPLICABLE**: this is a static div with no animation/state API. Integration motion is applicable (DC-10): content may travel and overshoot with its parent; it must stay inside the instantaneous popup and ordered after title/before actions. No generic zero-overshoot or fixed viewport-attachment rule was imposed. Tolerances stayed at v1's 0.5px geometry, 1px scroll sibling stability, max50ms rAF gap, ≥2 paired samples and ≥3 distinct normal intermediate poses.

### Inventory amendments (all after observation; originals retained)

| Time / IDs | Trigger and independent rationale | Preserved evidence / affected rerun |
|---|---|---|
| 22:52:03.531Z, fixture correction | No-title consumer omitted the root's required explicit name. Public docs require a title or explicit label. Immutable harness-v2 adds the label, empty control and version marker; criteria unchanged. | v1 `aria-dialog-name` result in `raw/audit.json`; `raw/amendment-v2.json`; corrected `raw/supplement-v2.json` has label `Journey review`, zero axe findings. |
| 22:54:43.047Z, **DC-13** interaction/accessibility | Initial opt-in `tabIndex=0` fixtures concealed the default pure-prose path. Unmodified Storybook keyboard exploration found no scroll access. Derived invariant: a default overflowing text body needs some discoverable keyboard route to all text; static nonoverflowing bodies need not all become tab stops. Source: MD3 access purpose and WCAG2.1.1; no particular tabindex implementation mandated. | Full fields, competing exceptions and planned native/default/focusable controls in `raw/amendment-dc13.json`; real-keyboard reruns `raw/keyboard-audit.json` and `raw/keyboard-audit-v2.json`. |
| 22:56:41.494Z, fixture control | WebKit native diagnostic buttons without explicit tabindex traversed differently from the library Button story. V2 gives diagnostic action buttons tabindex0; body default/control unchanged. | All v1 attempts retained; `raw/keyboard-v2-fixture-amendment.json`; WebKit v2 now traverses both actions and confirms the same default/control body result. |

## Execution and invariant results

macOS arm64; Node26.13.1/npm11.20.0 via asdf. Actual engines: **Chromium156.0.8078.4, Firefox157.0, WebKit27.2**. Firefox used isolated `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-dialog-content`, the documented host app-data workaround. Local browser/HTTP calls ran with authorized network/browser escalation.

Built Storybook `:6106`; isolated Vite `:6206` imports only built `@flaut-travel/react-md3e`; production Next `:3100/dialog`. Harness markers v1/v2 and keyboard-v1/v2 verified to avoid Vite test-results cache. Mobile includes viewport meta; actual innerWidth and document width both390.

Commands: `scripts/read-official.mjs`, `audit.ts`, `supplement.mjs`, corrected `supplement-v2.mjs`, `server.mjs`, `keyboard-audit.mjs`, `keyboard-audit-v2.mjs`, all through `asdf exec node`. Complete scripts/stdout/raw JSON retained. One supplemental axe attempt used `browser.newPage()` and failed with axe's explicit-context requirement before running its assertions; preserved in `raw/supplement.json`, rerun using `browser.newContext()` passed fixture correction in `raw/supplement-v2.json`. Main audit had no command failures or console warnings/page errors. No retries or expected-failure markers.

| Invariant / version | Status | Expected vs observed / scope / evidence adequacy |
|---|---|---|
| DC-01 v1 | PASS | Actual DIV, exact forwarded ref, id/role/ARIA/data/class/style/dir, one child click and one bubbled body handler. `raw/audit.json` native-props case + viewed native image. No render/polymorphic API promised. |
| DC-02 v1 | PASS | Native hidden body and bare div both display:none, zero rects; Tab skips hidden child; toggle restores box. Chromium, Firefox, WebKit. No consumer display override. |
| DC-03 v1 | PASS | Measured actual first-prose horizontal insets24/24px; title line-box bottom257.5 and first body line top273.5 give16px gap. No overlap. `raw/supplement-v2.json`; viewed basic image. Gap is between typographic line boxes, not painted glyph outlines. |
| DC-04 v1 + DC-13 | **FAIL** | Wheel/touch and explicit-focus internal scroll reach end, title/actions retain exact positions. At320×568 with body28px/40px, scroll reaches11840 while 56px chrome stays pinned. Default pure-text keyboard path fails: DC-F01. Passing scroll geometry does not establish keyboard operability. |
| DC-05 v1 | PASS | body mode uses visible body overflow and viewport scrolling; title intentionally moves from y56 to-1745, last control/actions become visible. fullScreen+body uses internal overflow:auto and fixed chrome. Viewed body top/bottom + raw ancestor metrics. |
| DC-06 v1 | PASS | Ordinary English/Arabic prose at320px, body28px/40px, RTL/dark and open1000→320→800 resize: content scrollWidth equals clientWidth, no 2D prose overflow/loss observed. Input value persists. Arbitrary fixed-width/2D author content not exhaustively audited. |
| DC-07 v1 | PASS | Undivided0px vs divided1px block borders; light/dark and forced-colors visible. No text/control blocking observed; exact measured borders and viewed images. |
| DC-08 v1 | PASS (opt-in scope) | Consumer tabIndex0 body reached by actual Tab after keyboard open; field→submit, ShiftTab→field; keyboard submit once with Ada. Native End key did not alone scroll in one sequence; no specific key was mandated. PageDown/ControlEnd control reaches end in isolated all-engine audit. **No default-body keyboard PASS.** |
| DC-09 v1 | PASS | Native form submits entered value once; nested fullScreen confirmation returns focus to opener and preserves `Persistent value`; dynamic55-paragraph growth and resize keep task operable. Parent dismissal exhaustive audit excluded. |
| DC-10 v1 | PASS (Chromium sampled integration) | Actual paired content/popup/title/actions satisfy containment and nonnegative vertical gaps during normal entry/exit/reopen and reduced motion; see spatial detail below. Intrinsic motion N/A. Firefox/WebKit intermediate motion unverified. |
| DC-11 v1 | PASS (sampled) | Inherited body14px/20px Roboto, onSurfaceVariant97/93/104 light and174/169/180 dark; symmetric logical padding and Arabic RTL observed. Nonclipping260px ancestor does not constrain default portal. Light/dark/forced-colors images actually viewed. No exact Figma parity. |
| DC-12 v1 | PASS SSR/hydration scope; UNVERIFIED full RSC/streaming scope | Public `/dialog` native Node static render emits expected DIV+children; built leaf has no client directive and imports only JSX runtime/static style class. Production Next server-authored content visible; no hydration console errors. No dedicated Flight/streaming or complete server dependency-graph command run for this part. |
| DC-13 amended | **FAIL** | Default isolated text body has no tabindex; six real Tab/native-scroll-key rounds leave top0 and end offscreen in all3. Explicit public tabindex0 reaches max and removes axe serious failure. Equivalent native body confirms focusability mechanism in same modal. See DC-F01. |

Spatial evidence: normal135 totalframes,88 paired per rule,69 distinct content poses;26 distinct visible opacity-intermediate popup widths; maxgap43.7ms. Reduced137frames,52paired,2poses, maxgap46.3ms. Both untruncated with zero sampled rule violations/insufficient samples under predeclared50ms/0.5px settings. Native recorded video is decoded into actually viewed16-frame sheets: normal shows multiple entry/exit/reopen poses; reduced shows instantaneous changes. `raw/motion-no-preference.json`, `raw/motion-reduce.json`, rule results in `raw/audit.json`, `video/*.webm`, and `images/native-video-*-sheet.png`. No claim of continuous/sub-frame or full viewport trajectory correctness, rounded-mask pixel precision, physical-device timing or all-browser motion.

## Anomalies and investigation beyond assertions

**DC-A01 / DC-04, DC-13 — confirmed defect DC-F01.** Unmodified long-content Storybook: initial focus Cancel, subsequent Tab alternates Save/Cancel; PageDown never moves content from0 despite520px available scroll. Reproduced three engines. Competing explanations were missing overflow, browser-native key behavior, focus trap/fixture artifact, or default content focusability. Isolated default has max1309/1310/1306px but keyboard leaves0; actual mouse wheel reaches max and exposes end. The same native DIV under the same parent fails; explicit tabindex0 on either body makes it keyboard reachable, reaches end, and clears axe's serious `scrollable-region-focusable`. This confirms the composed default has a missing keyboard route; it does not establish a Base UI defect. Images show action focus with hidden end vs wheel/control end. Existing source test directly calls scrollTo and cannot detect this. Affected accessibility/keyboard/integration claims FAIL pending product fix and independent rerun.

**DC-A02 — confirmed fixture/oracle artifact, not product defect.** No-title fixture lacks modal name; existing docs explicitly prescribe a name. V1 axe failure retained; correct immutable v2 explicit label clears it. Original content geometry/scroll evidence remains valid, root naming claim excludes v1.

**DC-A03 — recorder/tooling artifact.** Supplement axe failed because implicit browser.newPage context is unsupported by axe API. No component assertion ran. Explicit context rerun retained as separate successful artifact; no product conclusion inferred from the failed attempt.

**DC-A04 — native-control fixture difference.** WebKit isolated action buttons without explicit tabindex did not traverse like the built library Buttons, complicating the control. V2 explicit action tabindex0 gives Save/Cancel default loop and Content/Cancel/Save focusable loop. Body keyboard result is unchanged and now discriminated; no native-button library issue reported.

**DC-A05 — incomplete wheel endpoint sample, intended input timing variation.** Firefox's first single huge wheel call had moved430/552px when sampled350ms later; auto-scrolling Playwright click subsequently reached last control. That first image was not accepted as endpoint proof. Repeated actual wheel controls later reach exact max520 in Storybook and1310 in isolated content. Native timing/scroll step differences are not a content defect. Original partial sample remains in raw/audit.json.

Outside assertions, reviewed content clipping at intentional scroll boundaries, text wrapping, chrome alignment, browser-native control differences, focus logs, click hit testing, values/events, parent/nested geometry and console. No other unexplained content anomaly retained. Existing suite green status was never used as an oracle.

## Component checklist

| Category | Status | Invariants / evidence / limits |
|---|---|---|
| Functional correctness | PASS | DC-01/02/07/09 native props/ref/hidden/dividers/form outcomes. |
| Behavioral correctness | FAIL | DC-F01 default keyboard reading journey blocked; explicit-focus and nested state scopes pass. |
| Visual correctness | PASS | DC-03/06/07/11;26 actually viewed state/native-frame images listed below. No baseline/Figma parity approval. |
| Motion correctness | PASS | DC-10 sampled Chromium normal/reduced parent coupling; intrinsic static N/A. Other engines' motion unverified. |
| Layout stability | PASS | DC-04/06/10 actual per-frame relationships, fixed scroll chrome, resize and constrained parent. Does not erase keyboard defect. |
| Accessibility | FAIL | DC-13/axe serious scrollable-region-focusable; labeled opt-in controls/forced colors pass. No full assistive-technology certification. |
| Keyboard interaction | FAIL | DC-F01 in all3; explicit tabIndex0 control/child form keyboard path pass. |
| Touch interaction | PASS | Actual Chromium emulated gesture body0→2611, end tap event once; actual390px CSS viewport. Physical touch unverified. |
| Responsive behavior | PASS |320×568 enlarged body,390×700 touch,800×600 and1000×720; open resize. All possible text/content not claimed. |
| Integration | FAIL | Default Dialog+pure-text DialogContent focus/scroll composition fails; native form/nested/fullScreen/body-scroll/portal constraints sampled pass. |
| Theme compatibility | PASS | Light/dark/forced-colors and token/font inheritance sampled; arbitrary custom themes unverified. |
| RTL | PASS | Arabic dark/large320px + Firefox/WebKit compact fullScreen; native text/control metrics sampled. |
| SSR and hydration | PASS | Native built public static render and production Next actual content/no console errors; no server-visible portal claim. |
| RSC compatibility | UNVERIFIED | Leaf remains directive-free with narrow SSR/production evidence; dedicated Flight/streaming/full graph not run by this reviewer. |
| Browser compatibility | FAIL | Default keyboard defect in Chromium156.0.8078.4 / Firefox157.0 / WebKit27.2; finite static/scroll/theme cases otherwise sampled. macOS arm64 only. |

## Images actually opened with vision tooling

All paths below are under `test-results/ui-review/2026-11-28/dialog-content/images/` (26 viewed):

- `basic-short-top.png`, `paper-dark-rtl-large-top.png`, `paper-dark-rtl-large-bottom.png`, `fullscreen-body-large-bottom.png`.
- `storybook-long-top.png`, `storybook-long-bottom.png`, `firefox-rtl-fullscreen-bottom.png`, `webkit-paper-bottom.png`, `forced-colors-top.png`, `touch-bottom.png`.
- `native-video-no-preference-sheet.png`, `native-video-reduce-sheet.png` (decoded native video frames, not computed-transform illustrations).
- `chromium-component-keyboard.png`, `chromium-component-wheel.png`, `chromium-focusable-keyboard.png`, `firefox-component-keyboard.png`, `webkit-component-keyboard-v2.png`, `webkit-focusable-keyboard-v2.png`.
- `no-title-v2.png`, `empty-v2.png`, `native-hidden-control.png`, `production-next-server-content.png`.
- `body-scroll-top.png`, `body-scroll-bottom.png`, `resize-narrow.png`, `constrained-parent-top.png`.

## Findings and handoff

**DC-F01 — high / P1 / accessibility: Default overflowing DialogContent cannot be scrolled with the keyboard.** Reproduce with built `components-dialog--long-content` or `keyboard-harness.html?control=component`; keyboard open, Tab/ShiftTab and native scroll keys cannot reach additional text. Expected keyboard reading route; actual action-only loop/top0 with content beyond viewport. Impact: sighted keyboard and switch users miss decision information. `findings.json` carries full environment, controls, evidence, source references and regression criteria.

Root cause bounded by evidence: body wrapper supplies overflow but no default tabindex/focusable descendants; modal focus cycle does not make this body a keyboard scroll target. No product fix was authorized. Public tabindex0 is an adequate diagnostic workaround and must not be mislabeled a fixed product or QA re-verification of a patch.

Test/discovery gaps: direct programmatic scrollTo proves scroll geometry but bypasses keyboard accessibility; initial consumer fixtures opted into tabindex and nearly hid the default issue. Add a default pure-text keyboard scenario and source-linked requirement to the specification inventory, covering actual Tab/scroll keys and last text, default short/long, explicit consumer overrides, pinned chrome, and all three engines. Keep scroll geometry assertions as separate evidence.

Remaining UNVERIFIED: dedicated RSC/Flight/streaming verification, Firefox/WebKit intermediate motion, physical touch/assistive tech, other OS/browser versions, full forced-colors platform matrix, true browser200% zoom of all chrome (tested body font200% and320px reflow), full Figma parity, arbitrary user-authored 2D content/custom clipped containers. Baseline candidates/human review: UNVERIFIED; none generated or approved. No human signoff route/identity/review exists. Product fix and independent rerun of DC-04/DC-08/DC-13 plus normal/reduced body relationships remain required.
