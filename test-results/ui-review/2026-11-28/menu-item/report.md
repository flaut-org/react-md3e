# UI QA report — MenuItem

Task: independent catalog audit and backlog only. Scope is public MenuItem; Menu, MenuSubmenu and Dialog are integration hosts, not independently audited owners here. No product/source/test/baseline fixes, global builds, uploads or Issues were performed.
Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; other agents own sibling diagnostics. Reviewer: /root/qa_menu_item.
Overall **FAIL**: MENUITEM-01, a medium visual/layout defect. MENUITEM-02 is a low-priority investigation with no confirmed WCAG verdict.

## UI Invariant Discovery — complete before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), saved **2026-11-29T19:33:49.785Z**. First library-component UI observation: **2026-11-29T19:37:31.869Z**, built Storybook. Official-reference browser reading preceded this and was not a library UI check. The full six-basis inventory, anatomy/state/input map, counterexamples, seven categories, methods, tolerances and finite S1–S8 matrix are preserved there. Public design notes included implementation/verification claims; those claims were recorded as exposure and did not establish correctness. A parent axe lead arrived only after discovery; no sibling results were read.

All six bases were consulted: rendered official Material menu pages, single-command purpose, public docs/types/exports, row/label/accessory spatial relationships, keyboard/pointer/touch journeys, and W3C/APG UI quality. All seven categories apply: geometry MI-01, layout MI-02/08, motion MI-08, visual MI-03/07, state MI-04, interaction MI-05/06, integration MI-09/10. Form reset/fieldset and polymorphic render tests are NOT APPLICABLE: MenuItem is a command/link with no accepted value/default/reset or render API.

Exact official URLs and access metadata: [source-access-control.json](source-access-control.json). MD3 menus overview/specs/guidelines/accessibility each rendered HTTP 200 in real Chromium. AndroidX revision33b3d2d28722bf91670634ab0e707192330de497 Menu.kt/MenuTokens.kt downloaded HTTP 200. The official page contains older baseline dimensions alongside Expressive anatomy: no claim that baseline24dp icons/12dp insets define the library's documented20px/16px adaptation. Figma was not accessed and parity is unverified. Wholesale reference bodies remain local-only in source-local/.

Pre-test spatial contract: paired row/popup x offset4px and width difference-8px, glyph height equal settled within0.75CSSpx, popup height bounded0.001–1.05×settled. Vertical unfold/overshoot and early clipping are permitted. No global ban on overshoot. Actual intermediate rectangles, min 3pairedsamples/rule, max 50ms rAFgap, no truncation, actual normal intermediate poses and viewed native frames required. Reduced motion has no interpolation requirement. Numerical pixel tolerance is0.75, target-height tolerance 0.5; event counts exact.

### Inventory amendments

See [amendments.md](amendments.md) and mechanical [amendment-timing.json](amendment-timing.json). Initial inventory was never rewritten.

| Amendment | Discovery trigger and source/rationale | Retained failure and affected rerun |
|---|---|---|
| A1 MI-02 | After observation:0px primary/support widths. A primary command label must retain usable horizontal allocation under supported text/accessories; wrapping exception permits growth, not a 0px column. Source: public wrap/grow contract and official primary/accessory anatomy. | Narrow caller-width attempt retained. Default-width, realistic label, root 32px and short/no-shortcut controls ran from 2026-11-29T19:40:51.605Z; all three engines confirm. |
| A2 MI-06 | Immediate snapshot after z key preceded asynchronous focus. Focus handoff must be awaited. | Original no-focus snapshot retained in run-results.json. Fresh awaited controls focus Zebra and invoke once all three engines. |
| A3 MI-09 | Retained root/nested submenus share test IDs. Strict locator ambiguity is diagnostic, not product failure. | Three original failures retained. Visible semantic menuitem reruns hit/activate once and keep Dialog open all three engines. |
| A4 MI-07 | Own unfiltered scan and slot isolation plus W3C actual-label guidance. Official anatomy and AX support primary-name/separate-description; full-descendant-text axe mismatch still unresolved. | Unfiltered axe JSON retained. No blanket assertion waiver or confirmed WCAG claim; investigation MENUITEM-02. |

