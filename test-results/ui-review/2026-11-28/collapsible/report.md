# UI QA report — Collapsible

**Overall: FAIL — two confirmed accessibility defects.** Audit and backlog only; no source, tests, docs or baselines changed. No issues/uploads/signoff submitted. Independent fix re-verification remains pending because fixes are outside this task.

Task / original requirements: comprehensive independent catalog audit, narrowed by parent to public Collapsible; see [original request](../orchestration/original-user-request.md) and [execution contract](../orchestration/agent-brief.md). Component: inline optional-trigger disclosure, controlled/uncontrolled state, cancellable events, retained content and height/opacity motion. Bounded Button, Popover, Dialog and nested disclosure integration does not constitute their independent audits.

Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`. Reviewer: independent `/root/qa_collapsible`. Parent/concurrent auditors own unrelated untracked files. All reviewer writes are inside this folder. Node 26.13.1 / Playwright 1.64.1 / Base UI 1.9.0, macOS 27.2.1 arm64. Exact final report generation and completion timestamp are in summary.json.

## UI Invariant Discovery — completed before component UI

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), v1, saved **2026-11-29T18:06:26.154Z**; [save metadata](inventory-save.json). First library UI check: **2026-11-29T18:10:45.980Z** in built Storybook; [first-ui-check.json](first-ui-check.json). Final metadata confirms original mtime/size unchanged and SHA-256 `cf46497a47e57889bc6fade811605022d7385da7c525eeedb1db2316d09eeffc`.

Exposure: required design reading included historical verification claims in docs/motion.md before discovery. Those claims were not used as oracles. No library UI, component test outcomes, images or traces were inspected before saving v1. Existing Collapsible test source was read after discovery.

The full pre-test entries, anatomy/state/input map, counterexamples, exceptions, tolerances, finite seven-scenario matrix and spatial contracts are preserved in the initial inventory. All six bases were consulted:

| Discovery basis | Actual reference / expectation / limit |
| --- | --- |
| Official specification | Real Chromium HTTP 200: exact MD3 motion how-it-works/specs URLs and component catalog, WAI Disclosure and Base UI Collapsible. [Source access metadata](source-access-control.json) records timestamps. Current official catalog has no standalone Collapsible visual anatomy; no dedicated AndroidX/Figma parity claimed. |
| Component purpose | Reveal supplementary inline content, reach actions and following content, preserve edits when retained. |
| Public contract | HEAD docs/components/collapsible.md, owner public types/index and built root/subpath exports. Native div props/ref, optional prop/ref-forwarding ReactElement, state ownership, cancellation, disabled and mounting. |
| Spatial relationships | Root → block trigger → clipped expanding panel → following sibling. Horizontal edges and top anchored; sibling follows panel bottom. Intentional parent clipping/scrolling and transition content clipping allowed. |
| Expected interactions | Pointer-first and keyboard-first, Tab/Shift+Tab, Enter/Space, touch, disabled/cancelled/controlled rejection, repeat/interruption, retained input and programmatic-only disclosure. |
| General UI quality | WAI semantics; W3C 200% text resize; readability, focus, operable children, native attribute meaning, theme/RTL and server boundaries. |

| Invariant category | IDs |
| --- | --- |
| geometry | C-G1, C-M1 |
| layout | C-L1, C-G1 |
| motion | C-M1, C-M2 |
| visual | C-V1 |
| state | C-ST1, C-ST2, C-ST3 |
| interaction | C-IN1, C-IN2 |
| integration | C-API1, C-IT1, C-SR1, C-XB1 |

Pre-test motion envelope (v1): open natural height H from an ordinary same-content div; height **0–1.10H**, preserving intentional spring overshoot. Panel x/width stay with root, panel top stays at block-trigger bottom, following sibling stays at panel bottom. Geometry tolerance **1 CSS px**; normal transition ≥8 paired samples and ≥3 distinct actual intermediate heights; max rAF gap **50ms**, nontruncated. Reduced motion has no interpolation requirement. The 10% envelope is a derived usability bound, not a numerical MD3 parity assertion. No requirement for monotonic height, Escape dismissal, accordion arrows, fixed chevron/shape/spacing or viewport containment of long inline content was invented.

## Inventory amendments and post-observation evidence controls

No invariant, threshold or exception was weakened. No discovery requirement was silently fitted to observed behavior.

| Timing / affected IDs | Trigger / correction / affected rerun |
| --- | --- |
| After first run, C-IN1 | Added minimal prop/ref-forwarding controls, generated/custom/explicitly-labelled ID controls and actual ARIA snapshots. Same accepted-trigger/naming contract; no new oracle. First failures retained in audit-results.json. |
| After initial motion run, C-M1 | WebKit standard-open max gap 52ms exceeded the original 50ms criterion. [Pre-rerun plan](motion-rerun-plan.md) retained that run as inadequate, required original native-frame review and a clean same-contract control. Clean run recorded 25ms maximum opening gap; original failure remains visible. |
| Post-observation, C-M1 | Video starts differ from Node page-creation time. Contact labels explicitly use approximate action offsets. Dense Firefox native-frame scan resolves actual opening/closing/interruption poses without claiming exact synchronization. No timing/threshold changes. |
| Post-observation, C-M2 | Translated the existing reduced-motion flow contract into persistent trigger/following-sibling spatial rules plus visible-panel paired samples and hidden-panel zero-gap checks. Hidden panels have zero client rects, so they are not treated as visible geometry. Same 1px/50ms requirements; no interpolation requirement added. |
| Post-observation, C-L1/C-V1 | Tall-viewport control distinguishes a locator capture that included the next sibling edge from content clipping. Actual panel and inner content bounds match, bottom action remains reachable, and same content fully fits the taller capture. Original image retained. |

## Execution and invariant results

Built Storybook **6106**, diagnostic Vite **6206**, production Next **3100**; built public package imports only. No global builds, root suites, service changes or baseline updates. All browser contexts closed by the diagnostic scripts.

Actual engines: **Chromium 156.0.8078.4**, **Firefox 157.0**, **WebKit 27.2**. Firefox used per-agent `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-collapsible` as instructed. Desktop 1000×800 (control page 1000×900), compact 390×700 and 320×600, tall screenshot control 390×1400; actual inner/client width verified. DPR 1. Light/dark/forest theme, expressive/standard motion, RTL/LTR, 16px/32px text, mouse/keyboard and trusted emulated-touch events. Physical devices and assistive technology not tested.

Commands run with `asdf exec node test-results/ui-review/2026-11-28/collapsible/<script>`:

- source-probe.mjs: official source browser access, before library observation; complete external bodies local-only.
- audit.mjs: **112 observations**, 102 initial check results true; 9 failed checks correspond to the two confirmed defects in three engines; one WebKit forced-colors capability check failed. No uncaught errors. Raw [audit-results.json](raw/audit-results.json), per-engine axe outputs and images retained.
- motion-audit.mjs: 18 normal expressive/standard opening/closing/interruption recordings and 6 reduced recordings. Actual recordMotion/analyzeSpatialConstraints; no sampled spatial violations; initial WebKit standard opening inadequate cadence (52ms). [Motion summary](raw/motion-summary.json).
- supplemental-audit.mjs: minimal native/non-native and ID controls, whole-control axe, screenshot boundary, dynamic removal/midmotion resize, native focus/touch controls, SSR/RSC. [Results](raw/supplemental-results.json).
- webkit-motion-control.mjs: screenshot-free fresh same-contract control; [summary](raw/webkit-motion-clean-summary.json). No violations; opening/closing/interruption gaps 25/29/26ms and 12/12/26 distinct intermediate heights.
- final-checks.mjs: isolated clean production consoles, native controls/cancellation, closed hit testing and tall image control. [Results](raw/final-checks.json).
- native-props-audit.mjs: representative root/panel classes/styles/ref/native bubbling and closing cancellation. [Results](raw/native-props-results.json).
- analyze-reduced.mjs: shared spatial utility applied to retained reduced recordings; [analysis](raw/reduced-spatial-analysis.json). All six adequate, no violations, 14–29 visible paired samples while opening and 4–5 before closing; persistent relationships checked through all closed samples.
- extract-native-frames.mjs / ff-native-dense.mjs / compose-evidence.mjs: native-frame extraction and unscaled labelled composition. `python3 compose-evidence.py` originally failed because PIL is absent; retained diagnostic script; browser canvas fallback succeeded. No component check depends on that failed composition attempt.
- Native Node `/collapsible` import: succeeds, exported Collapsible is a function on v26.13.1; this is a CSS-free Node import check, separate from real Next RSC evidence.

Final JSON/evidence/schema checks passed: two complete finding objects, all 15 checklist rows, 35 viewed-image paths present, discovery precedes first UI, immutable initial metadata unchanged. A final process-list probe with `pgrep` was unavailable (`sysmond service not found` / cannot get process list); it was not used to claim browser cleanup. Every diagnostic's own contexts/browser was explicitly awaited closed and all its exec sessions completed. Shared services were left running for the other auditors.

| Invariant / v1 | Status | Expected vs observed, evidence and adequacy |
| --- | --- | --- |
| C-ST1 | PASS | Native button initial/defaultOpen, accepting/rejecting controlled state and no-trigger programmatic path work in all three engines. Each fresh keyboard/pointer/touch toggle produced one request and matching rendered state. audit-results, supplemental control logs. Non-native trigger failures belong to C-IN1 below. |
| C-ST2 | PASS | False/newly prevented event cancel opening and closing; disabled root, trigger disabled and native fieldset block interaction. Enter/Space/touch cancellation controls remain closed. Already-prevented originating trigger event is delivered as prevented and allowed to open, consistent with documented **newly** prevent semantics. Native props results. Attempting focus on disabled controls leaves prior control active; resulting prior-control key events were not attributed to disabled disclosure. |
| C-ST3 | PASS | keepMounted edit survives cycles; closed child has zero rects, hidden ancestor, no hit target/focus; Tab reaches following input. Default content unmounts after exit, remount restores its own default. Programmatic focused-content close permits continued Tab. Exact automatic restoration destination remains outside the resolved criterion. |
| C-IN1 | **FAIL** | C-F01: span and forwarding-function div focus/ref/pointer work, but no button role and Enter/Space do not toggle; native forwarding button and explicit Base UI non-native controls work. C-F02: consumer trigger id leaves default panel aria-labelledby unresolved and actual region unnamed; generated and explicit panel-label controls name correctly. All three engines, native input logs + ARIA snapshots + axe; findings contacts viewed. |
| C-IN2 | PASS | Content action leaves outer state unchanged; inner disclosure logs only inner request; Popover and Dialog content usable. Form trigger defaults type=button/no submission; explicit type=submit submits once. Native reset/value semantics are N/A for disclosure state (not a form-participating value control). |
| C-G1 | PASS | Actual paired root/trigger/panel/following rectangles satisfy 1px anchoring/coupling in adequate normal and reduced runs. No sampled violations, clipping of partially revealed inner content is intentional. No sub-frame guarantee. |
| C-L1 | PASS | 220px parent, localised RTL/32px text, 320px resize, growth/removal and resize 80ms into opening remain fully measured; child and panel heights match, actions activate. Intentional scrolling/hidden ancestor inspected; no claim that inline content escapes author clipping. Raw geometry and viewed tall controls. |
| C-M1 | PASS (current bounded scope) | All three engines / both schemes / open-close-interruption have actual distinct intermediate heights and adequate paired samples in current controls; native frames viewed. 150px normal height (WebKit 156px); expressive maxima 152.25/152.25/158.265625px and standard maxima ~150.20/150.22/156.22px, within predeclared 1.10H. Original WebKit standard-open 52ms recording remains UNVERIFIED for that invocation, superseded only for current scope by an independently adequate clean control; no retries hide a product violation. |
| C-M2 | PASS | Reduced transition none, zero running animations and immediate settled 150/156px or hidden zero-height endpoints; all six reduced spatial recordings nontruncated/adequate, gaps ≤39.2ms. Same inputs and retained-note touch cycles work. Viewed reduced-touch state images. |
| C-V1 | **UNVERIFIED** | Viewed normal, focused, enlarged RTL, forest, modal and touch pictures readable; native focus visible. Chromium/Firefox forced colors has real adjustment and readable controls. WebKit matches media but CSS.supports forced-color-adjust=false and fails native adjustment control, so forced-colors rendering there cannot be signed off. No MD3/Figma numerical visual parity claimed. |
| C-API1 | PASS (representative native props) | Root/panel id/title/data/hidden/class/style/ref and native click bubbling retain meaningful behavior. Hidden root/panel match bare hidden div controls. Native Props control shows 333px root width, expected colors/classes, correct DOM refs and panel→root click order. Trigger id default naming defect is C-IN1/C-F02 rather than a native div forwarding failure. |
| C-IT1 | PASS | Constrained scrolling, explicit hidden/transformed parent, inner disclosure, nested popup input/action and dialog input/action work all engines. Closing dialog returns opener. Inline clipping is intentional source-supported parent CSS. Bounded integration only. |
| C-SR1 | PASS | Production no-JS server HTML includes root/trigger/retained hidden panel with compiled styles. Clean hydration edit survives close/reopen, streamed region opens in all engines, no production console/page errors. /streaming is server-authored and imports Collapsible; actual text/x-component includes Collapsible client reference with chunks; emitted component retains use client. Native Node import succeeds. Does not claim Collapsible is a pure RSC. |
| C-XB1 | **FAIL** | Same two C-IN1 defects in all three actual engines. Core native-button, geometry/motion, native props, SSR/RSC and composition comparisons otherwise exercised. WebKit forced-colors capability and native key preference remain limits. |

Normal spatial coverage: per-rule visible paired samples 35–127; no truncation; first runs 10–43.6ms max gaps except initial WebKit standard opening 52ms. Clean control restores 25ms opening gap; other clean gaps ≤29ms. Each normal accepted run has ≥10 actual distinct intermediate heights. Effects stay within opacity 0–1. Native frames show content naturally clipped during progressive height reveal/collapse and following content tracking the panel, including intentional small overshoot. Original videos retained; [frame manifest](native-frames/manifest.json), [dense Firefox manifest](native-frames/ff-dense-manifest.json). Native-video action labels are approximate, not synchronization claims. Sampled geometry plus viewed native frames cannot establish sub-frame continuity or velocity-preserving retargeting.

## Anomalies and investigation beyond assertions

**C-A01 → C-F01, confirmed defect, high/P1 (C-IN1).** Both accepted non-native intrinsic span and ref-forwarding function→div expose aria-expanded on a generic element, lack role=button and do not respond to Enter or Space despite actual focus. Pointer opens. Raw initial logs preserve failure. Minimal clean controls reproduce in all engines; refs point at SPAN/DIV; native forwarding button works; upstream Base UI nativeButton=false span/function work and are buttons in actual ARIA snapshots. Axe reports aria-allowed-attr on both. Console explicitly identifies nativeButton=true mismatch. Source passes render to BaseCollapsible.Trigger without selecting non-native mode; public wrapper exposes no mode. This is not a lost-ref fixture, OS focus preference or a function-type-only issue. Default native semantics work; broad documented ReactElement trigger support is the affected path. [Finding evidence](images/finding-non-native-trigger-contact.png), [raw](raw/supplemental-results.json). No fixes; FAIL pending independent re-verification.

**C-A02 → C-F02, confirmed defect, medium/P2 (C-IN1).** Consumer `id="consumer-id"` becomes the actual native trigger id, while panel default label points at `custom-trigger`. Actual accessible snapshot is an unnamed region in all engines. Generated-ID control and explicit panel aria-labelledby control are correctly named; roles, ref, trigger activation and controls reference otherwise work. Cause: generated triggerId is used for default panel labelling even when render-element prop merge retains the consumer ID. This violates documented default trigger-to-region naming. [Finding evidence](images/finding-custom-id-name-contact.png), [raw](raw/supplemental-results.json). No fixes; FAIL pending re-verification.

**C-A03, recorder adequacy limit resolved for clean current run (C-M1).** Initial WebKit standard opening had a 52ms rAF gap; zero spatial violations does not establish interpolation in that gap. Preserved result is UNVERIFIED for that invocation. Original native video was viewed and shows intermediate poses; clean same-contract screenshot-free recheck records 25ms/12 distinct opening heights. Current bounded motion claim uses the clean record. No oracle/tolerance changes; no exact sub-frame claim.

**C-A04, platform capability limit (C-V1).** WebKit forced-colors media=true alone would have given a false PASS. CSS.supports=false, native auto/none control and viewed screenshot show the emulation cannot establish actual forced-color adjustment. Chromium/Firefox native controls verify real adjustment. This is not attributed as a Collapsible defect; affected WebKit visual/theme claim remains UNVERIFIED.

**C-A05, demonstrated capture artifact (C-L1).** First Chromium narrow enlarged locator screenshot showed a sliver of the following scrollable control. Competing causes: stale panel height, font reflow, locator viewport expansion/scroll rounding. Raw subsequent paired geometry shows content/panel/button bottom coincide and next parent starts at that exact bottom. Same-content 390×1400 capture contains complete button without the next control; all actions operate. Disposition: locator capture boundary artifact, not truncation or overlap by Collapsible. Original image retained; tall control viewed. Parent-authored fixed 32px following-content banner at 32px font can let its own caption overflow; its dimensions are harness-owned and were not used to loosen panel coupling.

**C-A06, native focus/touch platform controls (C-IN1/C-XB1).** WebKit ordinary Tab after bare native button skips another bare button; Option+Tab reaches it. Controlled-focus Enter/Space and sentinel Tab/Shift+Tab work for native disclosure exactly as native controls. This cannot explain non-native keyboard failure because those triggers have actual focus and explicit upstream semantic controls succeed. Firefox/WebKit report maxTouchPoints=0 under this host, yet actual trusted pointerType=touch plus touchstart/end are recorded; WebKit synthesizes final click pointerType=mouse. Scope is emulated input, no physical-touch claim.

Production console contamination in the first supplemental collector came from prior harness pages, identifiable by Vite URL. Fresh production-only contexts were rerun; zero errors/warnings in all engines. No unexplained component anomaly remains beyond the two confirmed defects; source/capability limits below remain UNVERIFIED.

## Component checklist

| Category | Status | Invariants / evidence / limits |
| --- | --- | --- |
| Functional correctness | FAIL | C-ST1/2/3 native scope passes; C-IN1 non-native trigger cannot perform disclosure. |
| Behavioral correctness | FAIL | Cancellation, ownership, retention and interruption work; C-F01 keyboard path broken. |
| Visual correctness | UNVERIFIED | C-V1 viewed sources/images support tested normal themes; real forced-colors WebKit unresolved. No baseline/Figma signoff. |
| Motion correctness | PASS | C-M1/2 bounded geometry/native-frame controls all engines/schemes/reduced; original cadence limit retained. |
| Layout stability | PASS | C-G1/L1; actual paired anchoring/coupling, growth/resize, viewed boundaries. |
| Accessibility | FAIL | C-IN1, C-F01/C-F02: semantics/keyboard and missing panel name. Axe normal native scope passes; expanded controls detect defect. |
| Keyboard interaction | FAIL | C-F01 in all engines; native disclosure Tab/Shift+Tab/Enter/Space works with platform control. |
| Touch interaction | PASS | Trusted emulated touch toggles and retained note/cancel/disabled paths; not physical devices. |
| Responsive behavior | PASS | C-L1 320/390/1000px, 220px parent, RTL/200% text, open/midmotion resize. |
| Integration | FAIL | Overlay/nesting/constrained/form/native props work; accepted custom trigger modes/ID naming fail C-IN1. |
| Theme compatibility | UNVERIFIED | Light/dark/forest and schemes exercised; WebKit actual forced colors remains unverified. |
| RTL | PASS | Inline localized RTL readable/operable at doubled text; no component-specific directional arrow semantics exist. |
| SSR and hydration | PASS | Production no-JS markup/CSS, clean hydrated retained edit and consoles in all engines. |
| RSC compatibility | PASS | Actual server-authored Next streamed import/client reference and interaction; emitted client boundary preserved. |
| Browser compatibility | FAIL | C-XB1 same two defects in Chromium/Firefox/WebKit; narrow passing scopes documented above. |

Every category is applicable to this interactive disclosure; none is globally NOT APPLICABLE. Specific nonrequirements: form value/reset, modal focus trap, Escape close, accordion roving arrows, dedicated Android Collapsible visual specification and pure-server-only component are N/A with purpose/API rationale above.

## Findings and handoff

1. **C-F01 — high / P1 / confirmed:** Non-native Collapsible triggers lose button semantics and keyboard activation. Reproduce investigation.html span/function-div controls → focus → Enter/Space; no state/callback change. Expected role=button plus one toggle; actual generic expanded element, pointer-only activation. Suggested fix: provide a deliberate native/non-native trigger mode to Base UI, with an API/adapter that also supports forwarding functions; preserve native buttons. Include both intrinsic and function controls, disabled behavior, real Tab/Enter/Space, axe and event counts. A `typeof trigger.type === 'function'` heuristic cannot infer resulting native semantics. Root cause and independent evidence are component-specific; do not merge with Button solely by symptom.
2. **C-F02 — medium / P2 / confirmed:** Consumer trigger ID breaks default panel accessible name. Reproduce investigation.html custom id control → open → inspect actual region name/IDREF. Expected panel names itself from actual trigger; actual IDREF points at absent generated ID. Suggested fix: use one effective trigger ID for both rendered trigger and panel labelling while respecting explicit panel labelling. Test root/no-root id, intrinsic/forwarding native trigger id, explicit aria-labelledby and mount/reopen.

Full English issue-ready schema is [findings.json](findings.json). Artifacts are local; parent owns any publication. No independent re-verification after a fix is possible yet; original v1 contract is retained for that stage.

Existing test audit: three Collapsible browser tests cover retained state/Tab, CSS duration + final height, locked/disabled native trigger. They do not protect non-native role/keyboard contract, custom trigger ID/default name, actual intermediate spatial envelope/cadence/native frames, controlled accepting/rejecting state, both cancellation directions, representative native props, trusted emulated touch, dynamic/RTL/large text or actual three-engine coverage. The tests' stylesheet-duration assertion is insufficient as a motion oracle. No Collapsible entries exist in docs/testing/ui-requirements.json; propose requirement IDs for C-F01/C-F02 and colocated behavioral/quality regressions during fixes. No test/source/registry edits made in this audit.

Baseline candidates / human image-diff review / signoff route: **UNVERIFIED; none generated or approved**. Accessible references: exact MD3 how-it-works/specs/component catalog, WAI Disclosure, Base UI Collapsible, W3C Resize Text, and pinned local public API/design/motion docs; source-access-control.json records actual browser access. No Figma node read and no Figma parity. No dedicated Collapsible AndroidX numerical specification inferred.

Images actually opened with vision tooling are enumerated in summary.json (**35 images/contact sheets**), including eight native-frame contacts. Full original native frames/videos are retained even when viewed through unscaled crop contact composition. Capturing an unlisted image is not visual approval.

Remaining UNVERIFIED: real forced-colors rendering in WebKit; exact automatic focus-restoration target after programmatic descendant close (hypothesis only, continued navigation verified); physical touch devices, screen reader/assistive technology, unsupported browsers, canonical Linux baseline equality, full Figma parity, exact motion parity/velocity preservation and performance benchmarking outside finite recordings. Original WebKit standard opening invocation retains its cadence limit despite adequate independent current control. These are coverage/contract limits, not additional speculative product findings. Merge/release should address the two confirmed defects and receive independent re-verification; this audit grants no baseline or release approval.