## Execution and invariant results

Browsers: Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2, macOS arm64. Firefox used only its per-agent isolated CFFIXED_USER_HOME; no real browser data changed. Real-clock normal/reduced contexts1000×800, resizing320×380,320×800/180×800, touch390×700 with viewport meta and actual CSS widths verified. Font 14/20 baseline versus 28/40 at root 32px was measured. Built public package imports only; tooling imported the shared motion/spatial utilities.

Commands: asdf exec node source-probe.mjs/source-expand.mjs; audit.ts; investigate.ts; finish-controls.mjs, all scoped to this directory. Browser/HTTP commands used authorized require_escalated. Main 51 scenarios completed except three retained strict-locator fixture failures; 26 investigation and 16 final controls completed. Logs and raw JSON retained. No root suite or baseline command run. Node 26.13.1 and installed Playwright 1.64.1/axe 4.14.0.

| Invariant / version | Status | Expected versus observed / evidence and limits |
|---|---|---|
| MI-01 v1 | PASS | Fine density minimums 48/44/40/36; coarse density -3>=48. Icons20px, insets16px, gap12px, primary14/20; all three desktop engines. Supporting row grows52px as allowed. run-results.json. |
| MI-02 v1+A1 | FAIL | Default-width realistic320px/200%text primary/support0px;1096px row. Positive controls normal/short/no shortcut discriminate. Last command still hittable/activatable after320×380 resize. investigation-results.json and viewed failure/control images. |
| MI-03 v1 | PASS | Viewed standard / vibrant light / dark, selected shape/color/leading retention, disabled distinction, keyboard ring and Chromium forced-colors native substitution control. Limited to tested theme, no Figma claim. |
| MI-04 v1 | PASS | selected remains true; disabled command/link no callback or navigation; disabled arrow-focus supported. No invented checked/selected semantics. |
| MI-05 v1 | PASS | Pointer/Enter/Space one callback, default close, persistent stays open, false / preventDefault cancel, native link hash, disabled/canceled native Enter, rapid reopen no duplicate. run-results.json/final-controls.json. |
| MI-06 v1+A2 | PASS | Fresh pointer and keyboard entry, Home/End/arrows, awaited textValue, Tab/ShiftTab exit and Escape restore all three engines. Original immediate focus artifact retained. |
| MI-07 v1+A4 | UNVERIFIED | role/name/description/ref/hidden/native anchor positive controls pass. AX name Newdocument and supporting description correct; axe visible-text mismatch remains under adjudication. Native file transfer/new target combinations not executed. |
| MI-08 v1 | PASS | Paired actual geometry and native normal/reduced contact frames reviewed. No violations/truncation. glyph heights stable; overshoot within allowed1.05envelope. Representative standard parent integration only. |
| MI-09 v1+A3 | UNVERIFIED | Nested item hit/actions/focus and Dialog retention, constrained ancestor, RTL/themes pass finite scopes. WebKit ResizeObserver loop warning reproduces with/without clipped parent; cause/parent attribution unresolved. |
| MI-10 v1 | UNVERIFIED | /menus HTTP 200 servermarkup and hydrated item navigation, no hydration or console errors; text/x-component response contains server composition. /streaming lifecycle and complete emitted graph not executed. |

### Spatial evidence and native review

| Run | Paired samples/rule | Maximum rAF gap | Actual normal intermediate poses | Violations / truncated |
|---|---:|---:|---:|---|
| chromium motion no-preference | 60 | 20.80ms | 10 | 0 / no |
| chromium motion reduce | 40 | 17.80ms | 0 | 0 / no |
| firefox motion no-preference | 119 | 19.00ms | 20 | 0 / no |
| firefox motion reduce | 78 | 20.00ms | 0 | 0 / no |
| webkit motion no-preference | 60 | 26.00ms | 9 | 0 / no |
| webkit motion reduce | 39 | 30.00ms | 0 | 0 / no |

All recordings satisfy the predeclared 50ms sampling contract. Normal poses demonstrate real interpolation, not callback cadence alone. Native18-tile unscaled crop contacts per engine/motion setting were actually opened, preserving full frames under native-frames/ and original webm under videos/. WebKit reduced final closed state at 3.15s was separately opened. No screenshot calls occurred during native motion recording. Rapid-interruption control also has paired x relationship 66samples, 41.4ms maxgap, no violations or truncation. No sub-frame certainty or exhaustive parent geometry claim.

Images actually opened with vision tooling: **27**, enumerated exactly in summary.json imagesViewed. These include Storybook, three-engine defect/control states, theme contact, axe slots, nested integration, native normal/reduced contacts, forced colors, touch/ripple and productionNext. Captured but unlisted images were not independently viewed and do not establish visual signoff.

## Anomalies and investigation beyond assertions

- **A1 / MI-02 — confirmed defect MENUITEM-01.** Primary/support0px and long vertical row. Competing explanations: arbitrary caller constraint versus default sizing/accessory allocation. Default no-style popup/realistic label and root-font controls confirm allocation cause. The command remains activatable, so no claim of total functional loss. Source-based wrapping allowance does not justify0px primary allocation. Expected/actual and exact reproduction in findings.json.
- **A2 / MI-06 — diagnostic timing artifact, corrected.** Immediate z-key snapshot showed previous focus. Fresh150ms/actual focus evidence all three engines targets Zebra and invokes once. Original evidence stays retained; no product defect or relaxed criterion.
- **A3 / MI-09 — fixture locator artifact, corrected.** Two retained MenuSubmenu instances made unscoped testid ambiguous. Semantic visible locator reruns confirmed hit/action and retained Dialog. Three failed originals remain visible in run-results.json.
- **A4 / MI-07 — unconfirmed anomaly MENUITEM-02.** Unfiltered axe flags slots; primary-only control does not. Chromium AX supports correct primary name and separate description. Official separate anatomy and W3C actual-label guidance are competing source support for intended behavior; Deque complete-text algorithm still reports failure. No physical AT/voice control or final normative adjudication: affected claim UNVERIFIED. No assertion failure hidden.
- **A5 / MI-09 — parent integration anomaly.** WebKit reports ResizeObserver loop completed with undelivered notifications in nested Dialog/submenu, also without clipped ancestor and without screenshots. Actual menuitem hit/action/focus succeeds. It is not attributed to MenuItem or classified a confirmed defect; routed to parent with final-controls.json. Integration clean-console claim UNVERIFIED.
- **Other unfiltered axe observations:** aria-hidden-focus targets BaseUI parent focus guards (routed parent), region is a best-practice portal landmark warning, color-contrast targets deliberately contrasting native forced-color controls outside MenuItem. These are retained in full scans, not silently filtered. Firefox warns about scroll-linked positioning during native hash navigation; no failed item outcome observed. Source expansion strict-locator/PIL failures and nonessential sandbox ps denial are diagnostic limitations, recorded in source-probe-failure.txt.

## Component checklist

| Category | Status | Invariant/anomaly IDs / evidence / limits |
|---|---|---|
| Functional correctness | PASS | MI-04/05/07: exact action counts, default/persistent close, return false / preventDefault cancellation, selected ownership, disabled command/link, native pointer/Enter links, ref/hidden controls; run-results.json/final-controls.json. No form/reset API. Download file transfer/other target combinations not exercised. |
| Behavioral correctness | PASS | MI-05/06: pointer-first and keyboard-first entry, disabled focus, Escape restoration, real Tab/ShiftTab exit, typeahead after awaited handoff, rapid close/reopen+one action. Corrected immediate-snapshot artifact retained. |
| Visual correctness | FAIL | MI-02/A1/MENUITEM-01: primary width 0 and one-character column at default width/200%text. Viewed themes, focus, disabled/selected and references support ordinary finite scope only; Figma parity unverified. |
| Motion correctness | PASS | MI-08: all three engines normal/reduced parent unfolding sampled paired actual rectangles, native contact frames viewed; no violations or truncation; normal intermediate poses observed. Only representative standard parent integration, not exhaustive Menu motion. |
| Layout stability | FAIL | MI-02/A1: zero-width primary/support and 1096px row at realistic enlarged text. MI-08 horizontal coupling/glyph stability passes. |
| Accessibility | FAIL | MI-02 enlarged-text readability defect. MI-07 primary AX name/description, disabled and role semantics pass finite checks; A4/MENUITEM-02 label-in-name interpretation UNVERIFIED. Unfiltered focusguard results belong to parent integration; fixture color controls / portal-region warning distinguished. No physical AT. |
| Keyboard interaction | PASS | MI-04/05/06: all three engines default Space, Enter, arrows/Home/End/typeahead, disabled commands/links, cancelednative Enter, fresh pointer/keyboard Tab+ShiftTab and Escape restoration. |
| Touch interaction | PASS | MI-01/05: Chromium390×700 CSSviewport verified innerWidth/clientWidth/coarse; density -3 targets >=48; tap one callback; disableRipple produces 0 ink versus 1 enabled. Emulated only. |
| Responsive behavior | FAIL | MI-02/A1: failure at 320px/200%text and180px exploratory;320×380 resize/last-command hit+activation passes. |
| Integration | UNVERIFIED | MI-09: clipped/transformed ancestor and nested Dialog/submenu item hit/action/focus/retained Dialog pass all three engines. WebKit ResizeObserver warning repeats even without clipped parent; attribution remains parent-owned/unresolved, no claim of clean console. |
| Theme compatibility | PASS | MI-03/09: viewed material light / dark standard / vibrant, inherited portal scope; Chromium forced colors demonstrated actual auto/none UA substitution and visiblefocus/selection. Other brand/forced-color engines unverified. |
| RTL | PASS | MI-09: all three engines logical leading/trailing mirroring and action in dark vibrant RTL; actual images viewed. Full localized parent submenu navigation belongs to Menu owner. |
| SSR and hydration | PASS | MI-10 finite/menus scope: HTTP 200 server markup, actual hydrated server-authored MenuItem native hash activation and no page or console errors; next-server.html/run-results.json/images/next-server.png. |
| RSC compatibility | UNVERIFIED | MI-10: server-authored/menus route and HTTP 200text/x-component response contain command composition; proper client child boundary seen in source. /streaming lifecycle/emitted entire module graph checks not executed. No bareNode oracle. |
| Browser compatibility | FAIL | MENUITEM-01 reproduced in Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2 onmacOS arm64. Core behavior/geometry/motion positive controls executed all three; Firefox isolated app data workaround. No real iOS/other OS. |

## Findings and handoff

1. **MENUITEM-01 — medium/P2 confirmed visual defect:** long shortcuts collapse primary label under enlarged text/default sizing. Fix required, then independently rerun retained MI-02/A1 plus normal/short/no accessory controls. No fix performed in this audit.
2. **MENUITEM-02 — low/P3 investigation:** resolve automated visible-text/name mismatch against actual slot anatomy and assistive-technology behavior. No confirmed WCAG violation claimed.

Existing test audit: menu.browser.spec.ts covers normal commands, disabled keyboard, cancellation, native links/refs, density/scroll and a plain dark-menu axe subset. It lacks long shortcut+enlarged text/default-width primary allocation regression, supporting/trailing unfiltered accessibility scan and fresh pointer-first versus keyboard-first Tab controls. menu-unfolding.browser.spec.ts inspects paused/extended transitions; it does not replace real-clock paired spatial cadence/native video review. Existing outcomes were never read as an oracle. Add reusable requirement IDs/regressions in implementation work, not in this audit.

Baseline candidates/human image review: **UNVERIFIED**, no baseline command or approval submitted. Figma parity, physical AT/touch, untested platform/brand/forced-color variants, full /streaming and graph/performance metrics remain UNVERIFIED. All browser-owning scripts returned exit0 through context/browser-close finally blocks. Complete machine records: findings.json, summary.json; all source payloads source-local/ are localOnlyDoNotPublish. Parent consolidates and owns Issues/uploads.
